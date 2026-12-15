(() => {
'use strict';
const $=id=>document.getElementById(id), $$=s=>Array.from(document.querySelectorAll(s)),
      nf=n=>n.toFixed(1),pct=n=>Math.round(n*100)+'%',limit=(v,a,b)=>Math.max(a,Math.min(v,b)),
      fmt=t=>[Math.floor((t+1e-7)/60),Math.floor((t+1e-7)%60)].map(n=>String(n).padStart(2,'0')).join(':'),
      palette=['#ff873e','#4cd7d4','#c392ff','#72efb8','#ffca53','#92c0ff'], names=Prism.names, weights=['小锤','大锤','液压锤'];
const icons={
 cube:'M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
 book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15',
 turn:'M4 8a9 9 0 0 1 16-1l2 4m0-6v6h-6M20 16A9 9 0 0 1 4 17l-2-4m0 6v-6h6',
 fold:'M3 5h18v14H3zM3 5l9 4v10l-9-4zM12 5v1m4 4h2m-2 4h2',
 wave:'M12 2c-2 4-6 7-6 11a6 6 0 0 0 12 0c0-4-4-7-6-11ZM3 21l4-1 5 1 5-1 4 1',
 warn:'M12 3 2 21h20L12 3ZM12 9v5m0 3v.1',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
 pause:'M6 4h3v16H6zM15 4h3v16h-3z',play:'M6 4l13 8-13 8z',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2.3q-2 1.2-2 3M12 17h.01',
 mute:'M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5',
 sound:'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14',
 flame:'M13 2c1 5-4 6-3 10-2-1-3-3-3-4-3 3-5 8-1 12a9 9 0 0 0 12-1c5-7-2-14-5-17ZM12 14c-2 2-4 6 0 7s4-4 0-7Z',
 cool:'M2 8h12a3 3 0 1 0-3-3M2 12h17a3 3 0 1 0-3-3M4 16h9a3 3 0 1 1-3 3',
 tap:'M8 13V6a2 2 0 1 1 4 0v6-2a1.8 1.8 0 1 1 3.6 0v2a1.8 1.8 0 1 1 3.6 0v4q0 3-3 6h-7l-6-7c-1.1-2 1-3.1 2.5-2l2.3 2M4 8a6.2 6.2 0 1 1 12-3',
 zoom:'M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6',
 shrink:'M3 9h6V3m6 0v6h6M9 21v-6H3m18 0h-6v6',
 thermo:'M9 13V5a3 3 0 0 1 6 0v8a5 5 0 1 1-6 0ZM12 8v10M18 5h2m-2 4h2M11 17a1 1 0 1 0 2 0 1 1 0 1 0-2 0',
 pulse:'M2 12h5l3-9 4 18 3-9h5',
 gem:'M2 9l5-6h10l5 6-10 12ZM3 9h8l-2 4 4 1-1 6M13 3l-2 6m5 0h5',
 control:'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10M7 6a2 2 0 1 1 4 0 2 2 0 1 1-4 0m6 6a2 2 0 1 1 4 0 2 2 0 1 1-4 0m-6 6a2 2 0 1 1 4 0 2 2 0 1 1-4 0',
 reset:'M4 4v6h6M4 10a8.5 8.5 0 1 1 1 7',
 tongs:'M4 3l4 4h3l9 14M20 3l-4 4h-3L4 21M9 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
 hammer:'M3 21l-1-2L13 8l3 3L5 22zM8 4l4-2 4 2 6 6-5 5-3-3m-3-3L8 6z',
 target:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 2v5m0 10v5M2 12h5m10 0h5M12 12h.01',
 focus:'M9 4H4v16h5M15 4h5v16h-5M8 12h8',
 repeat:'M16 2l4 4-4 4m4-4H8a5 5 0 0 0-5 5M8 22l-4-4 4-4m-4 4h12a5 5 0 0 0 5-5',
 stop:'M5 5h14v14H5z',history:'M3 3v6h6M3 9a9 9 0 1 1 0 6M12 7v5l3 2',
 graph:'M3 3v18h18M7 15l4-5 4 3 6-8',
 close:'M5 5l14 14M5 19 19 5'
};
function icon(i,name){
 if(i.dataset.ready===name)return;
 i.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[name]+'" '+(['pause','play','stop'].includes(name)?'style="fill:currentColor"':'')+'/></svg>';i.dataset.ready=name
}
$$('i[data-icon]').forEach(i=>icon(i,i.dataset.icon));
const ctx=$('scene').getContext('2d',{alpha:false}),sfx=window.SmithSound;
let m,paused=false,speed=1,sound=false,notifyTime,heldRepeat=false;
const large=()=> $('main').classList.contains('large');
const motion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const text=(n,s)=>{if(n.textContent!==s)n.textContent=s};
const setIcon=(id,k)=>icon($(id).querySelector('i'),k);
function title(id,s){$(id).title=s;$(id).setAttribute('aria-label',s)}
function notify(msg){$('toast').hidden=false;text($('toast'),msg);clearTimeout(notifyTime);notifyTime=setTimeout(()=>$('toast').hidden=true,1800)}
const toggleButtons=(buttons,idx)=>buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===idx)));
let stacking=false,modeKey='';
const meters=names.map((name,i)=>{
 const b=document.createElement('button');
 b.innerHTML='<span><b>'+name+'</b><em></em><strong></strong></span><div class="rail"><i></i><u></u></div><small><span></span><span></span></small>';
 b.onclick=()=>{
  let ids=[i];
  if(stacking){
   ids=m.layers.slice();
   if(ids.includes(i)){if(ids.length===1)return;ids.splice(ids.indexOf(i),1)}
   else{if(ids.length===3)ids.shift();ids.push(i)}
  }
  mode(ids.at(-1),ids);swapGlasses(m.mode,ids.map(j=>names[j]).join(' + ')+'镜')
 };
 $('meters').append(b);
 return {b,val:b.querySelector('strong'),mark:b.querySelector('em'),rail:b.querySelector('.rail'),range:b.querySelector('small span'),tag:b.querySelector('small span:last-child')}
});
function mode(id,ids=[id]){
 m.mode=id;m.layers=ids;
 $('modes').style.setProperty('--on',palette[id]);
 text($('cycleLens'),'换眼镜 · '+names[id]);
 text($('lensOrder'),ids.length>1?'上→下 '+ids.map(j=>names[j]).join(' / '):names[id]+'镜');
 $('stack').setAttribute('aria-pressed',String(stacking));
 text($('stack'),stacking?'叠加 '+ids.length+'/3':'叠加 ＋');
 meters.forEach(({b,mark},j)=>{
  b.setAttribute('aria-pressed',String(ids.includes(j)));
  text(mark,stacking&&ids.includes(j)?String(ids.indexOf(j)+1):'')
 });
 updateMarker();draw(0)
}
$('cycleLens').onclick=()=>{
 const i=(m.mode+1)%names.length;stacking=false;mode(i);swapGlasses(i,names[i]+'镜')
};
$('stack').onclick=()=>{
 stacking=!stacking;mode(m.mode);
 if(stacking)notify('点读数条添加图层，最多三层')
};
function updateMarker(){
 const scales=Prism.config(m.ore);
 meters.forEach(({b,val,rail,range,tag},i)=>{
  const s=scales[i],v=Math.round(Prism.value(m,i,m.index)*10)/10,k=s.at(v),band=s.bands[k];
  if(b.dataset.ore!==String(m.ore)){
   b.dataset.ore=m.ore;rail.style.background=s.gradient;
   rail.style.setProperty('--lo',s.lo+'%');rail.style.setProperty('--hi',s.hi+'%');
   text(range,'荐 '+s.lo+'–'+s.hi)
  }
  text(val,nf(v));text(tag,band.label);b.style.setProperty('--ink',band.color);rail.style.setProperty('--v',v+'%');
  const key=m.ore+'-'+i+'-'+k;
  if(m.mode===i&&modeKey!==key){
   modeKey=key;text($('keyTitle'),s.name+'镜 · '+band.label);$('keyBody').innerHTML=Prism.legend(s,v)
  }
 })
}
function cueState(h){
 if(h.tooThin)return ['stop','warn','可能过薄','厚度将低于 80%'];
 if(h.weight===2){
  const at=m.geometry.cells[m.index];
  if(at.height<=1.05)return ['wait','target','此处已达标','检查最厚处'];
  return ['ready','hammer','快速压薄','此处厚 '+Math.round(at.height*100)+'%']
 }
 const change=Number(nf(h.delta));
 const detail='应力预计'+(change>0?'升 ':'降 ')+nf(Math.abs(change));
 if(h.cracked)return ['stop','warn','暂缓下锤','可能开裂'];
 if(change>0)return ['stop','warn','暂缓下锤',detail];
 if(change===0)return ['wait','target','换个落点','应力不变'];
 if(h.delta>-3)return ['wait','clock','效果较弱',change===-3?'预计降幅 < 3':detail];
 return ['ready','hammer','现在下锤',detail]
}
function updateCue(){
 const cue=$('cue'),hit=$('hit');
 const forecast=m.jet||game.done||busy()||outside||paused||returnAfter?null:m.previewStrike();
 if(!forecast){
  cue.hidden=true;hit.classList.remove('ready');hit.removeAttribute('aria-describedby');return
 }
 const [kind,symbol,label,detail]=cueState(forecast);
 const spot=(Workshop.position(m.x,m)*100).toFixed(2)+'%';
 if(cue.style.getPropertyValue('--spot')!==spot)cue.style.setProperty('--spot',spot);
 if(cue.dataset.kind!==kind)cue.dataset.kind=kind;
 setIcon('cue',symbol);text($('cueTitle'),label);text($('cueDetail'),detail);
 const action=$('cueAction');
 if(action.disabled!==(kind!=='ready'))action.disabled=kind!=='ready';
 if(action.getAttribute('aria-label')!==label)action.setAttribute('aria-label',label);
 if(cue.hidden)hit.setAttribute('aria-describedby','cueTitle cueDetail');
 cue.hidden=false;hit.classList.toggle('ready',kind==='ready')
}
const {Journey,positions,names:runes,face}=EmberJourney;
let game,works=Journey.works(),outside=false,turnTime=null,pendingTask=null,saveTimer=0;
let memoryOnly=false,lastSave=0;
const busy=()=>turnTime!==null||!!pendingTask;
const seals=runes.map((name,i)=>{
 const btn=document.createElement('button'),cv=document.createElement('canvas');
 cv.width=cv.height=24;cv.setAttribute('aria-hidden','true');
 btn.append(cv);$('seals').append(btn);
 btn.onclick=()=>{
  if(outside||busy()||game.done)return;
  aim(positions[i])
 };
 return btn
});
// Use material coordinates for both traces, independent of camera and length.
const thickness=EmberGauge.mount($('thickness'),x=>{if(!busy()&&!outside)aim(x)});
const tools=$$('#weights button');
const maps=[0,1].map(f=>$('map'+f).querySelector('canvas'));
const compactLayout=matchMedia('(max-width:800px)');
function arrangeTools(){
 const phone=compactLayout.matches;
 const move=(id,el)=>$(id).after(el);
 move(phone?'mobileTools':'toolsHome',$('weights'));
 move(phone?'mobileHunt':'huntHome',$('hunt'));
}
function chooseTool(i){
 if(game.done||i===2&&!m.fused)return;
 m.weight=i;toolStatus();updateCue();draw(0)
}
function toolStatus(){
 toggleButtons(tools,m.weight);
 tools.forEach((b,i)=>b.disabled=game.done||i===2&&!m.fused);
 tools[2].title=m.fused?'大范围压薄厚坯':'对折融合后解锁';
 $('weights').classList.toggle('locked',!m.fused);
 text($('toolHint'),['局部微调','宽幅锤击','双面快速压薄'][m.weight]);
 text($('hit').querySelector('span'),m.weight===2?'压扁':'下锤');
 text($('stockType'),m.fused?'双层坯':'单层坯');
}
function inspectTarget(side,x,showLens){
 if(game.done||outside||busy())return;
 trigger(()=>{
  if(showLens&&(m.mode!==1||m.layers.length>1)){stacking=false;mode(1);swapGlasses(1,'应力镜')}
  aim(x);
  if(m.face!==side)flip()
 })
}
function locatePeak(){
 const a=EmberJourney.inspect(m);
 inspectTarget(a.peakFace,a.peakX,true)
}
function locateThick(){
 const a=EmberJourney.inspect(m);
 if(!a.fused){trigger(fold);return}
 inspectTarget(m.face,a.minThickness<80?a.thinX:a.thickX,false)
}
$('heatReady').onclick=()=>{
 const a=EmberHeat.survey(m);
 if(a.coverage>=95)trigger(treatment);
 else locateHeat(a.problem)
};
$('meanSpot').onclick=()=>inspectTarget(m.face,m.x,true);
$('peakSpot').onclick=locatePeak;
$('thickSpot').onclick=locateThick;
maps.forEach((cv,f)=>{
 $('map'+f).onclick=e=>{
  const r=cv.getBoundingClientRect();
  let spot=limit((e.clientX-r.left)/r.width,0,1);
  if(e.detail===0||e.clientX<r.left){
   const side=f===m.face?m:m.reverse;
   spot=side.base.indexOf(Math.max(...side.base))/(m.n-1)
  }
  inspectTarget(f,spot,true)
 }
});
$('goalInfo').onclick=()=>modal('神剑鉴定',`
 <p>鉴定检查正反两面共 194 个位置。锤击瞬间跳动的光波不扣分，留下的应力才计分。点击正、背色带可定位到具体位置，白线标出当前落点。</p>
 <h3>应力释放　50 分</h3><p>两面平均残余应力 ≤ 7，任何位置 ≤ 12。峰值达标的部分显示为绿色。即使只有一个位置超标，最高也只有 94 分。</p>
 <h3>融合塑形　20 分</h3><p>将整坯对折成 U 形，放入模具，撒上融合粉并合为双层坯。所有区段厚度均需保持在初始厚度的 80%–105% 之间。液压锤能同时改变两面厚度，释放的应力很少。</p>
 <h3>双面印记　10 分</h3><p>每对印记 2 分。星火只计收藏。</p>
 <h3>淬火与回火　20 分</h3><p>入水时和回火结束时，双面温区覆盖率都要达到 95%。每段只在表温和芯温同时达标时计入。回火后的最低韧性也要达到材料目标。热处理会改变残余应力，鉴定取最终值。跳过热处理最高 80 分。</p>
 <p>未融合最高 59 分。任何区段过厚、过薄或出现裂纹最高 84 分。满足全部条件即可获得 100 分神剑，估价 50,000 金币。</p>
 <p><a href="v14-demo.mp4">观看融合演示</a>　<a href="roadmap.html#value">试算估价</a>　<a href="replays.html">查看旧版双局录像</a></p>`);
function goalNext(a){
 if(!a.fused)return ['整坯对折后解锁液压锤','对折融合',()=>trigger(fold)];
 if(a.minThickness<80)return ['过薄 · '+pct(a.thinX)+' 处低于 80%','定位薄段',locateThick];
 if(a.maxThickness>105)return ['厚坯尚未压匀 · '+pct(a.thickX)+' 处','定位厚段',locateThick];
 if(a.peak>12||a.mean>7)return [face(a.peakFace)+' '+pct(a.peakX)+' 处应力最高','定位峰值',locatePeak];
 if(game.paired<5)return ['双面应力达标 · 补齐印记','定位印记',()=>{
  const row=game.data.marks[m.face],f=row.includes(false)?m.face:1-m.face;
  inspectTarget(f,positions[game.data.marks[f].indexOf(false)],false)
 }];
 return [a.cracked?'有裂纹 · 可继续鉴定':'检查温区与最低韧性','前往淬火',()=>trigger(treatment)]
}
$('goalAction').onclick=()=>goalNext(EmberJourney.inspect(m))[2]();
function paintGoal(){
 const a=EmberJourney.inspect(m);
 const thin=a.minThickness<80&&a.fused;
 const spot=$('thickSpot');
 text(spot.firstElementChild,thin?'最薄处':'最厚处');
 text(spot.lastElementChild,thin?'≥ 80%':'≤ 105%');
 spot.title=!a.fused?'对折融合':thin?'定位最薄处':'定位最厚处';
 const preflight=EmberHeat.survey(m),ready=$('heatReady');
 ready.disabled=game.done;
 text(ready.firstElementChild,'入水 '+preflight.lo+'–'+preflight.hi);
 text(ready.querySelector('b'),'覆盖 '+preflight.coverage+'%');
 text(ready.lastElementChild,'芯温 '+nf(m.core[m.index])+' ›');
 ready.dataset.pass=preflight.coverage>=95;
 const metrics=[['meanSpot',a.mean,7],['peakSpot',a.peak,12],['thickSpot',thin?a.minThickness:a.maxThickness,105]];
 for(const [id,v,limit] of metrics){
  const b=$(id),pre=id==='thickSpot'&&!a.fused;
  text(b.querySelector('strong'),pre?'未融合':nf(v)+(id==='thickSpot'?'%':''));
  b.dataset.state=pre?'off':v<=limit&&!(thin&&id==='thickSpot')?'ok':'wait';
  b.disabled=game.done
 }
 const tone=Prism.config(m.ore)[1];
 maps.forEach((cv,f)=>{
  const side=f===m.face?m:m.reverse;
  const c=cv.getContext('2d'),W=cv.width,H=cv.height;
  for(let j=0;j<m.n;j++){
   const level=side.base[j],dx=W/m.n,left=Math.floor(j*dx);
   c.fillStyle=level<12.05?'#42e7af':tone.bands[Math.max(1,tone.at(level))].color;
   c.fillRect(left,0,Math.ceil(dx)+1,H);
   c.fillStyle='#11152585';c.fillRect(left,0,1,H);
   if(side.cracks[j]>=.14){c.fillStyle='#ff1036';c.fillRect(left,0,Math.ceil(dx),H);c.fillStyle='#280f1a';c.fillRect(left,H*.4,Math.ceil(dx),H*.2)}
  }
  if(f===a.peakFace){
   const left=limit(Math.round(a.peakX*W),7,W-7);
   c.fillStyle='#101620';c.beginPath();c.moveTo(left-8,0);c.lineTo(left+8,0);c.lineTo(left,16);c.fill()
  }
  if(f===m.face){
   const x=limit(Math.round(m.x*W),3,W-3);
   c.fillStyle='#111623';c.fillRect(x-4,0,8,H);c.fillStyle='#fff';c.fillRect(x-2,0,4,H)
  }
  $('map'+f).classList.toggle('active',f===m.face);$('map'+f).disabled=game.done
 });
 const [tip,action]=goalNext(a);
 text($('goalState'),a.cracked?(a.fused?'有裂纹 · 最高 84 分':'单层坯 · 有裂纹'):a.fused?'双层坯 · 无裂纹':'单层坯 · 待融合');
 $('goalState').classList.toggle('injured',a.cracked);
 text($('goalTip'),game.done?'本局已结束':tip);
 text($('goalAction'),action);$('goalAction').hidden=game.done
}

function quest(){
 const d=game.data,paired=game.paired,here=d.marks[m.face].filter(Boolean).length;
 text($('shelfCount'),String(works.length));text($('faceName'),face(m.face));
 text($('pairCount'),paired+' / 5');
 $('quest').classList.toggle('back',!!m.face);
 $('quest').classList.toggle('done',game.done);
 $('main').classList.toggle('completed',game.done);
 $('main').classList.toggle('busy',busy());
 $('cleared').hidden=!game.done;
 for(const el of [$('hit'),$('auto'),$('air'),$('weights'),$('width'),$('speed'),$('pause')])el.inert=game.done;
 toolStatus();paintGoal();
 if(game.done){
  text($('finishName'),d.result.name+' · '+d.result.score+' 分 · '+d.result.tier);
  text($('hint').lastElementChild,memoryOnly?'本页暂存，离开后可能丢失':'成品已收藏');
  $('transfer').disabled=true;$('overlay').hidden=true
 }
 const hint=busy()?'等待当前动作完成':paired===5?'五对印记已集齐':here===5?'翻面点亮相同印记':'点印记定位，再下锤';
 text($('questHint'),hint);
 $('turnFace').disabled=$('foldGame').disabled=$('beatGame').disabled=busy();
 $('foldGame').disabled=busy()||m.fused||game.done;
 text($('foldGame').lastElementChild,m.fused?'已融合':'对折融合');
 $('seals').inert=busy();
 text($('beatGame').lastElementChild,compactLayout.matches?'淬火 / 回火':'淬火');
 $('turnFace').classList.toggle('suggest',here===5&&paired<5);
 $('foldGame').classList.toggle('suggest',!m.fused);
 $('beatGame').classList.toggle('suggest',m.fused&&EmberJourney.inspect(m).thicknessCoverage===100&&paired===5);
 seals.forEach((btn,i)=>{
  const front=d.marks[0][i],back=d.marks[1][i],on=d.marks[m.face][i];
  const tone=front&&back?'#80ffd8':on?(m.face?'#86dbff':'#ffc575'):'#b8c3d9';
  btn.className=[on?'on':'',front&&back?'both':'',front?'frontLit':'',back?'backLit':'',Math.abs(m.x-positions[i])<.015?'targeted':''].join(' ');
  const label=runes[i]+' · '+(front&&back?'已配对':on?'本面已点亮':front||back?'另一面已点亮':'未点亮');
  btn.setAttribute('aria-label',label);btn.title=label;
  const c=btn.firstChild.getContext('2d');
  c.clearRect(0,0,24,24);Workshop.stamp(c,i,11,11,2,tone)
 })
}
function save(){
 clearTimeout(saveTimer);lastSave=performance.now();
 if(!game||!game.data.events.length||game.finalSaved)return;
 if(game.save(m)){game.finalSaved=game.done}
 else if(!memoryOnly){memoryOnly=true;notify('浏览器存储不足，本局暂时只在此页保留')}
}
function autosave(){clearTimeout(saveTimer);saveTimer=setTimeout(save,150)}
function bindGame(progress){
 game=new Journey(progress);game.finalSaved=game.done;m.marks=game.data.marks;
 m.onEvent=e=>{game.track(m,e);quest();autosave()};
 m.onHit=h=>{sfx.hit([.25,.83,1][h.weight],h.cracked);Workshop.impact(h.x,h.weight,h.cracked,h.delta,m);latest();thermometer();shapePanel()};
}
function leaveDialog(){
 outside=false;previous=performance.now();sfx.pause(paused||$('main').hidden||game.done);
 if(!$('main').hidden){sync();quest();paint();draw(0)}
}
function gallery(selected=null){
 outside=true;sfx.pause(true);
 EmberGallery.open({works,selected,saved:!memoryOnly,onCancel:leaveDialog,onNew(){
  outside=false;
  if($('main').hidden)location.hash='forge';
  reset(true);$('main').scrollIntoView({block:'start'})
 }})
}
function finishRound(result){
 const savedWorks=Journey.works(),existing=savedWorks.find(w=>w.id===game.data.id);
 if(existing){
  works=savedWorks;game.data.result=existing;game.finalSaved=true;memoryOnly=false;
  quest();gallery(existing.id);return
 }
 const work=game.complete(m,result);
 works=Journey.collect(memoryOnly?works:[],work);
 memoryOnly=!Journey.store(works);
 save();quest();gallery(work.id)
}
function locateHeat(problem){
 if(game.done||busy()||outside)return;
 stacking=false;mode(0);swapGlasses(0,'温度镜');
 if(problem)inspectTarget(problem.isCore?m.face:problem.f,problem.i/(m.n-1),false);
 if(compactLayout.matches)$('stage').scrollIntoView({block:'start',behavior:motion?'instant':'smooth'})
}
function treatment(){
 if(game.done){gallery(game.data.id);return}
 outside=true;sfx.pause(true);
 EmberBath.open({model:m,journey:game,save,
  onFinish:result=>{sync();draw(0);paint();finishRound(result)},
  onCancel:problem=>{leaveDialog();if(problem)locateHeat(problem)}
 })
}
function fold(){
 if(game.done||m.fused)return;
 outside=true;sfx.pause(true);
 EmberFold.open({model:m,
  onFuse:()=>{
   if(!game.done&&m.fuse()){
    returnAfter=false;
    $('pos').value=50;slider('pos');
    Workshop.reset();save()
   }
  },
  onClose:()=>{
   leaveDialog();
   if(m.fused){
    toggleShape(true);
    if(paused)pause(false);
    notify('融合完成 · 已切换液压锤');
    if(compactLayout.matches)$('stage').scrollIntoView({block:'start',behavior:motion?'instant':'smooth'})
   }
  }
 })
}
function trigger(fn){
 if(outside||busy())return;
 cancelHold();m.auto=false;
 if(paused&&(m.moving||m.next))pause(false);
 if(m.moving||m.next){
  pendingTask=fn;quest();sync()
 }else{sync();fn()}
}
function flip(){
 if(game.done)return;
 const apply=()=>{m.flip();Workshop.reset();quest();paint();draw(0)};
 if(motion){apply();return}
 const fromSide=!!m.sideView;
 turnTime=performance.now();quest();updateCue();
 let turned=false;
 function animate(now){
  if(turnTime===null)return;
  const r=limit((now-turnTime)/680,0,1),v=r*r*(3-2*r);
  m.turn=v;m.sideTurn=fromSide;
  if(!turned&&v>=(fromSide?1:.5)){turned=true;if(fromSide)m.turn=null;apply()}
  draw(0);
  if(v<1){requestAnimationFrame(animate);return}
  m.turn=null;m.sideTurn=false;turnTime=null;previous=now;quest();sync();draw(0)
 }
 requestAnimationFrame(animate)
}
$('turnFace').onclick=()=>trigger(flip);
$('foldGame').onclick=()=>trigger(fold);
$('beatGame').onclick=()=>trigger(treatment);
$('seeResult').onclick=()=>gallery(game.data.id);
$('nextRound').onclick=()=>reset(true);
$('shelf').onclick=()=>{if($('main').hidden||game.done)gallery();else trigger(()=>gallery())};
window.addEventListener('storage',e=>{
 if(e.key!=='ember.collection.1'||memoryOnly)return;
 works=Journey.works();text($('shelfCount'),String(works.length));
 const same=works.find(w=>w.id===game.data.id);
 if(same&&!game.done){
  cancelHold();clearTimeout(saveTimer);m.auto=false;m.next=null;pendingTask=null;
  m.swing=-1;m.shifting=false;m.cam=+!m.inFire;turnTime=null;m.turn=null;
  m.marks=game.data.marks=same.marks;sfx.pause(true);
  game.data.result=same;game.finalSaved=true;
  sync();quest();draw(0);notify('另一页面已收藏这件作品')
 }
});
window.addEventListener('pagehide',save);
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});

function reset(warm,boot=false){
 const view=m?.mode??(location.hash==='#stress'?1:0);
 let saved=null;
 if(boot){try{saved=Journey.load(works)}catch{saved=null}}else Journey.clear();
 cancelHold();clearTimeout(saveTimer);turnTime=null;pendingTask=null;returnAfter=false;
 m=new Forge(warm);
 if(saved){
  try{m.restore(saved.model)}catch{saved=null;m=new Forge(warm)}
 }
 if(!saved)try{const pref=+localStorage.getItem('ember.ore');if(EmberOres[pref])m.ore=pref}catch{}
 bindGame(saved?.progress);
 sfx.move(true);Workshop.reset();heldRepeat=false;speed=1;text($('speed'),'1×');

 stacking=false;modeKey='';
 toggleButtons($$('#weights button'),m.weight);
 const values=[m.air,m.x,m.spread];
 ['air','pos','width'].forEach((key,i)=>{$(key).value=Math.round(values[i]*100);slider(key)});
 latest();mode(location.hash==='#stress'?1:saved?m.mode:view);pause(false);sync();quest();paint();draw(0);
 if(saved&&!game.done)notify('已恢复本局进度')
}
function slider(key){
 let el=$(key),v=+el.value/100;
 el.style.setProperty('--val',pct(v));
 if(key==='air'){m.air=v;text($('airText'),pct(v))}
 if(key==='width'){m.spread=v;text($('widthText'),['很集中','较集中','适中','较分散','很分散'][Math.min(4,Math.floor(v*5))])}
 if(key==='pos'){m.x=v;text($('posText'),pct(v));if(game)quest()}
}
function aim(x){
 $('pos').value=String(Math.round(x*100));slider('pos');paint();draw(0)
}
function pause(value){
 previous=performance.now();paused=value;$('overlay').hidden=!value;setIcon('pause',value?'play':'pause');title('pause',value?'继续模拟':'暂停');
 sfx.pause(value||$('dialog').open);if(value)cancelHold();updateCue()
}
let jetOwner=null;
const jet=$('jet');
function startJet(id){
 if(jetOwner!==null||!m.inFire||m.moving||m.next||m.auto||game.done||busy()||outside||$('main').hidden||$('dialog').open)return;
 if(paused)pause(false);
 jetOwner=id;m.jet=true;jet.setAttribute('aria-pressed','true');
 m.note({kind:'局部加热',x:m.x});sync();draw(0)
}
function endJet(id=jetOwner){
 if(jetOwner===null||id!==jetOwner)return;
 jetOwner=null;m.jet=false;jet.setAttribute('aria-pressed','false');autosave();sync();draw(0)
}
jet.onpointerdown=e=>{
 if(e.button!==0)return;
 e.preventDefault();startJet(e.pointerId);
 if(jetOwner===e.pointerId)jet.setPointerCapture(e.pointerId)
};
jet.onpointerup=jet.onpointercancel=jet.onlostpointercapture=e=>endJet(e.pointerId);
jet.oncontextmenu=e=>e.preventDefault();
jet.onclick=e=>{if(e.detail===0){startJet('tap');setTimeout(()=>endJet('tap'),350)}};
window.addEventListener('keyup',e=>{
 // Only the key that started the jet can release it.
 if(e.code==='Space'||e.code==='KeyJ')endJet(e.code)
});
function sync(){
 const fire=m.inFire;
 jet.hidden=!fire||game.done;jet.disabled=m.moving||!!m.next||m.auto;
 text($('jetLabel'),m.jet?'喷火中':'按住喷火');
 $('hitKey').hidden=fire||game.done||m.shifting;
 if($('hitKey').hidden)$('hit').removeAttribute('aria-keyshortcuts');
 else $('hit').setAttribute('aria-keyshortcuts','Space');
 $('status').classList.toggle('cool',!fire);setIcon('status',fire?'flame':'cool');
 text($('stageTitle'),m.jet?'局部加热':fire?'炉中加热':'出炉冷却');
 text($('hint').lastElementChild,game.done?(memoryOnly?'本页暂存，离开后可能丢失':'成品已收藏'):fire?'拖动定位 · 按住喷火':'拖动定位 · 按住下锤连击');
 setIcon('transfer',fire?'tongs':'flame');text($('transfer').lastElementChild,fire?'取出剑胚':'送回炉中');
 $('transfer').classList.toggle('primary',fire);
 $('transfer').disabled=game.done||m.shifting||returnAfter;
 const auto=m.auto&&!heldRepeat;
 $('auto').setAttribute('aria-pressed',String(auto));setIcon('auto',auto?'stop':'repeat');text($('auto').lastElementChild,auto?'停止连击':'连续锤击');
 sfx.move(fire);updateCue()
}
function delta(h){return '<span class="delta'+(h.delta>.049?' up':'')+'">'+(h.delta>.049?'+':'')+nf(Math.abs(h.delta)<.05?0:h.delta)+'</span>'}
function hitDepth(h){
 if(!Number.isFinite(h.thickness))return '—';
 return (Number.isFinite(h.depthBefore)?nf(h.depthBefore)+' → ':'')+nf(h.thickness)+'%'
}
function latest(){
 text($('count'),String(m.count));$('log').disabled=!m.count;
 const h=m.last;
 $('latest').innerHTML=h?'<div class="recent"><span>'+face(h.face)+' · '+weights[h.weight]+' · '+pct(h.x)+(h.stars?' ✦+'+h.stars:'')+'</span><span>应力 '+delta(h)+'</span></div>'+
 '<div class="recent"><span>温度 '+nf(h.temp)+(Number.isFinite(h.thickness)?' · 厚度 '+nf(h.thickness)+'%':' · 脆度 '+nf(h.brittle))+'</span>'+(h.cracked?'<span class="cracked">出现裂纹</span>':'<span>'+nf(h.pre)+' → '+nf(h.post)+'</span>')+'</div>':
 '<div class="empty">锤击后可在这里查看应力变化</div>';
}
function strike(x=m.x){
 endJet();
 if(game.done||busy()||outside)return;
 returnAfter=false;
 if(paused)pause(false);m.strike(x);sync()
}
function repeat(){
 endJet();
 if(game.done||busy()||outside)return;
 if(paused)pause(false);
 if(m.auto){m.auto=false;m.next=null}
 else {m.strike();m.auto=true}
 sync()
}
function cancelHold(){
 endJet();
 releaseHands();
 if(heldRepeat){m.auto=false;heldRepeat=false;sync()}
}
function fit(cv){
 const d=Math.min(window.devicePixelRatio||1,2),w=cv.clientWidth,h=cv.clientHeight;
 if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
 const c=cv.getContext('2d',{willReadFrequently:true});c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);return [c,w,h]
}
// Draw the silk at subpixel resolution inside the original scene so tools
// occlude the strands, and pointer coordinates stay in logical space.
function sizeScene(){
 const scale=document.body.classList.contains('auraOn')?3:1;
 ctx.canvas.width=480*scale;ctx.canvas.height=224*scale;
 ctx.setTransform(scale,0,0,scale,0,0)
}
sizeScene();
window.addEventListener('aura-toggle',e=>{sizeScene();draw(0);notify(e.detail?'极细丝 · 越近风险越高':'极细丝已关闭')});
function draw(dt){
 let x=m.x,weight=m.weight,spread=m.spread,cam=m.cam,k=m.kick;
 if(m.swing>=0){m.x=m.hitData.x;m.weight=m.hitData.weight;m.spread=m.hitData.spread}else m.spread=m.actionAt(m.x).spread;
 if(motion){m.cam=m.inFire?0:1;m.kick=0}
 Workshop.draw(ctx,m,dt);
 m.x=x;m.weight=weight;m.spread=spread;m.cam=cam;m.kick=k;
}
$('showSide').onclick=()=>{
 if(busy()||outside)return;
 m.sideView=!m.sideView;swapGlasses(m.mode,m.sideView?'侧视镜':'斜视镜');shapePanel();draw(0)
};
$('shapeInfo').onclick=()=>modal('怎么看剑胚变形',`
 <p>拖动侧剖图，移动绿色观察区。金线是正面，蓝线是背面，虚线是初始轮廓。点「侧视」可以把场景里的剑胚转到侧边。</p>
 <h3>局部变薄，材料去了哪里？</h3>
 <p>游戏把剑胚分成 97 段。两面各自记录凹陷，共享同一个实体。每段变薄时会变宽、变长，翻面只改变观察方向。厚度、宽度和全长都以各自初始尺寸为 100%。</p>
 <h3>总体积为什么不减？</h3>
 <p>各段的长、宽、厚相乘再求和，初始总体积定为 100 份。每段材料体积守恒，选区却固定为初始全长的十分之一。材料移动后，留在选区内的份数就会变。箭头左侧是起始值，右侧是当前值。</p>
 <p>这是游戏几何模型，未模拟损耗、热胀冷缩或断裂分离。整坯融合将两端向中央配对，原来的厚度叠加，长度减半。厚度、长度以初始钢坯为基准，宽度以同段未形变时的轮廓为基准。</p>`);
$('solidPoint').oninput=()=>aim(+$('solidPoint').value/100);
const scan=$('solidPoint');
function scanAt(e){
 const r=scan.getBoundingClientRect();
 aim(m.geometry.locate((e.clientX-r.left-7)*1.135/(r.width-14)))
}
scan.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 e.preventDefault();scan.setPointerCapture(e.pointerId);scanAt(e)
};
scan.onpointermove=e=>{if(scan.hasPointerCapture(e.pointerId))scanAt(e)};
function shapePanel(){
 thickness.draw(m);
 const g=m.geometry,s=g.cells[m.index],band=g.band(m.x),baseline=g.band(m.x,false);
 const ratio=v=>(v*100).toFixed(1)+'%';
 text($('atDepth'),ratio(s.height));text($('atWidth'),ratio(s.width/s.baseWidth));text($('atLength'),ratio(g.length));
 text($('thickNow'),ratio(s.height));text($('wideNow'),ratio(s.width/s.baseWidth));text($('longNow'),ratio(g.length));
 text($('wholeNow'),g.volume.toFixed(1)+' 份');
 text($('partNow'),baseline.volume.toFixed(2)+' → '+band.volume.toFixed(2));
 text($('upperFace'),face(m.face)+'朝上');
 $('upperFace').parentNode.parentNode.classList.toggle('back',!!m.face);
 $('showSide').setAttribute('aria-pressed',String(!!m.sideView));
 text($('showSide'),m.sideView?'返回斜视':'侧视');
 $('solidPoint').value=Math.round(m.x*100);
 if($('foldShape').getAttribute('aria-expanded')==='false')return;
 const [c,w,h]=fit($('solidTrace'));if(w<5||h<5)return;
 const scale=(w-14)/1.135,X=u=>7+u*scale,mid=h/2,depth=h*(m.fused?.434:.6);
 c.fillStyle='#19232f';
 for(let i=1;i<12;i++)c.fillRect(X(i/10),0,1,h);
 const key=m.face?'b':'a',other=m.face?'a':'b',gold='#ffb65f',blue='#74caff';
 const color=m.face?blue:gold,base=m.face?gold:blue;
 const grad=c.createLinearGradient(0,mid-depth/2,0,mid+depth/2);
 grad.addColorStop(0,color+'88');grad.addColorStop(.5,'#4d556b');grad.addColorStop(1,base+'88');
 const trace=(k,dir)=>{
  for(let i=0;i<m.n;i++){
   const index=dir<0?i:m.n-1-i,p=g.cells[index];
   c.lineTo(X(g.place(index/(m.n-1))),mid+dir*depth*p[k])
  }
 };
 c.beginPath();trace(key,-1);trace(other,1);c.closePath();c.fillStyle=grad;c.fill();
 c.strokeStyle='#a2adbb88';c.lineWidth=1;c.setLineDash([3,3]);c.strokeRect(X(0),mid-depth/2,scale,depth);c.setLineDash([]);
 for(const [k,d,tint] of [[key,-1,color],[other,1,base]]){
  c.beginPath();trace(k,d);c.lineWidth=2;c.strokeStyle=tint;c.stroke()
 }
 c.fillStyle='#54ffcc30';c.fillRect(X(band.start),0,scale*.1,h);
 c.fillStyle='#7debd1';for(const u of [band.start,band.end])c.fillRect(X(u)-.5,0,1,h);
 const x=X(g.place(m.x));c.fillStyle='#fcffff';c.fillRect(x-.7,0,1.4,h);
 c.beginPath();c.moveTo(x-4,0);c.lineTo(x+4,0);c.lineTo(x,6);c.fill()
}
const ore=$('ore');
for(const o of EmberOres)ore.add(new Option(o.name,ore.length));
function oreInfo(){
 const t=+nf(m.temp[m.index]),o=EmberOres[m.ore],level=emberPerk(m.ore,t);
 return {index:m.ore,temp:t,level,stars:m.stars,done:game.done,description:['精细 · 窄范围','星火 ×3','扩散 · 宽范围'][level]}
}
function thermometer(){
 const {temp:t,index:i,description,level}=oreInfo(),o=EmberOres[i];
 if(ore.selectedIndex!==i)ore.selectedIndex=i;
 ore.disabled=game.done||busy()||m.moving||m.auto;
 text($('heatGain'),description.split(' · ')[0]);updateMarker();
 text($('sparks'),'✦ '+m.stars);
}
function setOre(i){
 if(!EmberOres[i]||game.done||busy())return false;
 m.ore=i;thermometer();updateCue();
 try{localStorage.setItem('ember.ore',i)}catch{}
 if(game.data.events.length)save();
 return true
}
ore.onchange=()=>{setOre(+ore.value);thermometer()};
window.EmberDesk={oreInfo,setOre,mode:()=>m.mode,read:i=>Prism.value(m,i,m.index)};
function toggleShape(open){
 $('foldShape').setAttribute('aria-expanded',String(open));
 $('foldShape').closest('.solid').classList.toggle('compact',!open);
 if(m&&open)shapePanel()
}
$('foldShape').onclick=()=>toggleShape($('foldShape').getAttribute('aria-expanded')!=='true');
toggleShape(!matchMedia('(max-width:800px)').matches);
function paint(){
 thermometer();shapePanel();updateCue();paintGoal();
 text($('elapsed'),fmt(m.time));text($('phase'),m.phase>99?fmt(m.phase):nf(m.phase)+' s');
}
let returnAfter=false;
function modal(name,body,wide=false){
 cancelHold();$('dialog').classList.toggle('wide',wide);
 text($('dialogTitle'),name);$('body').innerHTML=body;$('dialog').showModal();$('body').scrollTop=0;sfx.pause(true)
}
$('close').onclick=()=>$('dialog').close();
$('dialog').addEventListener('close',()=>{sfx.pause(paused||outside||game.done);previous=performance.now()});
$('dialog').addEventListener('click',e=>{
 let rect=$('dialog').getBoundingClientRect();
 if(e.target===$('dialog')&&(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom))$('dialog').close()
});
$('help').onclick=()=>modal('模拟说明',$('instructions').innerHTML);
$('reset').onclick=()=>{
 modal('重置模拟','<p>重置会清空本轮形变、融合、印记、热处理和锤击记录。已经收藏的作品会保留。</p><div class="confirm"><button id="cancel" class="big">取消</button><button id="yes" class="big primary">重新开始</button></div>');
 $('cancel').onclick=()=>$('dialog').close();$('yes').onclick=()=>{$('dialog').close();returnAfter=false;reset(false)}
};
$('log').onclick=()=>{
 let hits=m.events.filter(h=>h.kind==='锤击').reverse();
 const intro=hits.length<m.count?'<p>本轮共 '+m.count+' 次锤击，保留最近的 '+hits.length+' 次。</p>':'';
 const compact=hits.map(h=>'<div class="hitrow"><div class="recent"><span>'+nf(h.t)+' s · '+face(h.face)+' · '+weights[h.weight]+' · <button data-face="'+(h.face||0)+'" data-x="'+h.x+'" class="text">落点 '+pct(h.x)+'</button></span><span>应力 '+delta(h)+'</span></div><div class="recent"><span>温度 '+nf(h.temp)+' · 脆度 '+nf(h.brittle)+' · 范围 '+pct(h.spread)+'</span><span class="cracked">'+(h.cracked?'新增裂纹':'')+'</span></div><div class="recent"><span>基础应力 '+nf(h.pre)+' → '+nf(h.post)+'</span><span>厚度 '+hitDepth(h)+'</span></div></div>').join('');
 if(matchMedia('(max-width:680px)').matches)modal('锤击记录 · '+m.count+' 次',intro+'<p>点落点可返回对应位置。增减不含瞬时冲击。</p>'+compact,true);
 else modal('锤击记录 · '+m.count+' 次',intro+'<p>选择落点可返回对应位置。应力变化不计短暂冲击。</p><table><thead><tr>'+
 ['时间','落点','工具','范围','温度','脆度','落点厚度','基础应力','增减','裂纹'].map(n=>'<th>'+n+'</th>').join('')+'</tr></thead><tbody>'+
 hits.map(h=>'<tr><td>'+nf(h.t)+'s</td><td><button class="text" data-face="'+(h.face||0)+'" data-x="'+h.x+'">'+pct(h.x)+'</button></td><td>'+weights[h.weight]+'</td><td>'+pct(h.spread)+'</td><td>'+nf(h.temp)+'</td><td>'+nf(h.brittle)+'</td><td>'+hitDepth(h)+'</td><td>'+nf(h.pre)+' → '+nf(h.post)+'</td><td>'+delta(h)+'</td><td>'+(h.cracked?'<span class="cracked">新增</span>':'—')+'</td></tr>').join('')+'</tbody></table>',true);
 $$('[data-x]').forEach(b=>b.onclick=()=>{m.auto=false;m.next=null;$('dialog').close();trigger(()=>{if(+b.dataset.face!==m.face){if(game.done)m.exchange();else m.flip();Workshop.reset();quest()}aim(+b.dataset.x);sync()})})
};
$('sound').onclick=()=>{
 let wanted=!sound;sound=sfx.toggle(wanted);setIcon('sound',sound?'sound':'mute');title('sound',sound?'关闭音效':'开启音效');if(wanted&&!sound)notify('当前浏览器未能启用音效')
};
$('pause').onclick=()=>{if(!busy())pause(!paused)};$('resume').onclick=()=>pause(false);
$('speed').onclick=()=>{speed=speed===1?2:speed===2 ? .5 : 1;text($('speed'),speed+'×');title('speed','模拟速度 '+speed+'×')};
function zoom(){
 $('main').classList.toggle('large');setIcon('expand',large()?'shrink':'zoom');title('expand',large()?'还原场景':'放大场景');
 requestAnimationFrame(()=>{$('main').scrollIntoView({block:'start'});paint()})
}
$('expand').onclick=zoom;
$('inspect').onclick=()=>{
 if(busy()||outside){notify('请等当前动作结束');return}
 EmberViewer.open(m,modal)
};
$('transfer').onclick=()=>{
 cancelHold();
 quest();
 if(paused)pause(false);m.next=null;m.auto=false;
 if(m.swing>=0){returnAfter=true;$('transfer').disabled=true}
 else{m.move();sync()}
};
$('auto').onclick=()=>{returnAfter=false;repeat()};
['air','pos','width'].forEach(key=>$(key).oninput=()=>{slider(key);paint();draw(0)});
$$('#weights button').forEach((b,i)=>{
 Workshop.icon(b.querySelector('canvas'),i);
 b.onclick=()=>chooseTool(i)
});
const scene=$('scene');
function swapGlasses(id,label){
 const el=$('lenses');
 el.style.color=palette[id];text(el.lastElementChild,label);
 if(motion)return;
 el.getAnimations().forEach(a=>a.cancel());
 el.animate([
  {opacity:0,transform:'translate(-50%,65%) scale(.58) rotate(-12deg)'},
  {opacity:1,transform:'translate(-50%,-50%) scale(.98) rotate(3deg)',offset:.35},
  {opacity:1,transform:'translate(-50%,-50%) scale(1.05)',offset:.64},
  {opacity:0,transform:'translate(-50%,-50%) scale(2.35)'}
 ],{duration:660,easing:'ease-out'})
}
let twist=null;
const direction=t=>Math.atan2(t[1].clientY-t[0].clientY,t[1].clientX-t[0].clientX);
scene.addEventListener('touchstart',e=>{
 if(e.targetTouches.length===2&&!game.done&&!outside&&!busy()){
  cancelHold();twist=direction(e.targetTouches)
 }
},{passive:true});
scene.addEventListener('touchmove',e=>{
 if(twist===null||e.targetTouches.length!==2)return;
 const d=direction(e.targetTouches)-twist;
 if(Math.abs(Math.atan2(Math.sin(d),Math.cos(d)))>.52){twist=null;trigger(flip)}
},{passive:true});
for(const ev of ['touchend','touchcancel'])scene.addEventListener(ev,()=>{twist=null});
const releaseHands=EmberHands({
 pads:[scene,$('aimPad')],hit:$('hit'),
 allowed:()=>!game.done&&!outside&&!busy()&&!$('main').hidden&&!$('dialog').open,
 onAim:(pad,e)=>{
  const r=pad.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;
  const spot=pad===scene?Workshop.at(x,m):limit(x,0,1);
  if(Math.round(spot*100)!==Math.round(m.x*100))aim(spot)
 },
 onHit:()=>{if(m.auto){m.auto=false;sync()}else strike()},
 onRepeat:()=>{heldRepeat=true;m.auto=true;sync()},
 onEnd:()=>{if(heldRepeat){heldRepeat=false;m.auto=false;sync()}}
});
window.addEventListener('blur',cancelHold);
// Pressing Space itself can turn a mouse-focused button :focus-visible.
// Remember how focus arrived so picking a lens or mark doesn't steal Space.
let keyboardControl=null;
document.addEventListener('pointerdown',()=>{keyboardControl=null},true);
document.addEventListener('focusin',e=>{
 keyboardControl=e.target.matches('button:focus-visible,select:focus-visible')?e.target:null
});
document.addEventListener('keydown',e=>{
 if(e.defaultPrevented||e.isComposing||$('main').hidden||outside||busy()||game.done||e.altKey||e.metaKey||e.ctrlKey||$('dialog').open)return;
 if(e.code==='Escape'&&large()){zoom();return}
 if(e.code==='KeyF'&&!e.repeat){e.preventDefault();trigger(flip);return}
 if(e.code==='KeyP'&&!e.repeat){pause(!paused);return}
 if(e.code!=='Space'&&e.code!=='KeyJ')return;
 if(e.code==='Space'&&e.target===keyboardControl&&e.target!==jet)return;
 e.preventDefault();
 if(e.repeat||m.shifting||returnAfter)return;
 if(m.inFire)startJet(e.code);
 else if(e.code==='Space')strike()
});
let previous=performance.now(),acc=0,accVis=0,accChart=0;
function loop(now){
 const dt=limit((now-previous)/1000,0,2);previous=now;
 if(!$('main').hidden&&!outside&&turnTime===null&&!game.done&&!paused&&!document.hidden&&!$('dialog').open){
  acc+=dt*speed;accVis+=dt;accChart+=dt;
  const fire=m.inFire,shifting=m.shifting,auto=m.auto,moving=m.moving;
  while(acc>=1/60){
   m.step(1/60);acc-=1/60;
   if(returnAfter&&m.swing<0){m.move();returnAfter=false}
   if(!m.moving&&!m.next){
    if(pendingTask){
     const action=pendingTask;pendingTask=null;acc=0;sync();quest();draw(0);action();requestAnimationFrame(loop);return
    }
   }
  }
  if(fire!==m.inFire||shifting!==m.shifting||auto!==m.auto||moving!==m.moving)sync();
  if(accVis>=1/(m.moving||m.kick>.01?60:motion?15:30)-.001){draw(Math.min(.083,accVis*speed));accVis=0}
  if(accChart>=(m.moving ? .05 : .1)){paint();accChart=0}
  if(game.data.events.length&&now-lastSave>6000)save()
 }
 requestAnimationFrame(loop)
}
document.addEventListener('visibilitychange',()=>{previous=performance.now();if(document.hidden)cancelHold()});
window.addEventListener('roomchange',()=>{
 cancelHold();if($('main').hidden)m.auto=false;else sync();previous=performance.now();sfx.pause($('main').hidden||paused||game.done||outside||$('dialog').open);
 if(!$('main').hidden){paint();draw(0)}
});
new ResizeObserver(()=>{if(m&&!$('main').hidden)paint()}).observe($('main'));
window.addEventListener('hashchange',()=>{if(location.hash==='#stress')mode(1)});
arrangeTools();compactLayout.addEventListener?.('change',arrangeTools);
reset(true,true);if(game.data.process&&!game.done)treatment();requestAnimationFrame(loop);
})();
