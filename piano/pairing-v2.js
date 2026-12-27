// pairing.mjs — input: validated pianoroll notes, absolute score ticks.
// Only the compiled tracks and the renderer need to be shipped to a player.
export const version='roll-hands/2';
const check=(ok,msg)=>{if(!ok)throw new Error(msg)};
const sides=['left','right'];
const white=[0,.5,1,1.5,2,3,3.5,4,4.5,5,5.5,6];
export const key=p=>23.5*(7*Math.floor(p/12)+white[(p%12+12)%12]);
const black=p=>!Number.isInteger(white[(p%12+12)%12]);
const offsets=[0,-49,-26,-4,17,41];
const sign=h=>h==='right'?1:-1;
const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
function upper(arr,t,field){
 let a=0,b=arr.length;
 while(a<b){const m=(a+b)>>>1;if(arr[m][field]<=t)a=m+1;else b=m}
 return a;
}
function normalize(score,cmds){
 const seen=new Set(), byId=new Map(), tpq=score.ticksPerQuarter;
 check(Number.isSafeInteger(tpq)&&tpq>0,'ticksPerQuarter');
 const rows=score.notes.map(n=>{
  const {id,pitch,startTick:t,durationTick:duration}=n;
  check(typeof id==='string'&&id&&!byId.has(id),'duplicate or missing id '+id);
  check(Number.isInteger(pitch)&&pitch>=21&&pitch<=108,'pitch '+id);
  check(Number.isSafeInteger(t)&&t>=0&&Number.isSafeInteger(duration)&&duration>0&&Number.isSafeInteger(t+duration),'ticks '+id);
  const r={id,pitch,t,end:t+duration,hand:n.hand,finger:0,wrist:0,under:false};
  byId.set(id,r);return r;
 });
 const expanded=new Map();
 for(const c of cmds){
  if(!c?.pattern)continue;
  check(Object.keys(c).every(k=>['pattern','hand','fingers'].includes(k))&&sides.includes(c.hand),'pattern syntax');
  check(Array.isArray(c.pattern)&&c.pattern.length>0&&typeof c.fingers==='string'&&c.fingers.length===c.pattern.length&&/^[1-5]+$/.test(c.fingers),'pattern size');
  const side=rows.filter(n=>n.hand===c.hand).sort((a,b)=>a.t-b.t||a.pitch-b.pitch);
  const anchor=c.pattern.map(id=>byId.get(id));
  check(anchor.every(n=>n&&n.hand===c.hand),'pattern id');
  const signature=(n,a)=>[n.pitch-a.pitch,n.t-a.t,n.end-n.t,black(n.pitch)].join('/');
  const shape=anchor.map(n=>signature(n,anchor[0]));
  let found=false;
  for(let i=0;i+shape.length<=side.length;i++){
   if((side[i].pitch-anchor[0].pitch)%12!==0)continue;
   if(!shape.every((v,j)=>signature(side[i+j],side[i])===v))continue;
   if(anchor.every((n,j)=>side[i+j]===n))found=true;
   for(let j=0;j<shape.length;j++){
    const id=side[i+j].id;
    check(!expanded.has(id),'overlapping patterns');
    expanded.set(id,Number(c.fingers[j]));
   }
   i+=shape.length-1;
  }
  check(found,'pattern must follow score order');
 }
 for(const [id,finger] of expanded)byId.get(id).finger=finger;
 for(const c of cmds.filter(x=>!x?.pattern)){
  check(c&&typeof c==='object'&&Object.keys(c).every(k=>['id','hand','finger','wrist','under'].includes(k)),'invalid command');
  check(byId.has(c.id)&&!seen.has(c.id),'unknown or repeated command '+c.id);
  seen.add(c.id);
  const r=byId.get(c.id);
  if('finger' in c){check(Number.isInteger(c.finger)&&c.finger>=1&&c.finger<=5,'finger '+c.id);r.finger=c.finger}
  if('hand' in c){check(sides.includes(c.hand),'hand '+c.id);r.hand=c.hand}
  if('under' in c){
   check(c.under===true&&(!('finger' in c)||r.finger===1),'thumb '+c.id);
   r.under=true;r.finger=1;
  }
  if('wrist' in c){check(Number.isFinite(c.wrist)&&Math.abs(c.wrist)<=12,'wrist '+c.id);r.wrist=c.wrist}
 }
 rows.sort((a,b)=>a.t-b.t||a.pitch-b.pitch||a.id.localeCompare(b.id));
 // Different written voices may sustain a note across another attack of
 // the same physical key. Only the finger must yield to the new attack.
 // These are detached planning rows. The score, roll and pedal stay intact.
 const lastKey=new Map();
 for(const r of rows){
  const prior=lastKey.get(r.pitch);
  if(prior&&prior.t<r.t&&prior.end>r.t)prior.end=r.t;
  lastKey.set(r.pitch,r);
 }
 return rows;
}
// Split only at rests or boundaries with no tied-over fingers.
function phrases(rows,q){
 const out=[];let group=[],end=-1;
 for(const r of rows){
  if(group.length&&r.t>=end&&(r.t-end>=q/2||r.t-group[0].t>=8*q)){
   out.push(group);group=[];
  }
  group.push(r);end=Math.max(end,r.end);
 }
 if(group.length)out.push(group);
 return out;
}
function candidates(group,held,h){
 const d=sign(h),out=[];
 const all=[...held,...group].sort((a,b)=>d*(a.pitch-b.pitch));
 if(all.length>5||Math.abs(key(all[0].pitch)-key(all.at(-1).pitch))>200)return out;
 function visit(i,prev,assigned){
  if(i===all.length){
   const targets=assigned.map(n=>key(n.pitch)-d*offsets[n.finger]);
   const center=targets.reduce((x,y)=>x+y,0)/targets.length;
   const span=Math.abs(key(all.at(-1).pitch)-key(all[0].pitch));
   const spread=assigned.at(-1).finger-assigned[0].finger;
   if(span>=158&&spread!==4)return;
   for(let k=1;k<assigned.length;k++){
    const a=assigned[k-1],b=assigned[k];
    const limit=(a.finger===1?99:64)+(b.finger-a.finger-1)*35;
    if(Math.abs(key(a.pitch)-key(b.pitch))>limit)return;
   }
   let cost=0;
   for(let k=0;k<assigned.length;k++){
    const n=assigned[k];
    cost+=((targets[k]-center)/32)**2+(black(n.pitch)&&n.finger===1 ? .75 : 0);
    if(k&&n.pitch===assigned[k-1].pitch)return;
   }
   out.push({assigned,center,cost});return;
  }
  const n=all[i];
  for(let f=prev+1;f<=5-(all.length-i-1);f++){
   if(!n.finger||n.finger===f)visit(i+1,f,[...assigned,{...n,finger:f}]);
  }
 }
 visit(0,0,[]);return out;
}
function solvePhrase(notes,h,q){
 const d=sign(h);
 let states=[{cost:0,held:[],back:null}];
 for(let i=0;i<notes.length;){
  let j=i+1;while(j<notes.length&&notes[j].t===notes[i].t)j++;
  const group=notes.slice(i,j),t=group[0].t,options=new Map(),best=new Map();
  for(const s of states){
   const held=s.held.filter(x=>x.end>t);
   const k=held.map(n=>n.finger).join('');
   if(!options.has(k))options.set(k,candidates(group,held,h));
   for(const candidate of options.get(k)){
    const {assigned,center}=candidate;
    const hit=assigned.filter(n=>n.t===t);
    const wrist=hit.reduce((v,n)=>v+n.wrist,0);
    check(hit.filter(n=>n.wrist).length<=1,'multiple wrist cues at '+t);
    let cost=s.cost+candidate.cost,under=false;
    if(s.back){
     const dt=Math.min(2,Math.max(.25,(t-s.t)/q));
     cost+=((center-s.center)/(32+32*dt))**2;
     if(hit.length===1&&s.hit.length===1){
      const now=hit[0],old=s.hit[0],dx=d*(now.pitch-old.pitch),df=now.finger-old.finger;
      under=dx>0&&dx<=7&&now.finger===1&&old.finger>1;
      if(dx&&dx*df<=0&&Math.abs(dx)<=7){
       cost+=under||dx<0&&old.finger===1&&df>0?1.45:6;
      }
      if(!dx&&df)cost+=.6;
     }
    }
    if(hit.some(n=>n.under))under=true;
    const x=assigned.map(n=>key(n.pitch));
    const state={cost,center,t,hit,held:assigned,under,wrist,back:s,span:Math.max(...x)-Math.min(...x),end:Math.min(...hit.map(n=>n.end))};
    const signature=assigned.map(n=>n.finger).join('');
    if(!best.has(signature)||best.get(signature).cost>cost)best.set(signature,state);
   }
  }
  if(!best.size)return null;
  states=[...best.values()].sort((a,b)=>a.cost-b.cost);
  i=j;
 }
 const frames=[];
 for(let s=states[0];s.back;s=s.back){
  frames.push({t:s.t,center:s.center,span:s.span,end:s.end,under:s.under,wrist:s.wrist,
    attacks:s.hit.map(n=>[n.idx,n.finger])});
 }
 return frames.reverse();
}
function fromPreset(rows,h){
 const frames=[];let held=[];
 for(let i=0;i<rows.length;){
  const t=rows[i].t;
  held=held.filter(n=>n.end>t);
  const hit=[];
  while(i<rows.length&&rows[i].t===t)hit.push(rows[i++]);
  held.push(...hit);
  const x=held.map(n=>key(n.pitch));
  frames.push({t,center:held.reduce((v,n)=>v+key(n.pitch)-sign(h)*offsets[n.finger],0)/held.length,
   span:Math.max(...x)-Math.min(...x),end:Math.min(...hit.map(n=>n.end)),wrist:0,
   under:hit.some(n=>n.under),attacks:hit.map(n=>[n.idx,n.finger])});
 }
 return frames;
}
// A chord may exceed a single hand's reach. Keep all notes whose holds
// overlap together, then optimise each playable run across the free releases.
// Keep every finger held until its release or the next strike on that key.
function salvage(notes,h,q){
 const frames=[],gaps=[];
 let run=[];
 const flush=()=>{
  if(!run.length)return;
  for(const frame of solvePhrase(run,h,q))frames.push(frame);
  run=[];
 };
 for(let i=0;i<notes.length;){
  let end=notes[i].end,j=i+1;
  while(j<notes.length&&notes[j].t<end){end=Math.max(end,notes[j].end);j++}
  const block=notes.slice(i,j);
  if(solvePhrase(block,h,q)){
   for(const n of block)run.push(n);
  }else{
   flush();
   gaps.push({t:block[0].t,end,first:i,last:j});
  }
  i=j;
 }
 flush();
 return {frames,gaps};
}
export function encodePlan(score,plan){
 const ids=new Map();
 for(const h of sides)for(const lane of plan.tracks[h].lanes)for(const n of lane)ids.set(n.id,n.under?'u':String(n.finger));
 return score.notes.map(n=>ids.get(n.id)||'0').join('');
}
export function createPairer(capacity=256){
 check(Number.isInteger(capacity)&&capacity>=1&&capacity<=4096,'cache capacity');
 const cache=new Map();
 return function compile(score,commands=[],preset=null){
  const q=score.ticksPerQuarter,rows=normalize(score,commands);
  if(preset)check(preset.length===rows.length&&/^[0-5u]+$/.test(preset),'preset mismatch');
  const indexed=new Map(score.notes.map((n,i)=>[n.id,i]));
  const unmatched=rows.filter(n=>!sides.includes(n.hand)).map(n=>n.id);
  const stats={hits:0,solved:0,precomputed:0},tracks={};
  for(const h of sides){
   const frames=[],lanes=Array.from({length:5},()=>[]),gaps=[];
   for(const group of phrases(rows.filter(n=>n.hand===h),q)){
    const start=group[0].t,base=12*Math.floor(group[0].pitch/12);
    const fixed=preset&&!commands.some(c=>c.hand&&!c.pattern)&&group.every(n=>!n.finger&&!n.under&&!n.wrist&&score.notes[indexed.get(n.id)]?.hand===n.hand);
    const normalized=group.map((n,idx)=>({idx,t:n.t-start,end:n.end-start,
      pitch:n.pitch-base+48,finger:n.finger,wrist:n.wrist,under:n.under}));
    if(fixed)for(const n of normalized){
     const value=preset[indexed.get(group[n.idx].id)];
     n.finger=value==='u'?1:Number(value);
     n.under=value==='u';
    }
    const k=JSON.stringify([version,h,q,!!fixed,normalized]);
    let template;
    if(cache.has(k)){stats.hits++;template=cache.get(k);cache.delete(k)}
    else{
     let sequence;
     if(fixed&&normalized.every(n=>n.finger)){
      stats.precomputed++;
      sequence=fromPreset(normalized,h);
     }else{
      stats.solved++;
      sequence=solvePhrase(normalized,h,q);
     }
     template=sequence?{frames:sequence,gaps:[]}:salvage(normalized,h,q);
    }
    cache.set(k,template);
    if(cache.size>capacity)cache.delete(cache.keys().next().value);
    for(const gap of template.gaps){
     for(let i=gap.first;i<gap.last;i++)unmatched.push(group[i].id);
     gaps.push({t:start+gap.t,end:start+gap.end});
    }
    for(const frame of template.frames){
     frames.push({t:start+frame.t,end:start+frame.end,span:frame.span,center:frame.center+key(base)-key(48),
       under:frame.under,wrist:frame.wrist});
     for(const [idx,finger] of frame.attacks){
      const n=group[idx];
      lanes[finger-1].push({...n,finger,under:frame.under&&finger===1});
     }
    }
   }
   tracks[h]={frames,lanes,gaps,folds:frames.filter(f=>f.under)};
  }
  return {version,q,tracks,unmatched,stats};
 };
}
export function sample(plan,t,h){
 check(plan.version===version&&sides.includes(h)&&Number.isFinite(t),'bad sample');
 const {frames,lanes,gaps,folds}=plan.tracks[h],q=plan.q;
 const gap=gaps[upper(gaps,t,'t')-1];
 if(!frames.length||gap&&gap.end>t)return null;
 const i=upper(frames,t,'t');
 const a=frames[Math.max(i-1,0)],b=frames[Math.min(i,frames.length-1)];
 // Start a longer lateral transfer earlier. Keep time for the fingers to
 // settle on the previous chord and avoid a slow drift through long rests.
 const jump=ease((Math.abs(b.center-a.center)-34)/110);
 const move=Math.max(b.t-q*(.58+.58*jump),Math.min(a.end,a.t+(b.t-a.t)*(.47-.23*jump)));
 const blend=a===b?0:ease((t-move)/(b.t-move));
 const mix=(x,y)=>x+(y-x)*blend;
 const center=mix(a.center,b.center),wrist=mix(a.wrist,b.wrist);
 let fold=0;
 const fi=upper(folds,t,'t');
 for(let k=Math.max(fi-1,0);k<Math.min(fi+1,folds.length);k++){
  const f=folds[k],u=(t-f.t)/q;
  if(f.under)fold=Math.max(fold,ease((u+.8)/.72)*(1-ease((u+.08)/.76)));
 }
 const digits=lanes.map((lane,j)=>{
  const index=upper(lane,t,'t'),prev=lane[index-1],next=lane[index];
  const held=prev&&t<prev.end;
  const target=next;
  const x=center+sign(h)*offsets[j+1];
  const rest=[x,[15,36,44,36,22][j],24];
  const point=n=>[key(n.pitch),black(n.pitch)?61:[14,35,40,34,16][j],black(n.pitch)?12:0];
  if(held){
   const ramp=Math.min(q*.07,(prev.end-prev.t)/3);
   const pressure=ease((t-prev.t)/ramp)*ease((prev.end-t)/ramp);
   return {...prev,touch:1,pressure,point:point(prev)};
  }
  const span=prev&&next?next.t-prev.end:Infinity;
  const leave=prev?1-ease((t-prev.end)/Math.min(span,q*.32)):0;
  const prep=target?ease(1-(target.t-t)/Math.min(span,q*(target.under ? .72 : .38))):0;
  const p=prev?point(prev):rest,r=next?point(next):rest;
  const w=leave+prep;
  const pos=rest.map((v,k)=>(v*Math.max(0,1-w)+leave*p[k]+prep*r[k])/Math.max(1,w));
  // A repeated key only needs to clear the keytop, while leaps need an
  // arc above the black keys. Cap the lift for short finger transfers.
  const lift=3+6*Math.max(ease(span/(q*.72)),ease(Math.abs(p[0]-r[0])/95));
  pos[2]+=lift*4*w*(1-w);
  if(prev&&next&&span<q*.36){
   const u=ease((t-prev.end)/span);
   pos[2]+=lift*4*u*(1-u);
  }
  return {id:null,finger:j+1,touch:0,point:pos,restX:x,restY:rest[1],restWeight:Math.max(0,1-w)};
 });
 return {h,center,wrist,fold,span:mix(a.span,b.span),digits};
}
