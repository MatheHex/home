/** Salamander Grand Piano compact sampler. See ATTRIBUTION.txt and LICENSE-CC-BY-3.0.txt. */
export function createSampleInstrument(context, { embedded, manifest = embedded, baseURL = './samples/', prefetchCount = 1, maxDecodedBytes = 96 * 1024 * 1024, fetcher = globalThis.fetch?.bind(globalThis) } = {}) {
  if (!context || !manifest?.samples?.length) throw new TypeError('AudioContext and sample manifest are required');
  const records = [...manifest.samples].sort((a,b)=>a.rootPitch-b.rootPitch);
  const bank = new Map(), live = new Map();
  const windowSize=Number.isSafeInteger(prefetchCount)?Math.max(1,Math.min(5,prefetchCount)):1;
  let transfer;
  let state='idle', error=null, pending=null, disposed=false, bytes=0, inflightBytes=0, peakDecodedBytes=0;
  const fail=(code,message)=>Object.assign(new Error(message),{code});
  function rootFor(pitch) {
    if (!Number.isInteger(pitch) || pitch<21 || pitch>108) throw fail('PITCH_RANGE','Piano pitch must be MIDI 21–108');
    return records.reduce((best,r)=>Math.abs(r.rootPitch-pitch)<Math.abs(best.rootPitch-pitch)?r:best,records[0]);
  }
  function getState() {
    const outside = new Map();
    for(const record of live.values()) if(!bank.has(record.rootPitch)) outside.set(record.rootPitch,record.bytes);
    return {state,error: error ? {code:error.code,message:error.message}:null,loadedRoots:[...bank.keys()],decodedBytes:bytes,liveOutsideBankBytes:[...outside.values()].reduce((a,b)=>a+b,0),activeSources:live.size,inflightCompressedBytes:inflightBytes,peakDecodedBytes,maxDecodedBytes,sampleRate:context.sampleRate};
  }
  function embeddedBytes(data) {
    const binary=atob(data),u8=new Uint8Array(binary.length);
    for(let i=0;i<binary.length;i++)u8[i]=binary.charCodeAt(i);
    return u8.buffer;
  }
  async function readSample(record,signal) {
    if(!fetcher)throw fail('SAMPLE_FETCH_UNAVAILABLE','No sample fetch implementation');
    const response=await fetcher(baseURL+record.file,{signal});
    if(disposed)throw fail('SAMPLE_DISPOSED','Instrument was disposed');
    if(!response.ok)throw fail('SAMPLE_FETCH_FAILED','Sample '+record.note+' returned HTTP '+response.status);
    return response.arrayBuffer();
  }
  async function load(pitches) {
    const roots=[...new Set(pitches.map(p=>rootFor(p).rootPitch))];
    const missing=roots.filter(p=>!bank.has(p));
    // decodeAudioData resamples to the context rate. Padding allowance covers MP3 implementations.
    const estimate=bytes+missing.reduce((n,p)=>n+Math.ceil((records.find(r=>r.rootPitch===p).duration+0.15)*context.sampleRate)*4,0);
    if(estimate>maxDecodedBytes) throw fail('SAMPLE_MEMORY_BUDGET','Requested sample bank exceeds decoded PCM budget');
    const added=[],queue=[],request=new AbortController();
    transfer=request;
    // Limit the number of compressed files in memory. Only one decoder runs at
    // a time, so the existing PCM budget and all-or-nothing rollback still apply.
    let next=0;
    const fill=()=>{
      while(queue.length<windowSize&&next<missing.length&&!request.signal.aborted){
        const pitch=missing[next++];
        const record=records.find(r=>r.rootPitch===pitch);
        if(record.data){queue.push(null);continue;}
        // Settle rejections immediately even if an earlier decode is still busy.
        queue.push(readSample(record,request.signal).then(array=>{
          if(!request.signal.aborted)inflightBytes+=array.byteLength;
          return {array};
        },cause=>({cause})));
      }
    };
    try {
      fill();
      for(const pitch of missing) {
        if(disposed) throw fail('SAMPLE_DISPOSED','Instrument was disposed');
        const record=records.find(r=>r.rootPitch===pitch);
        const ticket=queue.shift();
        const result=ticket?await ticket:{array:embeddedBytes(record.data)};
        if(!ticket)inflightBytes+=result.array.byteLength;
        if(disposed)throw fail('SAMPLE_DISPOSED','Instrument was disposed');
        if('cause' in result)throw result.cause;
        const {array}=result,compressedSize=array.byteLength;
        let buffer;
        try { buffer=await context.decodeAudioData(array); }
        catch(cause) {throw fail('SAMPLE_DECODE_FAILED',`Cannot decode piano sample ${record.note}: ${cause.message||cause}`);}
        inflightBytes-=compressedSize;
        if(disposed) throw fail('SAMPLE_DISPOSED','Instrument was disposed');
        const size=buffer.length*buffer.numberOfChannels*4;
        peakDecodedBytes=Math.max(peakDecodedBytes,bytes+size);
        if(bytes+size>maxDecodedBytes) throw fail('SAMPLE_MEMORY_BUDGET','Decoded sample bank exceeds PCM budget');
        bank.set(pitch,{buffer,bytes:size});bytes+=size;added.push(pitch);fill();
      }
    } catch(e) {
      for(const pitch of added){const cached=bank.get(pitch);if(cached){bytes-=cached.bytes;bank.delete(pitch);}}
      request.abort();throw e;
    } finally {
      queue.length=0;transfer=undefined;inflightBytes=0;
    }
  }
  async function preload(pitches = records.map(r=>r.rootPitch)) {
    if(disposed)throw fail('SAMPLE_DISPOSED','Instrument was disposed');
    // Queue ownership begins at the call, before awaiting an earlier request.
    // Keep caller mutation from changing which roots this request prepares.
    const requested=[...pitches];
    // Concurrent requests are serialized; a later request still loads its own requested roots.
    if(pending){try{await pending;}catch{} return preload(requested);}
    state='loading';error=null;
    pending=load(requested);
    try{await pending;if(disposed)throw fail('SAMPLE_DISPOSED','Instrument was disposed');state='ready';return getState();}
    catch(e){error=e.code?e:fail('SAMPLE_LOAD_FAILED',e.message||String(e));state=disposed?'disposed':'error';throw error;}
    finally{pending=null;}
  }
  function releaseSource(source) {
    const record=live.get(source);if(!record)return;
    live.delete(source);try{source.removeEventListener?.('ended',record.ended);}catch{}
  }
  function createSource(pitch, {velocity=manifest.defaultVelocity||80}={}) {
    if(disposed)throw fail('SAMPLE_DISPOSED','Instrument was disposed');
    const record=rootFor(pitch),cached=bank.get(record.rootPitch);
    if(!cached)throw fail('SAMPLE_NOT_READY',`Preload pitch ${pitch} before scheduling audio`);
    const source=context.createBufferSource(),playbackRate=2**((pitch-record.rootPitch)/12);
    source.buffer=cached.buffer;source.playbackRate.value=playbackRate;
    const ended=()=>releaseSource(source);
    live.set(source,{rootPitch:record.rootPitch,bytes:cached.bytes,ended});
    source.addEventListener('ended',ended,{once:true});
    // One recorded velocity layer: amplitude only, not invented timbral velocity layers.
    const gain=(manifest.globalGain??1)*Math.max(0,Math.min(127,Number.isFinite(velocity)?velocity:80))/80;
    return {source,playbackRate,duration:cached.buffer.duration/playbackRate,rootPitch:record.rootPitch,gain};
  }
  function dispose() {
    disposed=true;state='disposed';transfer?.abort();
    for(const source of [...live.keys()]){try{source.stop();}catch{}try{source.disconnect();}catch{}releaseSource(source);}
    bank.clear();bytes=0;
  }
  return {preload,createSource,releaseSource,getState,dispose,rootFor: pitch=>rootFor(pitch).rootPitch};
}
