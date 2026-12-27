// The transport uses elapsed seconds. The navigation view uses score ticks,
// including the source's meter and tempo changes. Do not interchange the axes.
const $=id=>document.getElementById(id);
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));

export function createStudyMap(readMarkers){
 const rail=document.createElement('div'),map=$('sectionMap'),ctx=map.getContext('2d');
 const navigation=$('navigationDialog'),markers=$('markersDialog');
 rail.id='railPins';rail.setAttribute('aria-hidden','true');$('seekRail').append(rail);
 let view,queued=false;
 function draw(){
   if(!ctx||!view||!navigation.open)return;
   const {score,notes}=view,w=map.clientWidth,h=map.clientHeight;
   if(!w||!h)return;
   const scale=Math.min(2,window.devicePixelRatio||1);
   map.width=Math.round(w*scale);map.height=Math.round(h*scale);ctx.scale(scale,scale);
   const x=t=>clamp(t/score.totalTicks,0,1)*w;
   let low=127,high=0;
   for(const n of notes){low=Math.min(low,n.pitch);high=Math.max(high,n.pitch)}
   const depth=Math.max(12,high-low);
   const y=p=>h/2-((p-(low+high)/2)/depth)*(h-19);
   ctx.fillStyle='#afc7e41f';
   const stride=Math.max(1,Math.ceil(score.measures.length*18/w));
   for(let i=stride;i<score.measures.length;i+=stride)ctx.fillRect(Math.round(x(score.measures[i].startTick)),0,1,h);
   for(let i=Math.floor(low/12);i<=Math.ceil(high/12);i++)ctx.fillRect(0,Math.round(y(i*12)),w,.6);
   const css=getComputedStyle(document.body),read=(key,fallback)=>css.getPropertyValue(key).trim()||fallback;
   const colors={left:read('--mm-l',read('--scene-left','#6cd5d1')),right:read('--mm-r',read('--scene-right','#f6bd79')),unknown:read('--mm-u','#c7b3e6')};
   for(const part of ['left','right','unknown']){
    ctx.fillStyle=colors[part];
    for(const n of notes){
     if(n.hand!==part)continue;
     const len=Math.max(1.4,w*n.durationTick/score.totalTicks);
     ctx.fillRect(x(n.startTick),y(n.pitch)-1.1,len,2.2);
    }
   }
   const {sections,point}=readMarkers();
   for(const m of sections){
     ctx.fillStyle=m.color;const pos=Math.round(x(m.tick));ctx.fillRect(pos,0,1.5,h);ctx.fillRect(pos,0,6,6);
   }
   if(point?.enabled){ctx.fillStyle='#fffef2';ctx.fillRect(x(point.tick)-.5,0,1.5,h)}
   position();
 }
 function position(){
   if(markers.open&&$('markerMeasure').textContent!==$('positionLabel').textContent)$('markerMeasure').textContent=$('positionLabel').textContent;
   if(!navigation.open)return;
   const s=$('progressSlider');
   const fraction=Number(s.value)/(Number(s.max)||1);
   $('positionPin').style.left='calc('+ (fraction*100).toFixed(3)+'% + '+(7-14*fraction).toFixed(2)+'px)';
 }
 function showPins(){
   queued=false;if(!view)return;
   const {sections,point}=readMarkers();
   const {player,score}=view;
   const total=player.timeAtTick(score.totalTicks)||1;
   const pins=[];
   for(const marker of [...sections,...(point?.enabled?[point]:[])]){
     const pin=document.createElement('i');
     pin.className=marker===point?'from':'section';
     pin.style.left=clamp(player.timeAtTick(marker.tick)/total*100,0,100).toFixed(3)+'%';
     if(marker!==point)pin.style.setProperty('--pin',marker.color);
     pins.push(pin);
   }
   rail.replaceChildren(...pins);
   if(navigation.open)draw();
 }
 function refresh(){if(!queued){queued=true;requestAnimationFrame(showPins)}}
 new MutationObserver(draw).observe(navigation,{attributes:true,attributeFilter:['open']});
 new MutationObserver(position).observe(markers,{attributes:true,attributeFilter:['open']});
 if(window.ResizeObserver)new ResizeObserver(draw).observe(map);
 else window.addEventListener('resize',draw);
 return {bindScore(score,notes,player){view={score,notes,player};refresh()},refresh,position};
}

export function mountTempo(){
 const svg=$('tempoScale'),fine=$('speedFine'),label=$('speedLabel');
 const ns='http://www.w3.org/2000/svg';
 const sweep=1.23;
 const polar=(t,r)=>[165+Math.sin((t*2-1)*sweep)*r,165-Math.cos((t*2-1)*sweep)*r].map(n=>n.toFixed(2)).join(' ');
 const add=(tag,attrs={})=>{
  const el=document.createElementNS(ns,tag);
  for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
  svg.append(el);return el;
 };
 const arc=r=>'M'+polar(0,r)+' A'+r+' '+r+' 0 0 1 '+polar(1,r);
 add('path',{d:arc(142),stroke:'#91adc75c','stroke-width':1});
 const marks=[];
 for(let i=0;i<=50;i++){
   const major=i%5===0,t=i/50;
   marks.push(add('path',{d:'M'+polar(t,136)+' L'+polar(t,major?120:129),'stroke-width':major?1.7:1}));
 }
 const valueArc=add('path',{d:arc(142),stroke:'#edc38c','stroke-width':2,pathLength:1});
 const pointer=add('path',{fill:'#ffddb0'});
 const hub=add('circle',{fill:'#ffe1ac',stroke:'#9d734a','stroke-width':1,r:4.8});
 const update=()=>{
   if(!$('speedDialog').open)return;
   const t=clamp((Number(fine.value)-Number(fine.min))/(Number(fine.max)-Number(fine.min)),0,1);
   valueArc.setAttribute('stroke-dasharray',t+' 1');
   pointer.setAttribute('d','M'+polar(t-.013,152)+' L'+polar(t+.013,152)+' L'+polar(t,112)+'Z');
   const [x,y]=polar(t,142).split(' ');hub.setAttribute('cx',x);hub.setAttribute('cy',y);
   marks.forEach((m,i)=>m.setAttribute('stroke',i/50<=t?'#f4d099':'#7e9cad'));
 };
 // Pointer motion along the arc forwards to the native range's existing code.
 const aim=(e,start=false)=>{
   const box=svg.getBoundingClientRect(),x=(e.clientX-box.left)*330/box.width-165,y=165-(e.clientY-box.top)*136/box.height;
   if(start&&Math.hypot(x,y)<90)return false;
   const t=clamp((Math.atan2(x,y)/sweep+1)/2,0,1),step=Number(fine.step);
   const value=Number(fine.min)+Math.round(t*(Number(fine.max)-Number(fine.min))/step)*step;
   if(value!==Number(fine.value)){fine.value=String(value);fine.dispatchEvent(new Event('input',{bubbles:true}))}
   return true;
 };
 let drag=null;
 svg.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||fine.disabled||!aim(e,true))return;
  drag=e.pointerId;svg.setPointerCapture(e.pointerId);e.preventDefault();
 });
 svg.addEventListener('pointermove',e=>{if(e.pointerId===drag)aim(e)});
 for(const event of ['pointerup','pointercancel','lostpointercapture'])svg.addEventListener(event,e=>{if(drag===e.pointerId)drag=null});
 new MutationObserver(update).observe(label,{childList:true,subtree:true,characterData:true});
 new MutationObserver(update).observe($('speedDialog'),{attributes:true,attributeFilter:['open']});
 update();
}
