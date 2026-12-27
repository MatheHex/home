// One continuous bind surface, mirrored with the transforms. Static GPU buffers.
import {size,mesh} from './hand-mesh-v3.js';
const add=(a,b)=>a.map((n,i)=>n+b[i]),sub=(a,b)=>a.map((n,i)=>n-b[i]),mul=(a,k)=>a.map(n=>n*k);
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const unit=a=>mul(a,1/(Math.hypot(...a)||1));
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const axes=[[-.8,.6,0],[-.095,1,0],[0,1,0],[.082,1,0],[.19,1,0]].map(unit);
// Rest coordinates of the surface in bake-skin.mjs. The rig supplies every
// animated transform and fingertip, including active black-key contacts.
const origins=[[-25,29,-16],[-30,80,4],[-8,85,5],[13,79,3],[32,69,-1]];
const radii=[9,7.75,7.95,7.55,6.85];
const segments=[[42,31,23],[41,24,19],[44,27,20],[42,25,19],[34,20,17]];
const bell=(x,w)=>Math.exp(-x*x/(w*w));
const sat=x=>Math.max(0,Math.min(1,x));
// Millimetres in bind space. Small sculpt and colour masks are computed only
// once, so fine lines follow the knuckles even when the fingers cross.
function sculpt(x,y,z,details){
 const dorsal=sat((z-3)/8);
 let blush=0,fold=30,crease=0,lift=0;
 for(let j=0;j<5;j++){
  const [ox,oy,oz]=origins[j],[dx,dy]=axes[j],r=radii[j];
  const axial=(x-ox)*dx+(y-oy)*dy,side=(x-ox)*dy-(y-oy)*dx;
  const [a,b,c]=segments[j],p=axial-a,q=p-b;
  if(j){
   const along=sat(y/oy);
   const tendon=x-ox*(.44+.56*along)+1.2*Math.sin(.09*y+j);
   const run=bell(y-43,34);
   const joint=bell(x-ox,8.7)*bell(y-oy,9.2);
   lift+=dorsal*(1.15*joint+.77*bell(tendon,3.4)*run-.62*bell(tendon+5,4.5)*run);
   blush+=dorsal*joint;
  }
  if(axial<9||Math.abs(side)>r*1.6)continue;
  const top=sat((z-oz-1)/4)*bell(side,r*.85);
  blush+=top*(.92*bell(p,7.5)+.58*bell(q,5.2)+.87*bell(q-c,10));
  lift+=top*(.63*bell(p,4.8)+.32*bell(q,4));
  const dist=Math.abs(p)<Math.abs(q)?p:q;
  if(Math.abs(dist)<Math.abs(fold)){
   fold=dist+.04*side*side+.14*Math.sin(side+j);
   crease=top*(dist===p?1:.69)*bell(dist,6);
  }
 }
 // The dorsal veins branch off the same arch. They do not run parallel to
 // every metacarpal. The colour variation is fixed in object space.
 const arch=y-47-7*Math.sin(x*.099)-2*Math.sin(x*.26);
 const outer=x-12-.09*y-2.5*Math.sin(.16*y);
 const inner=x+16+.25*y+3.6*Math.sin(.11*y);
 const vein=dorsal*(.63*bell(arch,2.25)*bell(x,21)+.96*bell(outer,2)*bell(y-33,24)+
              .64*bell(inner,1.95)*bell(y-30,26)+.72*bell(x+10-.55*(y-60),2)*bell(y-56,11));
 const variation=Math.sin(x*2.2+y*4.5+z*1.78);
 details.push(sat(blush)+.096*variation,fold,crease,sat(vein));
 lift+=.44*vein+.12*variation;
 return z+lift;
}
export function palette(frame){
 const {f,s:{hand:h}}=frame,{right,up,forward,w,arm}=f,b=new Float32Array(17*16);
 function put(i,x,y,z,target,root=[0,0,0]){
  const origin=sub(target,add(mul(x,root[0]),add(mul(y,root[1]),mul(z,root[2]))));
  b.set([...x,0,...y,0,...z,0,...origin,1],16*i);
 }
 const palm=mul(right,h),side=unit(cross(arm,up));
 put(0,mul(side,h),arm,cross(side,arm),w);
 put(1,palm,forward,up,w);
 f.digits.forEach((d,j)=>{
  const chain=d.joints,neutral=axes[j];
  let root=origins[j];
  const plane=unit(cross(sub(chain[2],chain[1]),sub(chain[1],chain[0])));
  for(let k=0;k<3;k++){
   const bone=sub(chain[k+1],chain[k]),axis=unit(bone);
   let lateral=mul(plane,h);
   if(!j){
    const rest=sub(mul(palm,neutral[1]),mul(forward,neutral[0]));
    const projected=sub(rest,mul(axis,dot(rest,axis)));
    const radial=unit(cross(axis,mul(up,h)));
    const t=[.23,.62,.88][k]+f.fold*[.13,.15,.08][k];
    const roll=add(mul(unit(add(projected,mul(radial,.5))),1-t),mul(up,h*t));
    lateral=unit(sub(roll,mul(axis,dot(roll,axis))));
   }
   const dorsal=mul(cross(lateral,axis),h);
   const x=add(mul(lateral,neutral[1]),mul(axis,neutral[0]));
   const y=sub(mul(axis,neutral[1]),mul(lateral,neutral[0]));
   put(2+j*3+k,x,y,dorsal,chain[k],root);
   root=add(root,mul(neutral,Math.hypot(...bone)));
  }
 });
 return b;
}
export function decode(){
 const bytes=Uint8Array.from(atob(mesh),c=>c.charCodeAt(0)),v=new DataView(bytes.buffer);
 const pos=[],ids=[],wt=[],material=[],details=[],ix=Array.from(new Uint16Array(bytes.buffer,14*size));
 for(let i=0;i<size;i++){
  const x=v.getInt16(i*14,true)/100,y=v.getInt16(i*14+2,true)/100,z=v.getInt16(i*14+4,true)/100;
  pos.push(x,y,sculpt(x,y,z,details));
  for(let k=0;k<4;k++){ids.push(bytes[i*14+6+k]);wt.push(bytes[i*14+10+k]/255)}
  // The web follows the palm near the index. Avoid pulling it up with the
  // thumb's second phalanx on a curled thumb. Distal contacts are untouched.
  if(x<0&&x>-60&&y>39&&z<12){
   const start=i*4,anchor=sat((60+x)/21)*sat((y-39)/33);
   const palm=ids.indexOf(1,start);
   if(palm!==-1)for(let k=start;k<start+4;k++){
    if(ids[k]!==2&&ids[k]!==3)continue;
    const transfer=wt[k]*anchor;
    wt[k]-=transfer;wt[palm]+=transfer;
   }
  }
  material.push(0);
 }
 // Rounded plates follow the distal bone rather than the fingertip target.
 for(let j=0;j<5;j++){
  const base=pos.length/3,r=radii[j],axis=axes[j],wide=[axis[1],-axis[0],0];
  const tip=add(origins[j],mul(axis,segments[j].reduce((a,b)=>a+b)-.57*r));
  for(let a=0;a<=6;a++)for(let m=0;m<16;m++){
   const t=Math.PI*(a/6-.5),q=m*Math.PI/8;
   const x=.65*r*Math.cos(t)*Math.cos(q),y=.82*r*Math.cos(t)*Math.sin(q);
   const at=add(tip,add(mul(wide,x),mul(axis,y)));
   at[2]+=r*(.79+.147*Math.sin(t))-.048*x*x;
   details.push(0,y/r,0,0);
   pos.push(...at);material.push(1);ids.push(4+j*3,0,0,0);wt.push(1,0,0,0);
   if(a){const p=base+(a-1)*16+m,n=base+(a-1)*16+(m+1)%16;ix.push(p,n,p+16,n,n+16,p+16)}
  }
 }
 const normals=new Float32Array(pos.length);
 for(let i=0;i<ix.length;i+=3){
  const [a,b,c]=ix.slice(i,i+3).map(k=>pos.slice(3*k,3*k+3));
  const n=cross(sub(b,a),sub(c,a));
  for(let k=i;k<i+3;k++)for(let j=0;j<3;j++)normals[3*ix[k]+j]+=n[j];
 }
 for(let i=0;i<normals.length;i+=3)normals.set(unit(normals.slice(i,i+3)),i);
 return {pos,normals,ids,wt,material,details,ix};
}
const vertex=`#version 300 es
precision highp float;
layout(location=0) in vec3 pos;
layout(location=1) in vec3 normal;
layout(location=2) in vec4 ids;
layout(location=3) in vec4 weights;
layout(location=4) in float nail;
layout(location=5) in vec4 detail;
uniform mat4 bones[17];
uniform vec4 layoutPx;
uniform vec2 viewport;
uniform vec4 joints[22];
out vec3 N;
out vec3 local,world;
out vec4 tint;
out float ambient,contact;
out float plate;
// Approximate solid angle of a round knuckle above the tangent plane.
float occlusion(vec4 joint,vec3 p,vec3 n){
 vec3 offset=joint.xyz-p;
 float rr=joint.w*joint.w,d2=max(rr,dot(offset,offset));
 return rr/d2*max(0.,dot(offset,n)*inversesqrt(d2));
}
void main(){
 mat4 tr=bones[int(ids.x)]*weights.x+bones[int(ids.y)]*weights.y+bones[int(ids.z)]*weights.z+bones[int(ids.w)]*weights.w;
 vec3 p=(tr*vec4(pos,1.)).xyz;
 float px=layoutPx.x+p.x*layoutPx.y;
 float py=layoutPx.z-p.y*(p.y<0.?layoutPx.w:layoutPx.z/124.)-p.z*.065;
 gl_Position=vec4(2.*px/viewport.x-1.,1.-2.*py/viewport.y,-p.z/240.,1.);
 N=normalize(mat3(tr)*normal);local=pos;world=p;plate=nail;tint=detail;
 float shade=occlusion(joints[20],p,N);
 contact=0.;
 for(int j=0;j<20;j+=4){
  shade+=occlusion(joints[j],p,N)+occlusion(joints[j+1],p,N)
        +occlusion(joints[j+2],p,N)+occlusion(joints[j+3],p,N);
  vec4 tip=joints[j+3];
  vec3 d=p-tip.xyz;
  if(tip.w<0.)contact=max(contact,1.-smoothstep(32.,1460.,dot(d,d)));
 }
 ambient=1./(1.+.62*shade);
}`;
const fragment=`#version 300 es
precision highp float;
in vec3 N;
in vec3 local,world;
in vec4 tint;
in float ambient,contact;
in float plate;
uniform vec3 skylight,keyHue;
out vec4 color;
void main(){
 vec3 n=normalize(N);
 // Correct inward normals in the compressed web between thumb and index.
 vec3 face=normalize(cross(dFdx(world),dFdy(world)));
 n=normalize(mix(n,face,1.-smoothstep(-.5,.44,dot(n,face))));
 vec3 light=normalize(vec3(-.65,.73,.82));
 float diffuse=clamp((dot(n,light)+.26)/1.26,0.,1.);
 float bounce=max(0.,dot(n,normalize(vec3(.9,-.2,.45))));
 float rim=pow(1.-clamp(n.z,0.,1.),2.)*(.55+.45*max(0.,n.y));
 float spec=pow(max(0.,dot(n,normalize(light+vec3(0.,0.,1.)))),mix(17.,48.,plate));
 // Cool window light, warm scatter at the light terminator, ivory reflection.
 vec3 base=mix(vec3(.934,.782,.648),vec3(.915,.663,.556),tint.x);
 base+=vec3(-.053,-.017,.007)*tint.w;
 float groove=tint.z*(1.-smoothstep(.08,.86,abs(abs(tint.y)-1.5)));
 base-=vec3(.091,.089,.076)*groove;
 vec3 nail=mix(vec3(.925,.749,.657),vec3(.98,.886,.794),smoothstep(.38,.63,tint.y));
 base=mix(base,nail,plate);
 vec3 c=base*(vec3(.35,.305,.325)+vec3(.689,.704,.729)*diffuse);
 c+=bounce*vec3(.078,.068,.086);
 c+=vec3(.093,.038,.02)*(1.-smoothstep(0.,.58,abs(diffuse-.33)));
 c+=vec3(.193,.249,.304)*rim+vec3(.85,.94,1.)*spec*mix(.049,.14,plate);
 c+=skylight*(.77+rim);
 c=mix(c,keyHue,contact*(.055+.18*rim));
 c*=mix(vec3(.99,.97,.985)*ambient,vec3(1.),.23);
 // Premultiplied output. Only the nearest surface survives depth testing.
 float opacity=mix(.921,.964,smoothstep(47.,104.,local.y))-.018*rim;
 color=vec4(c*opacity,opacity);
}`;
// Fifteen finger segments and one palm. Penumbrae widen with the air gap.
// Draw only each capsule's footprint, with MAX blending at overlaps.
const castVertex=`#version 300 es
precision highp float;
uniform vec4 joints[22];
uniform vec4 layoutPx;
uniform vec2 viewport;
out vec2 sampleAt;
flat out vec4 start,end;
vec4 footprint(vec4 p){
 p.w=abs(p.w);
 float height=max(0.,p.z-p.w-12.*smoothstep(44.,56.,p.y));
 return vec4(p.xy+height*vec2(.27,-.21),height,p.w);
}
void main(){
 int a=gl_InstanceID+gl_InstanceID/3;
 start=footprint(joints[a]);end=footprint(joints[a+1]);
 float margin=max(start.w,end.w)+max(start.z,end.z)*.48+6.;
 vec2 corner=vec2(gl_VertexID%2,gl_VertexID/2);
 sampleAt=mix(min(start.xy,end.xy)-margin,max(start.xy,end.xy)+margin,corner);
 vec2 px=layoutPx.xz+sampleAt*vec2(layoutPx.y,-layoutPx.z/124.);
 gl_Position=vec4(2.*px.x/viewport.x-1.,1.-2.*px.y/viewport.y,.99,1.);
}`;
const castFragment=`#version 300 es
precision highp float;
in vec2 sampleAt;
flat in vec4 start,end;
out vec4 color;
void main(){
 vec2 axis=end.xy-start.xy;
 float along=clamp(dot(sampleAt-start.xy,axis)/max(dot(axis,axis),.001),0.,1.);
 vec4 p=mix(start,end,along);
 float dist=length(sampleAt-p.xy);
 float blur=5.6+.48*p.z;
 float opacity=(.147+.42/(1.+p.z*.091))*(1.-smoothstep(max(0.,p.w-blur),p.w+blur,dist));
 opacity*=smoothstep(0.,9.,sampleAt.y);
 color=vec4(vec3(.046,.064,.114)*opacity,opacity);
}`;
function link(gl,vs,fs){
 const program=gl.createProgram();
 for(const [type,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
  const shader=gl.createShader(type);gl.shaderSource(shader,src);gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
  gl.attachShader(program,shader);gl.deleteShader(shader);
 }
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 const u=name=>gl.getUniformLocation(program,name);
 return {program,bones:u('bones[0]'),layout:u('layoutPx'),viewport:u('viewport'),joints:u('joints[0]'),
         skylight:u('skylight'),keyHue:u('keyHue')};
}
function jointPositions(f){
 const v=new Float32Array(22*4);
 f.digits.forEach((digit,j)=>{
  digit.joints.forEach((p,k)=>{
   const i=j*16+k*4;
   v.set(p,i);v[i+3]=radii[j]*[1.32,1.08,.96,1][k];
   // Sign flags a contacting fingertip. Magnitude is its radius in mm.
   if(k===3&&digit.touch)v[i+3]*=-1;
  });
 });
 v.set(f.local(0,49,0),80);v[83]=31;
 v.set(f.w,84);v[87]=26;
 return v;
}
export function createSkin(canvas){
 const gl=canvas.getContext('webgl2',{alpha:true,depth:true,antialias:true,powerPreference:'low-power'});
 if(!gl)throw Error('WebGL 2 unavailable');
 const hand=link(gl,vertex,fragment),cast=link(gl,castVertex,castFragment);
 const data=decode();
 [data.pos,data.normals,data.ids,data.wt,data.material,data.details].forEach((arr,i)=>{
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(arr),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,[3,3,4,4,1,4][i],gl.FLOAT,false,0,0);
 });
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(data.ix),gl.STATIC_DRAW);
 const count=data.ix.length;
 let scene;
 gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
 return {
  begin(w,h,dpr,origin,scale,lip,depth,colors){
   if(gl.isContextLost())throw Error('context lost');
   scene=colors;
   const x=Math.round(w*dpr),y=Math.round(h*dpr);
   if(canvas.width!==x||canvas.height!==y){canvas.width=x;canvas.height=y}
   gl.viewport(0,0,x,y);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   for(const shader of [hand,cast]){
    gl.useProgram(shader.program);
    gl.uniform2f(shader.viewport,w,h);gl.uniform4f(shader.layout,origin,scale,lip,depth);
   }
  },
  draw(frame){
   const joints=jointPositions(frame.f);
   // Preserve the other hand's depth when fingers cross.
   gl.useProgram(cast.program);gl.depthMask(false);gl.enable(gl.BLEND);gl.blendEquation(gl.MAX);
   gl.uniform4fv(cast.joints,joints);
   gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,16);
   gl.depthMask(true);gl.disable(gl.BLEND);gl.useProgram(hand.program);
   gl.uniform4fv(hand.joints,joints);
   gl.uniform3fv(hand.skylight,scene?.skylight??[0,0,0]);
   gl.uniform3fv(hand.keyHue,scene?.[frame.s.hand<0?'left':'right']?.reflection??[.85,.74,.63]);
   gl.uniformMatrix4fv(hand.bones,false,palette(frame));
   gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_SHORT,0);
  }
 };
}
