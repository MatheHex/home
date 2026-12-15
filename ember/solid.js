// Orthographic software renderer for the game's deformable, two-sided mesh.
// Slice coordinates use the same 97 material stations as the controls and save.
window.EmberSolid=(()=>{
 'use strict';
 const {abs,min,max,sin,cos,sqrt,ceil,floor,round}=Math;
 const clamp=v=>min(1,max(0,v)),mix=(a,b,t)=>a+(b-a)*t;
 const span=354,halfWidth=14,depth=16;
 // Normalized perimeter. The two broad faces have independent profiles.
 const face=[[-1,.48],[-.94,.72],[-.58,.952],[-.14,.995],[0,1],[.14,.995],[.58,.952],[.94,.72],[1,.48]];
 const ring=[...face,...face.map(([w,h])=>[-w,-h])],N=ring.length;
 const cache=new WeakMap();
 function project(m,angle,side=m.face){
  const mesh=m.geometry,old=cache.get(mesh);
  if(old&&old.side===side&&old.angle===angle)return old;
  const scale=cos(angle),tilt=sin(angle);
  const sections=mesh.cells.map((cell,i)=>{
   const end=clamp((1-cell.baseWidth)/.84);
   const near=side?cell.b:cell.a,far=side?cell.a:cell.b;
   const radius=halfWidth*cell.width,thick=depth*(1-.63*end*end);
   let low=Infinity,high=-Infinity;
   const y=new Float32Array(N),z=new Float32Array(N);
   for(let j=0;j<N;j++){
    const [v,h]=ring[j],w=v*radius,d=h*thick*(h>0?near:far);
    y[j]=w*scale-d*tilt;z[j]=d*scale+w*tilt;
    low=min(low,y[j]);high=max(high,y[j])
   }
   return {y,z,scale,low,high,center:y[4],top:max(low,min(y[0],y[1])),bot:min(high,max(y[7],y[8]))}
  });
  const data={side,angle,sections};
  cache.set(mesh,data);return data
 }
 // Grain is baked in material coordinates. A mark keeps its place as the
 // silhouette stretches, and sliding a light over it does not move the grain.
 const sw=768,sh=64,atlases=[];
 const oreColors=[[172,124,104],[113,151,197],[204,143,65]];
 function grain(ore){
  if(atlases[ore])return atlases[ore];
  const pixels=new Int8Array(sw*sh);
  let seed=4641+ore;
  function noise(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  for(let j=0;j<sh;j++)for(let i=0;i<sw;i++){
   const y=j/sh,x=i/sw;
   const wave=sin(x*29+y*3)+.34*sin(x*58+3*y)+.28*cos(x*124-y*5);
   const line=y*47+wave*2.7+sin(y*13+sin(x*44));
   const ice=abs((i*.056+y*3.2)%2-1)+.43*abs((i*.037-y*4+6)%2-1);
   const sun=sqrt((i%68-34)**2+(j-32)**2);
   let t=ore===0?sin(line)*8+cos(.4*line)*7+(sin(line)>.9?10:0):
    ore===1?(ice<.45?14:ice<.82?-8:ice<1?-1:11)+(ice>.79&&ice<.84?19:0):
    10*sin(sun*.84+.9*wave)+6*sin(x*126-y*9)+(cos(sun*.84+.9*wave)>.94?13:0);
   t+=(noise()-.5)*14;
   if(noise()<.014)t-=28;
   pixels[j*sw+i]=t
  }
  atlases[ore]=pixels;return pixels
 }
 const buffers=new Map();
 function buffer(s){
  if(buffers.has(s))return buffers.get(s);
  const canvas=document.createElement('canvas');
  canvas.width=406*s;canvas.height=64*s;
  const ctx=canvas.getContext('2d'),image=ctx.createImageData(canvas.width,canvas.height);
  const entry={canvas,ctx,image};buffers.set(s,entry);return entry
 }
 function paint(ctx,m,view,{x=0,layers=null,detail=false,time=0,tool=true}={}){
  const S=detail?4:2,{canvas,ctx:out,image}=buffer(S),pixels=image.data,W=canvas.width;
  const {sections,side,angle}=view,mesh=m.geometry,atlas=grain(m.ore),metal=oreColors[m.ore];
  const points=new Float32Array(N),height=new Float32Array(N),colors=new Float32Array(9);
  const length=round(mesh.length*span*S),fields=side===m.face?m:m.reverse;
  const strips=layers?.length||1,lightAngle=sin(angle),warmth=detail?.28:1-m.cam;
  const toolX=mesh.place(m.x)*span;
  const reach=tool&&m.swing>=0?clamp(1-abs(m.swing-.58)*3.3):0;
  pixels.fill(0);
  for(let j=0;j<length;j++){
   const u=(j+.5)/S,material=mesh.locate(u/span),index=material*(m.n-1);
   const k=min(m.n-2,floor(index)),f=index-k,left=sections[k],right=sections[k+1];
   // At an oblique angle the silhouette may change vertices between stations.
   // Resolve the extrema after interpolation so the outline meets the surface.
   let low=Infinity,high=-Infinity;
   const dent=mix(fields.dent[k],fields.dent[k+1],f);
   const slope=clamp(.5+4*(fields.dent[k+1]-fields.dent[k]))-.5;
   const grainX=min(sw-1,floor((side?1-material:material)*sw));
   const tip=clamp((1-mix(mesh.cells[k].baseWidth,mesh.cells[k+1].baseWidth,f))/.84);
   const heat=clamp((mix(fields.temp[k],fields.temp[k+1],f)-20)/80);
   if(layers){
    for(let h=0;h<strips;h++){
     const l=layers[h],v=mix(l.fields[k],l.fields[k+1],f),band=l.scale.at(v);
     const {a,b}=l.scale.bands[band],color=l.colors[band];
     const strength=.90+.12*clamp((v-a)/(b-a));
     for(let ch=0;ch<3;ch++)colors[3*h+ch]=color[ch]*strength
    }
   }else{
    colors[0]=metal[0];colors[1]=metal[1];colors[2]=metal[2]
   }
   for(let h=0;h<N;h++){
    points[h]=mix(left.y[h],right.y[h],f);
    height[h]=mix(left.z[h],right.z[h],f);
    low=min(low,points[h]);high=max(high,points[h])
   }
   const nearTool=clamp(1-abs(u-toolX)/(m.weight===2&&!m.inFire?46:27));
   const blue=tool&&m.jet?nearTool**2*(.8+.14*sin(time*43)):0;
   const shadow=reach*nearTool*.39;
   const lamp=.5+.5*sin(u*.026+angle*3.7+.35*sin(u*.072)+.27*sin(time*2)*warmth);
   const warmthX=clamp(.23+.70*warmth+.48*(1-material)-.31*material);
   const phase=u+42*lightAngle+17*dent+12*tip;
   const top=ceil((32+low)*S-.5),bottom=ceil((32+high)*S-.5);
   for(let py=top-S;py<bottom+S;py++){
    if(py>=top&&py<bottom)continue;
    const q=(py*W+j)*4;
    pixels[q]=17;pixels[q+1]=14;pixels[q+2]=27;pixels[q+3]=245
   }
   // The visible perimeter edges are exactly those with increasing screen y.
   for(let h=0;h<N;h++){
    const next=(h+1)%N,ay=points[h],by=points[next],dy=by-ay;
    if(dy<=.00001)continue;
    const dz=height[next]-height[h],len=sqrt(dy*dy+dz*dz);
    const facing=dy/len,normal=dz/len;
    const start=ceil((32+ay)*S-.5),end=ceil((32+by)*S-.5);
    const orient=normal-.22*slope;
    const reflection=clamp(1-abs(orient-.49)*4.6);
    const cool=clamp(1-abs(orient+.12)*4.9);
    const facet=.28+.49*facing+.31*normal+.13*lamp+.06*tip+.16*slope;
    const edge=h===0||h===7||h===9||h===16;
    const flank=h===8||h===17;
    const rim=reflection*(.21+.36*lamp)+cool*(1-lamp)*.27;
    const p0=ring[h][0],p1=ring[next][0];
    for(let row=start;row<end;row++){
     const y=(row+.5)/S-32,r=(y-ay)/dy,v=mix(p0,p1,r);
     const eta=(y-low)/(high-low),channel=min(strips-1,max(0,floor(eta*strips)))*3;
     const grainY=min(sh-1,max(0,floor((flank?r:.5+.5*v)*sh)));
     const g=atlas[grainY*sw+grainX];
     const stripe=(phase+y*1.43+19*v+110)%96;
     const streak=stripe<1.5?.17:stripe<7?.09:stripe<12?.025:stripe<21?-.07:stripe>86?.038:0;
     // A hairline of trapped amber traces the join across the turned flank.
     const joint=flank&&m.fused?clamp(1.08-abs((r-.5)*dy+.31*sin(24*material)))*clamp(dy*.33):0;
     const band=flank?.12*(1-r)+.06*cos(10*r)-.13*joint:0;
     const seam=(r*dy<.54&&dy>1)?(normal>.08?.17:.085):0;
     const silhouette=min(y-low,high-y);
     const edgeFlash=silhouette<.67?(eta<.5?.53:.13):0;
     const d=abs(v);
     const groove=!flank&&d<.14;
     const rib=flank?0:d<.032?.38:groove?-.2:d<.182?.17:0;
     const plane=flank?-.09:groove?-.22:d>.93?.10:v>.58?-.13:v>.14?-.05:v<-.58?.04:.03;
     const glossy=clamp(rim*(layers?.58:.96)+seam+edgeFlash+rib+streak+(edge?.12:0)+.08*slope);
     const bright=facet+band-shadow+streak-.2*dent+.07*heat*warmth+plane;
     const tex=g*(layers?.77:1.35)*(.76+.65*dent);
     const bounce=warmthX*(.18+.53*heat+.26*lamp)*(flank?.98:.55);
     const fire=blue*clamp(1.3-eta*1.7);
     const floorLight=flank?9:1;
     const q=(row*W+j)*4;
     const shade=bright*(1-glossy*.5);
     pixels[q]  =colors[channel]*shade+tex+glossy*236+29*bounce+floorLight+55*fire+158*joint;
     pixels[q+1]=colors[channel+1]*shade+tex+glossy*(251-29*warmthX)+8*bounce+floorLight+123*fire+96*joint;
     pixels[q+2]=colors[channel+2]*shade+tex+glossy*(268-72*warmthX)+18*(1-warmthX)+floorLight+186*fire;
     pixels[q+3]=255
    }
   }
  }
  out.putImageData(image,0,0);
  ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(canvas,x,-32,406,64);ctx.restore()
 }
 return {paint,project}
})();
