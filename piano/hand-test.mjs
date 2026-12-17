// Run: node --experimental-default-type=module piano/hand-test.mjs
import {bindRig,rig} from './hand-rig-v2.js';
import {createPairer,sample} from './pairing-v2.js';
function assert(ok,msg){if(!ok)throw Error(msg)}
const compile=createPairer(),notes=[];
const right=[69,71,73,74,76,78,79,81],left=[38,45,50,54,57,54,50,45,38];
function addNote(hand,t,pitch,durationTick){
 notes.push({id:'n'+notes.length,hand,startTick:t*480,pitch,durationTick});
}
for(let r=0;r<3;r++){
 for(const [hand,keys,times] of [['right',right,[.56,.6,.55,.46,.61,.61,.62,.63]],['left',left,[.34,.31,.21,.47,.53,.26,.25,.35,.63]]]){
  keys.forEach((p,i)=>addNote(hand,r*12+i,p,Math.round((times[i]+.085)*480)));
 }
}
const score={notes:notes.slice(),ticksPerQuarter:960};
notes.length=0;
for(let i=0;i<48;i++){
 const t=i%16;
 addNote('left',i,t%2?52:45,269);
 for(const p of t<4?[69]:t<8?[69,81]:t>=12?[67,79]:t%2?[69,81]:[69,72,76,81])addNote('right',i,p,259);
}
const virus={notes:notes.slice(),ticksPerQuarter:960};
const summary=[];
for(const piece of [score,virus]){
 const plan=compile(piece);
 assert(!plan.unmatched.length,'unassigned');
 for(const n of piece.notes.slice().reverse()){
  const hit=t=>sample(plan,t,n.hand).digits.find(d=>d.id===n.id);
  assert(hit(n.startTick)?.pitch===n.pitch,'wrong key');
  assert(hit(n.startTick+n.durationTick-1)?.finger===hit(n.startTick).finger,'moved');
  assert(!hit(n.startTick+n.durationTick),'late release');
 }
 summary.push([piece.notes.length,plan.stats,compile(piece).stats]);
}
const override=[{id:'n3',finger:1,under:true,wrist:5}];
const patched=compile(score,override);
const picked=sample(patched,1440,'right');
assert(picked.digits[0].id==='n3'&&picked.wrist===5&&picked.fold>.8,'override');
assert(patched.stats.solved===1,'local invalidation');
const pattern={hand:'left',pattern:score.notes.filter(n=>n.hand==='left').slice(0,9).map(n=>n.id),fingers:'521313125'};
const trained=compile(score,[pattern]);
for(let r=0;r<3;r++)for(let j=0;j<9;j++){
 const hit=sample(trained,(r*12+j)*480,'left').digits.find(d=>d.touch);
 assert(hit.finger===Number(pattern.fingers[j]),'pattern');
}
assert(trained.stats.solved===1,'repeated pattern solved once');
const chord=sample(compile(virus),3840,'right');
assert(chord.digits.filter(d=>d.touch).length===4,'chord');
const make=rows=>({ticksPerQuarter:960,notes:rows.map(([pitch,startTick,durationTick],i)=>({id:'e'+i,hand:'right',pitch,startTick,durationTick}))});
const held=compile(make([[60,0,2400],[64,100,300],[67,500,300]]));
assert(held.unmatched.length===0&&sample(held,520,'right').digits.filter(d=>d.touch).length===2,'hold');
const impossible=compile(make([60,62,64,65,67,69].map(p=>[p,0,480])));
assert(impossible.unmatched.length===6&&!sample(impossible,0,'right'),'six keys');
const conflict=compile(make([[60,0,1400],[64,960,320]]),[{id:'e0',finger:1},{id:'e1',finger:1}]);
assert(conflict.unmatched.length===2,'occupancy');
const up=compile({...score,notes:score.notes.map(n=>({...n,pitch:n.pitch+12}))});
assert(up.stats.solved===0&&sample(up,0,'right').digits.some(d=>d.pitch===81),'octave');
let rejected=0;
for(const cmd of [[{id:'bad',finger:1}],[{id:'n0',finger:6}],[{id:'n0',under:true,finger:2}],[{id:'n2',wrist:50}]]){
 try{compile(score,cmd)}catch{rejected++}
}
assert(rejected===4,'bad input');
console.log(JSON.stringify({summary,patch:patched.stats,pattern:trained.stats}));
const at=bindRig(rig);
for(const [piece,plan] of [[score,trained],[virus,compile(virus)]]){
 const errors=new Set();let count=0,maxError=0;
 const restored=JSON.parse(JSON.stringify(plan));
 const last=Math.max(...piece.notes.map(n=>n.startTick+n.durationTick));
 for(let t=0;t<last;t+=12)for(const h of ['left','right']){
  const frame=at(restored,t,h,h==='left'?45:69);if(!frame)continue;
  count++;
  for(const d of frame.f.digits)if(d.touch)maxError=Math.max(maxError,d.error);
  for(const id of frame.misses)errors.add(id);
 }
 console.log([count,errors.size,maxError]);
 assert(!errors.size,'unreachable contacts');
}