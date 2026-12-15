// The same material axis as the workbench position slider, even after a flip.
window.EmberGauge=(()=>{
 'use strict';
 const low=80,high=105;
 const clamp=v=>Math.max(0,Math.min(1,v));
 const grade=v=>v<low?'偏薄':v>high?'偏厚':'达标';
 const color=v=>v<low?'#5db5ff':v<=high?'#60edbc':v<135?'#ffb653':'#ff786a';
 const percent=v=>v.toFixed(1)+'%';

 function mount(root,aim){
  root.innerHTML=`
   <div class="tg-head">
    <h3>厚度监控</h3>
    <span class="tg-pass">达标 <b></b></span>
    <span class="tg-hint">拖动色带定位</span>
    <button type="button" class="tg-min">最薄 <b></b></button>
    <button type="button" class="tg-max">最厚 <b></b></button>
   </div>
   <div class="tg-band">
    <div class="tg-scale" aria-hidden="true"><span>偏厚</span><b>${low}–${high}%</b><span>偏薄</span></div>
    <div class="tg-plot">
     <canvas aria-hidden="true"></canvas>
     <input type="range" min="0" step="1" aria-label="沿厚度图定位" title="拖动查看沿坯厚度">
    </div>
   </div>`;
  const q=s=>root.querySelector(s);
  const cv=q('canvas'),ctx=cv.getContext('2d'),scan=q('input');
  const thinnest=q('.tg-min'),thickest=q('.tg-max'),progress=q('.tg-pass b');
  let values=[],first=0,last=0,mesh=null,cursor=-1;
  let owner=null;
  const goto=i=>aim(i/Math.max(1,values.length-1));
  thinnest.onclick=()=>goto(first);
  thickest.onclick=()=>goto(last);
  scan.oninput=()=>goto(+scan.value);
  function seek(e){
   const bounds=scan.getBoundingClientRect();
   if(bounds.width)goto(Math.round(clamp((e.clientX-bounds.left)/bounds.width)*(values.length-1)))
  }
  scan.onpointerdown=e=>{
   if(e.button!==0||owner!==null)return;
   e.preventDefault();
   owner=e.pointerId;scan.setPointerCapture(owner);seek(e)
  };
  scan.onpointermove=e=>{if(owner===e.pointerId)seek(e)};
  scan.onpointerup=scan.onpointercancel=scan.onlostpointercapture=e=>{if(e.pointerId===owner)owner=null};
  function summarize(cells){
   values=cells.map(p=>Math.round(p.height*100*10)/10);
   scan.max=values.length-1;
   let passed=0;
   first=last=0;
   values.forEach((v,i)=>{
    if(cells[i].height<cells[first].height)first=i;
    if(cells[i].height>cells[last].height)last=i;
    if(v>=low&&v<=high)passed++
   });
   for(const [btn,i,label] of [[thinnest,first,'最薄'],[thickest,last,'最厚']]){
    const value=values[i];
    btn.querySelector('b').textContent=percent(value);
    btn.style.setProperty('--tg-tone',color(value));
    btn.title='定位'+label+'处 · 全长 '+Math.round(100*i/(values.length-1))+'%';
    btn.setAttribute('aria-label',btn.title+'，厚度 '+percent(value))
   }
   progress.textContent=Math.round(passed/values.length*100)+'%';
   progress.title=passed+' / '+values.length+' 段在目标范围内';
   progress.classList.toggle('all',passed===values.length)
  }
  function draw(model){
   const cells=model.geometry.cells,x=Math.round(clamp(model.x)*(cells.length-1));
   const w=cv.clientWidth,h=cv.clientHeight,dpr=Math.min(2,window.devicePixelRatio||1);
   const width=Math.round(w*dpr),height=Math.round(h*dpr);
   if(mesh===cells&&cursor===x&&cv.width===width&&cv.height===height)return;
   if(mesh!==cells){summarize(cells);mesh=cells}
   cursor=x;scan.value=x;
   scan.setAttribute('aria-valuetext','位置 '+Math.round(x*100/(values.length-1))+'%，厚度 '+percent(values[x])+'，'+grade(values[x]));
   if(!w||!h){cursor=-1;return}
   if(cv.width!==width)cv.width=width;
   if(cv.height!==height)cv.height=height;
   ctx.setTransform(width/w,0,0,height/h,0,0);
   // Three fixed zones keep boundaries still as the profile changes. Each
   // zone uses its own display scale to keep small undershoots visible.
   const top=Math.round(h*.31),bottom=h-top;
   const Y=v=>v>high?top-2-clamp((v-high)/95)*(top-6):
    v<low?bottom+2+clamp((low-v)/10)*(top-6):bottom-2-(v-low)/(high-low)*(bottom-top-4);
   const pitch=(w-2)/(values.length-1),X=i=>1+pitch*i;
   ctx.fillStyle='#231d1d';ctx.fillRect(0,0,w,top);
   ctx.fillStyle='#12312e';ctx.fillRect(0,top,w,bottom-top);
   ctx.fillStyle='#102135';ctx.fillRect(0,bottom,w,h-bottom);
   ctx.fillStyle='#d4f2ff18';
   for(let j=1;j<10;j++)ctx.fillRect(Math.round(w*j/10),0,1,h);
   ctx.fillStyle='#96edd059';
   for(const y of [top,bottom])for(let j=0;j<w;j+=6)ctx.fillRect(j,y,3,1);
   for(let i=0;i<values.length;i++){
    const start=X(i-.5),y=Y(values[i]),v=values[i];
    ctx.fillStyle=color(v);
    ctx.globalAlpha=.28;ctx.fillRect(start,y,Math.max(1,pitch-.65),h-y);
    ctx.globalAlpha=1;ctx.fillRect(start,y-1.3,pitch+.15,2.6)
   }
   const selected=Math.min(w-4,Math.max(4,X(cursor))),level=Y(values[cursor]);
   ctx.fillStyle='#0c111ad9';ctx.fillRect(selected-2,0,4,h);
   ctx.fillStyle='#fff';ctx.fillRect(selected-.8,0,1.6,h);
   ctx.beginPath();ctx.arc(selected,level,3.2,0,Math.PI*2);ctx.fill();
   ctx.strokeStyle='#0b1620';ctx.lineWidth=1.25;ctx.stroke()
  }
  return {draw}
 }
 return {mount}
})();
