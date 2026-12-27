const $=id=>document.getElementById(id);

// The thumbnail reads the same laid-out keys, roll and strike line as the
// instrument. Its only clock is a settings change. No second audio or roll loop.
function drawLayout(){
 const canvas=$('layoutPreview'),stage=$('stageWrap'),board=$('keyboard');
 const ctx=canvas.getContext('2d'),w=canvas.clientWidth,h=canvas.clientHeight;
 if(!ctx||!w||!h||!stage.clientWidth||!stage.clientHeight)return;
 const dpr=Math.min(2,window.devicePixelRatio||1);
 canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.scale(dpr,dpr);
 const box=stage.getBoundingClientRect(),b=board.getBoundingClientRect();
 const xs=w/box.width,ys=h/box.height,y=(b.top-box.top)*ys,depth=Math.max(b.height*ys,3);
 const css=getComputedStyle(stage),prop=(k,d)=>css.getPropertyValue(k).trim()||d;
 const left=prop('--mm-l',prop('--scene-left','#78ddd5')),right=prop('--mm-r',prop('--scene-right','#ffcb86'));
 const other=prop('--mm-u',prop('--scene-unknown','#e5c4ef'));
 const map=r=>[(r.left-box.left)*xs,(r.top-box.top)*ys,Math.max(1,r.width*xs-.5),r.height*ys];
 const notes=Array.from($('notes').children).map(n=>[n.classList,map(n.getBoundingClientRect())]);
 const keys=Array.from(board.children).map(k=>[k.classList,map(k.getBoundingClientRect())]);
 for(const [cls,[x,top,width,height]] of notes){
  if(cls.contains('past')||top>=y||top+height<=0)continue;
  ctx.fillStyle=cls.contains('unknown')?other:cls.contains('right')?right:left;
  ctx.fillRect(x,top,width,Math.max(1.5,height-.5));
 }
 ctx.fillStyle='#151922';ctx.fillRect(0,y-1,w,depth+2);
 ctx.fillStyle='#efd0a6';ctx.fillRect(0,y-1,w,.8);
 for(const black of [false,true]){
  for(const [cls,[x,,width]] of keys){
   if(cls.contains('black')!==black)continue;
   ctx.fillStyle=cls.contains('active')?(cls.contains('right')?right:left):black?prop('--mm-ebony','#131c25'):prop('--mm-key-tip','#f4eede');
   ctx.fillRect(x,y,width,black?0.63*depth:depth);
  }
 }
}

export function mountSalon(){
 const dialog=$('zoomDialog'),skin=$('pairStyle'),modeButtons=[...dialog.querySelectorAll('[data-hand]')];
 function updateHand(){
  for(const button of modeButtons)button.setAttribute('aria-pressed',String(button.dataset.hand===skin.value));
  const compact=$('stageWrap').classList.contains('compact');
  $('handModeInfo').textContent=compact&&skin.value!=='digits'?'极简琴键带不显示手型。选择「仅指号」或切回标准琴键。':
     ({skin:'三维手展示落指与抬腕。设备无法绘制时会自动切换为骨架。',veil:'半透明手型让琴键和已奏音条透出来，指号保持清晰。',bones:'连线显示每根手指的位置，指尖数字标出本次按键。',digits:'只标出即将按下的手指编号，也适合极简琴键。'})[skin.value];
 }
 for(const button of modeButtons)button.addEventListener('click',()=>{
  skin.value=button.dataset.hand;skin.dispatchEvent(new Event('change',{bubbles:true}));
 });
 skin.addEventListener('change',updateHand);
 updateHand();
 const shortcuts=dialog.querySelector('.shortcuts');
 const keyboardHelp=document.createElement('details');
 const heading=document.createElement('summary');heading.textContent='外接键盘';
 keyboardHelp.className='external-keys';keyboardHelp.append(heading);
 const compact=matchMedia('(pointer:coarse), (max-width:670px)');
 const adapt=()=>{
  if(compact.matches&&!keyboardHelp.isConnected){
    shortcuts.replaceWith(keyboardHelp);keyboardHelp.append(shortcuts);
  }else if(!compact.matches&&keyboardHelp.isConnected)keyboardHelp.replaceWith(shortcuts);
 };
 adapt();compact.addEventListener?.('change',adapt);

 const songs=$('songsDialog');
 const libraryFocus=()=>{ $('songsTitle').autofocus=matchMedia('(pointer:coarse), (max-width:740px)').matches };
 libraryFocus();$('songsToggle').addEventListener('click',libraryFocus,true);
 $('folioReturn').onclick=()=>songs.close();
 function describeWork(){
  const title=$('workTitle').textContent;
  if($('folioTitle').textContent!==title)$('folioTitle').textContent=title;
  const by=$('workMeta').textContent;
  if($('folioBy').textContent!==by)$('folioBy').textContent=by;
  $('folioPosition').textContent=$('positionLabel').textContent+'　·　'+$('seekCurrent').textContent+' / '+$('seekTotal').textContent;
 }
 const positionObserver=new MutationObserver(describeWork);
 new MutationObserver(()=>{
  positionObserver.disconnect();if(!songs.open)return;
  describeWork();
  for(const id of ['workTitle','positionLabel','seekCurrent','seekTotal'])positionObserver.observe($(id),{childList:true,characterData:true,subtree:true});
 }).observe(songs,{attributes:true,attributeFilter:['open']});


 let queued=false,lastBackground='';
 function refresh(){
  if(queued||!dialog.open)return;
  queued=true;requestAnimationFrame(()=>{
   queued=false;if(!dialog.open)return;
   if(!$('handSettings').hidden)updateHand();
   if(!$('layoutSettings').hidden){
    const key=document.body.dataset.background;
    if(!lastBackground||key!==lastBackground){
     const preview=$('themeButton'),skinStyle=getComputedStyle($('stageWrap'));
     const image=['nocturne','auroral','sidereal','gilt','ricepaper'].includes(key)?'var(--mm-'+key+')':skinStyle.backgroundImage;
     preview.style.setProperty('--preview-paint',image==='none'?'var(--mm-nocturne)':image);
     preview.style.setProperty('--preview-base',skinStyle.backgroundColor);
     lastBackground=key;
    }
    drawLayout();
   }
  });
 }
 for(const ev of ['input','change','click','toggle'])dialog.addEventListener(ev,refresh);
 $('zoomToggle').addEventListener('click',refresh);
 new MutationObserver(refresh).observe(dialog,{attributes:true,attributeFilter:['open']});
 document.addEventListener('pianoroll-theme-change',()=>{lastBackground='';refresh()});
 $('themeDialog').addEventListener('close',()=>{lastBackground='';refresh()});
 if(window.ResizeObserver)new ResizeObserver(refresh).observe($('layoutPreview'));
 else window.addEventListener('resize',refresh);

 // Preserve native range controls and their keyboard, mouse and touch behavior.
 for(const panel of document.querySelectorAll('dialog:not(#themeDialog)')){
  const ranges=[...panel.querySelectorAll('input[type=range]')];
  if(!ranges.length)continue;
  const sync=()=>{if(panel.open)for(const el of ranges)if(!el.disabled||el.value){
   const delta=(+el.max||100)-Number(el.min);
   const v=(delta?Math.max(0,Math.min(1,(+el.value-Number(el.min))/delta))*100:0).toFixed(2)+'%';
   if(el.style.getPropertyValue('--progress')!==v)el.style.setProperty('--progress',v);
  }};
  for(const ev of ['input','change','click','toggle'])panel.addEventListener(ev,sync);
  new MutationObserver(sync).observe(panel,{attributes:true,attributeFilter:['open']});
  const updates=new MutationObserver(sync);
  for(const el of panel.querySelectorAll('output,#progressPercent'))updates.observe(el,{childList:true,subtree:true,characterData:true});
 }
}
