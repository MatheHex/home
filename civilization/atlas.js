// 主地图入口。事件排序、筛选、原生滚动、画布绘制及检索在这里汇合。
'use strict'
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)]
const ICONS={
 经济:'M3 3v18h18M6 15l5-6 4 3 6-8m-5 0h5v5',
 threads:'M5 14a3 3 0 1 1 0 6 3 3 0 1 1 0-6M19 14a3 3 0 1 1 0 6 3 3 0 1 1 0-6M12 3a3 3 0 1 1 0 6 3 3 0 1 1 0-6M7 14l3-5m4 0 3 5',
 interval:'M7 4H3v16h4m10-16h4v16h-4M7 12h10m-7-3-3 3 3 3m4-6 3 3-3 3',
 search:'M20 20l-5-5 M17.2 10.2a7 7 0 1 1-14 0 7 7 0 1 1 14 0',
 compare:'M3 5q0-1 1-1h5v16H4q-1 0-1-1ZM15 4h5q1 0 1 1v14q0 1-1 1h-5ZM12 3v18',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4.5 2.6Q12 12.5 12 14M12 17h.01',
 full:'M8 3H3v5M16 3h5v5M21 16v5h-5M8 21H3v-5',exit:'M3 8h5V3M21 8h-5V3M16 21v-5h5M8 21v-5H3',
 fit:'M8 3H4Q3 3 3 4v4M16 3h4q1 0 1 1v4M3 16v4q0 1 1 1h4M16 21h4q1 0 1-1v-4M7 12a5 5 0 1 1 10 0 5 5 0 1 1-10 0',
 book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
 up:'M6 15l6-6 6 6',minus:'M5 12h14',plus:'M5 12h14M12 5v14',x:'M6 6l12 12M6 18L18 6',
 filter:'M3 7h4m4 0h10M7 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0M3 17h10m4 0h4M13 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
 check:'M4 12l5 5L20 6',
 政治:'M5 22V2M5 4Q9 1 14 4T22 4V14Q18 17 13 14T5 14',
 朝代:'M2 21h20M4 18h16M6 10v8M10 10v8M14 10v8M18 10v8M2 8l10-5 10 5H2Z',
 人物:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0Z',
 战争:'M5 21l4-4M6 14l5 5M8 16L18 4l3-1-1 4L10 18M9 10L6 5l-3-2 1 4 3 5M15 14l5 7M14 19l5-5',
 科技:'M9 17c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8ZM10 21h4M12 17v-6m-2-2 2 2 2-2',
 数学:'M3 8q1-3 4-3h14M9 5l-2 13q-.4 2-3 2M15 5v12q0 4 5 2',
 灾害:'M2 12h6l2-7 4 14 2-7h6',
 文化:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14'
}
const icon=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICONS[n]+'"/></svg>'
$$('[data-i]').forEach(i=>i.innerHTML=icon(i.dataset.i))
const {toT,toY,T,MAX_ZOOM,clamp,frame,point,nearest,band,segments,ticks,arrange,overlap,rect}=Atlas
const names=['中国','欧洲','印度','埃及'],colors=['#c3563c','#187d79','#c98723','#8060a4'],inks=['#a53721','#10635e','#995a09','#694b90'],tints=['#ed8769','#52afa3','#f2b854','#ab8bce']
const {books:volumes,regions:extraRegions,labels:legacyKeys}=window.StoryShelf
const regionFor=k=>extraRegions[k-4]
const activeAt=(k,y)=>k<4||y>=regionFor(k).from&&y<=regionFor(k).to
const regionalLinks=new Map()
for(const r of extraRegions){
 names.push(r.name);colors.push(r.color);inks.push(r.color);tints.push(r.color)
 const group=volumes[r.id],seed=[]
 const parts={
  baghdad:[[762,'阿拔斯新都'],[836,'宫廷外迁'],[892,'重返巴格达'],[945,'白益统治时期'],[1055,'塞尔柱与阿拔斯晚期']],
  meiji:[[1868,'明治前期'],[1889,'明治宪政时期']],
  us:[[1776,'美国建国初期'],[1865,'废奴后的美国'],[1935,'新政与战后美国'],[1964,'民权法后的美国'],[2003,'当代美国']],
  ussr:[[1922,'苏联成立初期'],[1928,'五年计划时期'],[1941,'战争与战后重建'],[1956,'苏联冷战时期'],[1985,'改革时期']]
 }[r.id]
 PERIODS.push(parts.map(([yr,label])=>[yr,label,Object.values(group.nodes).find(n=>n.year===yr).sources[0][1]]))
 for(const a of Object.values(group.nodes)){
   // Keep a single world record for a shared event and allow either perspective to find it.
   const original=r.id==='ussr'&&a.year===1941?'德国入侵苏联':r.id==='ussr'&&a.year===1975?'美苏飞船在太空对接':''
   const key=original||a.title
   if(!regionalLinks.has(key))regionalLinks.set(key,[])
   regionalLinks.get(key).push({r,a})
   if(original)continue
   const major=a.year===r.from||a.year===r.to||[830,1872,1969,1957,1975].includes(a.year)
   seed.push([a.year,a.title,a.cat,a.text,a.sources[0][0],a.sources[0][1],Number(/约|世纪/.test(a.date)),major?1:2,r.heading,a.note,'REG-'+a.id])
 }
 SEEDS.push(seed)
}
const belongs=(e,k)=>e.k===k||e.shared?.includes(k)
const assigned=(e,mask)=>mask.has(e.k)||e.shared?.some(k=>mask.has(k))
const regionStop=k=>k<4?T:toT(regionFor(k).to)
const cats=['朝代','政治','人物','战争','科技','数学','文化','灾害','经济'],allCivs=()=>new Set(names.keys()),allCats=()=>new Set(cats)
let civs=allCivs(),kinds=allCats()
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const fmt=(y,a=0)=> (a?'约':'')+(y<0?'公元前':'公元')+Math.abs(y)+'年'
const short=(y,a=0)=> (a?'约':'')+(y<0?'前':'')+Math.abs(y)+'年'
const period=(k,y)=>activeAt(k,y)?PERIODS[k].filter(a=>a[0]<=y).at(-1):null
const first=['胡夫大金字塔兴建','石峁筑起石城','良渚古城兴盛','秦始皇统一六国','唐朝建立','印度河文明进入成熟期','莱因德数学纸草书','古奥运会纪年起点','查理曼加冕','克里特岛兴建宫殿','牛顿出版《原理》','殷墟甲骨记事','孔子诞生','苏伊士运河通航','德里苏丹国建立','罗马帝国元首制确立','笈多王朝崛起','北宋建立','法国大革命与网球场宣誓','商代兴起']
// 先按历史年份排序，再分配数字 id。既有时期、专题和深链接使用这个顺序，不能单独重排种子数据。
const records=SEEDS.flatMap((arr,k)=>arr.map(([year,title,cat,detail,src,url,approx,pri,theme="首轮地图",ref="",code="",date=""],i)=>{
 const idx=first.indexOf(title),priority=idx>=0?1:pri
 return {theme,ref,code,date,year,t:toT(year),k,title,cat,detail,src,url,approx,priority,rank:idx>=0?idx:pri*100,order:(i*71+k*17)%163}
})).sort((a,b)=>a.t-b.t)
records.forEach((e,id)=>{e.id=id;e.uid=window.AtlasKeys?.[e.title]||e.code||('original-'+id);e.full=[names[e.k],period(e.k,e.year)[1],e.title,e.detail,e.cat,e.theme,e.code,e.uid,e.ref,fmt(e.year)].join(' ').toLowerCase()})
for(const e of records){
 const links=regionalLinks.get(e.title)
 if(!links)continue
 e.shared=links.map(({r})=>r.k).filter(k=>k!==e.k)
 e.regions=links
 for(const {r,a} of links)e.full+=' '+[r.name,r.heading,a.people.join(' '),a.title,a.text,a.state,r.id==='ussr'?'苏维埃联盟 ussr':r.id==='us'?'美利坚合众国 usa':r.id==='meiji'?'明治维新':'阿拔斯 伊拉克'].join(' ').toLowerCase()
}
stories.forEach((s,i)=>{for(const e of records)if(s.links.includes(e.title)){
 e.story=i;e.full+=' '+s.title
 if(e.title==='诸侯合纵攻秦'){e.rank=1.5;e.full+=' 苏秦 张仪'}
}})
const map=$('#map'),ctx=map.getContext('2d'),ruler=$('#ruler'),rc=ruler.getContext('2d'),stage=$('#stage')
const serif='Georgia,"Songti SC","Noto Serif CJK SC",SimSun,serif',sans='"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif'
// 按内部年份分桶，供时期目录汇总档案数量。
const yearly=new Map()
for(const [batchCount,year,k] of ARCHIVE_COUNTS){
 const t=toT(year)
 if(!yearly.has(t))yearly.set(t,[])
 yearly.get(t).push({batchCount,year,k})
}
let engine,serial=0
// Worker 返回的查询可能晚于下一次输入。通过递增请求号和列表是否仍在页面中排除过期响应。
function archive(q='',k='',topic='',lo='',hi='',page=0,top=0,mask=null){
 const allow=mask?.allow,groups=mask?.groups
 const opts=arr=>arr.map(x=>'<option>'+x+'</option>').join('')
 const heading=mask?.origin
  ?'<button data-period="'+mask.origin+'" data-ref="'+mask.ref+'">返回'+esc(EraLibrary.entries.get(mask.origin).label)+'</button>'
  :mask?.back?'<button id="archiveBack">返回'+esc(mask.back.name)+'</button>'
  :allow||groups?'沿用地图筛选':'史料档案 · 262,645 条'
 showPanel('list archive','档案检索','<div class="ah">'+heading+'　<button data-action="list">事件目录</button></div><div class="af"><input id="aq" placeholder="姓名、官职、地名、编号或原文" aria-label="检索档案"><select id="ak" aria-label="区域"><option value="">四个区域</option>'+names.slice(0,4).map((v,i)=>allow&&!allow.includes(i)?'':'<option value="'+i+'">'+v+'</option>').join('')+'</select><select aria-label="专题" id="at"><option value="">全部专题</option>'+opts(['科举与入仕','历代任职','清代缙绅录','馆藏创作','馆藏断代','世行项目批准'].filter(t=>!groups||groups.includes(t)))+'</select><input type="number" id="al" placeholder="起年 −3000" aria-label="起年"><input type="number" id="au" placeholder="止年 2026" aria-label="止年"></div><div class="ah"><button id="now">取当前区间</button><button id="ac">清除条件</button><button id="an">依据与限制</button></div><div id="asum" aria-live="polite"></div><div id="listItems"></div><div class="ah"><button id="ap">上一页</button><span id="apage"></span><button id="ax">下一页</button></div>')
 const inputs=['#aq','#ak','#at','#al','#au'].map($),items=$('#listItems'),sum=$('#asum')
 inputs.forEach((el,i)=>el.value=[q,k,topic,lo,hi][i])
 if(mask?.back)$('#archiveBack').onclick=mask.back.fn
 let timer
 const resetResults=()=>{
  $('#ap').disabled=$('#ax').disabled=true
  items.replaceChildren();$('#apage').textContent=''
 }
 function loadError(){
  engine?.terminate();engine=null
  if(!items.isConnected)return
  const retry=document.createElement('button')
  retry.textContent='重试';retry.onclick=update
  sum.replaceChildren('无法读取档案。',retry)
 }
 function update(){
  if(!items.isConnected)return
  clearTimeout(timer)
  const [q,k,topic,l,h]=inputs.map(e=>e.value),lo=Number(l||-3000),hi=Number(h||2026)
  resetResults()
  const id=++serial
  if(inputs.slice(3).some(el=>el.validity.badInput)||!Number.isInteger(lo)||!Number.isInteger(hi)||lo>hi||lo< -3000||hi>2026||!lo||!hi){sum.textContent='请检查起止年份。公元前使用负数，没有 0 年。';return}
  sum.textContent='正在检索本地档案…'
  if(!engine){
   if(!window.DecompressionStream){sum.textContent='浏览器不支持解压，请使用新版浏览器或数据包内的档案索引。';return}
   try{
    engine=new Worker('archive-worker.js?v=20261216b')
    engine.postMessage({init:'remote'})
   }catch{
    loadError();return
   }
  }
  engine.onerror=loadError
  engine.onmessage=({data:d})=>{
   if(d.id!==serial||!items.isConnected)return
   if(d.error){loadError();return}
   sum.dataset.ms=d.ms
   sum.textContent=d.count?d.count.toLocaleString()+' 条 · '+d.counts.map((n,i)=>n?names[i]+' '+n:'').filter(Boolean).join(' / '):'无匹配记录，请调整条件'
   $('#apage').textContent=(page+1)+' / '+Math.max(1,Math.ceil(d.count/40))
   $('#ap').disabled=!page;$('#ax').disabled=(page+1)*40>=d.count
   items.innerHTML=d.set.map(([j,y,k,t,n,c,f,s],i)=>'<button data-arc="'+i+'">'+chip(+k)+'<span>'+esc(n)+'<small>'+t+' · '+esc(c)+'</small></span><small>'+short(+y,t==='馆藏断代')+'</small></button>').join('')
   items.scrollTop=top;top=0
   items.onclick=e=>{
    const btn=e.target.closest('[data-arc]');if(!btn)return
    const a=asEvent(d.set[+btn.dataset.arc]),pos=items.scrollTop
    detail(a,{name:'档案',fn:()=>archive(q,k,topic,l,h,page,pos,mask)})
   }
  }
  engine.postMessage({id,q,k,topic,lo,hi,page,allow,groups})
 }
 inputs.forEach(el=>el.oninput=()=>{
  clearTimeout(timer);serial++;page=0;top=0
  resetResults();sum.textContent='正在检索本地档案…'
  timer=setTimeout(update,120)
 })
 $('#ap').onclick=()=>{page--;update()};$('#ax').onclick=()=>{page++;update()}
 $('#ac').onclick=()=>{
  const origin=EraLibrary.entries.get(mask?.origin)
  archive('',origin?.k??'','',origin?.from??'',origin?.to??'',0,0,mask)
 }
 $('#now').onclick=()=>{inputs[3].value=toY(M.lens?Math.ceil(M.lo):focusT);inputs[4].value=toY(M.lens?Math.floor(M.hi):focusT);page=0;update()}
 $('#now').textContent=M.lens?'取当前区间':'取焦点年份'
 $('#an').onclick=()=>{const a=inputs.map(x=>x.value);showPanel('help','档案依据','<p>世界总图精选 '+milestones.length+' 个转折点。全部 '+records.length.toLocaleString()+' 个事件按时期和线索展开，另有 262,645 条档案。点档案详情可进入相应的时期。取当前区间按定位年筛选，公元前输入负数。</p><h3>为什么单独分层？</h3><p>档案中约 97.5% 来自中国地区，特别集中在科举和清代官职。记录数反映资料覆盖，不适合衡量文明发展。档案按数据库字段筛查，尚未逐件独立复审。</p><p>中国历代人物传记资料库 CBDB 单机版 20261212，中文简化、抽样与重排，衍生数据依 CC BY-NC-SA 4.0 共享。馆藏按大都会和克利夫兰艺术博物馆公开编目，世行按董事会批准日。仅供非商业学习。</p><button class="primary" id="areturn">返回检索</button>');$('#areturn').onclick=()=>archive(...a,page,0,mask)}
 update()
}
// 把档案行转换为详情卡。档案使用从 1000000 开始的独立编号，原始定位年份与展示日期分开保存。
function asEvent([j,y,k,t,n,c,f,s]){
 y=+y;k=+k
 const met=c.startsWith('MET'),cma=c.startsWith('CMA'),bank=c.startsWith('P'),exam=c.startsWith('EN-')
 const url=met?'https://www.metmuseum.org/art/collection/search/'+c.slice(3):cma?s:bank?'https://projects.worldbank.org/en/projects-operations/project-detail/'+c:'https://cbdb.hsites.harvard.edu/download-cbdb-standalone-database'
 const src=met?'大都会艺术博物馆':cma?'克利夫兰艺术博物馆':bank?'世界银行项目库':'CBDB 20261212 · CC BY-NC-SA 4.0'
 const detail=met||cma?'馆方断代为 '+f+'。区间以中点定位。作品年代与画中事件、出土时间分开计算。':bank?'世界银行项目库列出的董事会批准日期为 '+f+'，项目实际执行时间可能不同。':exam?y+' 年的人物入仕资料。按数据库科别展示，未据此推定名次或首次授官时间。':y+' 年的任职记录。采用数据库所列起年，可能是名录首次记载的年份，不能据此确定实际到任日。'
 const cat=bank?'经济':met||cma?'文化':'人物'
 return {id:1000000+j,k,year:y,t:toT(y),theme:t,title:n,code:c,url,src,detail,ref:met?s:cma?c:bank?c:(exam?'ENTRY_DATA':'POSTED_TO_OFFICE_DATA #'+c.slice(2))+' · '+f+' · '+s,priority:3,rank:300,order:0,approx:+(t==='馆藏断代'),cat}
}

let M=null,visible=[],hits=[],hover=null,target=null,w=0,h=0,dpr=1,focusT=Math.round(T/2),marker=null,raf=0,anim=0,moveState=null,shown=null
const motionOK=!matchMedia('(prefers-reduced-motion: reduce)').matches

const iconPaths=Object.fromEntries(cats.map(k=>[k,new Path2D(ICONS[k])]))
function compass(){
 let path=''
 for(let j=0;j<72;j++)path+='<path transform="rotate('+5*j+')" d="M0 -36v'+(j%9?j%3?2:4:6)+'"/>'
 let rays=''
 for(let j=0;j<8;j++)rays+='<g transform="rotate('+j*45+') scale('+(j%2?.58:1)+')"><path d="M0 -43L-5 0H0Z" fill="#6d624e"/><path d="M0 -43L5 0H0Z" fill="#fbf7ed"/></g>'
 $('#compass').innerHTML='<svg viewBox="-52 -60 104 112" fill="none" stroke="#786f59" stroke-width=".7"><circle r="37"/><circle r="30"/>'+path+rays+'<circle r="3.4" fill="#fff9ec"/><circle r="1.45" fill="#786f59"/><text x="0" y="-46" font-size="13" font-family="Georgia,serif" text-anchor="middle" fill="#665941" stroke="none">N</text></svg>'
}
function texture(){
 let s=''
 for(let n=0;n<23;n++){
  let p=''
  for(let j=0;j<=110;j++){
   let u=2*Math.PI*j/110,r=1+n*.077+.12*Math.sin(u*3+.09*n)+.044*Math.sin(u*8+.08*n)+.012*Math.sin(u*25+.07*n)
   p+=(j?'L':'M')+(151*r*Math.cos(u)).toFixed(1)+' '+(85*r*Math.sin(u)).toFixed(1)
  }
  s+='<path d="'+p+'Z"/>'
 }
 $('#terrain').innerHTML='<svg viewBox="0 0 1500 800" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" stroke="#937949" fill="none" stroke-width=".7" opacity=".24"><defs><g id="lines">'+s+'</g></defs><use href="#lines" transform="translate(1495 -107) rotate(-19) scale(1.6 1)"/><use href="#lines" transform="translate(-115 891) rotate(-23) scale(1.8 1.3)"/><use href="#lines" transform="translate(-142 288) rotate(-55) scale(.93 .68)"/><use href="#lines" transform="translate(1540 864) rotate(40) scale(1 .72)"/></svg>'
}
function path(x,y,X,Y,col,lw=1){
 ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.lineWidth=lw;ctx.strokeStyle=col;ctx.stroke()
}
function circle(x,y,r,fill,stroke,lw=1){
 ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2)
 if(fill){ctx.fillStyle=fill;ctx.fill()}
 if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke()}
}
function pill(b,r,fill,line,lw=1){
 ctx.beginPath();ctx.roundRect(b.x,b.y,b.w,b.h,r)
 if(fill){ctx.fillStyle=fill;ctx.fill()}
 if(line){ctx.lineWidth=lw;ctx.strokeStyle=line;ctx.stroke()}
}
function halo(s,x,y,c,lw=3,bg='#faf8f1e8'){
 ctx.lineWidth=lw;ctx.lineJoin='round';ctx.strokeStyle=bg;ctx.strokeText(s,x,y)
 ctx.fillStyle=c;ctx.fillText(s,x,y)
}
const {smooth,mix}=Atlas
const palettes=[
 ['#ec9d75','#cf5038','#e98165','#c9494b','#edaa89'],
 ['#5aafa8','#3a908e','#69b6a6','#268885','#81c4ba'],
 ['#e79e36','#f5c358','#da8e34','#f2b354','#efc573'],
 ['#a68bc0','#8760b2','#ba98c8','#9367ac','#ad92cd']
]
for(const r of extraRegions)palettes.push([r.color,r.color+'dd',r.color,r.color+'df',r.color])
const periods=PERIODS.map((pp,k)=>pp.map(([yr,label,url],i)=>({
 k,i,yr,label,url,type:'era',ta:toT(yr),tb:pp[i+1]?toT(pp[i+1][0]):Math.min(T,regionStop(k)+1)
})))
// 时期注册完成后才能筛出大事。其余事件仍可在时期详情中访问。
const milestones=EraLibrary.init()
let paths=[],hotPeriod=null,dotHits=[]
function cutPeriod(m,a,b,steps,era){
 if(m.lens)era={...era,ta:era.ta-.5,tb:era.tb+(era.tb===T?.5:-.5)}
 const n=Math.max(3,Math.ceil(steps)),segment=new Path2D(),left=[],right=[]
 const p0=point(m,a),p1=point(m,b)
 const extent=Math.max(.01,Math.hypot(p0.x-p1.x,p0.y-p1.y))
 const lip=Math.min(3.15,extent*.105)
 const inset=(b-a)*lip/extent
 const start=a===era.ta?a+inset:a,end=b===era.tb?b-inset:b
 const cap=Math.min(.24,m.b*.103/extent)
 // Sample the two ends more densely to keep very short reigns distinct at every scale.
 const stops=[0,cap*.04,cap*.22,cap*.56,cap,1-cap,1-cap*.56,1-cap*.22,1-cap*.04,1]
 for(let j=1;j<n;j++)stops.push(j/n)
 stops.sort((x,y)=>x-y)
 for(let u of stops){
  const t=mix(start,end,u),p=point(m,t),g=band(m,t,era.k,p)
  const edge=Math.min(a===era.ta?u:1,b===era.tb?1-u:1)/cap
  const r=g.width*(edge>=1?1:.46+.54*Math.sqrt(1-(1-edge)**2))
  left.push([g.x+p.nx*r,g.y+p.ny*r]);right.push([g.x-p.nx*r,g.y-p.ny*r])
 }
 segment.moveTo(...left[0])
 for(let pt of left)segment.lineTo(...pt)
 for(let j=right.length-1;j>=0;j--)segment.lineTo(...right[j])
 segment.closePath()
 const k=era.k
 ctx.save()
 ctx.fillStyle=palettes[k][era.i%5]
 ctx.globalAlpha=(hotPeriod===periods[k][era.i] ? .86 : .58)+.06*Math.sin(era.i*2.1)
 ctx.fill(segment)
 ctx.globalAlpha=hotPeriod===periods[k][era.i] ? .98 : .66
 ctx.lineWidth=hotPeriod===periods[k][era.i]?1.65:Math.min(.95,extent*.09)
 ctx.lineJoin='round'
 ctx.strokeStyle=colors[k]
 // Stroke only actual period boundaries. A viewport clip is not an era boundary.
 ctx.beginPath();ctx.moveTo(...left[0])
 for(let pt of left)ctx.lineTo(...pt)
 if(b!==era.tb)ctx.moveTo(...right.at(-1))
 for(let j=right.length-1;j>=0;j--)ctx.lineTo(...right[j])
 if(a===era.ta)ctx.lineTo(...left[0])
 ctx.stroke();ctx.restore()
 paths.push({era,segment})
}
function waves(m){
 paths=[]
 const seg=segments(m)
 for(let k of [3,2,1,0,4,5,6,7]){
  if(!civs.has(k))continue
  for(let era of periods[k]){
   for(let [a,b,n] of seg){
    const l=Math.max(m.lens?era.ta-.5:era.ta,a),r=Math.min(m.lens?era.tb+(era.tb===T?.5:-.5):era.tb,b)
    if(r>l)cutPeriod(m,l,r,n*(r-l)/(b-a),era)
   }
  }
 }
 ctx.save()
 for(let [a,b,n] of seg){
  ctx.beginPath()
  for(let i=0;i<=n;i++){
   const p=point(m,mix(a,b,i/n))
   ctx.lineTo(p.x,p.y)
  }
  ctx.strokeStyle='#564d3cba';ctx.lineWidth=1.13;ctx.stroke()
 }
 ctx.globalAlpha=smooth(.6,.99,m.z)
 for(const [lo,hi] of seg){
  const gap=Math.max(1,Math.round(180/m.px))
  for(let t=(Math.floor(lo/gap)+.5)*gap;t<hi;t+=gap){
   const p=point(m,t)
   ctx.save();ctx.translate(p.x,p.y)
   ctx.beginPath();ctx.moveTo(-3.5,-4);ctx.lineTo(0,4);ctx.lineTo(3.5,-4);ctx.lineTo(0,-2);ctx.closePath()
   ctx.fillStyle='#645742';ctx.fill();ctx.restore()
  }
 }
 ctx.restore()
}
function art(items){
 for(const a of items){
  const image=Plates.load(a.img)
  if(!image.naturalWidth)continue
  ctx.save();ctx.globalCompositeOperation='multiply';ctx.globalAlpha=a.alpha
  ctx.drawImage(image,a.ix-a.iw/2,a.y-a.ih,a.iw,a.ih)
  ctx.restore()
 }
}
function dates(m,blocked){
 const out=[]
 ctx.save();ctx.textAlign='center';ctx.textBaseline='middle'
 for(const p of ticks(m)){
  const {x,y,year}=p,end=year===-3000||year===2026,sz=m.mobile?12:end?15:13
  ctx.font='bold '+sz+'px '+serif
  const label=year===1?'公元1年':short(year)
  const box=rect(x,y,ctx.measureText(label).width+14,sz+10)
  if(blocked.some(a=>overlap(box,a,3)))continue
  pill(box,box.h/2,end?'#23564d':'#fffdf5',end?'#224a42':'#99866f')
  ctx.fillStyle=end?'#fffef5':'#473d30'
  ctx.fillText(label,x,y)
  out.push({box,type:'year',t:p.t})
 }
 ctx.restore()
 return out
}
// 跨地区标题跟随实际年尺。各段起止仍是整数索引，题签在两岸错开以容纳密集的近现代。
// 标题元素接受键盘焦点，触屏的按下/移动/双指手势仍全部交给同一张画布。
const themeLayer=$('#themeLayer')
const motifs={rivers:'giza',thought:'athens',empires:'army',faith:'sanchi',ports:'baghdad',oceans:'frigate',industry:'steam',revolutions:'train',crisis:'paris',connections:'sputnik'}
function modernWindow(m){
 const theme=WorldThemes.bands().at(-1)
 return m.lens&&Math.round(m.lo)===toT(theme.from)&&Math.round(m.hi)===toT(theme.to)
}
function worldLabels(m,blocked,opacity){
 const enabled=opacity>0&&!window.Panorama?.magnifying
 themeLayer.hidden=!enabled
 if(!enabled)return []
 // 顶栏占位来自实际 DOM 尺寸，同屏区间的工具条有可能换行。
 const hi=Math.max(...blocked.filter(a=>a.y<m.h*.46).map(a=>a.y+a.h))+4
 const lo=m.h-(m.lens&&m.h>=400?54:6)
 if(lo<=hi+29){themeLayer.hidden=true;return []}
 const sideRoom=m.w/2-m.b*.56-m.wave
 const width=Math.min(m.mobile?155:238,Math.max(83,Math.floor(sideRoom-6)))
 const spacer=m.w<650?4:10, labels=[]
 const fine=modernWindow(m)||m.px>.31&&m.h>365&&m.hi-m.lo<3000
 const themes=WorldThemes.bands(fine)
 for(const [i,item] of themes.entries()){
  const a=toT(item.from),b=toT(item.to)
  if(m.lens&&(b<m.lo||a>m.hi))continue
  const start=m.lens?Math.max(m.lo,a)-.5:a,finish=m.lens?Math.min(m.hi,b)+.5:b+1
  const l=Math.max(hi,point(m,start).y),r=Math.min(lo,point(m,finish).y)
  if(r<=l)continue
  const side=i%2?-1:1
  const x=side<0?Math.max(width/2+spacer,m.cx-m.b*.59-m.wave-width/2-12):
                     Math.min(m.w-width/2-spacer,m.cx+m.b*.59+m.wave+width/2+12)
  labels.push({type:'theme',item,i,x,y:(l+r)/2,anchor:(l+r)/2,side,exposure:smooth(0,Math.min(18,(b-a+1)*m.px*.7),r-l)})
 }
 const key=labels.map(a=>a.item.id).join('/')
 if(themeLayer.dataset.key!==key){
  themeLayer.dataset.key=key
  themeLayer.replaceChildren()
  for(const {item} of labels){
   const btn=document.createElement('button')
   btn.type='button'
   btn.dataset.theme=item.id
   btn.setAttribute('aria-label',item.title+'，'+fmt(item.from)+'至'+fmt(item.to)+'，查看同期大事')
   const range=short(item.from).replace('年','')+'–'+(item.from<0&&item.to>0?'公元':'')+short(item.to)
   btn.innerHTML='<img alt="" src="'+Plates.url(motifs[item.id])+'"><strong>'+esc(item.title)+'</strong><small>'+range+'</small>'
   btn.onclick=()=>WorldThemes.open(item)
   themeLayer.append(btn)
  }
 }
 themeLayer.style.opacity=opacity
 const lineBudget=(lo-hi)/Math.max(1,Math.ceil(labels.length/2))
 themeLayer.style.setProperty('--topic-size',clamp(Math.min(width*.151,lineBudget*.41),12,22)+'px')
 themeLayer.style.setProperty('--topic-date',clamp(Math.min(width*.113,lineBudget*.285),10,14)+'px')
 themeLayer.style.setProperty('--topic-width',width+'px')
 for(const side of [-1,1]){
  const list=labels.filter(a=>a.side===side)
  if(!list.length)continue
  // 优先保留主题与日期，空间足够时才显示对应的版画。
  const slot=(lo-hi)/list.length
  const art=clamp(Math.min(width*.48,slot*.66-33,(lo-hi)*.18),0,90)
  const picture=art<22?0:art
  const height=Math.min(slot-1,picture+(width>133?58:41))
  const gap=Math.min(slot,height+Math.min(16,slot-height))
  let y=hi+height/2
  for(const a of list){a.y=Math.max(y,a.y);y=a.y+gap}
  y=lo-height/2
  for(const a of list.slice().reverse()){
   a.y=Math.min(y,a.y);y=a.y-gap
   a.box=rect(a.x,a.y,width,height);a.picture=picture
  }
 }
 ctx.save()
 for(const [i,a] of labels.entries()){
  const {item,x,y,side,anchor,box,picture}=a,btn=themeLayer.children[i]
  btn.style.cssText='left:'+x+'px;top:'+y+'px;height:'+box.h+'px;--art:'+picture+'px;opacity:'+a.exposure
  const t=clamp((anchor-m.origin)/m.px,0,T),pin=point(m,t)
  const start=pin.x+side*(m.b*.38),end=x-side*(width*.44)
  const targetY=y+picture*.32
  ctx.globalAlpha=opacity*a.exposure
  ctx.beginPath();ctx.moveTo(start,anchor)
  ctx.bezierCurveTo(mix(start,end,.7),anchor,mix(start,end,.38),targetY,end,targetY)
  ctx.strokeStyle='#fffbeb';ctx.lineWidth=3;ctx.stroke()
  ctx.strokeStyle='#9a7542';ctx.lineWidth=1;ctx.stroke()
  circle(start,anchor,3.7,'#fffbeb','#926429',1.15)
  circle(start,anchor,1.65,'#956630')
  blocked.push(box)
 }
 ctx.restore()
 return opacity>.4?labels:[]
}

function eraNames(m,blocked,opacity=1){
 if(opacity<=0)return []
 const res=[],size=clamp(Math.round(m.b*.097),12,18)
 ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold '+size+'px '+serif
 for(const k of civs)for(const era of periods[k]){
  const a=Math.max(era.ta,m.lo)-(m.lens?.5:0),b=Math.min(era.tb-(m.lens&&era.tb!==T?1:0),m.hi)+(m.lens?.5:0)
  if(b<a)continue
  const start=Math.max(6,point(m,a).y),end=Math.min(m.h-6,point(m,b).y)
  const text=era.label.replace('（传统断代）','（传）')
  const chars=Array.from(text),line=size+1,height=chars.length*line
  if(end-start<height+3)continue
  const middle=(start+end)/2,options=[middle]
  for(const date of blocked){
   if(Math.abs(date.x+date.w/2-m.cx)>m.wave+6)continue
   options.push(date.y-height/2-6,date.y+date.h+height/2+6)
  }
  options.push(start+height/2+3,end-height/2-3)
  options.sort((a,b)=>Math.abs(a-middle)-Math.abs(b-middle))
  for(const y of options){
   if(y-height/2<start||y+height/2>end)continue
   const t=(y-m.origin)/m.px,q=band(m,t,k)
   const box=rect(q.x,y,size+6,height+4)
   if(blocked.some(v=>overlap(v,box,3)))continue
   ctx.globalAlpha=opacity*smooth(height,height+12,end-start)
   chars.forEach((c,i)=>halo(c,q.x,y+(i-(chars.length-1)/2)*line,inks[k],3,'#fffaf1e8'))
   res.push({...era,box,t});blocked.push(box);break
  }
 }
 ctx.restore()
 return res
}
const textWidths=new Map()
function ballSize(m,e){
 if(m.w<650)return Math.floor(m.w*.286)
 const size=m.mobile?13:14,level=smooth(.72,1.75,m.z)
 const key=size+e.title
 if(!textWidths.has(key)){
   ctx.font='500 '+size+'px '+sans
   const min=ctx.measureText(e.title).width+(m.mobile?38:46)
   ctx.font='500 15px '+sans
   textWidths.set(key,[min,ctx.measureText(e.title).width+46])
 }
 const [a,b]=textWidths.get(key)
 const regular=mix(a,e.story==null?b:Math.max(b,163),level)
 return Math.ceil(Math.min(m.w*.29,270,regular+6))
}
// A stable track per record carries the card, icon and tether through layout changes.
// The underlying point always follows its own year, including during a pinch.

// The spring is solved analytically each frame; frames may be irregular on phones.
// State is in CSS pixels relative to the precise position on the chronology.
const bubbleLocks=new Map()
let draggedBubble=null
function slide(track,key,to,dt,instant){
 const vel='v'+key
 if(instant||!motionOK||track[key]==null){track[key]=to;track[vel]=0;return false}
 const offset=track[key]-to,v=track[vel]||0
 const drag=.023,freq=.019,a=dt*freq,decay=Math.exp(-dt*drag)
 const u=Math.cos(a)*decay,b=Math.sin(a)*decay/freq
 const shift=offset*u+(v+drag*offset)*b
 const speed=v*u-(drag*v+(drag*drag+freq*freq)*offset)*b
 if(Math.abs(shift)<.08&&Math.abs(speed)<.002){track[key]=to;track[vel]=0;return false}
 track[key]=to+shift;track[vel]=speed
 return true
}
function resetBubbleLocks(){
 if(!bubbleLocks.size)return
 bubbleLocks.clear();draggedBubble=null
 if(moveState)moveState.bead=null
 sync()
}
function cancelBubbleMove(){
 const bead=moveState?.bead
 if(bead&&draggedBubble!=null){
   if(bead.prior)bubbleLocks.set(bead.id,bead.prior)
   else bubbleLocks.delete(bead.id)
   draggedBubble=null;requestDraw()
 }
}
const tracks=new Map()
let trackTime=0,firstDraw=true
function follow(layout,m,now){
 const delta=clamp(now-trackTime,1,36)
 trackTime=now
 const step=delta/180,placed=new Map(layout.balls.map(a=>[a.e.id,a]))
 const coords=new Map(layout.dots.map(a=>[a.e.id,a]))
 for(const [id,a] of placed)if(!tracks.has(id)){
   tracks.set(id,{a,level:firstDraw?a.emphasis:0,dx:a.x-a.g.x,dy:a.y-a.g.y})
 }
 firstDraw=false
 let changing=false,paint=[]
 for(let [id,track] of tracks){
  const next=placed.get(id),dot=coords.get(id)
  if(!dot){tracks.delete(id);continue}
  const dx=next?next.x-dot.g.x:track.dx,dy=next?next.y-dot.g.y:track.dy
  const flip=next&&!next.locked&&track.level>.001&&(next.s!==track.a.s||Math.abs(dx-track.dx)>95)
  const goal=next&&!flip?next.emphasis:0
  if(!motionOK||next?.locked)track.level=goal
  else{
    const diff=goal-track.level
    track.level+=Math.abs(diff)<.002?diff:clamp(diff*(1-Math.exp(-delta/27)),-step,step)
  }
  if(track.level<=.001&&goal===0){
    tracks.delete(id);if(next)changing=true
    continue
  }
  if(next&&!flip){
    if(slide(track,'dx',dx,delta,id===draggedBubble))changing=true
    if(slide(track,'dy',dy,delta,id===draggedBubble))changing=true
    if(slide(track,'width',next.box.w,delta,id===draggedBubble))changing=true
    if(slide(track,'height',next.box.h,delta,id===draggedBubble))changing=true
    track.a=next
  }
  if(Math.abs(goal-track.level)>.001||flip)changing=true
  const a=track.a,g=dot.g
  const reach=motionOK?mix(.77,1,Math.sqrt(track.level)):1
  const x=g.x+track.dx*reach,y=g.y+track.dy*reach
  const emphasis=track.level,scale=mix(.42,1,Math.sqrt(emphasis))
  const box=rect(x,y,(track.width||a.box.w)*scale,(track.height||a.box.h)*scale)
  paint.push({...a,box,x,y,g,emphasis,scale,active:!!next&&!flip})
 }
 if(changing)requestDraw()
 return paint.sort((a,b)=>a.emphasis-b.emphasis)
}
// Each event travels from its dated pin to a round, tethered bead and then to a caption.
// Losing a caption slot reverses the same trajectory. The pin never depends on the slot.
const sprouts=new Map()
let sproutClock=0
function bubbles(m,layout,blocked){
 const now=performance.now(),balls=follow(layout,m,now)
 const delta=clamp(now-sproutClock,1,36),step=delta/210
 sproutClock=now
 const byId=new Map(balls.map(a=>[a.e.id,a]))
 const avoid=blocked.concat(layout.balls.map(a=>a.box)),pins=[],orbs=[],live=new Set()
 let moving=false
 dotHits=[]
 const depth=smooth(.54,2.4,m.z)
 for(const d of layout.dots){
  const {g,e,side,exposure}=d,id=e.id,a=byId.get(id),p=a?.emphasis||0
  live.add(id)
  const base=1.27+depth+(3-e.priority)*.33
  const radius=base+(m.mobile?4:5.4)*d.seed
  const dist=Math.min(m.b*.36+6,23+(e.order%4)*8)
  let lift=dist*d.seed,s=a?.s||side
  const xSeed=g.x+s*lift
  const free=r=>!avoid.some(b=>overlap(r,b,2))
  const room=rect(xSeed,g.y,2*radius,2*radius)
  let goal=d.seed
  if(!a && (!free(room)||xSeed<8||xSeed>w-8))goal=0
  else if(!a&&goal>.06)avoid.push(room)
  let st=sprouts.get(id)
  if(!st){st={v:goal,dy:s*dist*goal};sprouts.set(id,st)}
  st.v+=motionOK?clamp(goal-st.v,-step,step):goal-st.v
  const dy=s*dist*st.v
  if(Math.abs(st.dy-dy)>.025||st.vdy){
    if(slide(st,'dy',dy,delta,false))moving=true
  }
  if(Math.abs(goal-st.v)>.001||Math.abs(st.dy-dy)>.1)moving=true
  const r=mix(base,m.mobile?6.5:8,st.v)
  const walk=smooth(0,.86,p),open=smooth(.31,.95,p)
  const x=mix(g.x+st.dy,a?.x??g.x,walk),yy=mix(g.y,a?.y??g.y,walk)
  const bw=mix(2*r,a?.box.w??2*r,open),bh=mix(2*r,a?.box.h??2*r,open)
  const pinR=target===id?4.6:mix(base,3.8,p)
  if(exposure>.5)dotHits.push({g,e,r:pinR})
  pins.push({g,e,pinR,p,exposure})
  if(st.v<.012&&!p)continue
  orbs.push({e,exposure,x,y:yy,g,p,a,open,bw,bh,box:rect(x,yy,bw,bh),s,r,v:st.v})
 }
 for(const id of sprouts.keys())if(!live.has(id))sprouts.delete(id)
 if(moving)requestDraw()
 const order=o=>o.p+(o.a?.locked?2:0)+(o.e.id===draggedBubble?4:0)
 orbs.sort((a,b)=>order(a)-order(b))
 ctx.save();ctx.beginPath();ctx.rect(0,0,w,h)
 for(const box of blocked)ctx.rect(box.x,box.y,box.w,box.h)
 ctx.clip('evenodd')
 for(const {x,y,g,bw,bh,s,p,v,e,exposure} of orbs){

  // Smooth slack for short leads, nearly taut for long displacements.
  const dx=x-g.x,dy=y-g.y,span=Math.hypot(dx,dy)
  const leadX=x-clamp(dx*.50,-bw*.43,bw*.43)
  const leadY=y-clamp(dy*.46,-bh*.31,bh*.31)
  const slack=Math.min(10,span*.15)*(e.order%2?1:-1)
  ctx.globalAlpha=Math.max(.55*v,p)*(bubbleLocks.has(e.id)?.95:.83)*exposure
  ctx.beginPath();ctx.moveTo(g.x,g.y)
  ctx.bezierCurveTo(mix(g.x,leadX,.39),g.y+slack,mix(g.x,leadX,.76),leadY,leadX,leadY)
  ctx.lineWidth=.88+p*.43;ctx.strokeStyle=colors[e.k];ctx.stroke()

 }
 ctx.restore();ctx.save()
 ctx.beginPath();ctx.rect(0,0,w,h)
 for(const {x,y,w:wid,h:ht} of blocked)ctx.rect(x-1,y-1,wid+2,ht+2)
 ctx.clip('evenodd')
 const depthInk=m.lens?1:smooth(.67,1.41,m.z)
 for(const {g,e,pinR,p,exposure} of pins){
  ctx.globalAlpha=exposure*(hover===e.id||target===e.id?1:mix((.59+.32*depth)*depthInk,1,p))
  circle(g.x,g.y,pinR,colors[e.k],'#fffdf6',Math.min(1.45,pinR*.39))
 }
 ctx.restore()
 for(const o of orbs){
   const {x,y,box,e,p,a,open,bw,bh,r,v}=o,k=e.k,active=hover===e.id||target===e.id
   const level=a?.level||0
   ctx.save();ctx.translate(x,y)
   ctx.globalAlpha=Math.max(v,p)*o.exposure
   const b=rect(0,0,bw,bh),radius=mix(bh/2,13,level*open)
   if(p>.35){ctx.shadowColor=active?colors[k]+'44':'#52371220';ctx.shadowBlur=active?12:6;ctx.shadowOffsetY=2}
   pill(b,radius,active?'#ffffff':'#fffefa')
   ctx.shadowColor='transparent'
   pill(b,radius,null,colors[k]+(active?'ff':'b7'),active?1.8:1.15)
   if(a?.locked&&open>.8){
     circle(-bw*.5+13,-bh*.5+1,4,colors[k],'#fffefa',1.5)
   }
   if(open<1){
     ctx.globalAlpha=(1-open)*v*.62*o.exposure
     circle(0,0,Math.max(1,r-1),tints[k]);circle(-r*.25,-r*.29,r*.28,'white')
   }
   if(open>.3){
    ctx.globalAlpha=smooth(.3,1,open)*o.exposure
    const scale=open*a.scale
    ctx.scale(scale,scale)
    if(m.w<650){
     const wid=a.box.w/a.scale-10
     ctx.textAlign='center';ctx.textBaseline='middle'
     ctx.font='600 13px '+sans;ctx.fillStyle=inks[k]
     const chars=Array.from(e.title),n=Math.max(3,Math.floor(wid/13))
     const lines=chars.length<=n?[e.title]:[chars.slice(0,n).join(''),chars.slice(n,2*n-(chars.length>2*n?1:0)).join('')+(chars.length>2*n?'…':'')]
     lines.forEach((s,i)=>ctx.fillText(s,0,level*9+(i-(lines.length-1)/2)*17,wid))
     ctx.globalAlpha*=smooth(.35,.9,level)
     ctx.font='12px '+sans;ctx.fillStyle='#625b4c';ctx.fillText(short(e.year,e.approx),0,-20,wid)
    }else{
    const ix=-a.box.w/a.scale/2+mix(m.mobile?15:18,18,level),ir=mix(m.mobile?10.5:12,12,level)
    circle(ix,0,ir,colors[k]+'1c')
    ctx.save();ctx.translate(ix-ir*.66,-ir*.66);ctx.scale(ir*1.32/24,ir*1.32/24)
    ctx.strokeStyle=colors[k];ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=2;ctx.stroke(iconPaths[e.cat]);ctx.restore()
    ctx.fillStyle=active?inks[k]:'#282a26';ctx.font='500 '+mix(m.mobile?13:14,15,level)+'px '+sans;ctx.textAlign='left';ctx.textBaseline='middle'
    let title=e.title,maxW=a.box.w/a.scale-47
    if(ctx.measureText(title).width>maxW){let l=1,r=title.length;while(l+1<r){const mid=(l+r)>>1;if(ctx.measureText(title.slice(0,mid)+'…').width>maxW)r=mid;else l=mid}title=title.slice(0,l)+'…'}
    ctx.fillText(title,ix+ir+5,level*8,Math.max(1,maxW))
    ctx.globalAlpha*=smooth(.18,.94,level)
    ctx.fillStyle=inks[k];ctx.font='12px '+sans
    ctx.fillText(short(e.year,e.approx)+(e.story!=null?' · 脉络':''),ix+ir+5,-10)
    }
   }
   ctx.restore()
   if(o.exposure>.5&&(p>.45||v>.4))hits.push({type:'event',box,e,g:o.g,draggable:open>.80&&bw>42})
 }
}
map.addEventListener('contextrestored',()=>{resize();requestDraw()})
document.addEventListener('visibilitychange',()=>{if(!document.hidden)requestDraw()})
// 按工具条、年份、时期、气泡的顺序预留空间。命中表与本帧绘制结果同步，避免点击旧位置。
function draw(){
 raf=0
 if(window.Panorama?.active)return
 if(!M)return
 let m=M
 ctx.setTransform(dpr,0,0,dpr,0,0)
 ctx.globalAlpha=1;ctx.beginPath()
 ctx.clearRect(0,0,w,h)
 hits=[]
 refreshRegions(m)
 waves(m)
 const toolbar=$('#tools').getBoundingClientRect(),stagebox=stage.getBoundingClientRect()
 let blocked=[{x:toolbar.left-3,y:toolbar.top-stagebox.top-3,w:toolbar.width+6,h:toolbar.height+6}]
 if(w>720&&h>540)blocked.push({x:w-129,y:8,w:120,h:103})
 updateRange(m,blocked)
 window.Panorama?.follow(m)
 const strip=$('#rollGlass')
 if(!strip.hidden)blocked.push({x:strip.offsetLeft+4,y:0,w:32,h})
 // 同屏区间用 count 估算信息密度；正常模式用每年的实际像素数。
 const macro=m.lens?(modernWindow(m)?1:smooth(2000,3200,m.count)):1-smooth(.39,.66,m.px)
 hits.push(...worldLabels(m,blocked,macro))
 const years=dates(m,blocked)
 hits.push(...years);blocked.push(...years.map(a=>a.box))
 hits.push(...eraNames(m,blocked,1-macro))
 const layer=visible
 const layout=arrange(m,macro>.55&&m.lens?[]:layer,blocked,e=>ballSize(m,e),target,bubbleLocks.size?bubbleLocks:null)
 const scenes=macro>.01?[]:Plates.detail(m,blocked.concat(layout.balls.map(a=>a.box)))
 art(scenes)
 for(const scene of scenes){
  if(scene.alpha<.32)continue
  const era=periods[scene.k].find(e=>scene.t>=e.ta&&scene.t<e.tb)
  if(era&&Plates.load(scene.img).naturalWidth){
   blocked.push(scene.box)
   hits.push({...era,box:scene.box})
  }
 }
 if(marker!=null&&!years.some(a=>Math.abs(a.t-marker)*m.px<25)){
   let p=point(m,marker)
   circle(p.x,p.y,10,'#fffaf470','#264c46',1.7)
   circle(p.x,p.y,4,'#264c46')
 }
 bubbles(m,layout,blocked)
 $('#return').hidden=true
 $('[data-action=plus]').disabled=m.lens?m.count<=1:m.z>=MAX_ZOOM
 $('[data-action=minus]').disabled=m.lens?m.count>=T+1:m.z<=m.minZoom+.000001
 $('#percent').textContent=m.lens?(Math.round(m.hi)-Math.round(m.lo)+1)+'年':Math.round(m.z*100)+'%'
 $('#percent').title=m.lens?'调整同屏区间':'恢复 100%'
 $('#percent').setAttribute('aria-label',$('#percent').title)
 $('#percent').style.fontSize=m.z>=100||m.lens&&m.count>999?'12px':''
 drawRuler()
}
function requestDraw(){if(!raf)raf=requestAnimationFrame(draw)}
function drawRuler(){
 let sw=ruler.clientWidth,sh=ruler.clientHeight
 if(!sw)return
 rc.clearRect(0,0,sw,sh)
 const x=t=>31+t/T*(sw-62),y=sh<42?14:sh*.4
 rc.strokeStyle='#bbb8ab';rc.lineWidth=1;rc.beginPath();rc.moveTo(31,y);rc.lineTo(sw-31,y);rc.stroke()
 for(let j=0;j<=100;j++){
   const xx=x(j*50),len=j%10===0?10:j%2===0?6:3
   rc.fillStyle='#aca999';rc.fillRect(xx,y-len,1,len)
 }
 let labels=sw<480?[-3000,1,2026]:[-3000,-2000,-1000,1,1000,2026]
 rc.font=(sh<42?11:13)+'px '+serif;rc.textAlign='center';rc.textBaseline='middle'
 for(let n of labels){
  rc.fillStyle='#50584f'
  rc.fillText(n===1?'公元1年':n<0?'前'+Math.abs(n):n,x(toT(n)),y+(sh<42?14:17))
 }
 if(M.lens||M.limit>0){
  const lo=M.lens?M.lo:nearest(M,0,0).t,hi=M.lens?M.hi:nearest(M,M.w,M.h).t
  rc.fillStyle='#21766235'
  rc.fillRect(x(lo)-2,y-12,4+x(hi)-x(lo),17)
 }
 rc.fillStyle='#1f554a'
 let f=x(focusT)
 rc.beginPath();rc.moveTo(f-5,y-16);rc.lineTo(f+5,y-16);rc.lineTo(f,y-9);rc.closePath();rc.fill()
 rc.fillRect(f-.9,y-10,1.8,11)
 ruler.setAttribute('aria-valuenow',toY(focusT));ruler.setAttribute('aria-valuetext',fmt(toY(focusT)))
}
const filters=$('#filters'),panel=$('#panel'),backdrop=$('#backdrop'),query=$('#query'),results=$('#results'),searchbox=$('#searchbox')
let notice,lastButton,context=null
function toast(s){
 const t=$('#toast');t.textContent=s;t.hidden=false
 clearTimeout(notice);notice=setTimeout(()=>t.hidden=true,2350)
}
function onscreen(m){
 if(!m)return extraRegions
 return extraRegions.filter(r=>Math.round(m.lo)<=toT(r.to)&&Math.round(m.hi)>=toT(r.from))
}
let regionStamp=''
function refreshRegions(m,force=false){
 const active=window.Panorama?.active?extraRegions:onscreen(m),key=active.map(o=>o.id).join('/')
 if(!force&&key===regionStamp)return
 regionStamp=key
 const indexes=[0,1,2,3,...active.map(o=>o.k)]
 $('#civs').innerHTML=indexes.map(k=>'<button '+(k>=4?'class="extraCheck" ':'')+'data-k="'+k+'" aria-pressed="'+civs.has(k)+'" style="--c:'+colors[k]+'"><i>'+icon('check')+'</i>'+names[k]+'</button>').join('')
 const r=$('#regionMenu')
 r.innerHTML='<span>地区</span><b>'+(active.length?'+'+active.length:'…')+'</b>'
 r.title='按年代选择地区';r.setAttribute('aria-label','选择历史地区')
}
function regionalMenu(){
 showPanel('regions','地区与时代','<p class="muted">总图在相应年代展开地区色带。下列年份表示本卷收录范围。</p><div class="basechecks">'+names.slice(0,4).map((v,k)=>'<button class="regionChoice" data-check="'+k+'" aria-pressed="'+civs.has(k)+'" style="--rc:'+colors[k]+'">'+v+'</button>').join('')+'</div>'+
 extraRegions.map(r=>'<div class="regionCard"><div><button class="regionChoice" data-check="'+r.k+'" style="--rc:'+r.color+'" aria-pressed="'+civs.has(r.k)+'">'+r.name+'</button><small>'+r.from+' — '+r.to+' 年</small></div><div><button data-timeline="'+r.k+'">定位</button><button class="wquiet" data-read="'+r.id+'">读故事</button></div></div>').join('')+
 '<div class="wsub">同一时代</div><div class="compareTimes">'+timesHTML()+'</div><button class="backlink" data-action="restoreAreas">恢复全部地区</button>')
}
const timesHTML=()=>[[830,'830 年'],[1900,'1900 年'],[1975,'1975 年'],[2026,'2026 年']].map(([y,v])=>'<button data-epoch="'+y+'">'+v+'</button>').join('')
// 地区与事件类别同时生效。跨地区事件只保留一份，必要时换用所选地区的叙述。
function sync(){
 visible=milestones.filter(e=>assigned(e,civs)&&kinds.has(e.cat)).map(e=>civs.has(e.k)?e:perspective(e,e.shared.find(k=>civs.has(k))))
 $('#counter').textContent=EraLibrary.entries.size
 $('#filter').classList.toggle('on',kinds.size<cats.length)
 refreshRegions(M,true)
 filters.innerHTML='<button class="wquiet areaFilter" data-action="regions">地区与时代 · '+civs.size+' / '+names.length+'</button><div class="smallhead">总图大事 · '+visible.length+' 条<button data-action="all">全部显示</button></div><div id="catgrid">'+cats.map(n=>'<button data-cat="'+n+'" aria-pressed="'+kinds.has(n)+'"><i>'+icon(n)+'</i>'+n+'</button>').join('')+'</div>'
 if(bubbleLocks.size)filters.innerHTML+='<button style="display:block;margin:6px auto;color:var(--accent)" data-action="unpin-all">解除全部固定 · '+bubbleLocks.size+'</button>'
 if(target!=null&&!visible.some(e=>e.id===target))target=null
 window.Panorama?.refilter()
 requestDraw()
}
const {lens}=Atlas
let preferred=null
function snapYears(m){
 if(!m.lens)return m
 const count=Math.round(m.count),a=clamp(Math.round(m.mid-(count-1)/2),0,T+1-count)
 return lens(w,h,a+(count-1)/2,count,m.dy)
}
function setRange(mid,count,dy=0,write=true){
 window.Panorama?.leave(write)
 cancel();hideTip();marker=target=null
 const m=snapYears(lens(w,h,mid,count,dy))
 showFrame(m,true)
}
function rangeForm(){
 const init=[Math.round(M.lo),Math.round(M.hi)]
 const field=(n,label,t)=>'<label>'+label+'<span><select id="'+n+'BC" aria-label="'+label+'纪元"><option value="-1">公元前</option><option value="1">公元</option></select><input id="'+n+'Num" inputmode="numeric" aria-label="'+label+'年份" required type="number" min="1" max="3000"></span></label>'
 showPanel('range','同屏区间','<p class="muted">选定起止年份，把这段时间铺满一屏。区间越短，小事件就有越多空间展开。</p><form id="rangeform"><div class="fields">'+field('from','起始',init[0])+field('to','结束',init[1])+'</div><div class="presets">'+[10,50,100,500,1000].map(n=>'<button type="button" data-span="'+n+'">'+n+' 年</button>').join('')+'</div><p id="estimate" role="status"></p><div class="actions"><button type="button" data-action="whole">回到卷首</button><button class="primary" id="useSpan">展开区间</button></div></form>')
 const get=n=>+$('#'+n+'BC').value*Number($('#'+n+'Num').value)
 const put=(n,t)=>{const y=toY(t);$('#'+n+'BC').value=y<0?-1:1;$('#'+n+'Num').value=Math.abs(y)}
 const refresh=()=>{
  const a=get('from'),b=get('to'),n=toT(b)-toT(a)+1
  const bad=![a,b].every(y=>y&&Number.isInteger(y)&&y>=-3000&&y<=2026)
  $('#useSpan').disabled=bad||a>b
  $('#estimate').textContent=bad?'年份须在公元前 3000 年到 2026 年之间，不设 0 年。':a>b?'起始年份应早于或等于结束年份。':'共 '+n+' 年，当前筛选下有 '+visible.filter(e=>e.year>=a&&e.year<=b).length+' 条事件'
  $$('.presets button').forEach(btn=>btn.setAttribute('aria-pressed',!bad&&n===+btn.dataset.span))
 }
 const fill=(lo,hi)=>{put('from',lo);put('to',hi);refresh()}
 fill(...init)
 const f=$('#rangeform')
 f.oninput=refresh
 f.onclick=e=>{
  const count=+e.target.dataset.span
  if(!count)return
  const mid=M.lens?M.mid:focusT
  const lo=clamp(Math.round(mid-(count-1)/2),0,T+1-count)
  fill(lo,lo+count-1)
 }
 f.onsubmit=e=>{
  e.preventDefault();refresh()
  if($('#useSpan').disabled)return
  const lo=toT(get('from')),hi=toT(get('to'))
  closePanel();setRange((lo+hi)/2,hi-lo+1)
 }
}
function updateRange(m,blocked){
 const box=$('#spanbar')
 box.hidden=!m.lens
 $('#interval').classList.toggle('selected',!!m.lens)
 if(!m.lens){$('#rangeLink').hidden=true;return}
 const a=Math.round(m.lo),b=Math.round(m.hi)
 $('#spantext').textContent=short(toY(a))+(a===b?'':' — '+short(toY(b)))+' · '+(b-a+1)+' 年'
 $('#earlier').disabled=a===0;$('#later').disabled=b===T
 // Keep the interval selector out of the expanded region toolbar and compass.
 if(m.w>720){
   const tool=$('#tools').getBoundingClientRect(),width=box.offsetWidth||292
   const l=tool.left+tool.width+14,r=m.w-(m.h<400?8:135)
   const fits=r-l>=width
   box.style.left=(fits?clamp(m.w/2,l+width/2,r-width/2):m.w/2)+'px'
   box.style.top=(fits?tool.top-stage.getBoundingClientRect().top+1:tool.top-stage.getBoundingClientRect().top+tool.height+9)+'px'
 }else{box.style.left=box.style.top=''}
 const r=box.getBoundingClientRect(),s=stage.getBoundingClientRect()
 blocked.push({x:r.left-4,y:r.top-s.top-4,w:r.width+8,h:r.height+8})
 const link=$('#rangeLink')
 const mid=toY((a+b)/2),regionList=extraRegions.filter(r=>civs.has(r.k)&&activeAt(r.k,mid))
 link.hidden=m.h<400
 if(link.hidden)return
 const key=[a,b,...civs].join('/')
 if(link.dataset.key!==key){
   link.dataset.key=key
   const links=regionList.map(r=>{
     const p=EraLibrary.forEvent({year:mid},r.k)
     return '<button data-period="'+p.key+'" style="color:'+r.color+'">'+r.name+'故事</button>'
   }).join('')
   link.style.setProperty('--hue','#145953')
   link.innerHTML=(links?'<div class="nearVolumes">'+links+'</div>':'')+'<button data-action="near-periods">同期各地</button>'
 }
 const q=link.getBoundingClientRect()
 blocked.push({x:q.left-4,y:q.top-s.top-4,w:q.width+8,h:q.height+8})
}
function nearbyPeriods(){
 const lo=Math.round(M.lo),hi=Math.round(M.hi)
 const all=[...EraLibrary.entries.values()].filter(p=>civs.has(p.k)&&toT(p.to)>=lo&&toT(p.from)<=hi)
 showPanel('eraIndex','同期各地','<div class="eraGrid">'+all.map(p=>'<button class="periodEntry" data-period="'+p.key+'" style="--accent-ink:'+colors[p.k]+'"><span>'+short(p.from)+' — '+short(p.to)+'</span><strong>'+p.region+' · '+p.label+'</strong><small>'+p.threads.join(' · ')+'</small><em>'+p.row.length+' 个节点</em></button>').join('')+'</div>')
}
function covers(id){
 const v=volumes[id],warring=id==='warring',art=warring?'mountains':v.art
 const heading=warring?'战国七雄':v.title,range=warring?[-475,-221]:v.scope,lanes=warring?'七国对照 · 20 条脉络':v.tracks.join(' · ')
 const years=range.map(y=>y<0?'前'+Math.abs(y):y).join(' — ')
 return '<button class="volumeCard" data-read="'+id+'"><img alt="" src="'+(window.embeddedIllustrations?.[art]||art+'.svg')+'"><span><small>'+(id==='diplomacy'?'苏秦与张仪':years+' 年')+'</small><strong>'+heading+'</strong><em>'+lanes+'</em></span></button>'
}
window.shelfHTML=()=>'<section class="collectionShelf">'+[
 ['地区与时代',['warring','baghdad','meiji','us','ussr']],['人物与文字',['diplomacy','rosetta']],['数学的故事',['geometry','zero','pi','map']]
].map(([name,ids])=>'<h3>'+name+'</h3><div class="volumeGrid">'+ids.map(covers).join('')+'</div>').join('')+'</section>'
function storyList(){
 context=null;hideSearch();filters.hidden=true
 showPanel('stories','故事集','<button class="erasLink" data-action="editions">'+icon('book')+'按地区与时期阅读 · '+EraLibrary.entries.size+' 期</button>'+window.shelfHTML()+(window.Episodes?.directory()||''))
}
function storyButton(id,desc=false,sec=null,ref=''){
 const v=volumes[legacyKeys[id]],s=stories[id]
 return '<button class="storyCard" style="--hue:'+inks[id%4]+'" data-story="'+id+'" '+(sec===null?'':'data-section="'+sec+'"')+' data-ref="'+ref+'"><i>'+icon('threads')+'</i><span><b>'+s.title+'</b>'+(desc?'<small>'+v.tracks.join(' · ')+'</small>':'')+'</span><em>'+Object.keys(v.nodes).length+' 节</em></button>'
}
function readStory(id,sec,match,ref){
 const key=legacyKeys[id],v=volumes[key],items=Object.values(v.nodes)
 const picked=ref||((match&&items.find(n=>[n.title,n.people.join(' '),n.text,n.small,n.state].join(' ').includes(match)))||items.find(n=>n.original===sec))?.id
 window.readCollection(key,picked)
}
function searchStories(q){
 if(!q)return storyButton(0)
 const terms=q.trim().toLowerCase().split(/\s+/)
 const match=text=>terms.every(t=>text.toLowerCase().includes(t))
 return [...legacyKeys,...extraRegions.map(r=>r.id)].map((id,i)=>{
  const v=volumes[id],nodes=Object.values(v.nodes)
  const found=nodes.find(n=>match([n.title,...n.people,n.text,n.small,n.phase,n.state].join(' ')))
  if(!found&&!match([v.title,v.groups[id].intro,v.region?.name||'',v.tracks.join(' ')].join(' ')))return ''
  if(i<6)return storyButton(i,false,null,found?.id||'')
  return '<button class="storyCard" data-read="'+id+'" data-ref="'+(found?.id||'')+'"><i>'+icon('threads')+'</i><span>'+esc(v.title)+'</span><small>故事集</small></button>'
 }).join('')
}
const roll=$('#roll'),runway=$('#runway')
let wheelGoal=null,pinch=null
function syncRoll(m){
 const height=Math.ceil(m.limit)+'px'
 if(runway.style.height!==height)runway.style.height=height
 if(Math.abs(roll.scrollTop-m.scroll)>.51)roll.scrollTop=m.scroll
}
function resize(){
 const old=M
 if(stage.clientWidth<2||stage.clientHeight<2)return
 w=stage.clientWidth;h=stage.clientHeight
 dpr=Math.min(devicePixelRatio||1,2)
 for(const c of [map,ruler]){
  c.width=Math.round(c.clientWidth*dpr);c.height=Math.round(c.clientHeight*dpr)
  c.getContext('2d').setTransform(dpr,0,0,dpr,0,0)
 }
 // 旋转屏幕时，已缩到最小的长卷仍须完整展示所有年份。
 const wasFull=old&&!old.lens&&old.z<=old.minZoom+.000001
 const base=frame(w,h,wasFull?0:old?.z||1)
 const scroll=!old||old.scroll<1?0:old.limit-old.scroll<1?base.limit:base.top+old.mid*base.px-h/2-22
 showFrame(old?.lens?lens(w,h,old.mid,old.count):frame(w,h,base.z,old?.dx||0,-scroll),!old)
}
function cancel(){cancelAnimationFrame(anim);anim=0}
// M 是当前视口。改变视口时同步原生滚动条，再通过 requestAnimationFrame 合并重绘。
function showFrame(m,refocus=false){
 M=m
 if(refocus)focusT=Math.round(m.mid)
 syncRoll(m);requestDraw()
}
function atScroll(m,scroll,dx=m.dx){
 return m.lens?lens(w,h,scroll/m.px+(m.count-1)/2,m.count):frame(w,h,m.z,dx,-scroll)
}
roll.addEventListener('scroll',()=>{
 if(!M||pinch||Math.abs(roll.scrollTop-M.scroll)<1)return
 cancel();hideTip();marker=target=null
 M=atScroll(M,roll.scrollTop)
 focusT=Math.round(M.mid);requestDraw()
},{passive:true})
compass();texture();sync();resize()
new ResizeObserver(resize).observe(stage)
function animate(goal,duration=270){
 goal=snapYears(goal)
 cancel()
 const start=performance.now(),base=M
 if(!motionOK||!!base.lens!==!!goal.lens){showFrame(goal,!!goal.lens);return}
 function tick(now){
  const frac=clamp((now-start)/duration,0,1),f=1-(1-frac)**3
  if(frac>=1){showFrame(goal,!!goal.lens);anim=0;return}
  if(base.lens)showFrame(lens(w,h,mix(base.mid,goal.mid,f),mix(base.count,goal.count,f)),true)
  else showFrame(frame(w,h,mix(base.z,goal.z,f),mix(base.dx,goal.dx,f),mix(base.dy,goal.dy,f)))
  anim=requestAnimationFrame(tick)
 }
 anim=requestAnimationFrame(tick)
}
// 以手势中心对应的历史年份作为缩放锚点，避免缩放时跳到另一个年代。
function scaled(m,z,x,y,tx=x,ty=y){
 const t=(y-m.origin)/m.px
 if(m.lens){
  const span=clamp(m.count*m.z/z,1,T+1),next=lens(w,h,m.mid,span)
  return lens(w,h,t+(span-1)/2+.5-(ty-next.top)/next.px,span)
 }
 const base=frame(w,h,z)
 return frame(w,h,base.z,m.dx+tx-x,ty-base.top-t*base.px)
}
function zoom(f,x=w/2,y=h/2+20){
 wheelGoal=null;hideTip()
 const goal=scaled(M,M.z*f,x,y)
 focusT=Math.round(goal.mid)
 animate(goal,220)
}
function home(){
 resetBubbleLocks()
 cancel();hideTip();preferred=null;query.value='';$('#clear').hidden=true;$('kbd').hidden=false;marker=target=null
 const first=frame(w,h,1)
 focusT=Math.round(first.mid);animate(first)
}
function go(t,z=2.25,id=null,smooth=true){
 window.Panorama?.leave()
 cancel();hideTip();focusT=clamp(Math.round(t),0,T);target=id;marker=focusT
 const a=frame(w,h,z),goal=frame(w,h,z,0,h*.5+24-a.top-t*a.px)
 if(smooth)animate(goal);else showFrame(goal)
}
function hit(x,y){
 for(let i=hits.length-1;i>=0;i--){
  const a=hits[i],b=a.box
  if(x>=b.x-2&&y>=b.y-2&&x<=b.x+b.w+2&&y<=b.y+b.h+2)return a
 }
 const around=!M.lens&&M.z<.7?[]:dotHits.filter(({g,r})=>Math.hypot(g.x-x,g.y-y)<r+(M.mobile?7:4))
 if(around.length){
  around.sort((a,b)=>Math.hypot(a.g.x-x,a.g.y-y)-Math.hypot(b.g.x-x,b.g.y-y))
  const {e,g}=around[0]
  return {type:'group',g,e,items:around.map(a=>a.e)}
 }
 for(let j=paths.length-1;j>=0;j--){
  const {segment,era}=paths[j]
  if(ctx.isPointInPath(segment,x*dpr,y*dpr))return era
 }
}
function highlightPeriod(a){
 const next=a?.type==='era'?periods[a.k][a.i]:null
 if(next!==hotPeriod){hotPeriod=next;requestDraw()}
}
function hideTip(){
 highlightPeriod(null)
 $('#tip').hidden=true
 if(hover!=null){hover=null;requestDraw()}
 map.style.cursor='grab'
}
function showHint(x,y){
 const a=hit(x,y),tip=$('#tip')
 if(!a){hideTip();return}
 highlightPeriod(a)
 const item=a.e
 if(hover!==(item?.id??null)){hover=item?.id??null;requestDraw()}
 let label=a.type==='theme'?a.item.title+' · 查看同期大事':item?names[item.k]+' · '+fmt(item.year,item.approx)+(a.type==='group'?' · '+(a.items.length>1?'共 '+a.items.length+' 件':item.title):'')+(a.near?' · 附近还有 '+a.near.length+' 件':''):a.type==='year'?fmt(toY(a.t))+' · 查看同期':names[a.k]+' · '+a.label+'  '+short(a.yr)+' — '+short(toY(a.tb===T?T:a.tb-1))+' · 展开时间线'
 if(a.draggable&&M.z<MAX_ZOOM)label+=bubbleLocks.has(item.id)?' · 已固定':' · 可拖动固定'
 tip.textContent=label;tip.hidden=false
 tip.style.left=clamp(x-tip.offsetWidth/2,4,w-tip.offsetWidth-4)+'px'
 tip.style.top=(y<66?y+25:y-54)+'px'
 map.style.cursor='pointer'
}
// 望远镜开启时，轻触优先更新取景位置。关闭后恢复原来的时期、气泡与年份操作。
function pressMap(x,y){
 const a=hit(x,y)
 if(window.Panorama?.magnifying){window.Panorama.aimAt(y,a?.e?.id);return}
 if(a){
   hideTip()
   if(a.type==='theme')WorldThemes.open(a.item)
   else if(a.type==='year')compare(a.t)
   else if(a.type==='era')openPeriod(a)
   else if(a.type==='group'&&a.items.length>1)cluster(a.items)
   else detail(a.e,null,a.near)
   return
 }
 const d=nearest(M,x,y)
 if(d.dist<Math.max(M.b*.53,21)){
   focusT=marker=Math.round(d.t);target=null;requestDraw()
   toast(fmt(toY(marker))+' · 可点「同期对照」')
 }else {target=marker=null;requestDraw()}
}
const pointers=new Map()
let lastTap=null
function loc(e){const r=map.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}}
function beginMotion(moved=false){
 let [a,b]=[...pointers.values()]
 moveState=!a?null:{start:M,a,b,dist:b?Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)):1,moved:moved||!!b,time:performance.now()}
}
map.addEventListener('pointerdown',e=>{
 if(e.button!==0)return
 cancel();hideTip()
 if(pointers.size)cancelBubbleMove()
 map.setPointerCapture(e.pointerId)
 pointers.set(e.pointerId,loc(e));beginMotion()
 if(pointers.size===1&&M.z<MAX_ZOOM&&!window.Panorama?.magnifying){
   const {x,y}=moveState.a,card=hit(x,y)
   if(card?.type==='event'&&card.draggable){
     const {e,g,box}=card
     moveState.bead={id:e.id,prior:bubbleLocks.get(e.id),dx:box.x+box.w/2-g.x,dy:box.y+box.h/2-g.y}
   }
 }

 map.style.cursor='grabbing'
})
map.addEventListener('pointermove',e=>{
 const q=loc(e)
 if(!pointers.has(e.pointerId)){
   if(e.pointerType==='mouse'&&!moveState)showHint(q.x,q.y)
   return
 }
 pointers.set(e.pointerId,q)
 const [a,b]=pointers.values(),s=moveState
 if(!s||!a)return
 const dx=a.x-s.a.x,dy=a.y-s.a.y
 if(b&&s.b){
  const f=Math.hypot(a.x-b.x,a.y-b.y)/s.dist
  showFrame(scaled(s.start,s.start.z*f,(s.a.x+s.b.x)/2,(s.a.y+s.b.y)/2,(a.x+b.x)/2,(a.y+b.y)/2),true)
  s.moved=true
 }else{

  if(e.pointerType==='touch'&&Math.abs(dy)>=Math.abs(dx))return
  if(s.bead){
    const {id}=s.bead
    if(!s.moved&&Math.hypot(dx,dy)<(e.pointerType==='touch'?8:5))return
    s.moved=true
    if(draggedBubble==null)bubbleLocks.delete(id)
    draggedBubble=id
    bubbleLocks.set(id,{dx:s.bead.dx+dx,dy:s.bead.dy+dy})
    requestDraw();return
  }
  if(!s.moved&&Math.hypot(dx,dy)<5)return
  s.moved=true;marker=null
  showFrame(atScroll(s.start,s.start.scroll-(e.pointerType==='touch'?0:dy),s.start.dx+dx),true)
 }
})
function endMotion(e){
 if(!pointers.has(e.pointerId))return
 const s=moveState

 if(s?.bead&&draggedBubble!=null){
   if(e.type!=='pointerup')cancelBubbleMove()
   else{
     draggedBubble=null;lastTap=null
     // The last pointermove may not have reached requestAnimationFrame yet.
     // Keep that move's offsets, not the previous painted frame's offsets.
     if(!s.bead.prior)toast('已固定 · 点气泡可解除，筛选里可全部清除')
     sync()
   }
 }
 pointers.delete(e.pointerId)
 beginMotion(true)
 if(pointers.size)return
 map.style.cursor='grab'
 if(s?.moved&&M.lens&&e.type==='pointerup')animate(snapYears(M),125)
 if(!s||s.moved||pinch||e.type!=='pointerup'||Math.hypot(e.clientX-map.getBoundingClientRect().left-s.a.x,e.clientY-map.getBoundingClientRect().top-s.a.y)>8)return
 const p=loc(e),now=performance.now()
 if(lastTap&&now-lastTap.time<325&&Math.hypot(p.x-lastTap.x,p.y-lastTap.y)<24){
   zoom(1.95,p.x,p.y);lastTap=null;$('#toast').hidden=true
 }else{
   pressMap(p.x,p.y)
   lastTap={...p,time:now}
 }
}
;['pointerup','pointercancel','lostpointercapture'].forEach(t=>map.addEventListener(t,endMotion))
// pointerup 里已打开详情。触摸结束后若再生成一次 click，会落在刚出现的面板按钮上。
map.addEventListener('touchend',e=>{
 if(!panel.hidden&&e.cancelable)e.preventDefault()
},{passive:false})
map.addEventListener('pointerleave',()=>{if(!moveState)hideTip()})
// Native one-finger scrolling keeps platform momentum. Two fingers scale around their year.
function fingers(e){
 const [a,b]=e.touches,r=map.getBoundingClientRect()
 return {x:(a.clientX+b.clientX)/2-r.left,y:(a.clientY+b.clientY)/2-r.top,d:Math.max(1,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY))}
}
stage.addEventListener('touchstart',e=>{
 if(e.touches.length!==2||window.Panorama?.active||!e.target.closest('#map,#scope,#rollGlass'))return
 window.Panorama?.cancelDrag()
 if(e.cancelable)e.preventDefault()
 cancel();cancelBubbleMove();lastTap=null
 pinch={...fingers(e),m:M}
 pointers.clear();moveState=null
},{passive:false})
stage.addEventListener('touchmove',e=>{
 if(!pinch||e.touches.length<2)return
 if(e.cancelable)e.preventDefault()
 const q=fingers(e),p=pinch
 showFrame(scaled(p.m,p.m.z*q.d/p.d,p.x,p.y,q.x,q.y),true)
},{passive:false})
for(const type of ['touchend','touchcancel'])stage.addEventListener(type,e=>{
 if(!pinch||e.touches.length>1)return
 pinch=null;lastTap=null
 showFrame(snapYears(M),true)
},{passive:true})
map.addEventListener('wheel',e=>{
 if(!e.ctrlKey&&!e.metaKey){cancel();wheelGoal=null;return}
 e.preventDefault()
 const {x,y}=loc(e),k=e.deltaMode?18:1
 hideTip()
 if(!anim||!!wheelGoal?.lens!==!!M.lens)wheelGoal=null
 const amount=Math.exp(-clamp(e.deltaY*k*.009,-.72,.72))
 wheelGoal=scaled(wheelGoal||M,(wheelGoal||M).z*amount,x,y)
 focusT=Math.round(wheelGoal.mid)
 animate(wheelGoal,135)
},{passive:false})
function scrub(e){
 const r=ruler.getBoundingClientRect(),x=clamp(e.clientX-r.left,31,r.width-31),t=Math.round(T*(x-31)/(r.width-62)),tag=$('#navtag')
 tag.hidden=false;tag.textContent=fmt(toY(t));tag.style.left=clamp(x,tag.offsetWidth/2,r.width-tag.offsetWidth/2)+'px'
 if(ruler.hasPointerCapture(e.pointerId)){if(M.lens)setRange(t,M.count);else go(t,Math.max(M.z,.5),null,false)}
}
ruler.onpointerdown=e=>{ruler.setPointerCapture(e.pointerId);scrub(e)}
ruler.onpointermove=scrub
ruler.onpointerleave=ruler.onpointercancel=()=>$('#navtag').hidden=true
ruler.onpointerup=e=>{scrub(e);$('#navtag').hidden=true}
ruler.onkeydown=e=>{
 const d=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0
 if(d){e.preventDefault();e.stopPropagation();M.lens?setRange(M.mid+d*(e.shiftKey?100:1),M.count):go(clamp(focusT+d*(e.shiftKey?100:1),0,T),Math.max(M.z,3))}
}
function hideSearch(){
 searchbox.classList.remove('open');results.hidden=true;query.blur()
 if(w<=720){query.value='';$('kbd').hidden=false}
}
function showPanel(type,heading,body){
 if(panel.hidden)lastButton=document.activeElement
 hideSearch();filters.hidden=true;hideTip()
 backdrop.hidden=panel.hidden=false
 panel.className=type
 panel.innerHTML='<div class="panelhead"><h2 id="panelTitle">'+heading+'</h2><button data-action="close" class="iconbtn" aria-label="关闭"><i>'+icon('x')+'</i></button></div><div class="panelbody">'+body+'</div>'
 panel.focus({preventScroll:true})
}
function closePanel(){
 if(typeof location!=='undefined'&&(['#shelf','#periods','#archive'].includes(location.hash)||location.hash.startsWith('#compare/')))history.replaceState(null,'',window.Panorama?.active?'#overview':'#world')
 panel.hidden=backdrop.hidden=true;panel.innerHTML='';context=null
 if(lastButton&&lastButton.isConnected)lastButton.focus({preventScroll:true})
}
backdrop.onclick=closePanel
function chip(k){
 return '<i style="--c:'+colors[k]+'"><span class="dot"></span>'+names[k]+'</i>'
}
function rowButton(e){
 return '<button data-id="'+e.id+'">'+chip(e.k)+'<span>'+esc(e.title)+'</span><small>'+short(e.year,e.approx)+'</small></button>'
}
// A shared event has one map pin. Each country can supply its own reading and citation.
// 同一件事可以有不同地区的标题与出处，沿用原事件的时间和身份。
function perspective(e,k){
 if(k===e.k||k<4||e.extra)return e
 const a=e.regions?.find(v=>v.r.k===k)?.a
 return a?{...e,k,title:a.title,cat:a.cat,detail:a.text,src:a.sources[0][0],url:a.sources[0][1],ref:a.note}:e
}
function detail(e,back=null,near=null){
 if(e.k>=4&&!e.extra)e=perspective({...e,k:records[e.id].k},e.k)
 const k=e.k,p=period(k,e.year)
 const stage=EraLibrary.forEvent(e,k)
 const node=e.id>=1000000?stage.row.reduce((a,b)=>Math.abs(a.year-e.year)<=Math.abs(b.year-e.year)?a:b):e
 focusT=e.t;target=e.major?e.id:null;marker=e.major?e.t:null;requestDraw()
 context={e,back,near}
 const storyLinks=(e.regions||[]).map(({r,a})=>'<button class="wquiet" data-read="'+r.id+'" data-ref="'+a.id+'">'+esc(r.name)+' · '+esc(a.state)+'</button>').join(' ')
 const entry=window.WarringData?.baseLinks[e.uid]?.[0]
 const src=(entry?'<button class="wquiet" data-wgo="'+entry+'">进入战国脉络 · '+esc(window.WarringData.groups[window.WarringData.nodes[entry].groups[0]].title)+'</button>':'')+storyLinks+(e.extra||e.k>=4?'<p class="muted">'+esc(e.ref)+'</p>':e.code?'<p class="muted">'+esc(e.theme)+' · B 级 · '+esc(e.code)+'<br>'+esc(e.ref)+'</p>':'')+'<div class="source"><span>史料来源</span><a target="_blank" rel="noopener noreferrer" href="'+esc(e.url)+'">'+esc(e.src)+'</a></div>'
 const related=near?'<div class="source"><button data-action="near">查看此处全部 '+(near.length+1)+' 件事件</button></div>':''
 showPanel('detail','<i>'+icon(e.cat)+'</i>'+names[k]+' · '+p[1]+' · '+e.cat,
  '<img class="periodInk" alt="" src="'+Plates.url(Plates.key(stage))+'">' +'<div class="date">'+(e.date?esc(e.date):k>=4?esc(e.regions.find(v=>v.r.k===k).a.date):fmt(e.year,e.approx))+'</div><h1>'+esc(e.title)+'</h1><p>'+esc(e.detail)+'</p>'+(e.story!=null?storyButton(e.story,true):'')+src+related+(bubbleLocks.has(e.id)?'<button class="backlink" data-action="unpin">解除此气泡的固定</button>':'')+
  (window.Episodes?.link(stage,e.id)||'')+'<div class="actions periodActions"><button class="primary" data-period="'+stage.key+'" data-ref="'+(node.extra?node.code:'e'+node.id)+'">读'+esc(stage.label)+'时间线'+(node!==e?' · '+short(node.year,node.approx):'')+'</button>'+(e.major?'<button data-action="locate">'+(window.Panorama?.active?'在长卷中定位':'地图定位')+'</button>':'')+'<button data-action="compare">同期对照</button></div>'+(back?'<button class="backlink" data-action="back">返回'+back.name+'</button>':''))
 panel.style.setProperty('--c',inks[k])
}
function openPeriod(a){
 const i=a.i??PERIODS[a.k].findIndex(p=>p[0]===a.yr)
 EraLibrary.launch(EraLibrary.keyOf(a.k,i))
}
function cluster(arr){
 context={name:'相邻事件',fn:()=>cluster(arr)}
 showPanel('cluster','相邻事件 · '+arr.length,'<div id="listItems">'+[...arr].sort((a,b)=>a.t-b.t).map(rowButton).join('')+'</div>')
}
function compare(t=focusT,span=100){
 focusT=marker=Math.round(t)
 const y=toY(t)
 requestDraw()
 showPanel('compare','同期对照','<form class="periodForm"><select id="bc" aria-label="纪元"><option value="-1">公元前</option><option value="1">公元</option></select><input id="yr" type="number" value="'+Math.abs(y)+'" min="1" max="3000" required aria-label="对照年份"><select id="span" aria-label="前后年数">'+[0,10,25,50,100,250,500].map(n=>'<option value="'+n+'">'+(n?'前后'+n+'年':'仅当年')+'</option>').join('')+'</select><button class="primary">对照</button><span class="muted" id="bounds"></span></form><div class="compareTimes">'+timesHTML()+'</div><div class="cols"></div>')
 $('#bc').value=y<0?-1:1;$('#span').value=span
 const update=e=>{
   e?.preventDefault()
   let year=Number($('#yr').value)*Number($('#bc').value),radius=Number($('#span').value)
   const input=$('#yr');input.max=$('#bc').value==='-1'?3000:2026
   if(!input.reportValidity())return
   let u=focusT=marker=toT(year),lo=Math.max(0,u-radius),hi=Math.min(T,u+radius)
   if(e){setRange((lo+hi)/2,hi-lo+1);focusT=marker=u}
   context={name:'同期对照',fn:()=>compare(u,radius)}
   $('#bounds').textContent=fmt(toY(lo))+(lo===hi?'':' 至 '+fmt(toY(hi)))
   const order=names.map((n,k)=>k).filter(k=>k<4||lo<=toT(regionFor(k).to)&&hi>=toT(regionFor(k).from))
   if(w<=900)order.sort((a,b)=>Number(b>=4)-Number(a>=4))
   if(typeof location!=='undefined'&&location.hash.startsWith('#compare/'))history.replaceState(null,'','#compare/'+year+'/'+radius)
   $('.cols').dataset.count=order.length
   $('.cols').innerHTML=order.map(k=>{
    const n=names[k]
    const events=records.filter(e=>belongs(e,k)&&e.t>=lo&&e.t<=hi).map(e=>perspective(e,k)).sort((a,b)=>Math.abs(a.t-u)-Math.abs(b.t-u)||a.t-b.t)
    const regionYear=k<4?year:clamp(year,regionFor(k).from,regionFor(k).to)
    const stage=EraLibrary.forEvent({year:regionYear},k)
    const rows='<button class="alink" data-period="'+stage.key+'">展开本期</button>'+(k>=4?'<button class="alink compactLink" data-read="'+regionFor(k).id+'" data-ref="'+(events[0]?.regions?.find(v=>v.r.k===k)?.a.id||'')+'">地区故事</button>':'<button class="alink compactLink" data-areg="'+k+'" data-start="'+toY(lo)+'" data-stop="'+toY(hi)+'">同期档案</button>')+events.map(e=>'<button data-perspective="'+k+'" data-id="'+e.id+'"><small>'+short(e.year,e.approx)+' · '+e.cat+'</small><b>'+esc(e.title)+'</b><p>'+esc(e.detail)+'</p></button>').join('')
    return '<div class="col" style="--c:'+inks[k]+'"><h3>'+n+' <span>'+stage.label+'</span></h3>'+rows+(events.length?'':'<p class="muted" style="display:block">这段时间暂无收录，可放宽年限。</p>')+'</div>'
   }).join('')
   $('.cols').scrollTop=0;requestDraw()
 }
 $('.periodForm').onsubmit=update;$('#span').onchange=update;$('#bc').onchange=()=>{$('#yr').max=$('#bc').value==='-1'?3000:2026};update()
}
function help(){
 showPanel('help','读图指南','<h3>先看转折，再读细节</h3><p>左上角可以切换两种读法。时间长卷从上往下读，向上滑动查看更晚的年代。缩到最小时，点两侧的世界主题看各地同时发生了什么。放大后，色带会显示各地的时期。全图模式从左上出发，沿两个弯道读到右下角，保留整段年代，按事件密度调整间距。小圆点标记大事。轻点小圆点可放大附近事件，点标题或对应的圆环可读详情。左右滑动或用下方箭头切换标题。两种模式都能打开「望远镜」。沿时间线拖动镜窗或点选位置，附近的彩点会依次展开。长卷只列出当前屏内的大事，滑动或缩放时跟随更新。底部刻度尺可微调，左右箭头可逐段查看。点开标题后可以在长卷中定位。世界总图保留 '+milestones.length+' 个决定性事件。无论放大多少倍，其他事件都留在各自的时期里。点任一色块、时期名或地标，直接展开多线时间图。在时期页点时间线上带 ↗ 的色带，可以沿多条线索读一件事的前因后果。专题里再遇到 ↗，还能继续深入。也可以从「时期目录」查找全部 '+EraLibrary.entries.size+' 个分期。</p><h3>在时期内阅读</h3><p>点线索名可单独跟读。点气泡查看事件和出处，点密集的圆点可选择同年记录。下方可以切换实际年距和节点等距。考古材料常用约年定位，详情保留断代说明。分期按代表性年代划分，政权可能并存。</p><h3>浏览世界总图</h3><p>上下滑动或滚动鼠标滚轮浏览。双指或按住 Ctrl 滚轮缩放，最大 600% 时锁定横向位置。拖动底部时间尺可快速跳转，点区间设置起止年份。点年份进入同期对照。巴格达、日本、美国、苏联在相应时段加入。</p><h3>检索与档案</h3><p>搜索覆盖所有分期。点击具体细节会直接读到对应节点。「档案」保留独立馆藏、履历和其他记录。资料密度因地区而异。</p>')
}
function parseYear(q){
 let a=q.trim().replace(/\s/g,'').match(/^(公元前|前|-|公元)?([0-9]{1,4})年?$/)
 if(!a)return null
 let n=+a[2]*(['-','前','公元前'].includes(a[1])?-1:1)
 return n&&n>=-3000&&n<=2026?n:NaN
}
// 地图事件检索与大批量档案检索分开执行，后者位于 archive-worker.js。
function findEvents(q,base){
 const year=parseYear(q)
 if(year!==null)return base.filter(e=>e.year===year)
 const terms=q.toLowerCase().trim().replace(/秦扫六合|秦灭六国|秦统一六国/g,'秦始皇统一六国').split(/\s+/)
 const matches=base.filter(e=>terms.every(x=>e.full.includes(x)))
 if(q.trim())matches.sort((a,b)=>Number(b.title.includes(q))-Number(a.title.includes(q))||a.t-b.t)
 return matches
}
function catalog(q='',cat='',top=0){
 showPanel('list','事件目录','<div class="wline"><button class="wquiet" data-action="editions">时期目录</button><button class="archiveLink" data-action="archive">档案检索 · 262,645 条</button></div><div class="periodForm"><input id="dirSearch" type="search" placeholder="搜索目录" aria-label="搜索目录"><select id="dirCat" aria-label="筛选目录"><option value="">全部类型</option>'+cats.filter(c=>kinds.has(c)).map(c=>'<option>'+c+'</option>').join('')+'<optgroup label="专题">'+[...new Set(records.map(e=>e.theme))].map(t=>'<option>'+esc(t)+'</option>').join('')+'</optgroup></select></div><div class="muted" id="total"></div><div id="listItems"></div>')
 const qbox=$('#dirSearch'),cbox=$('#dirCat'),items=$('#listItems')
 qbox.value=q;cbox.value=cat
 const update=()=>{
   let found=findEvents(qbox.value,records.filter(e=>!cbox.value||e.cat===cbox.value||e.theme===cbox.value).sort(EraLibrary.sorted))
   $('#total').textContent='当前筛选共 '+found.length+' 条'
   let limit=100;const renderPage=()=>{items.innerHTML=(qbox.value&&!cbox.value?searchStories(qbox.value):'')+found.slice(0,limit).map(rowButton).join('')+(found.length>limit?'<button id="moreList">再显示 100 条</button>':'')||'<p class="noresults">没有匹配事件，请更换关键词或重置筛选。</p>'
   if(found.length>limit)$('#moreList').onclick=()=>{const s=items.scrollTop;limit+=100;renderPage();items.scrollTop=s}
   };renderPage();items.scrollTop=0
 }
 update();qbox.oninput=update;cbox.onchange=update;items.scrollTop=top
 context={name:'目录',fn:()=>catalog(qbox.value,cbox.value,items.scrollTop)}
}
let activeSearch=-1
function chapterResults(q){
 if(!q||!window.WarringData)return []
 const w=window.WarringData
 const terms=q.trim().toLowerCase().split(/\s+/),year=q.trim().match(/^(?:公元)?(?:前|-)([0-9]{3})年?$/)
 return Object.values(w.nodes).filter(n=>{
   if(year)return n.year===-Number(year[1])
   const txt=[n.title,n.date,n.state,n.also.join(' '),n.people.join(' '),n.cat,n.text,n.note,n.quote,...n.groups.map(k=>w.groups[k].title)].join(' ').toLowerCase()
   return terms.every(t=>txt.includes(Object.hasOwn(w.aliases,t)?w.aliases[t]:t))
 }).sort((a,b)=>Number(b.title.includes(q))-Number(a.title.includes(q))||a.year-b.year)
}
function chapterLinks(extra){
 return extra.slice(0,8).map(n=>'<button data-wgo="'+n.id+'"><i style="color:#984331">战国</i>'+esc(n.title)+'<small>'+esc(n.date)+'</small></button>').join('')
}
function search(){
 let q=query.value.trim(),y=parseYear(q)
 activeSearch=-1
 $('#clear').hidden=!q&&w>720
 $('kbd').hidden=!!q
 let found=q?findEvents(q,records):milestones.slice().sort((a,b)=>a.rank-b.rank).slice(0,6)
 let periods=q&&y===null?PERIODS.map((group,k)=>group.map(([yr,label],i)=>label.includes(q)||label+'朝'===q||label+'代'===q||(names[k]+label).includes(q.replace(/[ ·・]/g,''))?'<button data-era="'+k+'-'+i+'">'+chip(k)+esc(label)+'<small>历史分期</small></button>':'').join('')).join(''):''
 const extra=chapterResults(q),links=(q&&y===null?window.Episodes?.results(q)||'':'')+(y===null?searchStories(q):'')+chapterLinks(extra)
 let intro=q?'各期事件 '+found.length+' 条 · 战国 '+extra.length+' 条'+(extra.length>8?'（列前 8 条）':'')+'':'探索代表事件'
 let jump=Number.isFinite(y)?'<button data-year="'+y+'"><i>'+icon('fit')+'</i>定位到'+fmt(y)+'</button>':''
 results.innerHTML='<div class="smallhead">'+intro+'</div>'+jump+periods+links+'<button id="lookup">在 262,645 条档案中检索</button>'+found.slice(0,100).map(rowButton).join('')+(!links&&!periods&&!found.length&&!jump?'<div class="noresults">'+(Number.isNaN(y)?'请输入公元前 3000 年到 2026 年间的年份，纪年没有 0 年。':'没有找到相关事件，试试“圆周率”或“前221”。')+'</div>':'')
 $('#lookup').onclick=()=>Number.isFinite(y)?archive('','','',y,y):archive(q)
 results.hidden=false
}
function startSearch(){
 searchbox.classList.add('open')
 query.focus();query.select();search()
}
function locate(e){
 if(!e.major){const p=EraLibrary.forEvent(e);EraLibrary.launch(p.key,e.id>=1000000?'':e.extra?e.code:'e'+e.id);return}
 if(!civs.has(e.k)||!kinds.has(e.cat)){civs.add(e.k);kinds.add(e.cat);sync()}
 go(e.t,Math.max(2.25,M.z),e.id)
}
query.onfocus=search;query.oninput=search
query.onkeydown=e=>{
 if(e.isComposing)return
 const buttons=$$('#results button')
 if(['ArrowUp','ArrowDown'].includes(e.key)&&buttons.length){
   e.preventDefault();activeSearch=clamp(activeSearch+(e.key==='ArrowDown'?1:-1),0,buttons.length-1)
   buttons.forEach((b,i)=>b.classList.toggle('active',i===activeSearch))
   buttons[activeSearch].scrollIntoView({block:'nearest'})
 }
 if(e.key==='Enter'){
   e.preventDefault()
   const button=activeSearch<0?buttons.find(b=>b.id!=='lookup')||buttons[0]:buttons[activeSearch]
   button?.click()
 }
}
document.addEventListener('pointerdown',e=>{
 if(!e.target.closest('#searchbox')&&!e.target.closest('[data-action="search"]'))hideSearch()
 if(!e.target.closest('#tools'))filters.hidden=true
})
document.addEventListener('click',e=>{
 const btn=e.target.closest('button')
 if(!btn||btn.closest('#ws'))return
 if(btn.dataset.eventstory){hideSearch();window.Episodes.launch(btn.dataset.eventstory,+btn.dataset.beat||0);return}
 if(btn.dataset.period){hideSearch();EraLibrary.launch(btn.dataset.period,btn.dataset.ref);return}
 if(btn.dataset.read){window.readCollection(btn.dataset.read,btn.dataset.ref);return}
 if(btn.dataset.timeline){const k=+btn.dataset.timeline,r=regionFor(k);civs.add(k);sync();closePanel();setRange((toT(r.from)+toT(r.to))/2,r.to-r.from+1);return}
 if(btn.dataset.check!=null){
   const k=+btn.dataset.check
   if(!civs.has(k))civs.add(k)
   else if(civs.size>1)civs.delete(k)
   else return
   btn.setAttribute('aria-pressed',civs.has(k));sync();return
 }
 if(btn.dataset.epoch){const t=toT(+btn.dataset.epoch),hi=Math.min(T,t+10);setRange((hi+t-10)/2,hi-t+11);compare(t,10);return}
 if(btn.dataset.wgo){window.toWarring(btn.dataset.wgo);return}
 let {k,cat,action,id,year}=btn.dataset
 if(btn.dataset.areg!=null){archive('',btn.dataset.areg,'',btn.dataset.start,btn.dataset.stop,0,0,{back:context});return}
 if(btn.dataset.story!=null){
   const match=results.contains(btn)?query.value.trim():''
   readStory(+btn.dataset.story,btn.dataset.section==null?null:+btn.dataset.section,match,btn.dataset.ref);return
 }
 
 if(k!=null||cat){
  let set=cat?kinds:civs,v=cat||Number(k)
  if(cat&&kinds.size===cats.length)kinds=new Set([cat])
  else if(!set.has(v))set.add(v)
  else if(set.size>1)set.delete(v)
  else if(cat)kinds=allCats()
  else{toast('请至少保留一个文明');return}
  sync();return
 }
 if(id!=null){
  let ev=records[+id]
  if(btn.dataset.perspective!=null)ev=perspective(ev,+btn.dataset.perspective)
  const stage=EraLibrary.forEvent(ev)
  if((results.contains(btn)||!ev.major)&&window.Episodes?.launchAt?.(stage,ev.id,true))return
  if(!ev.major){hideSearch();locate(ev);return}
  if(results.contains(btn)){hideSearch();locate(ev);detail(ev)}
  else detail(ev,context)
  return
 }
 if(btn.dataset.era){
  const [k,i]=btn.dataset.era.split('-').map(Number)
  hideSearch();openPeriod(periods[k][i]);return
 }
 if(year){hideSearch();go(toT(+year));toast('已定位到'+fmt(+year));return}
 switch(action){
 case 'reset':home();break
 case 'themeZoom':{
  const a=toT(+btn.dataset.from),b=toT(+btn.dataset.to)
  closePanel();setRange((a+b)/2,b-a+1);break
 }
 case 'normal':if(M.lens)rangeForm();else zoom(1/M.z);break
 case 'threads':storyList();break
 case 'range':rangeForm();break
 case 'whole':closePanel();home();break
 case 'earlier':case 'later':setRange(M.mid+(action==='later'?1:-1)*Math.round(M.count),M.count);break
 case 'story-map':{
  preferred=context.id
  const s=stories[context.id], [a,b]=s.window
  for(const e of records)if(e.story===context.id&&e.year>=a&&e.year<=b){civs.add(e.k);kinds.add(e.cat)}
  sync();closePanel();setRange((toT(a)+toT(b))/2,toT(b)-toT(a)+1);break
 }
 case 'plus':zoom(1.5);break
 case 'minus':zoom(1/1.5);break
 case 'search':startSearch();break
 case 'clear':if(!query.value)hideSearch();else{query.value='';startSearch()}break
 case 'compare':compare();break
 case 'help':help();break
 case 'unpin-all':resetBubbleLocks();filters.hidden=true;toast('已解除全部固定');break
 case 'unpin':bubbleLocks.delete(context.e.id);sync();closePanel();toast('气泡已恢复自动排列');break
 case 'regions':filters.hidden=true;regionalMenu();break
 case 'restoreAreas':civs=allCivs();sync();regionalMenu();break
 case 'filter':filters.hidden=!filters.hidden;break
 case 'all':kinds=allCats();civs=allCivs();sync();break
 case 'archive':archive();break
 case 'list':catalog();break
 case 'editions':EraLibrary.directory();break
 case 'near-periods':nearbyPeriods();break
 case 'close':closePanel();break
 case 'locate':locate(context.e);closePanel();break
 case 'near':cluster([context.e,...context.near]);break
 case 'back':context.back.fn();break
 case 'full':
  if(document.fullscreenElement)document.exitFullscreen()
  else document.documentElement.requestFullscreen().catch(()=>toast('当前窗口不支持全屏'))
  break
 }
})
if(!document.fullscreenEnabled)$('#full').hidden=true
document.onfullscreenchange=()=>{$('#full i').innerHTML=icon(document.fullscreenElement?'exit':'full')}
document.addEventListener('keydown',e=>{
 if(document.querySelector('#ws')?.hidden===false)return
 if(e.key==='Escape'){
  if(!panel.hidden)closePanel()
  else if(filters.hidden&&results.hidden&&window.Panorama?.magnifying)window.Panorama.key(e)
  else{filters.hidden=true;hideSearch();hideTip()}
  return
 }
 if(!panel.hidden){
  if(e.key==='Tab'){
   const btns=[...panel.querySelectorAll('button,a,input,select')],first=btns[0],last=btns.at(-1)
   if(e.shiftKey&&(document.activeElement===first||document.activeElement===panel)){e.preventDefault();last.focus()}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
  return
 }
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();startSearch();return}
 if(e.target.matches('input,select')||e.ctrlKey||e.metaKey)return
 if(window.Panorama?.active||window.Panorama?.magnifying&&['ArrowLeft','ArrowRight'].includes(e.key)){window.Panorama.key(e);return}
 if(['+','='].includes(e.key))zoom(1.5)
 if(e.key==='-')zoom(1/1.5)
 if(e.key==='0')home()
 const delta={ArrowDown:80,ArrowUp:-80,PageDown:h*.85,PageUp:-h*.85,Home:-M.limit,End:M.limit}[e.key]
 if(delta!=null){
  e.preventDefault();cancel();showFrame(atScroll(M,M.scroll+delta),true)
 }else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault();cancel()
  if(!M.lens&&M.z<MAX_ZOOM)showFrame(atScroll(M,M.scroll,M.dx+(e.key==='ArrowLeft'?40:-40)),true)
 }
})

// Fragments link to a story or a dated interval without sending reading history to a server.
// 解析主图层的链接；时期、故事和专题的路由由 chapter.js 接管。
function readLink(){
 const key=location.hash.slice(1)
 if(key==='epochs'){
  window.Panorama?.leave(false)
  if(window.Panorama?.magnifying)$('#scopeClose').click()
  if(!panel.hidden)closePanel()
  cancel();hideTip();hideSearch();filters.hidden=true
  marker=target=null
  showFrame(frame(w,h,0),true)
  return
 }
 const comparison=key.match(/^compare\/(-?\d{1,4})(?:\/(\d+))?$/)
 if(comparison){
  const year=Number(comparison[1]),radius=Number(comparison[2]??10)
  if(year&&year>=-3000&&year<=2026&&[0,10,25,50,100,250,500].includes(radius)){
   const lo=Math.max(0,toT(year)-radius),hi=Math.min(T,toT(year)+radius)
   setRange((lo+hi)/2,hi-lo+1,0,false);compare(toT(year),radius)
  }
  return
 }
 const id=['hezong','geometry','zero','rosetta'].indexOf(key)
 if(key==='archive')return archive();if(id<0||!M)return
 const [a,b]=stories[id].window
 preferred=id
 setRange((toT(a)+toT(b))/2,toT(b)-toT(a)+1,0,false)
 readStory(id)
}
if(typeof location!=='undefined'){
 window.addEventListener('hashchange',readLink)
 // 旧书签需要 chapter.js 注册的 readCollection。等所有经典脚本装载后再首次解析。
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',readLink,{once:true})
 else readLink()
}
