// The overview represents the density of physical onsets over elapsed time.
// It never interrogates the audio graph and is drawn only on selection/resize.
import {TPQ} from './score.js';
const $=id=>document.getElementById(id);
export function createConsole(){
 const rail=$('density'), ctx=rail.getContext('2d'), dialog=$('themeDialog');
 const tips=document.createElement('div');
 tips.id='pitchNames'; tips.setAttribute('aria-hidden','true'); $('stageWrap').append(tips);
 const repeated=new Set(), shortcut=$('sceneToggle');
 shortcut.onclick=()=>{shortcut.setAttribute('aria-expanded','true');dialog.showModal()};
 dialog.addEventListener('close',()=>{
  if(!dialog.open&&shortcut.getAttribute('aria-expanded')==='true'){
   shortcut.setAttribute('aria-expanded','false');shortcut.focus({preventScroll:true});
  }
 });
 dialog.addEventListener('click',e=>{
   if(e.target!==dialog)return;
   const b=dialog.getBoundingClientRect();
   if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();
 });
 let density=[],lastTips='';
 function paint(){
  if(!ctx||!density.length)return;
  const w=rail.clientWidth,h=rail.clientHeight;
  if(!w||!h)return;
  const scale=Math.min(2,window.devicePixelRatio||1);
  rail.width=Math.round(w*scale);rail.height=Math.round(h*scale);ctx.scale(scale,scale);
  const count=Math.floor(w/3.4),bins=new Float32Array(count);
  if(count<2)return;
  for(let i=0;i<density.length;i++)bins[Math.floor(i*count/density.length)]+=density[i];
  const peak=Math.max(...bins,1),floor=Math.min(...bins)*.75;
  ctx.fillStyle='#9ab7ca';
  for(let i=0;i<count;i++){
   const x=Math.round(i*w/count), bar=1+Math.round((bins[i]-floor)/(peak-floor)*(h-2));
   ctx.fillRect(x,Math.round((h-bar)/2),1.5,bar);
  }
 }
 if(window.ResizeObserver)new ResizeObserver(paint).observe(rail);
 else window.addEventListener('resize',paint);
 function bindScore(score,notes,player){
  density=new Float32Array(4096);repeated.clear();lastTips='';tips.replaceChildren();
  const length=player.timeAtTick(score.totalTicks),seen=new Map();
  for(const note of notes){
   const progress=length?player.timeAtTick(note.startTick)/length:0;
   density[Math.max(0,Math.min(density.length-1,Math.floor(progress*density.length)))]++;
   // Keep a pitch reminder on its first occurrence, at each bar and after a rest.
   const previous=seen.get(note.pitch),bar=note.sourceSegments?.[0]?.measureId;
   if(previous&&bar===previous.bar&&note.hand===previous.hand&&note.startTick-previous.start<TPQ*3.5)repeated.add(note.id);
   else seen.set(note.pitch,{bar,start:note.startTick,hand:note.hand});
  }
  paint();
 }
 // At most 88 small masks. Reuse the same glyph when notes move across tiles,
 // keeping the actual pitch as DOM text and a plain-text fallback.
 const signs=new Map(), sheet=document.createElement('canvas');
 const canMask=globalThis.CSS?.supports?.('mask-image','linear-gradient(white,white)')||
   globalThis.CSS?.supports?.('-webkit-mask-image','linear-gradient(white,white)');
 function engrave(label){
   if(!canMask)return;
   const value=label.textContent;
   if(!signs.has(value)){
     let url='';
     try{
       sheet.width=value.includes('♯')?109:82;sheet.height=68;
       const pen=sheet.getContext('2d');
       pen.font='bold 64px "Segoe UI", Arial, sans-serif';
       pen.textAlign='center';pen.fillStyle='#fff';
       pen.fillText(value,sheet.width/2,57,sheet.width-4);
       const data=sheet.toDataURL();
       if(data.startsWith('data:image/png'))url='url("'+data+'")';
     }catch{} // Browser privacy controls may disable canvas readback.
     signs.set(value,url);
   }
   const mask=signs.get(value);
   if(!mask)return;
   label.classList.add('engraved');
   label.style.setProperty('--pitch-sign',mask);
 }
 const metrics=document.createElement("canvas").getContext("2d"),measure=new Map();
 if(metrics)metrics.font='600 11px "Segoe UI","Microsoft YaHei",sans-serif';
 function lengthOf(text){if(!measure.has(text))measure.set(text,Math.ceil(metrics?metrics.measureText(text).width:text.length*8));return measure.get(text)}
 function active(pitches,keys,left,width,noteName){
  const wrap=$('stageWrap'),limit=width<=620||wrap.dataset.density!=='full',mode=wrap.dataset.names;
  if(!limit||mode==='off'||!pitches.length||!keys.size){
   if(lastTips){tips.replaceChildren();lastTips=''}return;
  }
  const tag=[...pitches,left,width,mode,keys.values().next().value?.width].join('|');
  if(lastTips===tag)return;lastTips=tag;
  const items=[];
  for(const pitch of pitches){
    const key=keys.get(pitch);if(!key||mode==='octaves'&&pitch%12)continue;
    if(width>620&&wrap.dataset.density==='medium'&&(!key.black||key.noteWidth>=17))continue;
    const x=key.center-left;if(x>=0&&x<=width)items.push({x,text:noteName(pitch)});
  }
  // Fit each cluster around the pitches it names, including chords at either edge.
  const groups=[],margin=5,space=6;
  function place(g){
    g.width=g.textWidth+14;
    g.start=Math.max(margin,Math.min(width-margin-g.width,Math.round((g.low+g.high-g.width)*.5)));
  }
  for(const {x,text} of items.sort((a,b)=>a.x-b.x)){
   const g={text,low:x,high:x,textWidth:lengthOf(text)};place(g);
   while(groups.length){
    const prev=groups.at(-1);
    if(prev.start+prev.width+space<=g.start)break;
    groups.pop();g.low=prev.low;g.text=prev.text+'  '+g.text;
    g.textWidth+=prev.textWidth+lengthOf('  ')+2;place(g);
   }
   groups.push(g);
  }
  tips.replaceChildren(...groups.map(g=>{
   const n=document.createElement('span');n.style.left=g.start+'px';n.style.width=Math.min(width-2*margin,g.width)+'px';
   n.textContent=g.text;return n;
  }));
 }
 return {bindScore,active,repeated,engrave};
}
