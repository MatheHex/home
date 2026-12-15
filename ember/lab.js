(()=>{
'use strict';
const $=s=>document.getElementById(s), list=s=>Array.from(document.querySelectorAll(s));
const {Experiment,materials,kAt,dt,inBand,reading}=Thermal;
const buttons=list('#labCharts button'),select=[$('mat0'),$('mat1')],clock=$('labTime'),palette=['#ffac67','#69d4ff'];
const text=(el,val)=>{if(el.textContent!==val)el.textContent=val};
const fill=t=>100*(t-25)/175+'%',temp=t=>reading(t).toFixed(1)+' °C',source=()=>+$('source').value;
let run=false,started=false,mode=0,experiment,speed=2,acc=0,last=performance.now(),drawing=0,active=false;
for(const [i,el] of select.entries()){
 materials.forEach((m,j)=>el.add(new Option(m.name,String(j))));
 el.value=i===0?'1':'5';
 el.onchange=()=>reset(false)
}
const nav=list('#consultNav button'),pages=['guide','consultSamples','experiment'];
let tab=0;
let guideMode=0;
for(const a of document.querySelectorAll('.heatDesk a,#lookup,#lookup2'))a.onclick=()=>{tab=0;guideMode=EmberDesk.mode()};
const tabs=Prism.names.map((name,i)=>{
 const b=document.createElement('button');b.textContent=name;
 b.onclick=()=>{guideMode=i;renderKey(+$('guideTabs').dataset.ore)};
 $('guideTabs').append(b);return b
});
function renderKey(index){
 $('guideTabs').dataset.ore=index;
 tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===guideMode)));
 const s=Prism.config(index)[guideMode],v=EmberDesk.read(guideMode);
 $('guideKey').innerHTML='<b>'+s.name+' '+v.toFixed(1)+'　推荐 '+s.lo+'–'+s.hi+'</b>'+Prism.legend(s,v)
}
function openTab(i){
 tab=i;pages.forEach((id,k)=>$(id).hidden=i!==k);
 nav.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
 $('labTime').parentElement.hidden=i!==2;
 if(i===0)showGame();
 if(i===1)compare();
 if(i===2)render()
}
nav.forEach((b,i)=>b.onclick=()=>openTab(i));
const cards=EmberOres.map((o,i)=>{
 const btn=document.createElement('button');
 btn.style.setProperty('--ore',o.tone);
 btn.innerHTML='<i></i><strong>'+o.name+'</strong><b>'+o.low+'–'+o.high+'</b><small>'+o.desc+'</small>';
 btn.onclick=()=>{EmberDesk.setOre(i);showGame(i)};
 $('oreCards').append(btn);return btn
});
function showGame(index=EmberDesk.oreInfo().index){
 const state=EmberDesk.oreInfo(),o=EmberOres[index];
 const {low,high,tl,th,goal}=o.bath;
 $('heatGuide').innerHTML='<h3>'+o.name+' · 热处理目标</h3><div><b>入水 '+low+'–'+high+'</b><b>回火 '+tl+'–'+th+'</b><b>最低韧性 ≥ '+goal+'</b></div><p>两次温区覆盖都要达到 95%。正反两面各有 97 个检测点，每一点的表面和芯部同时在绿区才算达标。蓝色偏冷，橙色偏热。厚段的芯温变化更慢。</p><p>入水时记录第一次覆盖率。回火结束再看第二次覆盖率、双面最低韧性和残余应力。以上均为游戏数值，与星火奖励分开计算。</p>';
 cards.forEach((b,k)=>b.setAttribute('aria-pressed',String(index===k)));
 text($('guideNow'),o.name+' · 落点 '+state.temp.toFixed(1)+' / 100');
 text($('guideBenefit'),state.done?'本局已完成，仅预览':index===state.index?'已选用 · '+state.description:'仅预览 · 待当前动作结束后再选择');
 renderKey(index);
 const levels=[
 ['低于 '+o.low,'精细','范围滑杆值缩至 70%，便于只改变一小段。每锤 1 星火。'],
 [o.low+'–'+o.high,'推荐','保留设定范围，每锤 3 星火。想收集星火时选这一档。'],
 ['高于 '+o.high,'扩散','影响范围加大，一次能覆盖更多区域。每锤 1 星火。']
 ];
 $('advantages').replaceChildren();
 levels.forEach(([range,title,desc],k)=>{
  const row=document.createElement('div');
  row.classList.toggle('now',k===emberPerk(index,state.temp));
  row.innerHTML='<b>'+range+'</b><strong>'+title+'</strong><span>'+desc+'</span>';
  $('advantages').append(row)
 })
}
const sample=$('whichSample'),scenario=$('whichCase'),tempQuery=$('queryTemp');
materials.forEach((m,i)=>sample.add(new Option(m.name,i)));sample.value='1';
function compare(){
 const t=+tempQuery.value,kind=scenario.selectedIndex,chosen=+sample.value;
 const units=['W/(m·K)','J/(kg·K)','mm²/s','°C','°C'][kind];
 const labels=['导热率','比热容','热扩散率','中心温度','中心温度'];
 text($('queryLabel'),kind<3?'对比温度':kind===3?'左端温度':'初始温度');
 text($('queryOut'),temp(t));tempQuery.style.setProperty('--val',fill(t));
 const notes=[
 '同温对比，数值越高表示相同温度梯度下传热越快。中间温度由相邻表值插算。',
 '相同质量、相同温升下，比热容越高需要的热量越多。五种碳钢共用同一近似公式。',
 '同时考虑导热率、密度和比热容，数值越大，温度变化在试样内部传播越快。',
 '试样从 25 °C 开始，左端保持所选温度。显示第 10 秒的中心温度，数值越高，中心升温越快。',
 '试样从所选温度开始，左端保持 25 °C。显示第 10 秒的中心温度，数值越低，中心降温越快。'
 ];
 text($('assume'),notes[kind]+' 结果仅供传热对比，小差异可能落在数据误差内。');
 const rows=materials.map((m,i)=>{
  let val=kAt(m,t);
  if(kind===1)val=Thermal.cpAt(m,t);
  if(kind===2)val=val*1e6/(m.rho*Thermal.cpAt(m,t));
  if(kind>=3){
   const s=new Experiment(i,i).samples[0];
   if(kind===4)s.temps.fill(t);
   for(let k=0;k<200;k++)s.step(kind===4?25:t);
   val=s.core
  }
  return {name:m.name,i,value:val.toFixed(kind===2?2:1)}
 });
 rows.sort((a,b)=>kind===4?a.value-b.value:b.value-a.value);
 const chosenRow=rows.find(r=>r.i===chosen),rank=rows.findIndex(r=>r.value===chosenRow.value)+1;
 const ties=rows.filter(r=>r.value===chosenRow.value).length;
 text($('answer'),chosenRow.name+' 的'+labels[kind]+'为 '+chosenRow.value+' '+units+'，'+(ties>1?'并列':'')+'第 '+rank+' / 6。');
 $('rankList').replaceChildren();
 const ceiling=Math.max(...rows.map(r=>+r.value));
 for(const r of rows){
  const btn=document.createElement('button');btn.setAttribute('aria-pressed',String(chosen===r.i));
  btn.innerHTML='<span>'+r.name+'</span><i style="--fill:'+r.value*100/ceiling+'%"></i><b>'+r.value+'</b>';
  btn.onclick=()=>{sample.value=r.i;compare()};$('rankList').append(btn)
 }
}
sample.onchange=scenario.onchange=tempQuery.oninput=compare;
$('trySample').onclick=()=>{
 select[0].value=sample.value;
 if(select[1].value===sample.value)select[1].value=sample.value==='0'?'5':'0';
 if(scenario.selectedIndex===3)$('source').value=tempQuery.value;
 const cooling=scenario.selectedIndex===4;
 if(cooling)$('source').value='25';
 reset(false,cooling?+tempQuery.value:25);openTab(2)
};
function view(){
 active=location.hash==='#lab'||(!location.hash&&new URLSearchParams(location.search).get('mode')==='lab');
 $('main').hidden=$('forgeTools').hidden=active;
 $('lab').hidden=$('labTools').hidden=!active;
 list('#rooms a').forEach((a,i)=>{if(i===Number(active))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 document.title='余烬工坊 · '+(active?'材料咨询室':'锻造模拟器');
 last=performance.now();window.dispatchEvent(new Event('roomchange'));
 if(active)openTab(tab);
 window.scrollTo(0,0)
}
function button(){
 const b=$('labPlay');
 text(b.lastElementChild,run?'暂停实验':!started?'开始实验':'继续实验');
 b.classList.toggle('primary',!run);
 b.querySelector('path').setAttribute('d',run?'M6 4h3v16H6zM15 4h3v16h-3z':'M6 4l13 8-13 8z')
}
function reset(clear,initial=25){
 run=false;started=false;acc=0;
 if(clear){$('source').value='180';speed=2;text($('labSpeed'),'2×')}
 experiment=new Experiment(...select.map(s=>+s.value));
 if(initial!==25){
  for(const s of experiment.samples){s.temps.fill(initial);if(initial>=100)s.arrival=0}
  experiment.history=[];experiment.record()
 }
 document.querySelector('.sampleNote').textContent='起始 '+initial+' °C · C 表示碳的质量分数。换样后从 25 °C 重新模拟前 10 秒。';
 for(let i=0;i<2;i++){
  const m=experiment.samples[i].mat;
  text($('mName'+i),m.name);text($('lg'+i),'AB'[i]+'  '+m.name)
 }
 // A 10 s head start gives an immediately visible temperature profile.
 for(let i=0;i<200;i++)experiment.step(source());
 button();setSource()
}
function setSource(){
 const t=source();
 $('source').style.setProperty('--val',fill(t));text($('sourceLabel'),t+' °C');
 list('[data-temp]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.temp===t)));
 for(const sample of experiment.samples)sample.temps[0]=t;
 if(active)render()
}
function plot(){
 const el=$('labPlot'),w=el.clientWidth,h=el.clientHeight,dpr=Math.min(2,window.devicePixelRatio||1);
 if(w<40||h<60)return;
 const c=el.getContext('2d');
 if(el.width!==Math.round(w*dpr)||el.height!==Math.round(h*dpr)){
  el.width=Math.round(w*dpr);el.height=Math.round(h*dpr)
 }
 c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);
 const left=34,top=11,right=w-19,bottom=h-24;
 const end=Math.max(40,Math.ceil(experiment.time/10)*10),start=Math.max(0,end-120);
 const x=t=>left+(right-left)*(mode?(t-25)/175:(t-start)/(end-start));
 const y=v=>bottom-(bottom-top)*(mode?(v-40)/45:(v-25)/175);
 c.font='12px ui-monospace,monospace';c.textBaseline='middle';c.fillStyle='#a8b0c0';c.textAlign='right';
 if(!mode){
  c.fillStyle='#49dfa41c';c.fillRect(left,y(110),right-left,y(90)-y(110));c.fillStyle='#a8b0c0'
 }else{
  c.fillStyle='#49dfa41c';c.fillRect(x(90),top,x(110)-x(90),bottom-top);c.fillStyle='#a8b0c0'
 }
 for(const v of mode?[40,50,60,70,80]:[25,50,100,150,200]){
  c.fillText(v,left-8,y(v));
  c.beginPath();c.strokeStyle='#848da333';c.moveTo(left,y(v));c.lineTo(right,y(v));c.stroke()
 }
 c.textAlign='center';
 for(const v of mode?[25,50,100,150,200]:[0,1,2,3,4].map(i=>start+(end-start)*i/4))
  c.fillText(v+(mode?'°':'s'),Math.min(w-17,x(v)),h-8);
 experiment.samples.forEach((sample,i)=>{
  c.beginPath();c.strokeStyle=c.fillStyle=palette[i];c.lineWidth=2.4;c.lineJoin='round';
  c.setLineDash(i?[6,3]:[]);
  const line=(u,v)=>c.lineTo(x(u),y(v));
  if(mode){
   line(25,kAt(sample.mat,25));
   for(const t of sample.mat.knots)if(t>25&&t<200)line(t,kAt(sample.mat,t));
   line(200,kAt(sample.mat,200))
  }else{
   for(const p of experiment.history)if(p[0]>=start)line(p[0],p[1+i]);
   line(experiment.time,sample.core)
  }
  c.stroke();c.setLineDash([]);
  c.beginPath();c.arc(x(mode?sample.core:experiment.time),y(mode?sample.k:sample.core),i?3:4.5,0,Math.PI*2);c.fill()
 });
}
function render(){
 if(!active||tab!==2)return;
 const e=experiment,a=e.samples[0],b=e.samples[1];
 drawLab($('labBench'),e.samples,source(),e.time,Thermal.band);
 text(clock,e.time.toFixed(1)+' s');
 e.samples.forEach((s,i)=>{
  text($('read'+i),temp(s.core));$('bar'+i).style.width=fill(s.core);
  $('read'+i).classList.toggle('inRange',inBand(s.core));
  text($('k'+i),s.k.toFixed(1));text($('c'+i),s.capacity.toFixed(0));text($('d'+i),s.alpha.toFixed(2));
  text($('at'+i),s.arrival===null?'—':s.arrival.toFixed(1)+' s')
 });
 text($('keepTime'),(e.streak*dt).toFixed(1)+' / 5 s');
 $('runLength').style.width=e.streak+'%';
 const msg=e.success?'已达成 · 用时 '+e.success.toFixed(1)+' s':e.enter!==null?'两块都在绿区，保持住！':
    !started?'已模拟前 10 秒，点「开始实验」继续。':
    e.samples.map((s,i)=>'AB'[i]+(inBand(s.core)?' 在绿区':s.core>110?' 偏高':' 偏低')).join('　·　');
 text($('taskResult'),msg);$('taskResult').classList.toggle('inRange',!!e.success||e.enter!==null);
 const diff=Math.abs(reading(a.core)-reading(b.core));
 const at100=e.samples.map(s=>kAt(s.mat,100).toFixed(1));
 text($('labCaption'),mode?'同在 100 °C 时，A 的导热率为 '+at100[0]+'，B 为 '+at100[1]+' W/(m·K)。圆点表示各自当前读数。':
 (diff<.05?'两支中心温度计读数相同。':(a.core>b.core?'A 比 B':'B 比 A')+' 的中心温度高 '+diff.toFixed(1)+' °C。')+' 绿带标出目标，曲线最多显示近 120 秒。');
 plot()
}
$('labReset').onclick=()=>reset(true);
$('labPlay').onclick=()=>{run=!run;started=true;last=performance.now();button();render()};
$('labSpeed').onclick=()=>{speed=speed===4?1:speed*2;text($('labSpeed'),speed+'×')};
$('source').oninput=setSource;
list('[data-temp]').forEach(b=>b.onclick=()=>{$('source').value=b.dataset.temp;setSource()});
buttons.forEach((b,i)=>b.onclick=()=>{
 mode=i;buttons.forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
 text($('labUnit'),mode?'W/(m·K)':'°C');
 $('labPlot').setAttribute('aria-label',mode?'不同温度下两支试样的导热率':'两块试样中心温度随时间的变化');render()
});
const dialog=$('labSources');
$('labHelp').onclick=$('labInfo').onclick=()=>{dialog.showModal();dialog.querySelector('.dialogBody').scrollTop=0};
$('closeLab').onclick=()=>dialog.close();
function frame(now){
 const elapsed=Math.min(.3,(now-last)/1000);last=now;
 if(active&&tab===2&&run&&!document.hidden&&!dialog.open&&!document.querySelector('dialog[open]')){
  acc+=elapsed*speed;
  while(acc>=dt){
   acc-=dt;const done=experiment.success;experiment.step(source());
   if(!done&&experiment.success){run=false;button();render();break}
  }
  if(now-drawing>=48){render();drawing=now}
 }
 requestAnimationFrame(frame)
}
document.addEventListener('visibilitychange',()=>{last=performance.now()});
window.addEventListener('hashchange',view);
new ResizeObserver(()=>{if(active)plot()}).observe($('labPlot'));
reset(true);view();requestAnimationFrame(frame)
})();
