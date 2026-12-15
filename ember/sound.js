(() => {
  'use strict';
  let ctx, volume, hearth, hiss, sleep;
  let enabled = false, paused = false, inFire = false;
  const random = Math.random;
  const audible = () => enabled && !paused && !document.hidden;
  const fireLevel = () => inFire ? .44 : .19;

  function init() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return false;
    ctx = new Audio();
    volume = ctx.createGain();
    volume.gain.value = 0;
    volume.connect(ctx.destination);

    // Bake a stereo fire loop so idle coals need no timers or frame callbacks.
    const rate = ctx.sampleRate, bed = ctx.createBuffer(2, 9 * rate, rate);
    for (let channel = 0; channel < 2; channel++) {
      const samples = bed.getChannelData(channel);
      let rumble = 0, air = 0, spark = 0, fall = 0;
      for (let i = 0; i < samples.length; i++) {
        const n = random() * 2 - 1;
        rumble += (n - rumble) * 1150 / rate;
        air += (n - air) * 4800 / rate;
        if (random() < 5 / rate) {
          spark = .1 + random() ** 3 * .54;
          fall = Math.exp(-(70 + random() * 280) / rate);
        }
        const edge = Math.min(1, i / 900, (samples.length - i - 1) / 900);
        samples[i] = (.76 * rumble + .12 * air + (n + air) * spark * .53) * edge;
        spark *= fall;
      }
    }
    hearth = ctx.createGain();
    hearth.gain.value = fireLevel();
    const loop = ctx.createBufferSource();
    loop.buffer = bed;
    loop.loop = true;
    loop.connect(hearth);
    hearth.connect(volume);
    loop.start();
    hiss = ctx.createBuffer(1, rate, rate);
    const data = hiss.getChannelData(0);
    for (let i = 0; i < rate; i++) data[i] = random() * 2 - 1;
    return true;
  }

  function sync() {
    clearTimeout(sleep);
    if (!ctx || ctx.state === 'closed') return;
    const live = audible();
    if (live && ctx.state !== 'running') ctx.resume().catch(() => {});
    volume.gain.setTargetAtTime(live ? .78 : 0, ctx.currentTime, .012);
    if (!live) sleep = setTimeout(() => {
      if (!audible() && ctx.state === 'running') ctx.suspend().catch(() => {});
    }, 900);
  }

  // One-shot voices share an attack and a soft exponential release.
  function voice(t, from, to, peak, duration, noise = false, attack = .003) {
    const source = noise ? ctx.createBufferSource() : ctx.createOscillator();
    const tone = noise ? ctx.createBiquadFilter() : source;
    if (noise) {
      source.buffer = hiss;
      tone.type = 'bandpass';
      tone.Q.value = .75;
      source.connect(tone);
    }
    tone.frequency.setValueAtTime(from, t);
    tone.frequency.exponentialRampToValueAtTime(to, t + duration);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(peak, t + attack);
    env.gain.exponentialRampToValueAtTime(.00005, t + duration);
    tone.connect(env);
    env.connect(volume);
    if (noise) source.start(t, random() * .35);
    else source.start(t);
    source.stop(t + duration + .005);
  }

  document.addEventListener('visibilitychange', sync);
  window.SmithSound = {
    toggle(on) {
      try {
        enabled = Boolean(on) && (!!ctx || init());
        sync();
      } catch {
        enabled = false;
      }
      return enabled;
    },
    pause(value) {
      paused = Boolean(value);
      sync();
    },
    move(value) {
      if (inFire === Boolean(value)) return;
      inFire = Boolean(value);
      if (!ctx) return;
      const t = ctx.currentTime;
      hearth.gain.setTargetAtTime(fireLevel(), t, .18);
      if (audible()) voice(t, inFire ? 330 : 1250, inFire ? 1450 : 250, .34, .52, true, .11);
    },
    hit(strength, cracked) {
      if (!audible()) return;
      if (ctx.state !== 'running') sync();
      const s = Math.max(0, Math.min(1, Number(strength) || 0));
      const t = ctx.currentTime, k = .38 + .62 * s;
      if (s===1) {
        voice(t,138,34,.54,.29);
        voice(t,520,110,.49,.2,true);
        voice(t+.06,850,2200,.13,.32,true,.09);
        voice(t+.18,282,148,.09,.13);
        return
      }
      const f = (650 - s * 155) * (.985 + random() * .03);
      voice(t, 185, 63, .34 * k, .17);
      voice(t, 2350, 420, .31 * k, .095, true, .001);
      voice(t, f, f, .13 * k, .59);
      voice(t, f * 1.53, f * 1.53, .078 * k, .45);
      voice(t, f * 2.72, f * 2.72, .055 * k, .29);
      voice(t, f * 4.16, f * 4.16, .029 * k, .16);
      if (cracked) [2637, 1976, 1568].forEach((p, i) => {
        voice(t + .045 + i * .045, p, p * .99, .042 * k, .26);
      });
    }
  };
})();
