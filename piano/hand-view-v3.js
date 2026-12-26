// Optional piano overlay. All input comes from the player's physical key events.
import {createPairer,sample} from './pairing-v2.js';
import {bindRig,rig} from './hand-rig-v2.js';
const compile=createPairer(),at=bindRig(rig);
let presets;
export function mount(host){
 const $=id=>document.getElementById(id);
 const button=$('pairToggle'),status=$('pairStatus'),edit=$('pairEdit');
 const canvas=$('pairCanvas'),ctx=canvas.getContext('2d');
 const stage=$('stageWrap'),keyboard=$('keyboard');
 let plan=null,on=false,epoch=0,id='',pending=false,cache=new Map(),last='',all=[],index=new Map();
 const surface=$('pairSkin'),style=$('pairStyle'),hint=$('pairHint');
 let renderer=null,loading=false,failed=false;
 try{
  const saved=localStorage.getItem('piano:handStyle:v3');
  if(['skin','bones','digits'].includes(saved))style.value=saved;
 }catch{}
 function refreshSkin(){
  stage.dataset.fingers=style.value;
  const wanted=on&&style.value==='skin';
  surface.hidden=!(wanted&&renderer);
  hint.textContent=!wanted?'':failed?'三维显示不可用，已切换为骨架':renderer?'':'正在载入三维手…';
  if(!wanted||renderer||loading||failed)return;
  loading=true;
  import('./hand-skin-v3.js').then(m=>{
   if(on&&style.value==='skin'&&!failed)renderer=m.createSkin(surface);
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
  last='';refreshSkin();if(on)host.redraw();
 };
 function report(msg){status.textContent=msg}
 function visible(v){
  on=v;canvas.hidden=!v;
  stage.classList.toggle('pairOn',v);
  button.textContent=v?'关闭指法':'开启指法';
  button.setAttribute('aria-pressed',String(v));
  last='';refreshSkin();host.layout();
 }
 function reset(){
  epoch++;plan=null;pending=false;button.disabled=false;
  if(on)visible(false);
  button.textContent='开启指法';button.setAttribute('aria-pressed','false');
  const source=host.read();
  id=source.hash;
  all=source.notes;
  index=new Map();
  for(const n of all)for(const alias of n.sourceNoteIds||[n.id])index.set(alias,n.id);
  try{edit.value=localStorage.getItem('piano:fingers:v2:'+id)||''}catch{edit.value=''}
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
   let note='';
   if(save)try{
    if(cmd.length)localStorage.setItem('piano:fingers:v2:'+id,raw);
    else localStorage.removeItem('piano:fingers:v2:'+id);
   }catch{note=' · 本次有效，未能保存'}
   if(save)host.preference(true);
   visible(true);
   const missing=plan.unmatched.length;
   report('候选指法覆盖 '+(all.length-missing)+' / '+all.length+' 次按键'+note+
    (missing?'。另有 '+missing+' 次缺少手别或难以安排指法，已留空。':''));
  }catch(e){report('未应用新设置 · '+e.message)}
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
  if(solid)renderer.begin(width,height,dpr,origin,scale,lip,depth);
  const project=([x,y,z])=>[origin+scale*x,lip-y*(y<0?depth:lip/124)-z*.065];
  const dots=[];
  function line(points,width,color){
   ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
   ctx.lineWidth=width;ctx.strokeStyle=color;ctx.lineJoin='round';ctx.lineCap='round';ctx.stroke();
  }
  for(const hand of ['left','right']){
   const color=hand==='left'?'#55dfc1':'#ffbf66';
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
   const weight=Math.min(12,Math.max(3,scale*7));
   if(!misses.length&&solid)renderer.draw(frame);
   else if(!misses.length){
    const wrist=project(f.w),roots=f.digits.map(d=>project(d.joints[0]));
    line([project(f.local(0,-70,0)),wrist],weight*3,'#142c31da');
    ctx.beginPath();ctx.moveTo(...wrist);for(const p of roots)ctx.lineTo(...p);
    ctx.closePath();ctx.fillStyle='#142c31c9';ctx.fill();
    for(const d of f.digits){
     const path=[wrist,...d.joints.map(project)];
     line(path,weight+2,'#132e33cc');
     line(path,weight,d.touch?color:'#a6bab9d4');
     for(const [x,y] of path.slice(1,-1)){
      ctx.beginPath();ctx.arc(x,y,weight*.36,0,Math.PI*2);ctx.fillStyle='#355253';ctx.fill();
     }
    }
   }
   f.digits.forEach((d,i)=>{
    if(!d.touch)return;
    dot(d.activePitch,i+1);
   });
  }
  for(const [x,y,color,num] of dots){
   const r=compact?Math.max(5.5,Math.min(lip*.48,geo.whiteWidth*.37)):Math.max(6,Math.min(12,geo.whiteWidth*.42));
   ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);
   ctx.fillStyle=color;ctx.fill();ctx.strokeStyle='#112e30';ctx.lineWidth=1.5;ctx.stroke();
   ctx.fillStyle='#112e30';ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.font='bold '+Math.round(r*1.38)+'px sans-serif';ctx.fillText(num,x,y+.5);
  }
 }
 function paint(...args){try{draw(...args)}catch(e){
  if(renderer&&!surface.hidden){fallback();return paint(...args)}
  on=false;canvas.hidden=true;surface.hidden=true;stage.classList.remove('pairOn');report('已暂停骨架显示，请切换乐曲重试');button.textContent='开启指法';button.setAttribute('aria-pressed','false')}}
 reset();
 return {reset,paint,enable,get enabled(){return on}};
}
