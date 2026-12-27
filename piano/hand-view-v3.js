// Optional piano overlay. All input comes from the player's physical key events.
import {createPairer,sample} from './pairing-v2.js?v=20261227.1';
import {bindRig,rig} from './hand-rig-v2.js?v=20261227.1';
const compile=createPairer(),at=bindRig(rig);
let presets;
function channels(value,fallback){
 const hex=/^#[\da-f]{6}$/i.test(value)?value:fallback;
 return hex.slice(1).match(/../g).map(s=>parseInt(s,16));
}
// Keep the selected hue. A dark face gets ivory type, a light one gets ink.
// Lift or shade only the middle tones that would leave the numeral ambiguous.
function enamel(rgb){
 const mix=(v,w)=>rgb.map(c=>Math.round(c+(v-c)*w));
 const lum=a=>a.reduce((y,c,i)=>{
  const x=c/255;
  return y+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
 },0);
 const dark=lum(rgb)<.19,shade=dark?0:255;
 let w=0;
 while(w<1&&(dark?lum(mix(0,w))>.105:lum(mix(255,w))<.35))w+=.04;
 const css=a=>'rgb('+a.join(',')+')';
 const face=css(mix(shade,w));
 return {face,light:css(mix(255,dark ? .1 : w+.2*(1-w))),reflection:rgb.map(v=>v/255),
         bone:dark?css(mix(255,.52)):face,ink:dark?'#fffdf7':'#081927',edge:dark?'#fffaeb':'#0b1b28'};
}
function handColors(){
 const css=getComputedStyle(document.body);
 const read=(name,fallback)=>channels(css.getPropertyValue('--scene-'+name).trim(),fallback);
 // Balance warm and cool light separately from green/magenta spill.
 const [r,g,b]=read('glow','#d2f8ff');
 const warmth=Math.max(-.04,Math.min(.04,(r-b)*.00053));
 const spill=Math.max(-.012,Math.min(.012,(g-(r+b)*.5)*.00035));
 return {left:enamel(read('left','#6cd5d1')),right:enamel(read('right','#f6bd79')),
         skylight:[warmth,spill,-warmth]};
}
export function mount(host){
 const $=id=>document.getElementById(id);
 const button=$('pairToggle'),status=$('pairStatus'),edit=$('pairEdit');
 const canvas=$('pairCanvas'),ctx=canvas.getContext('2d');
 const stage=$('stageWrap'),keyboard=$('keyboard');
 let plan=null,on=false,epoch=0,id='',pending=false,cache=new Map(),last='',all=[],index=new Map();
 const surface=$('pairSkin'),style=$('pairStyle'),hint=$('pairHint');
 let renderer=null,loading=false,failed=false;
 let colors=handColors(),accepted='',byNote=new Map(),stored=true;
 document.addEventListener('pianoroll-theme-change',()=>{
  colors=handColors();last='';if(on)host.redraw();
 });
 try{
  const saved=localStorage.getItem('piano:handStyle:v3');
  if(['skin','veil','bones','digits'].includes(saved))style.value=saved;
 }catch{}
 const wantsSkin=()=>on&&(style.value==='skin'||style.value==='veil');
 function refreshSkin(){
  stage.dataset.fingers=style.value;
  const wanted=wantsSkin();
  surface.hidden=!(wanted&&renderer);
  hint.textContent=!wanted?'':failed?'三维显示不可用，已切换为骨架':renderer?'':'正在载入三维手…';
  if(!wanted||renderer||loading||failed)return;
  loading=true;
  import('./hand-skin-v3.js?v=20261227.1').then(m=>{
   if(wantsSkin()&&!failed)renderer=m.createSkin(surface);
  }).catch(()=>{failed=true}).finally(()=>{
   loading=false;last='';refreshSkin();if(on)host.redraw();
  });
 }
 function fallback(){
  renderer=null;failed=true;last='';refreshSkin();
 }
 surface.addEventListener('webglcontextlost',event=>{event.preventDefault();fallback();if(on)host.redraw()});
 surface.addEventListener('webglcontextrestored',()=>{failed=false;refreshSkin()});
 style.onchange=()=>{
  try{localStorage.setItem('piano:handStyle:v3',style.value)}catch{}
  last='';refreshSkin();if(on)host.layout();
 };
 function report(msg){status.textContent=msg}
 function visible(v){
  on=v;canvas.hidden=!v;
  stage.classList.toggle('pairOn',v);
  button.textContent=v?'已开启':'已关闭';
  button.setAttribute('aria-pressed',String(v));
  last='';refreshSkin();host.layout();
 }
 function reset(){
  epoch++;plan=null;pending=false;button.disabled=false;
  if(on)visible(false);
  button.textContent='已关闭';button.setAttribute('aria-pressed','false');
  const source=host.read();
  id=source.hash;
  all=source.notes;
  index=new Map();
  for(const n of all)for(const alias of n.sourceNoteIds||[n.id])index.set(alias,n.id);
  try{edit.value=localStorage.getItem('piano:fingers:v2:'+id)||''}catch{edit.value=''}
  accepted=edit.value;byNote.clear();stored=true;
  report('按谱面推算 · 拇指为 1，小指为 5');
  list();
 }
 function list(){
  const t=host.read().tick;
  let lo=0,hi=all.length;
  while(lo<hi){const m=(lo+hi)>>>1;if(all[m].startTick<t)lo=m+1;else hi=m}
  $('pairHere').textContent=all.slice(Math.max(lo-1,0),lo+6).map(n=>n.id+' · '+(n.hand==='left'?'左':n.hand==='right'?'右':'?')+' MIDI '+n.pitch+' @'+n.startTick).join('\n');
 }
 function cues(){
  const cmd=JSON.parse(edit.value.trim()||'[]');
  if(!Array.isArray(cmd)||cmd.length>1024)throw Error('请填入 JSON 数组，最多 1024 条');
  const resolve=k=>{if(!index.has(k))throw Error('找不到音符 '+k);return index.get(k)};
  return cmd.map(c=>c.pattern?{...c,pattern:c.pattern.map(resolve)}:{...c,id:resolve(c.id)});
 }
 async function enable(save){
  if(!id||!all.length||!ctx){report('请先选择有音符的乐曲，并检查画布支持');return}
  if(pending)return;
  const seq=++epoch;
  pending=true;button.disabled=true;
  try{
   const cmd=cues(),raw=edit.value;
   const identity=id+'|'+JSON.stringify(cmd);
   report('正在载入指法…');
   const table=await (presets??=import('./hand-presets-v2.js').then(m=>m.default).catch(()=>({})));
   if(seq!==epoch)return;
   const record=host.read();
   const source={ticksPerQuarter:record.q,notes:all};
   const next=cache.get(identity)||compile(source,cmd,table[id]||null);
   if(seq!==epoch)return;
   cache.delete(identity);cache.set(identity,next);
   if(cache.size>4)cache.delete(cache.keys().next().value);
   if(save&&cmd.length&&next.unmatched.length){
    const rejected=new Set(next.unmatched);
    if(cmd.some(c=>(c.pattern||[c.id]).some(id=>rejected.has(id))))throw Error('指令冲突或超出跨度，请检查指号');
   }
   plan=next;
   byNote=new Map();
   for(const h of ['left','right'])for(const lane of plan.tracks[h].lanes)
     for(const item of lane)byNote.set(item.id,{hand:h,finger:item.finger});
   accepted=raw;stored=true;
   let note='';
   if(save)try{
    if(cmd.length)localStorage.setItem('piano:fingers:v2:'+id,raw);
    else localStorage.removeItem('piano:fingers:v2:'+id);
   }catch{stored=false;note=' · 本次有效，未能保存'}
   if(save)host.preference(true);
   visible(true);
   const missing=plan.unmatched.length;
   report('候选指法覆盖 '+(all.length-missing)+' / '+all.length+' 次按键'+note+
    (missing?'。另有 '+missing+' 次缺少手别或难以安排指法，已留空。':''));
   return true;
  }catch(e){report('未应用新设置 · '+e.message);return false}
  finally{if(seq===epoch){pending=false;button.disabled=false}}
 }
 button.onclick=()=>{host.preference(!on);if(on){visible(false);report('指法已关闭 · 保留本机调整')}else return enable(false)};
 $('pairSave').onclick=()=>enable(true);
 $('pairCurrent').onclick=list;
 $('zoomDialog').addEventListener('beforetoggle',list);
 function draw(t,geo,left){
  if(!on||!plan)return;
  const width=canvas.clientWidth,height=canvas.clientHeight;
  if(!width||!height)return;
  const dpr=Math.min(2,window.devicePixelRatio||1);
  const lip=keyboard.offsetHeight,compact=stage.classList.contains('compact');
  const stamp=[width,height,lip,compact,dpr,geo.low,geo.whiteWidth,left,t].join('/');
  if(last===stamp)return;last=stamp;
  if(canvas.width!==Math.round(width*dpr)||canvas.height!==Math.round(height*dpr)){
   canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
  }
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,width,height);
  const origin=geo.keys[0].center-left,scale=geo.whiteWidth/23.5;
  const depth=(height-lip)/110;
  const solid=renderer&&!surface.hidden;
  if(solid)renderer.begin(width,height,dpr,origin,scale,lip,depth,colors);
  const project=([x,y,z])=>[origin+scale*x,lip-y*(y<0?depth:lip/124)-z*.065];
  const dots=[];
  function line(points,width,color){
   ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
   ctx.lineWidth=width;ctx.strokeStyle=color;ctx.lineJoin='round';ctx.lineCap='round';ctx.stroke();
  }
  for(const hand of ['left','right']){
   const color=colors[hand];
   function dot(pitch,finger){
    const k=geo.keys[pitch-geo.low];
    if(k)dots.push([k.center-left,compact?lip*.54:lip-(k.black ? .51 : .19)*lip,color,finger]);
   }
   if(style.value==='digits'){
    // No WebGL or joint solution needed for a plain finger number.
    const pose=sample(plan,t,hand);
    if(pose)for(const d of pose.digits)if(d.touch)dot(d.pitch,d.finger);
    continue;
   }
   const frame=at(plan,t,hand,geo.low);
   if(!frame)continue;
   const {f,misses}=frame;
   const weight=Math.min(10,Math.max(3,scale*5.4));
   if(!misses.length&&solid)renderer.draw(frame);
   else if(!misses.length&&(style.value==='bones'||failed)){
    const wrist=project(f.w),roots=f.digits.map(d=>project(d.joints[0]));
    line([project(f.local(0,-70,0)),wrist],weight*3,'#0b1d2ee0');
    ctx.beginPath();ctx.moveTo(...wrist);for(const p of roots)ctx.lineTo(...p);
    ctx.closePath();ctx.fillStyle='#102435a1';ctx.fill();
    for(const d of f.digits){
     const path=[wrist,...d.joints.map(project)];
     line(path,weight+2.2,'#0b1a29de');
     line(path,weight,d.touch?color.bone:'#bacdd9dc');
     for(const [x,y] of path.slice(1,-1)){
      ctx.beginPath();ctx.arc(x,y,weight*.72,0,Math.PI*2);ctx.fillStyle='#0d2433';ctx.fill();
      ctx.beginPath();ctx.arc(x,y,weight*.43,0,Math.PI*2);ctx.fillStyle=d.touch?color.bone:'#e1e9eb';ctx.fill();
     }
    }
    ctx.beginPath();ctx.arc(...wrist,weight*.86,0,Math.PI*2);
    ctx.fillStyle='#0d2433';ctx.fill();ctx.strokeStyle=color.bone;ctx.lineWidth=1.5;ctx.stroke();
   }
   f.digits.forEach((d,i)=>{
    if(!d.touch)return;
    dot(d.activePitch,i+1);
   });
  }
  const radius=compact?Math.max(5.5,Math.min(lip*.44,geo.whiteWidth*.37)):Math.max(7.4,Math.min(11.75,geo.whiteWidth*.405));
  ctx.textAlign='center';ctx.textBaseline='alphabetic';
  for(const point of dots){
   const [x,y,color,num]=point;
   // On a phone give isolated notes a larger numeral. Only shrink crowded
   // neighbours, keeping every marker centred on its key.
   let r=radius;
   if(geo.whiteWidth<2*radius+2)for(const other of dots){
    if(point!==other)r=Math.min(r,Math.max(5,Math.hypot(x-other[0],y-other[1])*.46));
   }
   ctx.font='700 '+Math.round(r*1.37)+'px "Segoe UI",Arial,sans-serif';
   ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);
   const glaze=ctx.createLinearGradient(x,y-r,x,y+r);
   glaze.addColorStop(0,color.light);glaze.addColorStop(.45,color.face);
   ctx.shadowColor='rgba(4,11,21,.56)';ctx.shadowBlur=r*.29*dpr;ctx.shadowOffsetY=r*.13*dpr;
   ctx.fillStyle=glaze;ctx.fill();ctx.shadowColor='transparent';
   ctx.strokeStyle=color.edge;ctx.lineWidth=r>8?1.45:1;ctx.stroke();
   if(r>8){
    ctx.beginPath();ctx.arc(x,y,r-1.34,Math.PI*1.12,Math.PI*1.87);
    ctx.strokeStyle='#fffce692';ctx.lineWidth=.95;ctx.stroke();
   }
   const label=ctx.measureText(num);
   const glyphHeight=label.actualBoundingBoxAscent-label.actualBoundingBoxDescent;
   ctx.fillStyle=color.ink;ctx.fillText(num,x,y+(glyphHeight||r)*.5);
  }
 }
 function paint(...args){try{draw(...args)}catch(e){
  if(renderer&&!surface.hidden){fallback();return paint(...args)}
  on=false;canvas.hidden=true;surface.hidden=true;stage.classList.remove('pairOn');report('已暂停骨架显示，请切换乐曲重试');button.textContent='已关闭';button.setAttribute('aria-pressed','false')}}
 reset();
 function commands(){
   try{const list=JSON.parse(accepted.trim()||'[]');return Array.isArray(list)?list.filter(c=>c&&typeof c==='object'):[]}catch{return []}
 }
 function assignment(note){
   const direct=commands().find(c=>note.sourceNoteIds.includes(c.id));
   return {manual:!!direct,hand:direct?.hand??byNote.get(note.id)?.hand??note.hand,
     finger:direct?.finger??byNote.get(note.id)?.finger};
 }
 async function override(note,side,value,restore){
   if(pending)return {error:'指法正在计算，请稍后重试。'};
   if(accepted!==edit.value)return {error:'设置里有未应用的指法指令，请先检查并保存。'};
   const before=accepted,owner=id;
   let list;
   try{
     list=JSON.parse(before.trim()||'[]');
     if(!Array.isArray(list))throw Error();
   }catch{return {error:'已有的局部指令格式有误，请在设置中检查。'}}
   const index=list.findIndex(c=>note.sourceNoteIds.includes(c?.id));
   if(value){
     // Leave unedited constraints alone. Only add a hand override if it is
     // needed, otherwise every preset phrase in a long score has to be solved.
     const c=index>=0?{...list[index]}:{id:note.id};
     if(side!==note.hand)c.hand=side;else delete c.hand;
     if(value!==1)delete c.under;
     c.finger=value;
     if(index>=0)list[index]=c;else list.push(c);
   }else if(index>=0)list.splice(index,1);
   const raw=restore??(list.length?JSON.stringify(list):'');
   if(raw.length>65536)return {error:'指法指令已达到本机编辑上限。'};
   edit.value=raw;
   const ok=await enable(true);
   if(owner!==id)return {error:'已切换曲目。'};
   if(!ok){edit.value=before;return {error:status.textContent}}
   return {before,stored};
 }
 return {reset,paint,enable,commands,assignment,override,get enabled(){return on}};
}
