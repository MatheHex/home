// Replaces the independent timing challenge. Every readout uses the live billet.
window.EmberBath=(()=>{
 'use strict';
 const fixed=v=>v.toFixed(1),pct=v=>Math.round(v*100)+'%';
 const ink=['#ffb466','#60caff','#74ebbd','#d4acff'];
 const clamp=v=>Math.min(1,Math.max(0,v));
 const labels={inspect:'入水检查',quench:'淬火冷却',cooled:'淬火完成',temper:'回火中',finish:'热处理完成'};
 const steps={inspect:0,quench:1,cooled:2,temper:2,finish:3};
 function graph(cv,cycle){
  const c=cv.getContext('2d'),list=cycle.s.history,n=list.length;
  c.setTransform(2,0,0,2,0,0);c.fillStyle='#0c1422';c.fillRect(0,0,480,156);
  c.font='12px sans-serif';c.textAlign='left';
  const end=Math.max(list[n-1].time,4),x=t=>32+t/end*432,y=t=>143-1.06*t;
  const start=cycle.phase==='inspect'||cycle.phase==='quench';
  const lo=start?cycle.config.low:cycle.config.tl,hi=start?cycle.config.high:cycle.config.th;
  c.fillStyle='#18463d99';c.fillRect(32,y(hi),432,y(lo)-y(hi));
  for(let a=0;a<=100;a+=25){
   c.fillStyle='#758498';c.fillText(a,5,y(a)+4);c.fillStyle='#9fbbe32b';c.fillRect(32,y(a),432,1)
  }
  if(cycle.s.cooled){
   const t=x(EmberHeat.quenchSpan);c.fillStyle='#bacfff91';c.fillRect(t,37,1,106)
  }
  ;['surface','core','tough','peak'].forEach((key,i)=>{
   const start=20+i*114;c.strokeStyle=c.fillStyle=ink[i];c.fillRect(start,13,12,3);
   c.fillText(['表温均值','芯温均值','最低韧性','应力峰值'][i],start+18,19);
   c.lineWidth=2;c.beginPath();
   for(const point of list)c.lineTo(x(point.time),y(point[key]));
   c.stroke();c.beginPath();c.arc(x(list[n-1].time),y(list[n-1][key]),3,0,Math.PI*2);c.fill()
  })
 }
 let active;
 function open({model:m,journey,save,onCancel,onFinish}){
  if(active)return;
  const cycle=new EmberHeat.Cycle(m,journey.data.process),s=cycle.s;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const d=document.createElement('dialog');active=d;d.className='bath';
  d.setAttribute('aria-labelledby','bathTitle');
  d.innerHTML=`<div class="bt-head">
    <h2 id="bathTitle">淬火与回火</h2><span>${EmberOres[m.ore].name} · 游戏温标</span>
    <button id="btClose" aria-label="返回工作台" title="返回工作台">×</button>
   </div>
   <ol class="bt-steps"><li>入水检查</li><li>淬火</li><li>回火</li><li>鉴定</li></ol>
   <div class="bt-stage">
    <canvas id="btView" role="img" aria-label="整坯热处理动画"></canvas>
    <canvas id="btTrend" width="960" height="312" role="img" aria-label="各阶段表温和芯温的均值、最低韧性与残余应力峰值曲线" hidden></canvas>
   </div>
   <div class="bt-line"><b id="btLabel" role="status"></b><span id="btEntry"></span><button id="btChart">看曲线</button></div>
   <div class="bt-read">
    <div><span>表温范围</span><b id="btSkin"></b></div><div><span>芯温范围</span><b id="btCore"></b></div>
    <button id="btWeak" title="定位韧性最低的位置"><span>最低韧性 ›</span><b id="btTough"></b></button><div><span>应力峰值</span><b id="btPeak"></b></div>
   </div>
   <div class="bt-goal"><b id="btTarget"></b><strong id="btPass"></strong></div>
   <div class="bt-scan">
    <div><span>正面</span><span>芯部</span><span>背面</span></div>
    <div><canvas id="btRows" width="970" height="66"></canvas><input type="range" aria-label="查看各段温度" id="btPoint" min="0" max="96"></div>
   </div>
   <div id="btLocal"></div><div id="btSection"></div>
   <div id="btControl">
    <label for="btPower">回火强度 <output id="btPowerVal"></output></label><input type="range" id="btPower" min="0" max="100" step="1">
    <button id="btPause" type="button">暂停</button>
   </div>
   <div id="btTip"></div>
   <div class="bt-foot"><button id="btExit"></button><button id="btAct"></button></div>
   <button id="btSkip">跳过热处理，按练习结算</button>`;
  const $=id=>d.querySelector('#bt'+id);
  const put=(id,v)=>{const el=$(id);if(el.textContent!==v)el.textContent=v};
  const view=$('View'),trend=$('Trend'),rows=$('Rows').getContext('2d');
  const draw=EmberBathArt.create(view);
  const rowTemps=[cycle.rows[0].temp,m.core,cycle.rows[1].temp];
  const config=cycle.config;
  const bands=Array.from(d.querySelectorAll('li'));
  let chart=false,last=performance.now(),lastPaint=-1e4,lastCommit=last,acc=0,closed=false,frame;
  let focus=s.entry.problem?.i??m.index,paused=!!journey.data.process&&cycle.live;
  const go=$('Act'),exit=$('Exit'),slider=$('Point');
  const power=$('Power');power.value=s.power;slider.value=focus;
  function updatePower(){
   s.power=+power.value;power.style.setProperty('--val',s.power+'%');
   put('PowerVal',s.power+'%')
  }
  function local(){
   const lines=[cycle.rows[0].temp,m.core,cycle.rows[1].temp];
   const [a,b,c]=lines.map(arr=>fixed(arr[focus]));
   const label=pct(focus/(m.n-1))+' 处　正 '+a+'　芯 '+b+'　背 '+c;
   const read=(f)=>fixed(Prism.value(cycle.rows[f],3,focus));
   const section='厚度 '+fixed(100*cycle.heights[focus])+'%　正面韧性 '+read(0)+'　背面韧性 '+read(1);
   put('Section',section);put('Local',label);
   slider.setAttribute('aria-valuetext',label+'，'+section)
  }
  function maps(lo,hi){
   rowTemps[0]=cycle.rows[0].temp;rowTemps[2]=cycle.rows[1].temp;
   rows.clearRect(0,0,970,66);
   rowTemps.forEach((arr,y)=>{
    for(let i=0;i<m.n;i++){
     const value=Math.round(10*arr[i])/10;
     rows.fillStyle=value<lo?'#58baff':value>hi?'#ff844e':'#52dfb1';
     rows.fillRect(i*10,22*y,9,18)
    }
   });
   rows.fillStyle='#111925';rows.fillRect(focus*10,0,10,66);
   rows.fillStyle='#fff';rows.fillRect(focus*10+3,0,4,66);
   local()
  }
  function paint(now){
   const phase=cycle.phase,hot=phase==='cooled'||phase==='temper'||phase==='finish';
   const a=EmberHeat.survey(m,hot),start=phase==='inspect',end=phase==='finish';
   const ready=a.coverage>=95,okay=a.toughMin>=a.goal;
   if(chart)graph(trend,cycle);
   else draw({phase,progress:cycle.progress,time:reduced?0:now/1000,
     temps:cycle.rows[m.face].temp,heights:cycle.heights,geometry:m.geometry,focus:focus/(m.n-1)});
   put('Label',paused?'已暂停':labels[phase]);
   put('Entry',start?'共 194 个检测点':'入水覆盖 '+s.entry.coverage+'%');
   put('Skin',fixed(a.stMin)+'–'+fixed(a.stMax));put('Core',fixed(a.coreMin)+'–'+fixed(a.coreMax));
   put('Tough',fixed(a.toughMin)+' / '+a.goal);put('Peak',fixed(a.peak));
   $('Tough').dataset.pass=okay;$('Peak').dataset.pass=a.peak<=12;
   put('Target',(hot?'回火':'入水')+'温区 '+a.lo+'–'+a.hi);
   put('Pass',phase==='quench'?'冷却 '+pct(cycle.progress):'覆盖 '+a.coverage+'%　目标 ≥ 95%');
   $('Pass').dataset.pass=ready||phase==='quench';
   maps(a.lo,a.hi);
   const miss=a.problem;
   const problem=miss?(miss.isCore?'芯部':miss.f?'背面':'正面')+' '+pct(miss.i/(m.n-1))+' 处偏'+(miss.cold?'冷':'热'):'';
   let tip='';
   if(start)tip=(ready?'入水温区已达标。':problem+'。')+'表温和对应芯温都在绿区才算达标，蓝色偏冷，橙色偏热。';
   if(phase==='quench')tip='已锁定入水温度。各段厚度不同，表面和芯部的降温进度也不同。';
   if(phase==='cooled')tip='最低韧性从 '+fixed(s.entry.toughMin)+' 变为 '+fixed(s.cooled.toughMin)+'。调节强度，观察回火时的温区与韧性。';
   if(phase==='temper'){
    const weak=(a.weak.f?'背面':'正面')+' '+pct(a.weak.i/(m.n-1))+' 处';
    const full=s.exposure[m.n*a.weak.f+a.weak.i]>=1;
    if(a.hot)tip=(miss&&!miss.cold?problem+'。':'')+'橙色区域过热，韧性会下降。';
    else if(!ready)tip=problem+'。蓝色区域尚未进入回火温区。';
    else if(!okay)tip=weak+'韧性不足。'+(full?'该段恢复已到上限，继续等待无法达标。':'点「最低韧性」查看该段的恢复情况。');
    else tip='回火温区和韧性已达标。'+(s.entry.coverage<95?'入水覆盖不足，本局热处理无法满分。':'可以结束回火，查看鉴定。')
   }
   if(end){
    const r=EmberJourney.workScore(journey.paired,EmberJourney.inspect(m),cycle.result());
    tip='预计 '+r.score+' 分 · '+r.tier+'　'+(r.limitReason||'已满足神剑条件')+'。';
    if(!r.heat.passed&&!tip.includes(r.heat.reason))tip+=r.heat.reason+'。';
    put('Entry','热处理 '+r.heatScore+' / 100')
   }
   put('Tip',tip);
   go.style.setProperty('--cool',pct(cycle.progress))
  }
  function controls(){
   const phase=cycle.phase;
   d.dataset.stage=phase;
   bands.forEach((b,i)=>b.dataset.state=i<steps[phase]?'done':i===steps[phase]?'current':'todo');
   $('Control').hidden=phase!=='cooled'&&phase!=='temper';
   $('Pause').hidden=phase!=='temper';
   put('Pause',paused?'继续':'暂停');
   $('Skip').hidden=phase!=='inspect';
   put('Act',({inspect:'开始淬火',quench:'淬火中',cooled:'开始回火',temper:'结束回火',finish:'完成鉴定'})[phase]);
   put('Exit',phase==='inspect'?(s.entry.problem&&s.entry.coverage<95?'返回定位':'返回工坊'):phase==='finish'?'继续回火':'保留变化并返回');
   go.disabled=phase==='quench'&&!paused;
   if(phase==='quench'&&paused)put('Act','继续淬火');
   $('Close').title=phase==='inspect'?'返回工坊':'保留当前坯态，返回工坊';
   updatePower();paint(performance.now())
  }
  function checkpoint(){
   if(cycle.phase==='inspect')return;
   journey.data.process=s;save();lastCommit=performance.now()
  }
  function loop(now){
   if(closed)return;
   const dt=clamp((now-last)/1000);last=now;
   if(!document.hidden){
    if(cycle.live&&!paused){
     acc+=dt;
     while(acc>=1/60&&cycle.live){cycle.step();acc-=1/60}
     if(!cycle.live){acc=0;checkpoint();controls()}
     else if(now-lastCommit>1200)checkpoint()
    }
    if(now-lastPaint>(paused||reduced?150:cycle.live?32:75)){
     paint(now);lastPaint=now
    }
   }
   frame=requestAnimationFrame(loop)
  }
  function visibility(){
   last=performance.now();
   if(document.hidden&&cycle.live){paused=true;controls();checkpoint()}
  }
  function leave(result=null,locate=false){
   if(closed)return;
   closed=true;cancelAnimationFrame(frame);
   document.removeEventListener('visibilitychange',visibility);
   if(cycle.phase!=='inspect'&&!result)m.note({kind:'返回工坊',detail:'保留热处理变化，再次进入需重新淬火'});
   journey.data.process=null;
   if(d.open)d.close();d.remove();active=null;
   if(result)onFinish(result);
   else{save();onCancel(locate?s.entry.problem:null)}
  }
  exit.onclick=()=>{
   if(cycle.phase==='finish'){cycle.temper();paused=false;last=performance.now();controls();checkpoint()}
   else leave(null,cycle.phase==='inspect'&&s.entry.coverage<95)
  };
  go.onclick=()=>{
   if(cycle.phase==='finish'){leave({heat:cycle.result(),skipped:false});return}
   if(cycle.phase==='quench'&&paused){paused=false;last=performance.now();controls();return}
   if(cycle.phase==='inspect')cycle.start();
   else if(cycle.phase==='cooled')cycle.temper();
   else if(cycle.phase==='temper')cycle.stop();
   else return;
   last=performance.now();paused=false;acc=0;controls();checkpoint()
  };
  $('Chart').onclick=()=>{chart=!chart;view.hidden=chart;trend.hidden=!chart;put('Chart',chart?'看动画':'看曲线');paint(performance.now())};
  $('Pause').onclick=()=>{paused=!paused;last=performance.now();controls();checkpoint()};
  $('Weak').onclick=()=>{
   focus=EmberHeat.survey(m).weak.i;slider.value=focus;paint(performance.now())
  };
  slider.oninput=()=>{focus=+slider.value;paint(performance.now())};
  view.onclick=e=>{
   const r=view.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;
   const g=m.geometry,w=Math.round(340*g.length),left=240-Math.round(w/2);
   focus=Math.round((m.n-1)*clamp(g.locate(clamp((x*480-left)/w)*g.length)));
   slider.value=focus;paint(performance.now())
  };
  power.oninput=updatePower;
  $('Skip').onclick=()=>leave({skipped:true});
  $('Close').onclick=()=>leave();
  d.oncancel=e=>{e.preventDefault();leave()};
  d.onclose=()=>leave();
  d.onkeydown=e=>{e.stopPropagation();if(e.repeat&&(e.key==='Enter'||e.key===' '))e.preventDefault()};
  document.addEventListener('visibilitychange',visibility);
  document.body.appendChild(d);d.showModal();controls();frame=requestAnimationFrame(loop);
  (go.disabled?exit:go).focus({preventScroll:true})
 }
 return {open}
})();
