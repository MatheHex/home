// One continuous bind surface, mirrored with the transforms. Static GPU buffers.
import {size,mesh} from './hand-mesh-v3.js';
const add=(a,b)=>a.map((n,i)=>n+b[i]),sub=(a,b)=>a.map((n,i)=>n-b[i]),mul=(a,k)=>a.map(n=>n*k);
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const unit=a=>mul(a,1/(Math.hypot(...a)||1));
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const axes=[[-.8,.6,0],[-.095,1,0],[0,1,0],[.082,1,0],[.19,1,0]].map(unit);
const origins=[[-25,29,-16],[-30,80,4],[-8,85,5],[13,79,3],[32,69,-1]];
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
 const pos=[],ids=[],wt=[],material=[],ix=Array.from(new Uint16Array(bytes.buffer,14*size));
 for(let i=0;i<size;i++){
  for(let k=0;k<3;k++)pos.push(v.getInt16(i*14+k*2,true)/100);
  for(let k=0;k<4;k++){ids.push(bytes[i*14+6+k]);wt.push(bytes[i*14+10+k]/255)}
  material.push(0);
 }
 // Rounded plates follow the distal bone rather than the fingertip target.
 for(let j=0;j<5;j++){
  const base=pos.length/3,r=[9,7.75,7.95,7.55,6.85][j],axis=axes[j],wide=[axis[1],-axis[0],0];
  const tip=add(origins[j],mul(axis,[96,84,91,86,71][j]-.52*r));
  for(let a=0;a<=6;a++)for(let m=0;m<16;m++){
   const t=Math.PI*(a/6-.5),q=m*Math.PI/8;
   const x=.69*r*Math.cos(t)*Math.cos(q),y=.78*r*Math.cos(t)*Math.sin(q);
   const at=add(tip,add(mul(wide,x),mul(axis,y)));
   at[2]+=r*(.81+.18*Math.sin(t));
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
 return {pos,normals,ids,wt,material,ix};
}
const vertex=`#version 300 es
precision highp float;
layout(location=0) in vec3 pos;
layout(location=1) in vec3 normal;
layout(location=2) in vec4 ids;
layout(location=3) in vec4 weights;
layout(location=4) in float nail;
uniform mat4 bones[17];
uniform vec4 layoutPx;
uniform vec2 viewport;
out vec3 N;
out vec3 local;
out float plate;
void main(){
 mat4 tr=bones[int(ids.x)]*weights.x+bones[int(ids.y)]*weights.y+bones[int(ids.z)]*weights.z+bones[int(ids.w)]*weights.w;
 vec3 p=(tr*vec4(pos,1.)).xyz;
 float px=layoutPx.x+p.x*layoutPx.y;
 float py=layoutPx.z-p.y*(p.y<0.?layoutPx.w:layoutPx.z/124.)-p.z*.065;
 gl_Position=vec4(2.*px/viewport.x-1.,1.-2.*py/viewport.y,-p.z/240.,1.);
 N=mat3(tr)*normal; local=pos;plate=nail;
}`;
const fragment=`#version 300 es
precision highp float;
in vec3 N;
in vec3 local;
in float plate;
out vec4 color;
void main(){
 vec3 n=normalize(N);
 vec3 light=normalize(vec3(-.52,.34,1.));
 float diffuse=max(0.,dot(n,light));
 float back=max(0.,dot(n,normalize(vec3(.7,-.2,.62))));
 float rim=pow(1.-max(0.,n.z),3.);
 float spec=pow(max(0.,dot(n,normalize(light+vec3(0.,0.,1.)))),mix(29.,62.,plate));
 vec3 skin=mix(vec3(.79,.535,.413),vec3(.865,.55,.426),smoothstep(70.,151.,local.y));
 skin=mix(skin,vec3(.95,.745,.66),plate);
 vec3 c=skin*(vec3(.44,.435,.46)+vec3(.64,.605,.56)*diffuse+.12*back);
 c+=vec3(.195,.235,.25)*rim+spec*mix(.083,.18,plate);
 color=vec4(c,1.);
}`;
export function createSkin(canvas){
 const gl=canvas.getContext('webgl2',{alpha:true,depth:true,antialias:true,powerPreference:'low-power'});
 if(!gl)throw Error('WebGL 2 unavailable');
 const program=gl.createProgram();
 for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
  const shader=gl.createShader(type);gl.shaderSource(shader,src);gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
  gl.attachShader(program,shader);gl.deleteShader(shader);
 }
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 const data=decode();
 [data.pos,data.normals,data.ids,data.wt,data.material].forEach((arr,i)=>{
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(arr),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,[3,3,4,4,1][i],gl.FLOAT,false,0,0);
 });
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(data.ix),gl.STATIC_DRAW);
 const count=data.ix.length,bones=gl.getUniformLocation(program,'bones[0]'),layout=gl.getUniformLocation(program,'layoutPx'),viewport=gl.getUniformLocation(program,'viewport');
 gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
 return {
  begin(w,h,dpr,origin,scale,lip,depth){
   if(gl.isContextLost())throw Error('context lost');
   const x=Math.round(w*dpr),y=Math.round(h*dpr);
   if(canvas.width!==x||canvas.height!==y){canvas.width=x;canvas.height=y}
   gl.viewport(0,0,x,y);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.uniform2f(viewport,w,h);gl.uniform4f(layout,origin,scale,lip,depth);
  },
  draw(frame){gl.uniformMatrix4fv(bones,false,palette(frame));gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_SHORT,0)}
 };
}