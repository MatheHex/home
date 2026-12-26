import {clamp} from './score.js';
import {createDraggableControl} from './controls.js';

const $=id=>document.getElementById(id);
const paths={
  previous:'M5 5v14M19 5 9 12l10 7z',
  next:'M19 5v14M5 5l10 7-10 7z',
  down:'m6 9 6 6 6-6',
  focus:'M8 4H4v4m12-4h4v4M4 16v4h4m8 0h4v-4',
  leave:'M4 8h4V4m12 4h-4V4M8 20v-4H4m12 4v-4h4',
  book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  sliders:'M3 7h3m6 0h9M3 17h9m6 0h3M12 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0m6 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  flag:'M5 21V4c4-3 9 3 15 0l-3 5 3 5c-6 3-11-3-15 0',
  segment:'M4 9V5q0-1 1-1h14q1 0 1 1v4M4 15v4q0 1 1 1h14q1 0 1-1v-4M2 12h20',
  keys:'M3 5h18q1 0 1 1v12q0 1-1 1H3q-1 0-1-1V6q0-1 1-1ZM7 6v8h1V6m8 0v8h1V6m-9 9v4m8-4v4',
  plus:'M12 5v14M5 12h14',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
  retry:'M4 10a8 8 0 1 1 2 8M4 4v6h6',
  pin:'m12 20-8-8a5.3 5.3 0 1 1 8-7 5.3 5.3 0 1 1 8 7Z',
  clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Zm-9-5v5l3 2',
  tune:'M9 17V5l11-2v12M9 17a3 2.6 0 1 1-6 0 3 2.6 0 1 1 6 0Zm11-2a3 2.6 0 1 1-6 0 3 2.6 0 1 1 6 0ZM9 9l11-2',
  file:'M6 3h9l4 4v14H5V3h1Zm8 0v6h5M9 13h6m-6 4h4',
  check:'m4 13 5 5L20 6',
};
export function icon(key){
 const ns='http://www.w3.org/2000/svg';
 const svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.classList.add('glyph');
 path.setAttribute('d',paths[key]);svg.append(path);return svg;
}
document.querySelectorAll('[data-icon]').forEach(node=>node.prepend(icon(node.dataset.icon)));
export function readPreference(key,fallback=null){
 try{return JSON.parse(localStorage.getItem('pianoroll:studio:'+key))??fallback;}catch{return fallback;}
}
export function writePreference(key,value){
 try{localStorage.setItem('pianoroll:studio:'+key,JSON.stringify(value));return true;}catch{return false;}
}
let noticeTimer;
export function notice(message,ms=3200){
 clearTimeout(noticeTimer);
 const box=$('notice');box.textContent=message;box.hidden=!message;
 if(ms&&message)noticeTimer=setTimeout(()=>box.hidden=true,ms);
}

// Only the keyboard's top edge is a time origin. Neither key depth nor the
// height of a hand illustration is added to any score or pointer coordinate.
export function createLayout({repaint,clearEffects,onFocus}){
 const wrap=$('stageWrap'),keyboard=$('keyboard'),handle=$('keyHandle'),scroll=$('stageScroller');
 const saved=readPreference('layout',{});
 let compact=saved?.compact===true;
 let ratio=Number.isFinite(saved?.ratio)?clamp(saved.ratio,.15,1):.67;
 let labels=['auto','off','octaves'].includes(saved?.labels)?saved.labels:'auto';
 let gesture,anchor=0,keyHeight=0,focused=false;
 function save(){writePreference('layout',{compact,ratio,labels});}
 function place(changed=false){
   const height=wrap.clientHeight,width=wrap.clientWidth;
   if(!height||!width)return;
   const hands=wrap.classList.contains('pairOn');
   const normal=Math.round(clamp(Math.min(width*.167,height*(hands?.197:.166)),Math.min(52,height*.25),hands?185:135));
   keyHeight=compact?Math.round(clamp(height*.027,12,21)):normal;
   const max=Math.max(0,height-keyHeight),min=Math.min(max,Math.max(55,Math.round(height*.15)));
   const next=clamp(Math.round(ratio*height),min,max);
   if(changed&&next!==anchor)clearEffects();
   anchor=next;
   const handHeight=Math.min(height-anchor,Math.round(normal*1.74));
   wrap.style.setProperty('--strike-y',anchor+'px');
   wrap.style.setProperty('--depth',keyHeight+'px');
   wrap.style.setProperty('--hand-height',handHeight+'px');
   wrap.classList.toggle('compact',compact);
   wrap.dataset.names=labels;
   const percent=Math.round(100*anchor/height);
   $('keyboardY').max=Math.round(100*max/height);$('keyboardY').min=Math.round(100*min/height);
   $('keyboardY').value=percent;$('keyboardYValue').textContent=percent+'%';
   handle.setAttribute('aria-label','键盘高度 '+percent+'%，方向键移动，回车切换极简');
   keyboard.setAttribute('aria-label',compact?'极简钢琴键带':'可拖动的钢琴键盘');
   $('showNotes').value=labels;
   for(const id of ['slimToggle','slimKeys','normalKeys'])$(id).setAttribute('aria-pressed',String(id==='normalKeys'?!compact:compact));
   $('slimToggle').title=compact?'恢复标准琴键':'切换极简琴键';
   $('slimToggle').setAttribute('aria-label',$('slimToggle').title);
   if(changed)repaint();
 }
 function changeSize(slim){compact=slim;place(true);save();}
 function move(y){ratio=clamp(y/Math.max(1,wrap.clientHeight),.15,1);place(true);}
 const release=()=>{
   if(!gesture)return;
   const g=gesture;gesture=null;
   wrap.classList.remove('positioning');
   try{g.target.releasePointerCapture(g.id);}catch{}
   save();
 };
 for(const target of [handle,keyboard]){
   target.addEventListener('pointerdown',e=>{
     if(gesture||!e.isPrimary||e.button!==0)return;
     gesture={id:e.pointerId,x:e.clientX,y:e.clientY,left:scroll.scrollLeft,anchor,target};
     target.setPointerCapture?.(e.pointerId);
     wrap.classList.add('positioning');
   });
   target.addEventListener('pointermove',e=>{
     if(gesture?.id!==e.pointerId)return;
     const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
     if(!gesture.dragging&&Math.hypot(dx,dy)<4)return;
     gesture.dragging=true;e.preventDefault();
     scroll.scrollLeft=gesture.left-dx;
     move(gesture.anchor+dy);
   });
   for(const event of ['pointerup','lostpointercapture','pointercancel'])target.addEventListener(event,e=>{if(e.pointerId===gesture?.id)release();});
 }
 window.addEventListener('blur',release);window.addEventListener('pagehide',release);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)release()});
 handle.addEventListener('keydown',e=>{
   if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
   e.preventDefault();const step=e.shiftKey?2:16;
   if(e.key==='ArrowLeft'||e.key==='ArrowRight')scroll.scrollLeft+=e.key==='ArrowLeft'?-32:32;
   else move(e.key==='Home'?wrap.clientHeight*.67:e.key==='End'?wrap.clientHeight:anchor+(e.key==='ArrowUp'?-step:step));
   save();
 });
 handle.onclick=e=>{if(e.detail===0||e.detail===2)changeSize(!compact)};
 $('slimToggle').onclick=()=>changeSize(!compact);
 $('normalKeys').onclick=()=>changeSize(false);$('slimKeys').onclick=()=>changeSize(true);
 $('resetKeys').onclick=()=>{ratio=.67;changeSize(false)};
 $('keyboardY').oninput=e=>{ratio=+e.target.value/100;place(true);save();};
 $('showNotes').onchange=e=>{labels=e.target.value;place(true);save();};
 function focus(value=!focused){
   focused=value;
   document.body.classList.toggle('focus-mode',focused);
   $('focusToggle').replaceChildren(icon(focused?'leave':'focus'));
   $('focusToggle').setAttribute('aria-pressed',String(focused));
   $('focusToggle').title=focused?'退出专注 (Esc)':'专注模式 (F)';
   $('focusToggle').setAttribute('aria-label',focused?'退出专注':'专注模式');
   onFocus();place(true);
 }
 $('focusToggle').onclick=()=>focus();
 return {place,release,focus,get focused(){return focused;},get y(){return anchor;},get depth(){return keyHeight;}};
}

export function dockButtons(actions) {
 const layer=$('floatingControlLayer');
 const bounds=()=>({left:0,top:0,right:layer.clientWidth,bottom:layer.clientHeight});
 const controllers=[];
 const items=[['playButton','playSlot'],['checkpointToggle','checkpointSlot'],['markersToggle','markersSlot']];
 const moved=new Set();
 function dock(reset=false){
   if(reset)moved.clear();
   for(const [i,[id,slot]] of items.entries()){
     const node=$(id),box=$(slot).getBoundingClientRect();
     if(!box.width||!box.height)continue;
     if(moved.has(id)){controllers[i].refresh();continue;}
     node.classList.remove('detached');
     controllers[i].setPosition({left:box.left,top:box.top});
   }
 }
 items.forEach(([id,slot])=>{
   const element=$(id);
   controllers.push(createDraggableControl({
     element,getBounds:bounds,onTap:actions[id],
     onMove:(pos,{source})=>{
       if(source!=='pointer'&&source!=='keyboard')return;
       moved.add(id);element.classList.add('detached');
     },
     onCommit:pos=>{
       const b=$(slot).getBoundingClientRect();
       if(Math.hypot(b.left-pos.left,b.top-pos.top)<24){
         moved.delete(id);dock();
       }
     }
   }));
   $(slot).ondblclick=()=>dock(true);
 });
 $('resetDock').onclick=()=>{dock(true);$('resetDock').textContent='按钮已归位';setTimeout(()=>$('resetDock').textContent='恢复按钮位置',1200);};
 if(window.ResizeObserver){
   const observer=new ResizeObserver(()=>dock());
   for(const [,slot] of items)observer.observe($(slot));
 }
 document.fonts?.ready.then(()=>dock());
 dock();
 return {controllers,dock};
}
