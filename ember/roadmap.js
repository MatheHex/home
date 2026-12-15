(()=>{
 const {materials,kAt,cpAt}=Thermal;
 const $=id=>document.getElementById(id),slider=$('compare');
 for(const m of materials.slice(1)){
  const row=$('values').tBodies[0].insertRow();
  for(const item of [m.carbon.toFixed(1)+'%',...m.conductivity.map(v=>v.toFixed(1))])row.insertCell().textContent=item
 }
 const rows=materials.map(m=>{
  const r=$('allData').tBodies[0].insertRow();
  r.insertCell().textContent=m.carbon===null?m.name:m.carbon.toFixed(1)+'% C';
  return [r.insertCell(),r.insertCell(),r.insertCell()]
 });
 function paint(){
  const t=+slider.value;
  slider.style.setProperty('--val',(t-25)/175*100+'%');
  $('current').textContent=t+' °C';
  for(const [i,m] of materials.entries()){
   const k=kAt(m,t),cp=cpAt(m,t),cells=rows[i];
   cells[0].textContent=k.toFixed(1);cells[0].style.setProperty('--pct',k*100/85+'%');
   cells[1].textContent=cp.toFixed(1);cells[2].textContent=(k*1e6/(cp*m.rho)).toFixed(2)
  }
  $('origin').textContent=(t===100||t===200?'五种碳钢的导热率取自表 1。':'五种碳钢的导热率按相邻表值插算。')+'高纯铁使用独立数据表插值。比热容和热扩散率均为计算值。';
  document.querySelectorAll('.snap button').forEach(b=>b.setAttribute('aria-pressed',String(parseInt(b.textContent)===t)))
 }
 slider.oninput=paint;
 document.querySelectorAll('.snap button').forEach(b=>b.onclick=()=>{slider.value=parseInt(b.textContent);paint()});
 paint()
})();

(()=>{
 const {workScore,heatGrade,grade}=EmberJourney;
 const $=id=>document.getElementById(id);
 const ranges=['mean','peak','minThickness','thickness','pairs','coverage','temperCoverage','toughMin'].map($);
 const [mean,peak,minThickness,thickness,pairs,coverage,temperCoverage,toughMin]=ranges;
 const fused=$('fused'),cracked=$('cracked'),practice=$('practice');
 const perfect={mean:5,peak:12,minThickness:88,thickness:99,pairs:5,coverage:100,temperCoverage:100,toughMin:74};
 const examples={
  weak:{...perfect,toughMin:64},
  miss:{...perfect,temperCoverage:90},
  thin:{...perfect,minThickness:76},
  peak:{...perfect,peak:16},
  perfect
 };
 const choices=document.querySelectorAll('[data-example]');
 const ores=document.querySelectorAll('[data-goal]');
 let goal=+ores[0].dataset.goal;
 const rows=grade.map(([start,label,tone,coins],i)=>{
  const row=$('grades').tBodies[0].insertRow();
  const end=i?grade[i-1][0]-1:100;
  row.insertCell().textContent=start===end?start:start+'–'+end;
  const tier=row.insertCell();tier.textContent=label;tier.style.color=tone;
  row.insertCell().textContent=coins.toLocaleString('zh-CN');
  return row
 });
 const factors=[
  ['应力释放','releaseScore',50,'#7ae8c7'],
  ['坯形','formScore',20,'#ffaf61'],
  ['双面印记','markScore',10,'#87cfff'],
  ['热处理','heatScore',20,'#c4acff']
 ].map(([label,field,max,tint])=>{
  const row=document.createElement('div');
  row.className='factor';row.style.setProperty('--tint',tint);
  const name=document.createElement('span'),bar=document.createElement('i'),amount=document.createElement('b');
  name.textContent=label;bar.setAttribute('aria-hidden','true');
  row.append(name,bar,amount);$('math').append(row);
  return {field,max,amount,bar}
 });
 function render(event){
  // When controls cross, move the companion, leaving the edited value intact.
  for(const [low,high] of [[mean,peak],[minThickness,thickness]]){
   if(+low.value<=+high.value)continue;
   if(event?.target===high)low.value=high.value;
   else high.value=low.value
  }
  const stats={
   mean:+mean.value,peak:+peak.value,fused:fused.checked,cracked:cracked.checked,
   minThickness:fused.checked?+minThickness.value:100,
   maxThickness:fused.checked?+thickness.value:100
  };
  const skipped=practice.checked;
  const heat=heatGrade({coverage:+coverage.value,temperCoverage:+temperCoverage.value,toughMin:+toughMin.value,goal});
  const r=workScore(+pairs.value,stats,heat,skipped);
  const at=grade.findIndex(t=>t[1]===r.tier);
  for(const btn of ores){
   btn.disabled=skipped;
   btn.setAttribute('aria-pressed',String(+btn.dataset.goal===goal))
  }
  $('toughTarget').textContent='目标 ≥ '+goal;
  for(const [el,limit,unit,above,off] of [
   [mean,7,'',false],[peak,12,'',false],
   [minThickness,80,'%',true,!stats.fused&&'待融合'],[thickness,105,'%',false,!stats.fused&&'待融合'],
   [pairs,5,' / 5',true],
   [coverage,95,'%',true,skipped&&'已跳过'],[temperCoverage,95,'%',true,skipped&&'已跳过'],
   [toughMin,goal,'',true,skipped&&'已跳过']
  ]){
   const out=$('n'+el.id[0].toUpperCase()+el.id.slice(1));
   const value=+el.value;
   el.disabled=!!off;
   out.textContent=off||value+unit;
   out.classList.toggle('pass',!off&&(above?value>=limit:value<=limit));
   el.setAttribute('aria-valuetext',out.textContent);
   el.style.setProperty('--val',(value-el.min)/(el.max-el.min)*100+'%');
   const t=(limit-el.min)/(el.max-el.min);
   el.style.setProperty('--target','calc('+t*100+'% + '+(7.5-15*t)+'px)')
  }
  for(const btn of choices){
   const ex=examples[btn.dataset.example];
   const match=goal===+ores[0].dataset.goal&&stats.fused&&!stats.cracked&&!skipped&&ranges.every(el=>+el.value===ex[el.id]);
   btn.setAttribute('aria-pressed',String(match))
  }
  $('rating').textContent=r.tier+' · '+r.score+' 分';$('rating').style.color=r.color;
  $('price').textContent=r.coins.toLocaleString('zh-CN')+' 金币';
  $('distance').textContent=r.limitReason||(at?'再得 '+(grade[at-1][0]-r.score)+' 分升至「'+grade[at-1][1]+'」':'已满足神剑的全部条件');
  const subtotal=Math.round(factors.reduce((sum,{max,field})=>sum+r[field]*max,0)/100);
  $('subtotal').hidden=subtotal===r.score;
  $('subtotal').textContent='加权取整后 '+subtotal+' 分';
  for(const {field,max,amount,bar} of factors){
   amount.textContent=+(r[field]*max/100).toFixed(2)+' / '+max;
   bar.style.setProperty('--filled',r[field]+'%')
  }
  rows.forEach((row,i)=>row.classList.toggle('selected',i===at))
 }
 for(const btn of choices)btn.onclick=()=>{
  const ex=examples[btn.dataset.example];
  for(const el of ranges)el.value=ex[el.id];
  goal=+ores[0].dataset.goal;
  fused.checked=true;cracked.checked=practice.checked=false;
  render()
 };
 for(const btn of ores)btn.onclick=()=>{goal=+btn.dataset.goal;render()};
 for(const el of [...ranges,fused,cracked,practice])el.addEventListener('input',render);
 render()
})();
