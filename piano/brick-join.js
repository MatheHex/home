// Temporary ranges only point into an existing hand track. They are never
// passed to the editor, to the score analyser or to the backup writer.
export function chain(order){
  if(order.length===1)return order[0];
  if(!order.length)return null;
  const parts=[...order].sort((a,b)=>a.index-b.index);
  const first=parts[0],last=parts.at(-1);
  if(parts.some((b,i)=>b.hand!==first.hand||i&&
    (b.index!==parts[i-1].index+1||b.start!==parts[i-1].end)))return null;
  return {
    hand:first.hand,index:first.index,start:first.start,end:last.end,
    parts,order,notes:parts.flatMap(b=>b.notes)
  };
}

export function addNeighbor(current,b){
  if(!current||!b||b.hand!==current.hand)return null;
  const list=current.parts||[current];
  if(b.index!==list[0].index-1&&b.index!==list.at(-1).index+1)return null;
  return chain([...(current.order||list),b]);
}

export function restoreChain(list,start,end,order){
  if(!list||!order?.length)return null;
  const byStart=new Map(list.map(b=>[b.start,b]));
  const items=order.map(t=>byStart.get(t));
  if(items.some(b=>!b))return null;
  const full=chain(items);
  return full&&full.start===start&&full.end===end?full:null;
}

// A scroll, second pointer, change of selection or lost capture invalidates
// this press. A recognised hold consumes the release, including a late click.
export function holdControl(onHold){
  let active=null;
  function cancel(){
    if(active)clearTimeout(active.timer);
    active=null;
  }
  function begin(e,element,block){
    cancel();
    if(!block||!e.isPrimary||e.button!==0)return;
    const p=active={id:e.pointerId,x:e.clientX,y:e.clientY,element,block,
      left:element.scrollLeft,top:element.scrollTop};
    p.timer=setTimeout(()=>{
      if(active!==p)return;
      const stable=Math.abs(element.scrollLeft-p.left)<3&&Math.abs(element.scrollTop-p.top)<3;
      cancel();
      if(stable&&element.isConnected)onHold(block,element);
    },430);
  }
  function move(e){
    if(active&&(e.pointerId!==active.id||Math.hypot(e.clientX-active.x,e.clientY-active.y)>6))cancel();
  }
  return {begin,move,cancel};
}

// Load the short, non-musical UI sound once. Resume Web Audio during a user
// gesture so the timer itself never has to request playback permission.
export function snapSound(volume){
  let ctx,bytes,decoded,pending=0,deferred=false;
  function preload(){
    if(!bytes)bytes=fetch(new URL('./brick-snap.wav?v=1',import.meta.url))
      .then(r=>{if(!r.ok)throw Error('cue');return r.arrayBuffer()})
      .catch(()=>{bytes=null;return null});
    return bytes;
  }
  function arm(){
    if(volume()<=0)return;
    try{
      if(!ctx||ctx.state==='closed'){
        const Context=window.AudioContext||window.webkitAudioContext;
        if(!Context)return;
        ctx=new Context({latencyHint:'interactive'});decoded=null;
      }
      if(ctx.state!=='running')ctx.resume().catch(()=>{});
      if(!decoded){
        const context=ctx;
        decoded=preload().then(buffer=>buffer?context.decodeAudioData(buffer.slice(0)):null)
          .catch(()=>null).then(wave=>{
            if(!wave&&ctx===context)decoded=null;
            return wave;
          });
      }
    }catch{/* A muted or restricted browser still shows the join. */}
  }
  // iOS may grant audio activation only on release of the first touch.
  function discard(){deferred=false;pending++}
  function unlock(){
    if(!deferred)return;
    deferred=false;
    const id=pending;
    if(ctx)ctx.resume().then(()=>{if(id===pending)play(true)}).catch(()=>{});
  }
  async function play(retried=false){
    if(!retried&&ctx&&ctx.state!=='running'&&volume()>0){
      deferred=true;return;
    }
    const id=++pending,now=performance.now();
    try{
      const wave=await decoded;
      if(!wave||id!==pending||performance.now()-now>180||ctx?.state!=='running'||volume()<=0)return;
      const sample=ctx.createBufferSource(),gain=ctx.createGain();
      gain.gain.value=volume()*.65;sample.buffer=wave;
      sample.connect(gain);gain.connect(ctx.destination);
      sample.onended=()=>{sample.disconnect();gain.disconnect()};
      sample.start();
    }catch{/* An audio interruption must not undo an accepted selection. */}
  }
  function release(){
    discard();
    if(ctx){ctx.close().catch(()=>{});ctx=null;decoded=null}
  }
  return {arm,preload,play,release,unlock,discard};
}
