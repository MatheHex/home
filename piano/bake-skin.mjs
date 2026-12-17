// bake-skin.mjs. Build a right-hand bind surface in millimetres, in the
// same neutral pose as the original studio rig. Run with Node 22+.
const roots=[[-25,29,-16],[-30,80,4],[-8,85,5],[13,79,3],[32,69,-1]];
const lengths=[[42,31,23],[41,24,19],[44,27,20],[42,25,19],[34,20,17]];
const radii=[9,7.75,7.95,7.55,6.85];
const axes=[[-.8,.6],[-.095,1],[0,1],[.082,1],[.19,1]].map(([x,y])=>[x/Math.hypot(x,y),y/Math.hypot(x,y)]);
const clamp=x=>Math.max(0,Math.min(1,x));
function ramp(a,b,v){const t=clamp((v-a)/(b-a));return t*t*(3-2*t)}
const bell=(x,s)=>Math.exp(-(x*x)/(s*s));
const step=2.98,N=62,M=128,D=29,layer=M*N;
const world=(i,j,k)=>[i*step-121,j*step-179,k*step-44];
const field=new Float32Array(layer*D).fill(100);
function union(index,d,k){
 const a=field[index],t=Math.max(0,k-Math.abs(a-d));
 field[index]=Math.min(a,d)-.25*t*t/k;
}
// Cross sections [longitudinal, lateral, height, width radius, depth radius].
function loft(rows,smooth,root=[0,0,0],axis=[0,1]){
 const [dx,dy]=axis;
 for(let k=0;k<D;k++)for(let j=0;j<M;j++)for(let i=0;i<N;i++){
  const x=i*step-121-root[0],y=j*step-179-root[1],z=k*step-44-root[2];
  const t=x*dx+y*dy,v=x*dy-y*dx;
  const cap=Math.max(rows[0][0]-t,t-rows.at(-1)[0]);
  if(cap>smooth+5)continue;
  let n=1;while(n+1<rows.length&&t>rows[n][0])n++;
  const a=rows[n-1],b=rows[n],u=clamp((t-a[0])/(b[0]-a[0]));
  const w=a[3]+u*(b[3]-a[3]),r=a[4]+u*(b[4]-a[4]);
  const xx=(v-a[1]-u*(b[1]-a[1]))/w,zz=(z-a[2]-u*(b[2]-a[2]))/r;
  const d=(Math.sqrt(xx*xx+zz*zz)-1)*Math.min(w,r);
  union(i+j*N+k*layer,Math.max(cap,d),smooth);
 }
}
loft([[-165,2,-5,40,30],[-100,2,-3,34,23],[-46,1,-1,29,18],[-18,0,0,26,15],[-5,0,0,26,15],[5,0,0,28,16],[21,0,-1,34,18],[36,-1,-1,39,19],[56,0,0,41,17],[69,0,1,41,16],[78,-4,1,36,14],[86,-10,2,25,9],[90,-10,2,13,5]],6);
loft([[5,-17,-8,7,5],[24,-23,-11,13,11],[41,-27,-12,16,13],[56,-27,-11,17,10],[71,-23,-8,11,6]],6);
loft([[21,22,-5,6,5],[48,28,-5,12,12],[66,30,-4,12,11],[77,30,-3,8,7]],6);
loft([[30,-30,-9,7,7],[45,-44,-9,14,8],[53,-47,-9,15,6],[62,-42,-7,9,5],[73,-34,-5,5,5]],5);
for(let j=0;j<5;j++){
 const [a,b,c]=lengths[j],r=radii[j],end=a+b+c;
 const rows=[[-15,1.15,1.25],[0,1.39,1.47],[9,1.26,1.32],[a*.61,1.05,1.08],[a-6,1.04,1.04],[a,1.13,1.14],[a+5,1.03,1.05],[a+b*.58,.92,.96],[a+b,1,.98],[a+b+5,.9,.92],[end-3,.96,.96],[end,.91,.92],[end+.55*r,.72,.69],[end+.84*r,.4,.4],[end+.94*r,.2,.2]];
 loft(rows.map(([t,w,d])=>{const bulge=j===0?clamp(1-t/36):0;return [t,0,0,r*(w+.49*bulge),r*(d+.34*bulge)]}),j===0?6:3.8,roots[j],axes[j]);
}
// Surface nets: each cut voxel contributes a vertex. Adjacent voxels share
// their quads, including the thenar region and interdigital webs.
const vertices=[],triangles=[],map=new Int32Array(field.length).fill(-1),neighbors=[];
const stride=[1,N,layer];
for(let k=0;k<D-1;k++)for(let j=0;j<M-1;j++)for(let i=0;i<N-1;i++){
 const p=i+j*N+k*layer;
 const dist=[0,1,N,N+1,layer,layer+1,layer+N,layer+N+1].map(t=>field[p+t]);
 if(dist.every(x=>x>=0)||dist.every(x=>x<0))continue;
 const sum=[0,0,0];let count=0;
 for(let n=0;n<8;n++)for(let ax=0;ax<3;ax++){
  const bit=1<<ax;
  if(n&bit)continue;
  const a=dist[n],b=dist[n+bit];
  if((a<0)===(b<0))continue;
  for(let h=0;h<3;h++)sum[h]+=h===ax?a/(a-b):(n>>h)&1;
  count++;
 }
 map[p]=vertices.length;
 vertices.push(world(i+sum[0]/count,j+sum[1]/count,k+sum[2]/count));neighbors.push(new Set());
 for(let ax=0;ax<3;ax++){
  if((dist[0]<0)===(dist[1<<ax]<0))continue;
  const u=stride[(ax+1)%3],v=stride[(ax+2)%3],quad=[map[p],map[p-u],map[p-u-v],map[p-v]];
  if(quad.includes(-1))throw Error('surface exceeds bounds');
  if(dist[0]>=0)quad.reverse();
  for(let n=0;n<4;n++){const a=quad[n],b=quad[(n+1)%4];neighbors[a].add(b);neighbors[b].add(a)}
  const [a,b,c,d]=quad;
  triangles.push(a,b,c,a,c,d);
 }
}
function diffuse(rows,amount){
 const next=rows.map((row,i)=>row.map((x,j)=>{
  let sum=0;for(const n of neighbors[i])sum+=rows[n][j];
  return x+(sum/neighbors[i].size-x)*amount;
 }));
 for(let i=0;i<rows.length;i++)rows[i]=next[i];
}
for(let i=0;i<4;i++)diffuse(vertices,.48);
const weights=vertices.map(v=>{
 let [x,y,z]=v;
 const dorsal=ramp(4,13,z);
 let dz=3.3*bell(x,20)*bell(y-48,24)*ramp(-6,-14,z);
 dz+=dorsal*(1.7*bell(x+6,22)*bell(y-51,28)-.95*bell(x-19,8)*bell(y-32,24));
 let best=0,finger=0,t=0;
 for(let j=0;j<5;j++){
  const [rx,ry,rz]=roots[j],[dx,dy]=axes[j];
  const depth=(x-rx)*dx+(y-ry)*dy;
  const dist=Math.hypot((x-rx)*dy-(y-ry)*dx,z-rz);
  const w=j?ramp(-20,17,depth)*ramp(17,10,dist):Math.max(ramp(-22,41,depth)*ramp(-12,-50,x)*ramp(12,-8,z),ramp(-29,-55,x)*ramp(5,46,y)*ramp(13,-3,z));
  if(w>best){best=w;finger=j;t=depth}
  if(!j)continue;
  const ridge=rx*(.48+.52*clamp(y/ry));
  dz+=dorsal*(1.05*bell(x-ridge,3.5)*bell(y-43,34)+2.6*bell(x-rx,7)*bell(y-ry,8));
  for(const l of [lengths[j][0],lengths[j][0]+lengths[j][1]]){
   dz-=ramp(3,7,z-rz)*bell(x-rx-l*dx,6)*(.6*bell(depth-l+2,1.5)+.4*bell(depth-l-1.5,1.25));
  }
 }
 v[2]+=dz+1.5*bell(x-21,5)*bell(y-2,7)*dorsal;
 const row=Array(17).fill(0),palm=ramp(-34,8,y);
 row[0]=1-palm;row[1]=palm*(1-best);
 const [a,b]=lengths[finger],s=finger?10:15;
 for(const [j,l] of [a,a+b,999].entries()){
  const w=best*(1-ramp(l-s,l+s,t));
  row[2+3*finger+j]=w;best-=w;
 }
 return row;
});
for(let i=0;i<5;i++)diffuse(weights,.52);
const size=vertices.length,bytes=new Uint8Array(size*14+triangles.length*2),view=new DataView(bytes.buffer);
vertices.forEach((v,i)=>{
 const at=i*14,w=weights[i],ids=w.map((_,j)=>j).sort((a,b)=>w[b]-w[a]).slice(0,4);
 const total=ids.reduce((s,j)=>s+w[j],0),q=ids.map(j=>Math.round(255*w[j]/total));
 q[0]+=255-q.reduce((a,b)=>a+b);
 v.forEach((x,k)=>view.setInt16(at+2*k,Math.round(100*x),true));bytes.set(ids,at+6);bytes.set(q,at+10);
});
triangles.forEach((v,i)=>view.setUint16(size*14+i*2,v,true));

import {writeFile} from 'node:fs/promises';
await writeFile(new URL('./hand-mesh-v3.js',import.meta.url),'export const size='+size+',mesh="'+Buffer.from(bytes).toString('base64')+'";\n');
