import {key,sample} from './pairing-v2.js';
const easeLocal=x=>Math.max(0,Math.min(1,x));
const rad=Math.PI/180;
const add=(a,b)=>a.map((n,i)=>n+b[i]),sub=(a,b)=>a.map((n,i)=>n-b[i]),mul=(a,k)=>a.map(n=>n*k),length=a=>Math.hypot(...a),dot=(a,b)=>a.reduce((v,n,i)=>v+n*b[i],0),unit=a=>mul(a,1/(length(a)||1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const origins=[[-25,29,-16],[-30,80,4],[-8,85,5],[13,79,3],[32,69,-1]],bones=[[42,31,23],[41,24,19],[44,27,20],[42,25,19],[34,20,17]],radii=[9,7.75,7.95,7.55,6.85];
function palm(s,t){
 const [,c,y,z,yaw,roll,pitch]=s.poses[0];
 const a=yaw*rad,b=roll*rad,p=pitch*rad;
 const right=[Math.cos(a)*Math.cos(b),Math.sin(a)*Math.cos(b),Math.sin(b)];
 const forward=add(mul([-Math.sin(a),Math.cos(a),0],Math.cos(p)),mul(cross(right,[-Math.sin(a),Math.cos(a),0]),Math.sin(p)));
 const up=cross(right,forward),w=[c-forward[0]*80,y,z];
 const local=(x,y,z)=>add(w,add(mul(right,x*s.hand),add(mul(forward,y),mul(up,z))));
 return {w,right,forward,up,local,yaw,roll,pitch,arm:unit([-.08*s.hand,1,.035+(z-51)/205])};
}
function solve(root,goal,pole,lens,ratio){
 const d=sub(goal,root),dist=length(d),axis=unit(d),side=unit(sub(pole,mul(axis,dot(axis,pole))));
 const [a,b,c]=lens;
 let lo=.015,hi=1.77;
 for(let j=0;j<17;j++){
   const m=(hi+lo)*.5;
   let q=a*a+b*b+c*c+2*(a*b*Math.cos(m)+b*c*Math.cos(m*ratio)+a*c*Math.cos(m*(1+ratio)));
   if(q>dist*dist)lo=m;else hi=m;
 }
 const bend=(hi+lo)*.5,k=bend*(1+ratio);
 const angle=Math.atan2(b*Math.sin(bend)+c*Math.sin(k),a+b*Math.cos(bend)+c*Math.cos(k));
 const joints=[root];
 for(const [i,r] of [angle,angle-bend,angle-k].entries()){
   const v=add(mul(axis,Math.cos(r)),mul(side,Math.sin(r)));
   joints.push(add(joints[i],mul(v,lens[i])));
 }
 return {joints,bend:bend/rad,error:length(sub(joints[3],goal))};
}
export const rig={add,mul,palm,solve,origins,bones,radii,keyX:key};
// bind-rig.mjs — dependency injection keeps the compiler usable without WebGL.

export function bindRig(rig){
 const {palm,origins,bones,radii,solve,add,mul,keyX}=rig;
 return function at(plan,t,h,base=60){
  const pose=sample(plan,t,h);
  if(!pose)return null;
  const hand=h==='right'?1:-1,{fold,digits}=pose;
  const off=keyX(base);
  const center=pose.center-off;
  const open=Math.min(1,pose.span/164.5);
  // Anticipate black keys. Keep the wrist inside the reachable interval of
  // the loaded fingers, without changing bone length or moving a key.
  const reach=Math.max(0,...digits.map((d,j)=>easeLocal((d.point[1]-42)/19)*[32,17,13,17,29][j]));
  const row=[center+hand*4*open,-87+12*open+reach,49-6*open+pose.wrist+fold*5,
    hand*fold*2,hand*fold*4,1-fold*2];
  const s={hand,keys:[base],x:[0,0,0,0,center],poses:[[-1,...row],[1,...row]]};
  const provisional=palm(s,0);
  let lo=-Infinity,hi=Infinity;
  for(const [j,d] of digits.entries()){
   if(!d.touch)continue;
   const root=provisional.local(...origins[j]),[x,y,z]=d.point;
   const radius=bones[j].reduce((x,y)=>x+y,0)-.2;
   const limit=Math.sqrt(Math.max(0,radius**2-(root[1]-y)**2-(root[2]-z-radii[j]+9.6*(1-y/200))**2));
   lo=Math.max(lo,x-off-root[0]-limit);hi=Math.min(hi,x-off-root[0]+limit);
  }
  row[0]+=lo>hi?(lo+hi)/2:Math.min(hi,Math.max(lo,0));
  const f=palm(s,0);
  f.fold=fold;
  const misses=[];
  f.digits=digits.map((d,j)=>{
   const [x,y,z]=d.point;
   const goal=[x-off,y,z+radii[j]-9.6*(1-y/200)*(d.pressure||0)];
   const root=f.local(...origins[j]);
   const pole=j?add(f.up,mul(f.right,hand*(j-2.4)*.079)):add(mul(f.right,-hand),mul(f.up,.53-.3*fold));
   const result=solve(root,goal,pole,bones[j],j===0 ? .53-.16*fold : .62);
   if(d.touch&&result.error>.6)misses.push(d.id);
   return {...result,goal,tip:result.joints[3],touch:d.touch,activePitch:d.pitch,noteId:d.id};
  });
  return {s,base,f,misses};
 };
}