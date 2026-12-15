// A read-only model viewer. The game clock is held by the workbench dialog.
window.EmberViewer=(()=>{
 const $=id=>document.getElementById(id),rad=Math.PI/180;
 function open(m,modal){
  const material=EmberOres[m.ore],lens=(m.layers||[m.mode]).map(i=>Prism.names[i]).join(' · ');
  modal('剑胚模型',`
   <div class="modelBox">
    <div class="modelTools">
     <strong>${material.name}<small>${['流纹','冰晶纹','日轮纹'][m.ore]}</small></strong>
     <div class="modelSwitch" role="group" aria-label="模型着色">
      <button id="metalTone" aria-pressed="true">金属本色</button>
      <button id="lensTone" aria-pressed="false" title="${lens}">指标色</button>
     </div>
    </div>
    <div class="modelStage">
     <canvas id="modelSheet" role="img" aria-label="${material.name}的立体模型，拖动旋转"></canvas>
     <div class="modelStatus"><strong id="modelFace"></strong><span id="modelMode"></span></div>
     <button id="modelZoom" aria-pressed="false" aria-label="放大两倍">2× 放大</button>
     <div id="modelTip"></div>
    </div>
    <div class="modelBar">
     <div id="modelViews" role="group" aria-label="查看角度">
      <button data-angle="0">正面</button><button data-angle="90">侧面</button><button data-angle="180">背面</button>
     </div>
     <div class="modelSpin"><input id="modelAngle" type="range" min="0" max="360" step="1" aria-label="旋转角度"><output for="modelAngle" id="modelDeg"></output></div>
    </div>
   </div>`,true);
  const canvas=$('modelSheet'),ctx=canvas.getContext('2d'),range=$('modelAngle');
  const views=Array.from($('modelViews').children),dialog=$('dialog');
  let degrees=(m.face?180:0)+(m.sideView?90:25),zoom=1,tint=false;
  let grab=null,frame=0,focus=m.geometry.place(m.x)/m.geometry.length;
  const clampFocus=v=>Math.max(.235,Math.min(.765,v));
  const refresh=()=>{if(!frame)frame=requestAnimationFrame(draw)};
  function draw(){
   frame=0;
   if(!dialog.open||!canvas.isConnected)return;
   const w=canvas.clientWidth,h=canvas.clientHeight,s=Math.min(devicePixelRatio||1,2);
   if(!w||!h)return;
   if(canvas.width!==Math.round(w*s)||canvas.height!==Math.round(h*s)){
    canvas.width=Math.round(w*s);canvas.height=Math.round(h*s)
   }
   ctx.setTransform(s,0,0,s,0,0);ctx.clearRect(0,0,w,h);
   const length=354*m.geometry.length,scale=.89*w/length*zoom,phi=degrees*rad;
   const shift=zoom===1?.5:clampFocus(focus);
   ctx.save();ctx.translate(w/2,h/2);ctx.rotate(zoom===1?-.18:-.065);ctx.scale(scale,scale);
   ctx.translate(-58-length*shift,0);
   Workshop.inspect(ctx,m,phi,tint);ctx.restore();
   const face=Math.abs(Math.cos(phi))<.06?'侧面':Math.cos(phi)<0?'背面':'正面';
   $('modelFace').textContent=face;
   $('modelMode').textContent=tint?lens:'金属本色';
   $('modelDeg').textContent=Math.round(degrees)+'°';range.value=degrees;
   range.style.setProperty('--val',degrees/3.6+'%');
   for(const b of views)b.setAttribute('aria-pressed',String(b.textContent===face));
  }
  function setZoom(){
   zoom=zoom===1?2:1;
   const b=$('modelZoom');
   b.textContent=zoom===1?'2× 放大':'1× 还原';b.setAttribute('aria-pressed',String(zoom===2));
   b.setAttribute('aria-label',zoom===1?'放大两倍':'还原全貌');
   $('modelTip').textContent=zoom===1?'拖动旋转 · 双击放大':'左右平移 · 上下旋转';refresh()
  }
  function color(on){
   tint=on;$('lensTone').setAttribute('aria-pressed',String(on));
   $('metalTone').setAttribute('aria-pressed',String(!on));refresh()
  }
  $('metalTone').onclick=()=>color(false);$('lensTone').onclick=()=>color(true);
  $('modelTip').textContent='拖动旋转 · 双击放大';
  $('modelZoom').onclick=setZoom;
  for(const b of views)b.onclick=()=>{degrees=+b.dataset.angle;refresh()};
  range.oninput=()=>{degrees=+range.value;refresh()};
  canvas.onpointerdown=e=>{
   if(e.button!==0||grab)return;
   grab={x:e.clientX,y:e.clientY,id:e.pointerId,angle:degrees,axis:null,focus:clampFocus(focus)};
   canvas.setPointerCapture(e.pointerId)
  };
  canvas.onpointermove=e=>{
   if(grab?.id!==e.pointerId)return;
   const dx=e.clientX-grab.x,dy=e.clientY-grab.y;
   if(!grab.axis){
    if(Math.max(Math.abs(dx),Math.abs(dy))<3)return;
    grab.axis=Math.abs(dx)>Math.abs(dy)?'x':'y'
   }
   if(zoom>1&&grab.axis==='x'){
    focus=clampFocus(grab.focus-dx/(canvas.clientWidth*1.78));refresh();return
   }
   const roll=grab.axis==='x'?dx*360/canvas.clientWidth:-dy*240/canvas.clientHeight;
   degrees=((grab.angle+roll)%360+360)%360;refresh()
  };
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(grab?.id===e.pointerId)grab=null};
  canvas.ondblclick=e=>{
   if(zoom===1)focus=.5+(e.clientX-canvas.getBoundingClientRect().left-canvas.clientWidth*.5)/(.89*canvas.clientWidth);
   setZoom()
  };
  const resize=new ResizeObserver(refresh);resize.observe(canvas);
  dialog.addEventListener('close',()=>{resize.disconnect();cancelAnimationFrame(frame)},{once:true});
  draw()
 }
 return {open}
})();
