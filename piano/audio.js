/** Offline, gesture-started synthesis. Tempo changes onset spacing only: every
 * synthetic attack uses a fixed envelope; sampled attacks keep their natural
 * recorded duration. Neither is stretched by score duration or transport rate. */
export const DEFAULT_BPM = 80;
export const MIN_BPM = 30;
export const MAX_BPM = 240;
export const MIN_RATE = 0.25;
export const MAX_RATE = 2;
export const MAX_VOICES = 64;
export const MAX_TOTAL_VOICES = 128;
export const CANCEL_RELEASE_SECONDS = 0.005;
export const NOTE_ENVELOPE_SECONDS = 1.08;
const AUDIO_TICKS_PER_QUARTER = 960;
const AUDIO_LOOKAHEAD_SECONDS = 0.1;
const AUDIO_TIMER_MS = 25;
const AUDIO_PUMP_BUDGET_MS = 6;
const AUDIO_TIME_EPSILON = 1e-9;
const AUDIO_COMMIT_LEAD_SECONDS = 0.005;
// Native audio clocks can advance by a backend block while a few connection /
// AudioParam calls consume less than a millisecond of JavaScript wall time.
// Reserve a bounded first-group lead from reported backend timing. Transport
// intervals and runtime suffix recovery keep their existing 5ms rule. Context
// adapters without timing metadata retain that original conservative contract.
const startupCommitLead = audioContext => {
  if (!Number.isFinite(audioContext.sampleRate) || audioContext.sampleRate <= 0) return AUDIO_COMMIT_LEAD_SECONDS;
  const base = Number.isFinite(audioContext.baseLatency) && audioContext.baseLatency >= 0 ? audioContext.baseLatency : 0;
  return Math.min(0.025, Math.max(0.015, base + 256 / audioContext.sampleRate));
};

export function midiToFrequency(pitch) {
  if (!Number.isInteger(pitch) || pitch < 21 || pitch > 108) throw new RangeError('Piano pitch must be an integer from 21 to 108.');
  return 440 * 2 ** ((pitch - 69) / 12);
}

function pianoFinite(value, name) {
  if (!Number.isFinite(value)) throw new TypeError(`${name} must be finite.`);
  return value;
}

/**
 * timers is an optional { setInterval, clearInterval, now } test adapter;
 * now returns monotonic milliseconds, like performance.now().
 * play() resolves false on cancellation, an endpoint, or an audio error.
 * Call play() only in a user gesture. No context/nodes exist before that call.
 * seek() deliberately pauses; a later play includes an onset at the exact seek.
 */
export function createPianoPlayer(options = {}) {
  const lookaheadSeconds=options.lookaheadSeconds??AUDIO_LOOKAHEAD_SECONDS;
  if(!Number.isFinite(lookaheadSeconds)||lookaheadSeconds<0.1||lookaheadSeconds>0.25)throw new RangeError('Lookahead must be between 0.1 and 0.25 seconds.');
  const diagnostics={pumps:0,maxWallGapMs:0,maxAudioGapSeconds:0,maxPumpMs:0,createdVoices:0,disposedVoices:0,peakVoices:0,deferredPumps:0,overWindowCallbacks:0,maxOnsetLatenessMs:0,commitRecoveries:0,lateCommitGroups:0,maxCommitLatenessMs:0};
  let lastCallbackWall=0,lastCallbackAudio=0;
  const onTick = typeof options.onTick === 'function' ? options.onTick : () => {};
  const onState = typeof options.onState === 'function' ? options.onState : () => {};
  const isPageVisible = typeof options.isPageVisible === 'function' ? options.isPageVisible
    : () => globalThis.document?.visibilityState !== 'hidden';
  const suppliedTimers = options.timers || {};
  const timers = {
    setInterval(callback, delay) {
      if (suppliedTimers.setInterval) return { kind: 'adapter', id: suppliedTimers.setInterval(callback, delay) };
      if (globalThis.setInterval) return { kind: 'interval', id: globalThis.setInterval(callback, delay) };
      const handle = { kind: 'timeout', id: undefined, active: true };
      const repeat = () => { if (!handle.active) return; callback(); if (handle.active) handle.id = globalThis.setTimeout(repeat, delay); };
      handle.id = globalThis.setTimeout(repeat, delay);
      return handle;
    },
    clearInterval(handle) {
      if (handle.kind === 'adapter') suppliedTimers.clearInterval(handle.id);
      else if (handle.kind === 'interval') globalThis.clearInterval(handle.id);
      else { handle.active = false; globalThis.clearTimeout(handle.id); }
    },
    now: suppliedTimers.now ? suppliedTimers.now.bind(suppliedTimers) : () => globalThis.performance?.now() ?? Date.now(),
  };
  const contextFactory = options.audioContextFactory || (() => {
    const Constructor = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!Constructor) throw new Error('This browser does not support Web Audio.');
    return new Constructor({ latencyHint: 'interactive' });
  });

  let notes = [], totalTicks = 0, hasScore = false, manualBpm = DEFAULT_BPM;
  let tempoMap = [], tempoMode = 'manual', rate = 1, sourceEventCount = 0;
  let tick = 0, status = 'stopped', error, pauseReason, dropped = 0, limited = 0;
  let recoveredGaps = 0, recoveredSeconds = 0;
  let context, master, limiter, wave, outputConnected = false, interval;
  const instrumentFactory = typeof options.instrumentFactory === 'function' ? options.instrumentFactory : null;
  let instrumentSlot, activeInstrument, instrumentMode = instrumentFactory ? 'unloaded' : 'oscillator', instrumentError;
  let generation = 0, playPromise, anchorTick = 0, anchorTime = 0, anchorSeconds = 0, nextIndex = 0;
  let coveredUntil = 0;
  const voices = new Set(), releasing = new Set(), preparedVoices = new Set();
  let releaseInterval;
  let cancelWait, removeContextListener, clockSample, clockChangedAt, staticSamples = 0;
  let volume = 1;
  // The exclusive bar end also fences the lookahead. Watching the DOM
  // position alone would let up to 250ms of the next bar be heard.
  let limit=null, limitIndex=0, countStep=0, countBeats=0, tone='original', room;
  const clicks=new Set();
  const countLeft=()=>countStep&&context&&status==='playing'
    ? Math.max(0,Math.min(countBeats,Math.ceil((anchorTime-context.currentTime)/countStep))) : 0;
  const stopClicks=()=>{
    countStep=countBeats=0;
    for(const {o,g} of clicks){try{o.stop();o.disconnect();g.disconnect();}catch{}}
    clicks.clear();
  };
  function countIn(beats,unit) {
    if(!beats)return;
    countStep=60/effectiveBpmAt(tick)*4/unit;
    countBeats=beats;
    anchorTime+=.045;
    // Web Audio time, in the same graph and at the same volume as the keys.
    for(let i=0;i<beats;i++){
      const t=anchorTime+i*countStep;
      const o=context.createOscillator(),g=context.createGain(),pair={o,g};
      o.frequency.setValueAtTime(i===0?1450:970,t);
      g.gain.setValueAtTime(0,t);
      g.gain.linearRampToValueAtTime(i===0?.22:.135,t+.002);
      g.gain.exponentialRampToValueAtTime(.0001,t+.048);
      o.connect(g);g.connect(master);clicks.add(pair);
      o.onended=()=>{o.disconnect();g.disconnect();clicks.delete(pair)};
      o.start(t);o.stop(t+.05);
    }
    anchorTime+=beats*countStep;
    coveredUntil=anchorTime;
  }
  diagnostics.contextResets = diagnostics.clockStalls = diagnostics.startTimeouts = 0;

  // Don't let a never-settling resume/decode hold the button or a later gesture.
  // Cancellation settles the caller immediately. Only the owning generation
  // can accept a late result or tear down its own graph.
  function awaitStartup(task, token, timeout, message) {
    return new Promise((resolve, reject) => {
      let finished = false, handle;
      const finish = (fn, value) => {
        if (finished) return;
        finished = true;
        if (handle !== undefined) globalThis.clearTimeout(handle);
        if (cancelWait === abort) cancelWait = undefined;
        fn(value);
      };
      // Give queued promise reactions a turn to dispose stale instruments.
      // A hung browser operation cannot hold the cancelled promise open.
      const abort = () => {
        if (cancelWait === abort) cancelWait = undefined;
        globalThis.setTimeout(() => finish(resolve), 0);
      };
      Promise.resolve(task).then(value => finish(resolve,value), cause => finish(reject,cause));
      if (token !== generation) return abort();
      cancelWait = abort;
      handle = globalThis.setTimeout(() => {
        if (token !== generation) return abort();
        diagnostics.startTimeouts++;
        finish(reject, Object.assign(new Error(message), {timeout:true}));
      }, timeout);
    });
  }

  // Prefix-integrated source seconds make both directions O(log tempo changes).
  // A segment owns its startTick, including exact tempo-change boundaries.
  const segmentAtTick = value => {
    let lo = 0, hi = tempoMap.length;
    while (lo < hi) { const mid = (lo + hi) >>> 1; if (tempoMap[mid].startTick <= value) lo = mid + 1; else hi = mid; }
    return tempoMap[Math.max(0, lo - 1)];
  };
  const originalBpmAt = value => tempoMap.length ? segmentAtTick(value).quarterBpm : null;
  const effectiveBpmAt = value => tempoMode === 'source' ? originalBpmAt(value) * rate : manualBpm;
  const ticksPerSecond = (value = tick) => AUDIO_TICKS_PER_QUARTER * effectiveBpmAt(value) / 60;
  const secondsAtTick = value => {
    if (tempoMode === 'manual') return value * 60 / (AUDIO_TICKS_PER_QUARTER * manualBpm);
    const segment = segmentAtTick(value);
    return (segment.startSeconds + (value - segment.startTick) * segment.secondsPerTick) / rate;
  };
  const tickAtSeconds = seconds => {
    if (tempoMode === 'manual') return seconds * AUDIO_TICKS_PER_QUARTER * manualBpm / 60;
    const sourceSeconds = seconds * rate;
    let lo = 0, hi = tempoMap.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (tempoMap[mid].startSeconds <= sourceSeconds + AUDIO_TIME_EPSILON * rate) lo = mid + 1; else hi = mid;
    }
    const segment = tempoMap[Math.max(0, lo - 1)];
    return segment.startTick + Math.max(0, sourceSeconds - segment.startSeconds) / segment.secondsPerTick;
  };
  const reanchor = () => { anchorTick = tick; anchorTime = context.currentTime; anchorSeconds = secondsAtTick(anchorTick); coveredUntil = anchorTime; };
  const positionAt = time => Math.min(limit??totalTicks, Math.max(0, tickAtSeconds(anchorSeconds + Math.max(0, time - anchorTime))));
  const onsetTime = value => anchorTime + secondsAtTick(value) - anchorSeconds;
  // A filled lookahead can end inside a known rest. Position is safe through
  // that rest up to the first unscheduled attack, or to score end once every
  // attack is scheduled. Do not freeze a sparse score at the timer's horizon.
  const safePositionTime = time => nextIndex < notes.length ? Math.min(time, onsetTime(notes[nextIndex].startTick)) : time;
  const liveTick = () => status === 'playing' && context ? positionAt(safePositionTime(context.currentTime)) : tick;
  // Read-only projection for the moving score. Never cross an unscheduled attack.
  const getRollWindow = () => {
    if (status !== 'playing' || context?.state !== 'running') return null;
    const now = context.currentTime;
    const start = Math.max(now, anchorTime);
    const end = Math.min(safePositionTime(now + lookaheadSeconds), onsetTime(limit??totalTicks));
    const startTick = positionAt(safePositionTime(now));
    return { startTick, endTick: end > start ? positionAt(end) : startTick,
      delayMs: (start - now) * 1000, durationMs: Math.max(0, end - start) * 1000,
      generation, recoveredGaps };
  };
  const getState = () => {
    const currentTick = liveTick();
    return { status, tick: currentTick, bpm: effectiveBpmAt(currentTick), rate,
      hasTempoMap: tempoMap.length > 0, tempoMode, originalBpm: originalBpmAt(currentTick),
      sourceEventCount, onsetCount: notes.length, dropped, limited, recoveredGaps, recoveredSeconds,
      ...(pauseReason ? { pauseReason } : {}),
      ...(limit===null?{}:{untilTick:limit,beatsLeft:countLeft()}),
      elapsedSeconds: secondsAtTick(currentTick), totalSeconds: secondsAtTick(totalTicks),
      instrumentMode, ...(instrumentError ? { instrumentError } : {}), ...(error ? { error } : {}) };
  };
  // Consumer rendering errors must never leave a half-started sound graph.
  const notify = () => { try { onState(getState()); } catch {} };
  const notifyTick = () => { try { onTick(tick); } catch {} };
  const lowerBound = value => {
    let lo = 0, hi = notes.length;
    while (lo < hi) { const mid = (lo + hi) >>> 1; if (notes[mid].startTick < value) lo = mid + 1; else hi = mid; }
    return lo;
  };
  const upperBound = value => {
    let lo = 0, hi = notes.length;
    while (lo < hi) { const mid = (lo + hi) >>> 1; if (notes[mid].startTick <= value) lo = mid + 1; else hi = mid; }
    return lo;
  };
  const validTick = value => Math.max(0, Math.min(totalTicks, pianoFinite(value, 'Tick')));
  // Public times are score-relative elapsed seconds at the current tempo/rate,
  // not absolute AudioContext times and not the duration of sounding tails.
  const timeAtTick = value => secondsAtTick(validTick(value));
  const tickAtTime = value => Math.max(0, Math.min(totalTicks, tickAtSeconds(Math.max(0, Math.min(secondsAtTick(totalTicks), pianoFinite(value, 'Time'))))));
  const clearTimer = () => {
    if (interval !== undefined) { timers.clearInterval(interval); interval = undefined; }
  };
  const disconnectOutput = () => {
    if (!outputConnected) return;
    unplugRoom();
    try { master.disconnect(); } catch {}
    try { limiter.disconnect(); } catch {}
    outputConnected = false;
  };
  const disposeVoice = (voice, stop = true) => {
    if (!voices.delete(voice) && !releasing.delete(voice) && !preparedVoices.delete(voice)) return;
    voice.disposed = true;
    diagnostics.disposedVoices++;
    voice.oscillator.onended = null;
    if (stop) {
      const now = voice.context.currentTime;
      try { voice.gain.gain.cancelScheduledValues(now); voice.gain.gain.setValueAtTime(0, now); } catch {}
      // stop() can replace a previously scheduled stop, including future starts.
      try { voice.oscillator.stop(now); } catch {}
    }
    try { voice.oscillator.disconnect(); } catch {}
    try { voice.gain.disconnect(); } catch {}
    try { voice.sampleInstrument?.releaseSource?.(voice.oscillator); } catch {}
    if (!releasing.size && releaseInterval !== undefined) { timers.clearInterval(releaseInterval); releaseInterval = undefined; }
    if (!voices.size && !releasing.size && !preparedVoices.size && !clicks.size) disconnectOutput();
  };
  const envelopeAt = (voice, now) => {
    const elapsed = now - voice.when;
    if (voice.kind === 'sample') {
      if (elapsed <= 0 || elapsed >= voice.duration) return 0;
      if (elapsed < voice.attack) return voice.amplitude * elapsed / voice.attack;
      if (elapsed > voice.duration - voice.exit) return voice.amplitude * (voice.duration - elapsed) / voice.exit;
      return voice.amplitude;
    }
    if (elapsed <= 0 || elapsed >= NOTE_ENVELOPE_SECONDS) return 0;
    if (elapsed < 0.005) return 0.05 * elapsed / 0.005;
    if (elapsed < 0.05) return 0.05 * (0.028 / 0.05) ** ((elapsed - 0.005) / 0.045);
    if (elapsed < 1.05) return 0.028 * (0.0001 / 0.028) ** (elapsed - 0.05);
    return 0.0001 * (1 - (elapsed - 1.05) / 0.03);
  };
  const pruneReleases = () => {
    for (const voice of [...releasing]) {
      if (voice.context.state !== 'running' || voice.releaseEnd <= voice.context.currentTime + AUDIO_TIME_EPSILON) disposeVoice(voice, voice.context.state !== 'running');
    }
  };
  const releaseVoice = voice => {
    if (!voices.has(voice)) return;
    const now = context.currentTime, amplitude = envelopeAt(voice, now);
    // Future attacks have never sounded. Non-running contexts cannot finish an
    // audio-time release, so disconnect now rather than resurrecting old sound.
    if (context.state !== 'running' || voice.when >= now || amplitude <= 0) { disposeVoice(voice); return; }
    const parameter = voice.gain.gain;
    try {
      if (typeof parameter.cancelAndHoldAtTime === 'function') parameter.cancelAndHoldAtTime(now);
      else { parameter.cancelScheduledValues(now); parameter.setValueAtTime(amplitude, now); }
      parameter.linearRampToValueAtTime(0, now + CANCEL_RELEASE_SECONDS);
      voice.oscillator.stop(now + CANCEL_RELEASE_SECONDS);
      voice.releaseEnd = now + CANCEL_RELEASE_SECONDS;
      voices.delete(voice); releasing.add(voice);
      // This timer is separate from transport scheduling: paused playback still
      // releases its already audible 5ms tail, then disconnects every old node.
      if (releaseInterval === undefined) releaseInterval = timers.setInterval(pruneReleases, CANCEL_RELEASE_SECONDS * 1000);
    } catch { disposeVoice(voice); }
  };
  const cancelAudio = () => {
    stopClicks();
    unplugRoom();
    cancelWait?.();
    if (instrumentSlot && !instrumentSlot.value) instrumentSlot = undefined;
    if (instrumentMode === 'loading') instrumentMode = 'unloaded';
    clearTimer();
    pruneReleases();
    for (const voice of [...preparedVoices]) disposeVoice(voice);
    for (const voice of [...voices]) releaseVoice(voice);
    if (!voices.size && !releasing.size && !preparedVoices.size && !clicks.size) disconnectOutput();
  };
  const snapshotPosition = (time = context?.currentTime) => {
    if (status !== 'playing' || !context) return;
    // A queued user action may run before the overdue scheduler. Written rests
    // are known; an unscheduled attack is the first position we cannot pass.
    tick = positionAt(safePositionTime(time));
    // Already processed onsets at this exact instant belong to the old interval.
    // Future scheduled notes are discarded and scheduled anew at the new tempo.
    // Comparing with a tiny audio-clock tolerance avoids floating-point reattacks.
    const processed = Math.min(nextIndex, upperBound(tick + ticksPerSecond() * AUDIO_TIME_EPSILON));
    nextIndex = Math.max(lowerBound(tick), processed);
  };
  const pauseInterrupted = (message, time = context.currentTime, reason = 'audio-interrupted') => {
    snapshotPosition(time);
    generation++;
    cancelAudio();
    status = 'paused'; error = message; pauseReason = reason;
    notifyTick(); notify();
  };
  // A busy foreground main thread is not proof that audio was suspended. The
  // audio thread has already played the previous lookahead. A callback beyond
  // that window may still be inside a legitimate written rest. Shift only when
  // the first unscheduled attack is actually late, and only by its lateness,
  // preserving subsequent attack spacing and existing natural sample tails.
  // This never calls play/resume and cannot restart a Checkpoint marker.
  const reconcileSchedulingGap = now => {
    if (status !== 'playing' || context.state !== 'running') return false;
    if (nextIndex >= (limit===null ? notes.length : limitIndex)) return false;
    const gap = now - onsetTime(notes[nextIndex].startTick);
    if (gap <= AUDIO_TIME_EPSILON) return false;
    diagnostics.maxOnsetLatenessMs = Math.max(diagnostics.maxOnsetLatenessMs, gap * 1000);
    anchorTime += gap;
    // Keep this an actual scheduled boundary until pump has filled a new window.
    coveredUntil += gap;
    recoveredGaps++; recoveredSeconds += gap;
    return true;
  };
  // Early reflections use the existing sample bank. No extra downloads.
  // Drop the wet path immediately on seek or pause, including pending reflections.
  function unplugRoom(){
    if(!room)return;
    try{master.disconnect(room.send)}catch{}
    for(const n of room.nodes)try{n.disconnect()}catch{}
    room=null;
  }
  function setupRoom(){
    if(room||!outputConnected||tone!=='hall'||!context.createDelay||!context.createBiquadFilter)return;
    const send=context.createGain(),nodes=[send];
    room={send,nodes};send.gain.value=.19;
    try{
      master.connect(send);
      const filter=context.createBiquadFilter();nodes.push(filter);
      filter.type='lowpass';filter.frequency.value=3400;
      send.connect(filter);
      for(const [time,pan,gain] of [[.024,-.48,.56],[.039,.6,.47],[.061,-.22,.31],[.093,.24,.2],[.136,0,.13]]){
        const delay=context.createDelay(.18),wet=context.createGain();
        nodes.push(delay,wet);delay.delayTime.value=time;wet.gain.value=gain;
        filter.connect(delay);delay.connect(wet);
        if(context.createStereoPanner){
          const p=context.createStereoPanner();nodes.push(p);p.pan.value=pan;wet.connect(p);p.connect(limiter);
        }else wet.connect(limiter);
      }
    }catch{unplugRoom()}
  }
  const setTone = value=>{
    if(!['original','clear','hall'].includes(value))throw new RangeError('Unknown piano tone');
    if(tone!==value){unplugRoom();tone=value;setupRoom()}
    return tone;
  };
  const ensureGraph = () => {
    if (!master) {
      master = context.createGain();
      master.gain.value = 0.5 * volume;
      limiter = context.createWaveShaper();
      // Bounded output even for an adversarial full-polyphony chord. Oversampling
      // reduces clipping harmonics; no unbounded peak can reach the destination.
      const curve = new Float32Array(2048);
      for (let i = 0; i < curve.length; i++) curve[i] = 0.8 * Math.tanh(2 * (2 * i / (curve.length - 1) - 1));
      limiter.curve = curve;
      limiter.oversample = '2x';
      const real = new Float32Array(6), imaginary = new Float32Array([0, 1, 0.36, 0.15, 0.07, 0.025]);
      wave = context.createPeriodicWave(real, imaginary);
    }
    if (!outputConnected) { master.connect(limiter); limiter.connect(context.destination); outputConnected = true; }
    setupRoom();
  };
  const makeVoice = (note, when, plannedSteals = new Set()) => {
    let oscillator, gain, voice, sample, sampleInstrument, fallbackPending = [];
    try {
      if (instrumentMode === 'sample') {
        try {
          sampleInstrument = activeInstrument;
          sample = sampleInstrument.createSource(note.pitch);
          oscillator = sample?.source;
          if (!oscillator || !Number.isFinite(sample.duration) || sample.duration <= 0 ||
              !Number.isFinite(sample.playbackRate) || sample.playbackRate <= 0 ||
              !Number.isFinite(sample.gain) || sample.gain < 0) throw new TypeError('Invalid sampled-piano source.');
        } catch (cause) {
          try { oscillator?.disconnect(); } catch {}
          try { sampleInstrument?.releaseSource?.(oscillator); } catch {}
          sampleInstrument = undefined; oscillator = undefined; sample = undefined;
          instrumentMode = 'oscillator'; instrumentError = `Piano samples unavailable: ${cause?.message || String(cause)}`;
          const now = context.currentTime;
          // Prepared sources have never sounded. A whole current chord changes
          // instrument together; the caller rebuilds these disposed drafts.
          for (const previous of [...preparedVoices]) if (previous.kind === 'sample') disposeVoice(previous);
          for (const previous of [...voices]) if (previous.kind === 'sample') {
            // Keep an already audible attack's short release, but replace any
            // unheard scheduled attack so fallback neither layers long sample
            // tails nor silently loses the lookahead's remaining notes.
            if (previous.when >= now && !plannedSteals.has(previous)) {
              fallbackPending.push({ note: previous.note, when: previous.when });
              nextIndex = Math.min(nextIndex, lowerBound(previous.note.startTick));
            }
            releaseVoice(previous);
          }
          // Disposing the last unheard source disconnects the master graph.
          // Reconnect it before starting the current oscillator replacement.
          ensureGraph();
          notify();
        }
      }
      oscillator ||= context.createOscillator(); gain = context.createGain();
      const damped=sample&&tone!=='original';
      const hold=damped?Math.max(.018,secondsAtTick(note.releaseTick)-secondsAtTick(note.startTick)):0;
      const release=tone==='hall'?.55:.16;
      const duration = sample ? (damped?Math.min(sample.duration,hold+release):sample.duration) : NOTE_ENVELOPE_SECONDS;
      const attack = Math.min(0.005, duration / 2), exit = Math.min(damped?release:.005,duration-attack);
      voice = { context, oscillator, gain, sampleInstrument, note, when, kind: sample ? 'sample' : 'oscillator', duration,
        amplitude: sample?.gain ?? 0.05, playbackRate: sample?.playbackRate, attack, exit, end: when + duration + (sample ? 0 : 0.005), fallbackVoices: [] };
      preparedVoices.add(voice); // Unstarted nodes count toward the same 128 cap.
      diagnostics.createdVoices++;diagnostics.peakVoices=Math.max(diagnostics.peakVoices,voices.size+releasing.size+preparedVoices.size);
      if (!sample) oscillator.setPeriodicWave(wave);
      oscillator.onended = () => {
        disposeVoice(voice, false);
        if (status === 'playing') {
          if (!isPageVisible()) { pauseInterrupted('页面已转入后台，已暂停声音。', Math.min(context.currentTime, coveredUntil), 'page-hidden'); return; }
          // onended can run before a delayed pump; it must not discard future
          // attacks or finish a long rest using the stale pre-stall anchor.
          const recovered = reconcileSchedulingGap(context.currentTime);
          if (limit===null && nextIndex >= notes.length && positionAt(context.currentTime) >= totalTicks && !voices.size && !releasing.size) endPlayback();
          else if (recovered) notify();
        }
      };
      // Replacements belong to this bounded transaction (at most 64 accepted
      // physical keys together with the current chord), not a discard budget.
      for (let index = 0; index < fallbackPending.length; index++) {
        const pending = fallbackPending[index];
        voice.fallbackVoices.push(makeVoice(pending.note, pending.when, plannedSteals));
      }
      return voice;
    } catch (cause) {
      if (voice) disposeVoice(voice);
      else { try { oscillator?.disconnect(); } catch {} try { gain?.disconnect(); } catch {} try { sampleInstrument?.releaseSource?.(oscillator); } catch {} }
      throw cause;
    }
  };
  const checkCommitTime = (voice, when) => {
    const lateness = voice.context.currentTime - when;
    if (lateness > AUDIO_TIME_EPSILON) {
      diagnostics.lateCommitGroups++;
      diagnostics.maxCommitLatenessMs = Math.max(diagnostics.maxCommitLatenessMs, lateness * 1000);
      throw new Error('Audio commit missed its onset. Press Play to retry.');
    }
  };
  const commitVoice = (voice, when) => {
    voice.when = when; voice.end = when + voice.duration + (voice.kind === 'sample' ? 0 : 0.005);
    const { oscillator, gain, duration, attack, exit, amplitude } = voice;
    gain.gain.setValueAtTime(0, when);
    if (voice.kind === 'sample') {
      oscillator.playbackRate.setValueAtTime(voice.playbackRate, when);
      gain.gain.linearRampToValueAtTime(amplitude, when + attack);
      gain.gain.setValueAtTime(amplitude, when + duration - exit);
      gain.gain.linearRampToValueAtTime(0, when + duration);
    } else {
      oscillator.frequency.setValueAtTime(midiToFrequency(voice.note.pitch), when);
      gain.gain.linearRampToValueAtTime(0.05, when + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.028, when + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, when + 1.05);
      gain.gain.linearRampToValueAtTime(0, when + NOTE_ENVELOPE_SECONDS);
    }
    oscillator.connect(gain); gain.connect(master);
    // Dispatch itself can overrun after preparation. Do not silently consume the
    // group's score cursor in that case; cancellation leaves it retryable.
    checkCommitTime(voice, when);
    preparedVoices.delete(voice); voices.add(voice);
    oscillator.start(when);
    if (voice.disposed || !voices.has(voice)) return;
    checkCommitTime(voice, when);
    oscillator.stop(voice.end);
  };
  const endPlayback = () => {
    generation++; cancelAudio(); tick = totalTicks; nextIndex = notes.length;
    status = 'ended'; error = pauseReason = undefined; notifyTick(); notify();
  };
  const runPump = (first = false) => {
    if (status !== 'playing') return;
    const now = context.currentTime, wall = timers.now();
    diagnostics.pumps++;if(!first){diagnostics.maxWallGapMs=Math.max(diagnostics.maxWallGapMs,wall-lastCallbackWall);diagnostics.maxAudioGapSeconds=Math.max(diagnostics.maxAudioGapSeconds,now-lastCallbackAudio);if(now-lastCallbackAudio>lookaheadSeconds+AUDIO_TIME_EPSILON)diagnostics.overWindowCallbacks++;}lastCallbackWall=wall;lastCallbackAudio=now;
    if (context.state !== 'running') { pauseInterrupted('Audio was interrupted. Press Play to continue.'); return; }
    if (!isPageVisible()) {
      pauseInterrupted('页面已转入后台，已暂停声音。', Math.min(now, coveredUntil), 'page-hidden');
      return;
    }
    // A long JS task, a written rest, and a frozen output clock are distinct.
    // Require repeated observations of the same *audio* time in the foreground.
    if (first || now !== clockSample) {
      clockSample = now; clockChangedAt = wall; staticSamples = 0;
    } else if (++staticSamples >= 5 && wall-clockChangedAt >= 1250) {
      diagnostics.clockStalls++;
      snapshotPosition(now);
      generation++; cancelAudio(); retireContext();
      nextIndex = lowerBound(tick);
      status = 'error'; pauseReason = 'clock-stalled';
      error = '声音中断了，点重试从这里继续。';
      notifyTick(); notify();
      return;
    }
    let recovered = !first && reconcileSchedulingGap(now);
    tick = positionAt(now);
    pruneReleases();
    for (const voice of [...voices]) if (voice.end <= now) disposeVoice(voice, false);
    if(limit!==null && tick>=limit && nextIndex>=limitIndex){
      const end=limit;
      generation++;cancelAudio();limit=null;tick=end;nextIndex=lowerBound(end);
      status='paused';pauseReason='section-end';error=undefined;
      notifyTick();notify();return;
    }
    if (tick >= totalTicks) {
      // The visual timeline freezes now; the last attack keeps its fixed real-
      // second decay. Explicit transport changes still silence it immediately.
      if (!voices.size && !releasing.size) endPlayback(); else notifyTick();
      return;
    }
    // Search in audio time so a lookahead crossing one or several tempo changes
    // stays half-open. An onset exactly at the horizon belongs to the next pump.
    const horizon = now + lookaheadSeconds;
    let lo = nextIndex, hi = limit===null ? notes.length : limitIndex;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (onsetTime(notes[mid].startTick) < horizon - AUDIO_TIME_EPSILON) lo = mid + 1; else hi = mid;
    }
    const endIndex = lo;
    const oldDropped = dropped, oldLimited = limited;
    let allocated = 0;
    try {
      // Yield only between simultaneous physical-key groups. A 6ms budget is a
      // cooperative boundary, not permission to delete future score events.
      // One chord is bounded by 64 sources; 88-key/pathological chords are
      // explicitly limited, retaining a spread of pitches rather than a prefix.
      while (nextIndex < endIndex) {
        const groupStart = nextIndex;
        let groupEnd = nextIndex + 1;
        while (groupEnd < endIndex && notes[groupEnd].startTick === notes[nextIndex].startTick) groupEnd++;
        const count = groupEnd - nextIndex;
        const selected = Math.min(count, MAX_VOICES);
        const available = Math.max(0, MAX_TOTAL_VOICES - voices.size - releasing.size - preparedVoices.size);
        if (allocated && (timers.now() - wall >= AUDIO_PUMP_BUDGET_MS || allocated + selected > MAX_VOICES)) break;
        // Slots still releasing will be available on a later pump. Do not
        // destroy their click-free ramp or pretend the new group was played.
        if (available < selected) break;
        const steal = Math.max(0, voices.size + selected - MAX_VOICES);
        // Reserve victims without silencing them. Drafts are already covered by
        // the 128-node budget; successful preparation precedes actual stealing.
        const victims = [...voices].sort((a, b) => a.when - b.when).slice(0, steal);
        const plannedSteals = new Set(victims);
        ensureGraph();
        const token = generation, group = [];
        for (let i = 0; i < selected; i++) {
          const index = groupStart + Math.floor((i + 0.5) * count / selected);
          const note = notes[index];
          group.push(makeVoice(note, onsetTime(note.startTick), plannedSteals));
          if (token !== generation || status !== 'playing') { for (const draft of [...preparedVoices]) disposeVoice(draft); return; }
        }
        // A runtime sample failure invalidates every sample draft in this chord.
        // Rebuild only those drafts before any current-group attack is started.
        for (let i = 0; i < group.length; i++) if (group[i].disposed) group[i] = makeVoice(group[i].note, group[i].when, plannedSteals);
        if (token !== generation || status !== 'playing') { for (const draft of [...preparedVoices]) disposeVoice(draft); return; }
        const pending = [...group];
        for (let i = 0; i < pending.length; i++) pending.push(...pending[i].fallbackVoices);
        const firstPendingTick = Math.min(...pending.map(voice => voice.note.startTick));
        // A sample failure may have withdrawn an earlier unheard source. Include
        // that source in the transaction's cursor boundary, so even a failed
        // dispatch can retry it rather than silently advancing past it.
        nextIndex = Math.min(nextIndex, lowerBound(firstPendingTick));
        for (const victim of victims) releaseVoice(victim);
        limited += victims.length;
        const commitNow = context.currentTime, planned = onsetTime(firstPendingTick);
        const priorFuture = [...voices].some(voice => voice.when > commitNow + AUDIO_TIME_EPSILON);
        const late = commitNow > planned + AUDIO_TIME_EPSILON;
        const firstCommit = first && !allocated && !priorFuture;
        // Equal preparation-clock reads do not leave dispatch time: the audio
        // clock can step during parameter/connection calls. Reserve one shared
        // startup lead without reporting normal startup as an inserted pause.
        const lead = firstCommit ? startupCommitLead(context) : late ? AUDIO_COMMIT_LEAD_SECONDS : 0;
        // Moving an anchor while an earlier scheduled attack is still unheard
        // would put that attack on a different visual clock. Keep its timing;
        // otherwise recover only the genuinely late/uncommitted suffix.
        if (planned < commitNow + lead - AUDIO_TIME_EPSILON && !priorFuture) {
          const shift = commitNow + lead - planned;
          if (late) {
            diagnostics.commitRecoveries++;
            diagnostics.maxCommitLatenessMs = Math.max(diagnostics.maxCommitLatenessMs, (commitNow - planned) * 1000);
            diagnostics.maxOnsetLatenessMs = Math.max(diagnostics.maxOnsetLatenessMs, (commitNow - planned) * 1000);
          }
          if (first && !allocated) { anchorTime += shift; coveredUntil += shift; }
          else recovered = reconcileSchedulingGap(commitNow + lead) || recovered;
        }
        pending.sort((a, b) => a.note.startTick - b.note.startTick);
        for (const draft of pending) if (!draft.disposed) {
          commitVoice(draft, onsetTime(draft.note.startTick));
          if (token !== generation || status !== 'playing') { for (const remaining of [...preparedVoices]) disposeVoice(remaining); return; }
        }
        allocated += selected; dropped += count - selected; nextIndex = groupEnd;
      }
      // Record how far this pump filled its half-open planning window. Known
      // rests beyond it remain safe up to the first unscheduled attack.
      coveredUntil = nextIndex < endIndex ? Math.min(horizon, onsetTime(notes[nextIndex].startTick)) : horizon;
      if (nextIndex < endIndex) diagnostics.deferredPumps++;
    } catch (cause) {
      pauseInterrupted(`Audio playback failed: ${cause?.message || String(cause)}`);
      return;
    }
    tick = positionAt(safePositionTime(context.currentTime));
    notifyTick();
    if (recovered || dropped !== oldDropped || limited !== oldLimited) notify();
  };
  const pump=(first=false)=>{const started=timers.now();try{return runPump(first);}finally{diagnostics.maxPumpMs=Math.max(diagnostics.maxPumpMs,timers.now()-started);}};
  const getDiagnostics=()=>({...diagnostics,lookaheadSeconds,activeVoices:voices.size,releasingVoices:releasing.size,preparedVoices:preparedVoices.size,coveredUntil});
  const startTimer = () => {
    const token = generation;
    if (status === 'playing') interval = timers.setInterval(() => { if (token === generation) pump(); }, AUDIO_TIMER_MS);
  };
  const retireContext = () => {
    const retired = context;
    removeContextListener?.(); removeContextListener = undefined;
    for (const voice of [...voices, ...releasing, ...preparedVoices]) disposeVoice(voice);
    disconnectOutput();
    const oldSlot = instrumentSlot; instrumentSlot = undefined; activeInstrument = undefined;
    try { oldSlot?.value?.dispose?.(); } catch {}
    instrumentMode = instrumentFactory ? 'unloaded' : 'oscillator'; instrumentError = undefined;
    context = master = limiter = wave = undefined; outputConnected = false;
    if (retired) {
      diagnostics.contextResets++;
      try { if (retired.state !== 'closed') retired.close?.()?.catch?.(()=>{}); } catch {}
    }
  };
  const attachContext = newContext => {
    if (context) retireContext();
    context = newContext;
    const boundContext = context;
    const changed = () => {
      if (context !== boundContext || context.state === 'running') return;
      if (status === 'playing' || status === 'starting') pauseInterrupted('Audio was interrupted. Press Play to continue.');
      else pruneReleases();
    };
    if (context.addEventListener) {
      context.addEventListener('statechange', changed);
      removeContextListener = () => boundContext.removeEventListener?.('statechange',changed);
    } else {
      context.onstatechange = changed;
      removeContextListener = () => { if(boundContext.onstatechange === changed) boundContext.onstatechange = null; };
    }
  };

  const prepareInstrument = async token => {
    if (!instrumentFactory) return;
    instrumentMode = 'loading'; instrumentError = undefined; notify();
    const boundContext = context;
    const pitches = [...new Set(notes.map(note => note.pitch))].sort((a, b) => a - b);
    const signature = pitches.join(',');
    let slot = instrumentSlot;
    try {
      if (!slot) {
        slot = { context: boundContext, value: null, ready: new Set(), queue: Promise.resolve() };
        instrumentSlot = slot;
        // play() has already invoked resume in the original gesture before any
        // factory/preload await. A late old-context factory is disposed unused.
        slot.creation = Promise.resolve().then(() => instrumentFactory(boundContext)).then(value => {
          if (!value || typeof value.preload !== 'function' || typeof value.createSource !== 'function') {
            try { value?.dispose?.(); } catch {}
            throw new TypeError('Invalid sampled-piano instrument.');
          }
          slot.value = value;
          if (slot !== instrumentSlot || boundContext !== context || boundContext.state === 'closed') {
            try { value.dispose?.(); } catch {}
            throw new Error('Piano loading was superseded.');
          }
          return value;
        });
      }
      // Serialize whole-bank preparation so concurrent songs never observe a
      // partially loaded bank. Successful pitch sets remain pinned per context.
      const preparation = slot.queue.catch(() => {}).then(async () => {
        const instrument = await slot.creation;
        if (token !== generation || slot !== instrumentSlot || context !== boundContext) return;
        if (!slot.ready.has(signature)) { await instrument.preload(pitches); slot.ready.add(signature); }
      });
      slot.queue = preparation;
      await preparation;
      if (token !== generation || slot !== instrumentSlot || context !== boundContext) return;
      activeInstrument = slot.value; instrumentMode = 'sample'; instrumentError = undefined;
    } catch (cause) {
      // Rejected construction is not a reusable cache entry, even when its
      // requesting play was cancelled. Never let that cleanup touch a newer
      // context/slot; a successful instrument keeps its pinned-bank retry path.
      if (slot && !slot.value && slot === instrumentSlot) instrumentSlot = undefined;
      if (token !== generation || context !== boundContext) return;
      // A failed preload never yields a partially sampled performance. The
      // existing oscillator is an explicit, nonfatal fallback for this attempt.
      activeInstrument = undefined; instrumentMode = 'oscillator';
      instrumentError = `Piano samples unavailable: ${cause?.message || String(cause)}`;
    }
    if (token === generation) notify();
  };

  // Compilation has no transport side effects. Opaque instance-owned handles let
  // an importer finish all fallible preparation before replacing the live score.
  const preparedScores = new WeakMap();
  const prepareScore = (score, startTick = 0, preferences = {}) => {
    pianoFinite(startTick, 'Tick');
    const preparedBpm = preferences.bpm ?? manualBpm, preparedRate = preferences.rate ?? 1;
    pianoFinite(preparedBpm, 'BPM'); pianoFinite(preparedRate, 'Rate');
    if (preparedBpm < MIN_BPM || preparedBpm > MAX_BPM) throw new RangeError(`BPM must be from ${MIN_BPM} to ${MAX_BPM}.`);
    if (preparedRate < MIN_RATE || preparedRate > MAX_RATE) throw new RangeError(`Rate must be from ${MIN_RATE} to ${MAX_RATE}.`);
    let nextNotes = [], nextTotal = 0, nextTempoMap = [], nextEventCount = 0;
    if (score !== null && score !== undefined) {
      if (score.ticksPerQuarter !== AUDIO_TICKS_PER_QUARTER || !Number.isSafeInteger(score.totalTicks) || score.totalTicks < 0 || !Array.isArray(score.notes)) throw new TypeError('Invalid score timing.');
      nextTotal = score.totalTicks;
      nextEventCount = score.notes.length;
      const pedals=Array.isArray(score.pedal)?score.pedal:[];
      const releaseAt=note=>{
        const end=note.startTick+note.durationTick;
        let lo=0,hi=pedals.length;
        while(lo<hi){const mid=(lo+hi)>>>1;if(pedals[mid].startTick<end)lo=mid+1;else hi=mid}
        const pedal=pedals[lo-1],up=pedal?.startTick+pedal?.durationTick;
        return Number.isFinite(up)&&up>end?Math.min(nextTotal,up):end;
      };
      nextNotes = score.notes.map(note => {
        midiToFrequency(note.pitch);
        if (!Number.isSafeInteger(note.startTick) || note.startTick < 0 || !Number.isSafeInteger(note.durationTick) || note.durationTick <= 0 || note.startTick >= nextTotal || note.durationTick > nextTotal - note.startTick) throw new RangeError('Invalid note timing.');
        return { pitch: note.pitch, startTick: note.startTick, releaseTick:releaseAt(note) };
      }).sort((a, b) => a.startTick - b.startTick);
      // One physical key can attack once at an instant, even when the score has
      // separate voice/staff events. Preserve the caller's complete notes array.
      let previousTick = -1;
      const pitches = new Map();
      nextNotes = nextNotes.filter(note => {
        if (note.startTick !== previousTick) { previousTick = note.startTick; pitches.clear(); }
        const shared=pitches.get(note.pitch);
        if(shared){
          shared.releaseTick=Math.max(shared.releaseTick,note.releaseTick);
          return false;
        }
        pitches.set(note.pitch,note); return true;
      });
      if (score.music?.tempoMap !== undefined) {
        const source = score.music.tempoMap;
        if (!Array.isArray(source)) throw new TypeError('Tempo map must be an array.');
        nextTempoMap = source.map((entry, index) => {
          const numerator = entry?.beatsPerMinute?.numerator, denominator = entry?.beatsPerMinute?.denominator;
          if (!Number.isSafeInteger(entry?.startTick) || entry.startTick < 0 ||
              (nextTotal > 0 ? entry.startTick >= nextTotal : entry.startTick !== 0) ||
              (index === 0 ? entry.startTick !== 0 : entry.startTick <= source[index - 1].startTick) ||
              !Number.isSafeInteger(numerator) || numerator <= 0 || !Number.isSafeInteger(denominator) || denominator <= 0 ||
              ![1, 2, 4, 8, 16, 32, 64].includes(entry.beatUnit) || ![0, 1, 2].includes(entry.beatDots)) throw new TypeError('Invalid source tempo map.');
          const quarterBpm = numerator / denominator * 4 / entry.beatUnit * (2 - 2 ** -entry.beatDots);
          return { startTick: entry.startTick, quarterBpm, secondsPerTick: 60 / (AUDIO_TICKS_PER_QUARTER * quarterBpm), startSeconds: 0 };
        });
        for (let index = 1; index < nextTempoMap.length; index++) {
          const previous = nextTempoMap[index - 1], entry = nextTempoMap[index];
          entry.startSeconds = previous.startSeconds + (entry.startTick - previous.startTick) * previous.secondsPerTick;
        }
      }
    }
    const handle = Object.freeze({});
    preparedScores.set(handle, { nextNotes, nextTotal, nextTempoMap, nextEventCount, hasScore: score != null, startTick, preparedBpm, preparedRate });
    return handle;
  };
  const commitPreparedScore = (handle, position = {}) => {
    const prepared = preparedScores.get(handle);
    if (!prepared) throw new TypeError('Score must be prepared by this player.');
    const { nextNotes, nextTotal, nextTempoMap, nextEventCount, startTick: preparedTick, preparedBpm, preparedRate } = prepared;
    // Reimport may finish after the old transport has advanced. Accept its last
    // live position at commit time, but reject invalid overrides before touching
    // any old generation, sound, or reusable prepared handle.
    const requestedTick = position.startTick;
    const committedTick = Math.max(0, Math.min(nextTotal, pianoFinite(requestedTick === undefined ? preparedTick : requestedTick, 'Tick')));
    generation++; cancelAudio(); limit=null;notes = nextNotes; totalTicks = nextTotal; hasScore = prepared.hasScore;
    tempoMap = nextTempoMap; tempoMode = tempoMap.length ? 'source' : 'manual'; rate = tempoMap.length ? preparedRate : 1; manualBpm = preparedBpm; sourceEventCount = nextEventCount;
    activeInstrument = undefined; instrumentMode = instrumentFactory ? 'unloaded' : 'oscillator'; instrumentError = undefined;
    tick = committedTick; nextIndex = lowerBound(tick); dropped = limited = recoveredGaps = recoveredSeconds = 0; error = pauseReason = undefined;
    status = hasScore ? (tick >= totalTicks ? 'ended' : 'paused') : 'stopped';
    notifyTick(); notify(); return getState();
  };
  const setScore = (score, startTick = 0) => commitPreparedScore(prepareScore(score, startTick));
  const play = ({untilTick=null,beats=0,unit=4}={}) => {
    if (status === 'playing') return Promise.resolve(true);
    if (status === 'starting' && playPromise) return playPromise;
    if (!hasScore) return Promise.resolve(false);
    if (tick >= totalTicks) { status = 'ended'; notify(); return Promise.resolve(false); }
    if(untilTick!==null&&(!Number.isFinite(untilTick)||untilTick>totalTicks||untilTick<=tick))
      throw new RangeError('The practice range must end after the current tick.');
    if(!Number.isInteger(beats)||beats<0||beats>64||![1,2,4,8,16,32,64].includes(unit))
      throw new RangeError('Invalid count-in.');
    limit=untilTick;limitIndex=limit===null?notes.length:lowerBound(limit);
    const token = ++generation;
    error = pauseReason = undefined; status = 'starting'; notify();
    playPromise = (async () => {
      try {
        if (token !== generation) return false;
        if (!context || context.state === 'closed') attachContext(contextFactory());
        if (context.state !== 'running') await awaitStartup(context.resume(), token, 2000, '音频设备未响应，点重试重新连接。');
        if (token !== generation) return false;
        if (context.state !== 'running') throw new Error('Audio could not start. Press Play to try again.');
        if (instrumentFactory) await awaitStartup(prepareInstrument(token), token, 9000, '钢琴音色载入超时，点重试重新加载。');
        if (token !== generation) return false;
        if (context.state !== 'running') throw new Error('Audio was interrupted while loading. Press Play to try again.');
        ensureGraph();
        reanchor();
        countIn(beats,unit);
        status = 'playing'; notify();
        if (token !== generation) return false;
        pump(true); startTimer();
        return status === 'playing';
      } catch (cause) {
        if (token !== generation) return false;
        generation++; cancelAudio(); retireContext();
        status = 'error'; error = cause?.message || String(cause);
        pauseReason = cause?.timeout ? 'start-timeout' : 'audio-error'; notify();
        return false;
      }
    })();
    return playPromise;
  };
  const pause = (reason = 'manual') => {
    const wasActive = status === 'playing' || status === 'starting';
    snapshotPosition(); generation++; cancelAudio(); error = undefined;
    if (wasActive) pauseReason = reason;
    status = hasScore ? (tick >= totalTicks ? 'ended' : 'paused') : 'stopped';
    notifyTick(); notify(); return getState();
  };
  const stop = () => {
    generation++; cancelAudio(); limit=null;tick = 0; nextIndex = 0; dropped = limited = recoveredGaps = recoveredSeconds = 0; error = pauseReason = undefined;
    status = 'stopped'; notifyTick(); notify(); return getState();
  };
  const seek = value => {
    const nextTick = validTick(value);
    generation++; cancelAudio(); limit=null;tick = nextTick; nextIndex = lowerBound(tick); error = undefined; pauseReason = 'seek';
    status = hasScore ? (tick >= totalTicks ? 'ended' : 'paused') : 'stopped';
    notifyTick(); notify(); return getState();
  };
  const changeTempo = update => {
    const wasPlaying = status === 'playing';
    snapshotPosition(); generation++; cancelAudio(); update(); error = pauseReason = undefined;
    if (wasPlaying && context.state === 'running') {
      reanchor(); status = 'playing';
      try { ensureGraph(); pump(true); startTimer(); }
      catch (cause) { pauseInterrupted(`Audio playback failed: ${cause?.message || String(cause)}`); }
    } else if (status === 'starting' || wasPlaying) status = hasScore ? 'paused' : 'stopped';
    notifyTick(); notify(); return getState();
  };

  const setBpm = value => {
    pianoFinite(value, 'BPM');
    if (value < MIN_BPM || value > MAX_BPM) throw new RangeError(`BPM must be from ${MIN_BPM} to ${MAX_BPM}.`);
    if (tempoMode === 'manual' && value === manualBpm) return getState();
    return changeTempo(() => { manualBpm = value; tempoMode = 'manual'; rate = 1; });
  };
  const setRate = value => {
    pianoFinite(value, 'Rate');
    if (value < MIN_RATE || value > MAX_RATE) throw new RangeError(`Rate must be from ${MIN_RATE} to ${MAX_RATE}.`);
    if (!tempoMap.length) throw new TypeError('A source tempo map is required to set playback rate.');
    if (tempoMode === 'source' && value === rate) return getState();
    return changeTempo(() => { rate = value; tempoMode = 'source'; });
  };

  const resetAudio = (reason = 'reset') => {
    snapshotPosition(); generation++; cancelAudio(); retireContext();
    nextIndex = lowerBound(tick); error = undefined; pauseReason = reason;
    status = hasScore ? (tick >= totalTicks ? 'ended' : 'paused') : 'stopped';
    notifyTick(); notify(); return getState();
  };
  const setVolume = value => {
    volume = Math.max(0, Math.min(1, pianoFinite(value, 'Volume')));
    if (master?.gain.setTargetAtTime) master.gain.setTargetAtTime(0.5 * volume,context.currentTime,0.012);
    else if (master) master.gain.value = 0.5 * volume;
    return volume;
  };
  return { prepareScore, commitPreparedScore, setScore, play, pause, resetAudio, setVolume, setTone, stop, seek, setBpm, setRate, getState, getDiagnostics, getRollWindow, timeAtTick, tickAtTime };
}
