// node --experimental-default-type=module piano/hand-skin-test.mjs
import {decode,palette} from './hand-skin-v3.js';
import {bindRig,rig} from './hand-rig-v2.js';
import {createPairer} from './pairing-v2.js';
function assert(ok,msg){if(!ok)throw Error(msg)}
const {pos,normals,ids,wt,material,ix}=decode();
const count=pos.length/3;
assert(pos.every(Number.isFinite)&&normals.every(Number.isFinite),'mesh');
assert(ix.length%3===0&&ix.every(n=>n<count),'indices');
assert(ids.every(n=>n>=0&&n<17)&&wt.every(w=>w>=0&&w<=1),'weights');
for(let i=0;i<count;i++){
 assert(Math.abs(wt.slice(i*4,i*4+4).reduce((a,b)=>a+b)-1)<1e-6,'weight sum');
}
const notes=[];
for(const [hand,keys] of [['left',[38,45,50,54,57,54,50,45,38]],['right',[69,71,73,74,76,78,79,81]]]){
 keys.forEach((pitch,i)=>notes.push({hand,pitch,startTick:i*480,id:'n'+notes.length,durationTick:295}));
}
for(const pitch of [69,72,76,81])notes.push({hand:'right',pitch,startTick:5760,id:'n'+notes.length,durationTick:320});
const plan=createPairer()({notes,ticksPerQuarter:960},[{id:'n12',finger:1,under:true}]);
assert(!plan.unmatched.length,'unmatched samples');
const at=bindRig(rig);let frames=0;
for(let t=0;t<=6080;t+=12)for(const hand of ['left','right']){
 const frame=at(plan,t,hand,21);if(!frame)continue;
 const b=palette(frame);
 assert(b.length===272&&b.every(Number.isFinite),'palette');
 for(let i=0;i<17;i++){
  for(let j=0;j<3;j++)assert(Math.abs(1-Math.hypot(...b.slice(16*i+4*j,16*i+4*j+3)))<1e-5,'bone scale');
 }
 frames++;
}
assert(frames>500,'frame count');
console.log(JSON.stringify({vertices:count,faces:ix.length/3,frames}));
