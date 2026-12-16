// 全图与两种模式共用的望远镜。全图用事件密度调整间距，长卷采用自身的逐年坐标。
// Keep one continuous chronology. Allocate space to both elapsed time and event density.
// A pin retains its position while the reader cycles through the label groups.
window.Panorama=(()=>{
 const sheet=$('#panorama'),ink=$('#panDrawing'),labels=$('#panNodes')
 const shortMap=$('#wideMode'),longMap=$('#longMode'),root=document.documentElement
 const briefs={
  'scene-us-4-covid-4':'新冠全球大流行','REG-ussr-10':'首颗人造卫星入轨',
  'R1-1-144':'一战爆发','R1-0-142':'新中国成立','REG-us-1':'美国《独立宣言》',
  'REG-meiji-1':'日本改元明治','R1-2-3':'印度河文明成熟期',
  'R1-0-156':'嫦娥六号月背采样','R1-1-152':'二战欧洲战事爆发'
 }
 const rank=new Map(milestones.map((e,i)=>[e.id,i]))
 const picks=[
  'R1-0-0','R1-3-5','R1-0-30','R1-1-97','REG-us-14','scene-us-4-covid-4',
  'R1-2-18','REG-baghdad-1','R1-1-144','R1-1-61','R1-0-9','REG-ussr-10',
  'R1-1-122','CR08','R1-0-142','R1-2-3','R1-1-87','R1-0-45',
  'REG-meiji-1','R1-0-156','ER01','REG-us-1','IR03','R1-1-178',
  'GR10','R1-1-48','R1-0-15','R1-1-152','R1-2-126','R1-1-102'
 ]
 let active=false,index=0,pages=[],selected=null,previous=null
 // 第一组优先使用精选事件，其余事件轮流分到后续组。换组只替换标题，始终保留节点位置。
 function groups(records,capacity){
  const priority=new Map(picks.map((id,i)=>[id,i]))
  const chosen=records.filter(e=>priority.has(e.uid)).sort((a,b)=>priority.get(a.uid)-priority.get(b.uid)).slice(0,capacity)
  const anchors=new Set(chosen)
  // Fill gaps after a filter with the records farthest from the existing labels.
  while(anchors.size<Math.min(records.length,capacity)){
   const spots=[...anchors].map(e=>e.t)
   let best,dist=-1
   for(const e of records)if(!anchors.has(e)){
    const gap=spots.length?Math.min(...spots.map(t=>Math.abs(e.t-t))):1
    if(gap>dist){best=e;dist=gap}
   }
   anchors.add(best)
  }
  const remaining=records.filter(e=>!anchors.has(e))
  const more=Array.from({length:Math.ceil(remaining.length/capacity)},()=>[])
  remaining.forEach((e,i)=>more[i%more.length].push(e))
  return [records.filter(e=>anchors.has(e)),...more]
 }
 // 换标题时只更新连线和标题。尺寸、地区或望远镜改变时重建底图和命中坐标。
 let background
 function render(onlyTitles=false){
  if(!active)return
  const W=sheet.clientWidth,H=sheet.clientHeight
  if(!W||!H)return
  const glass=scope.open
  const top=$('#tools').getBoundingClientRect().bottom-sheet.getBoundingClientRect().top+5
  const tall=W<690&&H>W*.92||H>W*1.13
  const note=$('#panCaption')
  note.hidden=glass||H<475||W<380||H<W*.45||!visible.length
  const height=H-top-(note.hidden?0:28)
  const low=height<310
  sheet.classList.toggle('panWide',!tall)
  const span=tall?height:W
  const pad=tall?31:Math.min(82,W*.108),length=span-pad*2
  // 普通全图按路径弧长投影。打开望远镜才让同一组记录沿单向标尺排列。
  const route=glass?null:FoldRoute(W,top+height,top)
  const place=e=>.018+.964*(.36*e.t/T+.64*rank.get(e.id)/Math.max(1,milestones.length-1))
  const phone=W>=365&&W<630&&!low
  const perRow=phone?3:clamp(Math.floor((W*.86)/(low?153:183)),2,9)
  const size=low?12:clamp(Math.round(Math.min(W/29+1,height/30)),13,18)
  sheet.classList.toggle('panLow',low)
  sheet.style.setProperty('--chart-top',top+'px')
  sheet.style.setProperty('--chart-height',height+'px')
  const all=visible.slice().sort((a,b)=>a.t-b.t||a.id-b.id)
  $('#panQuantity').textContent=all.length+' 件大事'
  // 望远镜不参与普通全图的分组。避免镜窗改变可用尺寸后截断用户原本的页码。
  if(!glass){
   // 每排独立分配精选名额。把其他记录均匀分到其余各组，避免某一排挤满标签或消失。
   const rows=route.ys.map((_,r)=>all.filter(e=>route.rowAt(place(e))===r))
   const n=Math.max(1,...rows.map(a=>Math.ceil(a.length/perRow)))
   pages=Array.from({length:n},()=>[])
   for(const row of rows){
    const first=new Set(groups(row,perRow)[0])
    pages[0].push(...first)
    if(n>1)row.filter(e=>!first.has(e)).forEach((e,i)=>pages[1+i%(n-1)].push(e))
   }
   index=clamp(index,0,pages.length-1)
   $('#panCount').textContent=(index+1)+' / '+pages.length
   $('#panCount').setAttribute('aria-label','大事件第 '+(index+1)+' 组，共 '+pages.length+' 组')
   $('#panFirst').setAttribute('aria-pressed',String(!index))
   $('#panPrev').disabled=$('#panNext').disabled=pages.length===1
  }
  const page=pages[index]
  $('#panEmpty').hidden=!!all.length
  const reuse=onlyTitles===true&&!glass&&background?.W===W&&background.H===H&&background.top===top&&background.events===visible
  labels.replaceChildren()
  if(reuse)ink.querySelector('.panLinks')?.remove()
  else{ink.replaceChildren();background=null}
  sheet.onclick=sheet.onpointermove=null;sheet.style.cursor=''
  if(!all.length){scope.update([]);return}
  const cross=tall?W:height
  const center=tall?(W<355?22:30):height<315?27:Math.min(138,height*.235)
  const amp=tall?4:Math.min(height*.023,14)
  const bend=height/6
  const breadth=glass?(tall?Math.min(5,W*.011):clamp(height*.013,3.3,9)):Math.min(bend*.145,W*.016,19)
  const curve=u=>center+amp*(.76*Math.sin(u*9.8-.83)+.24*Math.sin(u*16.5+.3))
  const point=glass?((u,d=0)=>tall?[curve(u)+d,top+pad+length*u]:[pad+length*u,top+curve(u)+d]):route.point
  const spots=reuse?background.spots:new Map()
  // 窄屏弯道半径小，平滑收窄整组色带，避免曲线法线在内侧交叉。
  function taper(u){
   if(glass)return 1
   const r=route.radius
   const pinch=Math.min(1,.27*Math.min(route.left-r,r*r/bend,bend*bend/r)/breadth)
   let depth=0
   for(let i=0;i<2;i++){
    const a=route.spans[i][1],b=route.spans[i+1][0]
    depth=Math.max(depth,smooth(a-.042,a,u)*(1-smooth(b,b+.042,u)))
   }
   // 卷首、卷尾在端点收笔，避免平直切面横截色带。
   return mix(1,pinch,depth)*(.08+.92*Math.sqrt(smooth(0,.018,Math.min(u,1-u))))
  }
  const offset=k=>k<4?k-1.5:k%2?2.48:-2.48
  const lane=(u,k)=>breadth*taper(u)*(offset(k)*(1+.09*Math.cos(31*u-1))+.115*Math.sin(37*u+k*1.9))
  function yearAt(t){
   let i=allYears.findIndex(e=>e.t>=t)
   if(i===-1)return 1
   if(!i||allYears[i].t===t)return place(allYears[i])
   const a=allYears[i-1],b=allYears[i]
   return mix(place(a),place(b),(t-a.t)/(b.t-a.t))
  }
  const allYears=milestones
  const dot=(x,y,r,fill,stroke='none',width=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'"/>'
  const stroke=(d,color,lw,alpha=1)=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+lw+'" opacity="'+alpha+'" stroke-linecap="round" stroke-linejoin="round"/>'
  let svg=''
  function stream(k,start,end){
   const n=Math.max(10,Math.ceil((end-start)*(glass?175:490))),points=[]
   for(let i=0;i<=n;i++){
    const f=i/n,u=mix(start,end,f)
    const feather=k<4?.84+.16*Math.sin(f*Math.PI):.12+.88*Math.min(1,Math.sin(f*Math.PI)*3.6)
    const radius=breadth*feather*taper(u)*(.67+.085*Math.sin(u*27+k)+.045*Math.cos(u*53-2*k))
    points.push([u,lane(u,k),radius])
   }
   const coords=(edge=0)=>points.map(([u,d,r])=>point(u,d+edge*r).map(v=>v.toFixed(2)).join(','))
   const path=(edge)=>'M'+coords(edge).join('L')
   const block=path(1)+'L'+coords(-1).reverse().join('L')+'Z'
   const tone=colors[k]
   return '<g><path d="'+block+'" fill="'+tone+'" opacity=".54"/>'+
    stroke(path(-.94),tone,.65,.70)+stroke(path(.92),tone,.6,.45)+
    stroke(path(-.52),'#fffaf1',1.1,.53)+stroke(path(.38),tone,.5,.48)+
    stroke(path(0),tone,1.3,.8)+'</g>'
  }
  if(!reuse){
   for(let k=0;k<names.length;k++){
    if(!civs.has(k))continue
    if(k<4)svg+=stream(k,0,1)
    else{
     const r=extraRegions.find(v=>v.k===k)
     const range=milestones.filter(e=>belongs(e,k))
     if(!r||!range.length)continue
     svg+=stream(k,Math.max(0,Math.min(yearAt(toT(r.from)),place(range[0]))-.007),
       Math.min(1,Math.max(yearAt(toT(r.to)),place(range.at(-1)))+.007))
    }
   }
   if(!glass){
    // 中央金线和箭头始终沿同一条路径指向更晚的年代。
    const axis=Array.from({length:451},(_,i)=>point(i/450).map(x=>x.toFixed(2)).join(','))
    svg+=stroke('M'+axis.join('L'),'#fff6d6',3.3,.94)+stroke('M'+axis.join('L'),'#936629',1.08,.85)
    for(let i=0;i<2;i++){
     const mid=(route.spans[i][1]+route.spans[i+1][0])/2
     const [x,y]=point(mid)
     svg+='<path d="M-5 -4 L0 3 L5 -4" fill="none" stroke="#fff2be" stroke-width="5" transform="translate('+x+' '+y+')"/>'
     svg+=stroke('M'+(x-5)+' '+(y-4)+'l5 7 5 -7','#805225',2)
    }
   }
   for(const e of all){
    const u=place(e),[x,y]=point(u,lane(u,e.k))
    spots.set(e,[x,y])
    svg+='<g data-point="'+e.id+'">'+dot(x,y,tall?1.7:2.25,inks[e.k],'#fffcf1',.7)+'</g>'
   }
   if(!glass)scope.update(all)
   for(const u of [0,1]){
    const [x,y]=point(u)
    svg+=dot(x,y,5,'#fffdf5','#8b6937',1.3)+dot(x,y,2.5,'#9b6838')
    const stamp=document.createElement('div')
    stamp.className='panEnd';stamp.textContent=u?'2026 年':'前 3000 年'
    stamp.style.left=(tall?(glass?53:x):u?W-pad/2:pad/2)+'px'
    stamp.style.top=(y+(tall?(u?20:-20):0))+'px'
    if(!tall)stamp.textContent=u?'2026':'前3000'
    if(!glass){
     stamp.textContent=u?'2026 年':'前3000年'
     const margin=Math.max(31,route.left*.51)
     stamp.style.left=(u?W-margin:margin)+'px'
     stamp.style.top=y+'px'
    }
    ink.append(stamp)
   }
  }
  if(glass){
   // Keep the entire ribbon visible alongside the lens, including the magnified dots.
   const guides=groups(all,Math.max(2,Math.floor(length/(tall?68:155))))[0]
   const tiles=['giza','athens','changan','baghdad','frigate','liberty','pudong']
   if(tall||height>=365)guides.forEach((e,i)=>{
    const [x,y]=spots.get(e)
    const u=(i+.5)/guides.length
    const X=tall?center+51:pad+u*length,Y=tall?top+pad+u*length:top+34
    svg+='<g class="guideWire">'+stroke('M'+x+','+y+' Q'+(tall?x+20:X)+' '+(tall?Y:y-18)+' '+(tall?X-5:X)+' '+(tall?Y:Y+23),colors[e.k],1,.7)
    svg+=dot(x,y,3.3,colors[e.k],'white',1)+'</g>'
    const guide=document.createElement('div')
    guide.className='lensGuide';guide.dataset.anchor=e.id
    guide.innerHTML='<time>'+esc(short(e.year,e.approx))+'</time>'+esc(briefs[e.uid]||e.title)
    guide.style.cssText='left:'+X+'px;top:'+Y+'px;--tone:'+inks[e.k]
    labels.append(guide)
   })
   const artCount=tall?Math.max(2,Math.floor(length/170)):Math.max(3,Math.floor(W/230))
   if(tall||height>=315)for(let i=0;i<artCount;i++){
    const tile=document.createElement('img')
    tile.alt='';tile.src=Plates.url(tiles[Math.round(i*(tiles.length-1)/(artCount-1))])
    const u=(i+.5)/artCount
    tile.style.cssText='width:'+(tall?W*.24:W/artCount*.87)+'px;height:'+(tall?77:height*.28)+'px;top:'+(top+(tall?pad+u*length:height*.68))+'px;left:'+(tall?W*.853:W*u)+'px'
    ink.append(tile)
   }
   ink.insertAdjacentHTML('beforeend','<svg aria-hidden="true" viewBox="0 0 '+W+' '+H+'">'+svg+'</svg>')
   scope.update(all,spots,tall,top,W,H,center,breadth,amp)
   return
  }
  if(!reuse){
   background={W,H,top,spots,events:visible}
   ink.insertAdjacentHTML('beforeend','<svg aria-hidden="true" viewBox="0 0 '+W+' '+H+'">'+svg+'</svg>')
  }
  svg=''
  sheet.style.setProperty('--label',size+'px')
  sheet.style.setProperty('--date',(size<=14?11:13)+'px')
  const nodes=[]
  // 在各行内从左到右放标题，实际阅读顺序始终按年代。中段的顺序因此自然反转。
  const rim=low?Math.max(72,W*.11):W<365?16:Math.max(12,W*.082),slot=(W-2*rim)/(phone?2:perRow)
  const width=Math.floor(Math.min(225,slot-7))
  for(const row of [0,1,2]){
   const list=page.filter(e=>route.rowAt(place(e))===row)
   const count=list.length
   list.forEach((e,i)=>{
   const j=row===1?count-1-i:i
   const bank=low?-1:((j+(phone&&count===3?0:row))%2?1:-1)
   const [a]=spots.get(e)
   const L=rim+width/2+j*(width+5),R=W-rim-width/2-(count-1-j)*(width+5)
   const x=phone&&count===3?W/2+(j-1)*slot/2:clamp(a,L,R)
   const y=route.ys[row]+bank*bend*(low?.6:.62)
   const b=document.createElement('button')
   const date=short(e.year,e.approx)
   b.dataset.bank=bank<0?'top':'bottom'
   b.dataset.pin=e.id
   b.style.cssText='--hue:'+inks[e.k]+';left:'+x+'px;top:'+y+'px;--capacity:'+width+'px'
   b.innerHTML='<time><em>'+names[e.k]+'</em>'+esc(date)+'</time><span>'+esc(briefs[e.uid]||e.title)+'</span>'
   b.setAttribute('aria-label',names[e.k]+' · '+date+' · '+e.title)
   b.title=names[e.k]+' · '+e.title
   if(e.id===selected)b.setAttribute('aria-current','true')
   b.onpointerenter=()=>{
    ink.querySelector('.tracing')?.classList.remove('tracing')
    ink.querySelector('[data-line="'+e.id+'"]')?.classList.add('tracing')
   }
   b.onpointerleave=()=>{ink.querySelector('.tracing')?.classList.remove('tracing')}
   b.onfocus=()=>b.onpointerenter()
   b.onblur=()=>b.onpointerleave()
   b.onclick=()=>{
    labels.querySelector('[aria-current]')?.removeAttribute('aria-current')
    b.setAttribute('aria-current','true');selected=e.id;scope.remember(selected)
    detail(e)
   }
   labels.append(b)
   nodes.push({b,x,y,e,bank,row})
   })
  }
  // 按实际字体测量，尽量让单条题签保持两行（年代、名称），不省略历史标题。
  for(const {b} of nodes){
   const t=b.lastElementChild
   const factor=t.clientWidth/t.scrollWidth
   if(factor<1){
    t.style.fontSize=Math.max(11,Math.floor(factor*size*10)/10)+'px'
    if(t.scrollWidth>t.clientWidth+1){
     t.style.letterSpacing='-.05em'
     if(t.scrollWidth>t.clientWidth+1)t.style.whiteSpace='normal'
    }
   }
  }
  let dots=''
  for(const {b,x,y,e,bank,row} of nodes){
   const [a,c]=spots.get(e)
   const dy=clamp(Math.abs(y-route.ys[row]),0,Math.max(0,bend-b.offsetHeight/2-3))
   const Y=route.ys[row]+bank*dy
   b.style.top=Y+'px'
   const end=Y-bank*(b.offsetHeight/2-1)
   const link='M'+a+','+c+'C'+a+','+mix(c,end,.65)+' '+x+','+mix(c,end,.32)+' '+x+','+end
   svg+='<g class="panTrace" data-line="'+e.id+'">'+stroke(link,'#fff4dc',3.8,.86)+stroke(link,inks[e.k],1.32,.94)+'</g>'
   const r=low?4.7:W<630?5.5:7.2
   dots+='<g data-spot="'+e.id+'">'+dot(a,c,r+1,'#fff7d9','#a67b3f',1)+dot(a,c,r*.68,inks[e.k])+'</g>'
  }
  ink.querySelector('svg').insertAdjacentHTML('beforeend','<g class="panLinks">'+svg+dots+'</g>')
  // Touching the narrow central line opens the closest dated records.
  const nearby=event=>{
   const bounds=sheet.getBoundingClientRect(),x=event.clientX-bounds.left,y=event.clientY-bounds.top
   return [...spots].map(([e,[a,c]])=>({e,d:Math.hypot(x-a,y-c)}))
    .filter(p=>p.d<=23).sort((a,b)=>a.d-b.d)
  }
  sheet.onclick=event=>{
   if(!active||event.target.closest('button'))return
   const around=nearby(event)
   if(!around.length)return
   // 密集区域优先选实际最近的点，避免旁边略大的图钉截获点击。
   const highlighted=around[0].d<(tall?6:8)&&page.includes(around[0].e)?around[0]:null
   if(highlighted){
    const e=highlighted.e
    const button=labels.querySelector('[data-pin="'+e.id+'"]')
    if(button)button.click()
    else detail(e)
   }else{
    // 不截掉密集节点。放大最近的真实编号，保留前后所有事件可滚动访问。
    selected=around[0].e.id
    scope.enable(selected)
   }
  }
  sheet.onpointermove=event=>{
   if(event.pointerType==='mouse')sheet.style.cursor=nearby(event).length?'pointer':''
  }
 }
 function change(n){
  index=(n+pages.length)%pages.length
  render(true)
 }
 // 换模式时保存长卷焦点。望远镜在新模式完成布局之后重新打开，避免复用旧屏幕坐标。
 function switchTo(on,write=true){
  if(active===on)return
  cancel();hideTip();filters.hidden=true;hideSearch()
  const carry=scope.open
  if(carry)scope.close()
  if(on)previous={focusT,marker,target}
  else if(previous){focusT=previous.focusT;target=visible.some(e=>e.id===previous.target)?previous.target:null;marker=previous.marker}
  active=on
  sheet.hidden=!on
  root.classList.toggle('panoramic',on)
  shortMap.setAttribute('aria-pressed',String(on))
  longMap.setAttribute('aria-pressed',String(!on))
  $('#panPager').hidden=!on
  if(write)history.replaceState(null,'',on?'#overview':'#world')
  refreshRegions(M,true)
  if(on)render()
  else resize()
  if(carry)scope.enable()
 }
 // A deliberate one-finger swipe changes labels, never the time scale.
 let swipe=null
 sheet.addEventListener('touchstart',e=>{
  swipe=!scope.open&&e.touches.length===1?e.touches[0]:null
 },{passive:true})
 sheet.addEventListener('touchcancel',()=>{swipe=null})
 sheet.addEventListener('touchend',e=>{
  const start=swipe
  swipe=null
  if(!start||!active||scope.open||e.touches.length||pages.length<2)return
  const end=e.changedTouches[0]
  const dx=end.clientX-start.clientX,dy=end.clientY-start.clientY
  if(Math.abs(dx)<Math.max(48,Math.abs(dy)*1.6))return
  if(e.cancelable)e.preventDefault()
  change(index+(dx<0?1:-1))
 },{passive:false})
 // The lens reads the full filtered sequence, independently of the overview's title groups.
 // 镜窗数据独立于当前标题组。focus 是事件下标，first 是本页首条，dragY 是长卷画布内的像素位置。
 const scope=(()=>{
  const box=$('#scope'),items=$('#scopeItems'),toggle=$('#scopeSwitch'),nav=$('#scopeNav')
  const slider=$('#scopeRange'),band=$('#scopeBand'),marks=$('#scopeMarks')
  const back=$('#scopeBack'),forward=$('#scopeForward')
  let data=[],axis=[],wires=[],vertical,top,w,h,width,height,capacity,rows,columns
  let focus=-1,first=-1,drag=null,frameId=0,pending=0,rail,extent
  const aim=document.createElement('div')
  aim.id='scopeAim'
  sheet.append(aim)
  function update(all,spots,tall,start,W,H,center,breadth,amp){
   const anchor=data[focus]
   data=all
   toggle.disabled=!data.length
   if(!data.length){focus=-1;close();return}
   if(anchor)focus=data.reduce((i,e,j)=>e.id===anchor.id||Math.abs(e.t-anchor.t)<Math.abs(data[i].t-anchor.t)?j:i,0)
   // 折返图的横纵坐标都不递增。等镜窗切换到单向轨道后，才建立可二分的轴。
   if(!box.hidden){
    vertical=tall;top=start;w=W;h=H;rail=center;extent=amp+breadth*3.1+4
    axis=data.map(e=>spots.get(e)[vertical?1:0])
    if(focus<0)focus=nearestIndex(vertical?(h+top)/2:w/2)
    wires=ink.querySelectorAll('.guideWire')
    layout()
   }
  }
  // The long scroll uses actual canvas coordinates. The lens reads only the
  // current viewport; dragging the glass never changes the map's zoom or year.
  const strip=$('#rollGlass')
  let dragY=0,lastFrame=null,before=null,after=null,savedRoll=null
  function resizeRuler(){
   ruler.width=Math.round(ruler.clientWidth*dpr)
   ruler.height=Math.round(ruler.clientHeight*dpr)
   ruler.getContext('2d').setTransform(dpr,0,0,dpr,0,0)
   requestDraw()
  }
  // 只纳入当前视口闭区间内的事件。before 和 after 用于当前屏没有记录或翻到边界时的跳转。
  function follow(m,force=false){
   if(active||!m)return
   toggle.disabled=!visible.length
   if(!visible.length)close()
   if(box.hidden||!force&&m===lastFrame)return
   const prior=lastFrame
   lastFrame=m
   vertical=true;w=m.w;h=m.h
   const bar=$('#spanbar')
   const inset=Math.max($('#tools').getBoundingClientRect().bottom,bar.hidden?0:bar.getBoundingClientRect().bottom)-stage.getBoundingClientRect().top+7
   const changed=force||!prior||w!==prior.w||h!==prior.h||inset!==top
   top=inset
   if(prior&&h!==prior.h)dragY*=h/prior.h
   dragY=clamp(dragY,top,h-8)
   const all=visible.slice().sort((a,b)=>a.t-b.t||a.id-b.id)
   const local=all.filter(e=>e.t>=m.lo&&e.t<=m.hi)
   const rebuild=changed||local.length!==data.length||local.some((e,i)=>e!==data[i])
   before=all.findLast(e=>e.t<m.lo);after=all.find(e=>e.t>m.hi)
   data=local
   axis=data.map(e=>point(m,e.t).y)
   strip.hidden=false
   const line=strip.firstElementChild
   if(rebuild){
    line.innerHTML=data.map(e=>'<b style="background:'+inks[e.k]+'"></b>').join('')
    if(data.length&&box.classList.contains('vacant'))items.replaceChildren()
    box.classList.toggle('vacant',!data.length)
    band.hidden=!data.length
   }
   for(let j=0;j<data.length;j++)line.children[j].style.top=axis[j]+'px'
   focus=data.length?nearestIndex(dragY):-1
   if(rebuild)layout()
   else if(data.length)show(focus)
   else emptyRoll()
  }
  function placeRoll(begin,end){
   const yy=clamp(dragY-height/2,top,h-height-6)
   const xx=w-width-9
   box.style.transform='translate3d('+xx+'px,'+Math.round(yy)+'px,0)'
   strip.style.left=(xx-44)+'px'
   const a=strip.lastElementChild
   const low=axis[begin]??dragY,high=axis[end-1]??dragY
   a.style.top=Math.max(0,low-6)+'px'
   a.style.height=Math.min(h-1,high+6)-Math.max(0,low-6)+'px'
   strip.style.setProperty('--focus-y',(axis[focus]??dragY)+'px')
  }
  function emptyRoll(){
   placeRoll(0,0)
   items.textContent='本屏暂无大事，可用下方箭头查看相邻事件'
   $('#scopeYears').textContent=short(toY(M.lo))+(toY(M.lo)===toY(M.hi)?'':' — '+short(toY(M.hi)))
   $('#scopeTotal').textContent=''
   slider.setAttribute('aria-valuetext','本屏暂无大事')
   back.disabled=!before;forward.disabled=!after
  }
  function seek(i){
   if(!data.length)return
   i=clamp(i,0,data.length-1)
   if(!active)dragY=clamp(axis[i],top,h-8)
   show(i)
  }
  function aimAt(y,id){
   if(active||box.hidden)return
   dragY=clamp(y,top,h-8)
   if(!data.length){placeRoll(0,0);return}
   const n=data.findIndex(e=>e.id===id)
   show(n<0?nearestIndex(y):n)
  }
  // 按剩余高度和最小可读行高计算容量。屏内事件少时缩短镜窗，避免遮挡地图。
  function layout(){
   stop()
   const room=h-top,compact=room<315||w<360
   const row=compact?30:w<600?34:36
   const head=compact?34:41
   // Leave the region filters and both map controls outside the viewing glass.
   width=Math.floor(vertical?Math.min(w-rail-extent-16,Math.max(660,w*.80)):Math.min(w-20,Math.max(640,w*.61)))
   if(!active)width=Math.floor(w<610?w-57:Math.min(w-64,Math.max(370,w*.49)))
   columns=Math.max(1,Math.floor((width-18)/(compact?263:300)))
   const goal=active?innerHeight*w*.345/width:Math.min(room*.76,innerHeight*w*.34/width)
   rows=Math.max(1,Math.floor((Math.min(!active?room-12:vertical?room-64:room-rail-extent-16,goal+row*.55)-head-12)/row))
   rows=Math.min(rows,Math.max(1,Math.ceil(data.length/columns)))
   capacity=rows*columns
   height=rows*row+head+12
   box.style.cssText='width:'+width+'px;height:'+height+'px;--rows:'+rows+';--cols:'+columns+';--bar:'+head+'px'
   box.classList.toggle('narrow',width/columns<372)
   box.classList.toggle('mini',width/columns<(active?297:315))
   box.classList.toggle('compact',compact)
   slider.disabled=data.length<2
   slider.max=Math.max(0,data.length-1)
   marks.innerHTML=data.map((e,i)=>'<i style="left:'+((i+.5)/data.length*100)+'%;background:'+colors[e.k]+'"></i>').join('')
   first=-1
   if(data.length)show(focus)
   else emptyRoll()
  }
  // axis 单调不减。二分查找最近的时间点，同年邻近节点仍可用底部滑杆逐条选取。
  function nearestIndex(at){
   let lo=0,hi=axis.length-1
   while(lo<hi){
    const mid=(lo+hi)>>1
    if(at>(axis[mid]+axis[mid+1])/2)lo=mid+1
    else hi=mid
   }
   return lo
  }
  // begin 包含首条，end 不含末端。列表和取景框引用同一个切片，不能分别筛选。
  function show(i){
   if(!data.length)return
   focus=clamp(i,0,data.length-1)
   const begin=clamp(focus-Math.floor(capacity/2),0,Math.max(0,data.length-capacity))
   const end=Math.min(data.length,begin+capacity)
   if(!active)placeRoll(begin,end)
   else {
   const x=vertical?(w+rail+extent-width)/2:clamp(axis[focus]-width/2,8,w-width-8)
   const y=vertical?clamp(axis[focus]-height/2,top+32,h-height-32):top+(h-top+rail+extent-height)/2
   const low=axis[begin]-5,span=axis[end-1]+5-low
   aim.style.cssText='left:'+(vertical?rail-extent:low)+'px;top:'+(vertical?low:top+rail-extent)+'px;width:'+(vertical?extent*2:span)+'px;height:'+(vertical?span:extent*2)+'px'
   if(vertical)for(const [i,node] of Array.from(labels.children).entries()){
    const q=parseFloat(node.style.top)
    wires[i].style.visibility=node.style.visibility=q>y-26&&q<y+height+26?'hidden':''
   }
   box.style.transform='translate3d('+Math.round(x)+'px,'+Math.round(y)+'px,0)'
   }
   if(first!==begin){
    first=begin
    const a=data[first],b=data[end-1]
    $('#scopeYears').textContent=short(a.year,a.approx)+(a.year===b.year?'':' — '+short(b.year,b.approx))
    $('#scopeTotal').textContent=(end-first)+' 件'
    band.style.left=100*first/data.length+'%'
    band.style.width=100*(end-first)/data.length+'%'
    back.disabled=!first&&(active||!before);forward.disabled=end===data.length&&(active||!after)
    // Reuse the buttons as the magnified interval moves, including during touch drags.
    while(items.childElementCount>end-first)items.lastChild.remove()
    for(let j=first;j<end;j++){
     let btn=items.children[j-first]
     if(!btn){
      btn=document.createElement('button')
      btn.innerHTML='<time></time><i></i><span></span><small></small>'
      items.append(btn)
     }
     const v=data[j]
     btn.dataset.lens=v.id
     btn.style.setProperty('--hue',inks[v.k])
     btn.children[0].textContent=short(v.year,v.approx)
     btn.children[2].textContent=v.title
     btn.children[3].textContent=names[v.k]
     btn.setAttribute('aria-label',names[v.k]+' '+short(v.year,v.approx)+' '+v.title)
    }
   }
   markFocus()
  }
  function markFocus(){
   const e=data[focus]
   slider.value=focus
   slider.setAttribute('aria-valuetext',short(e.year,e.approx)+' '+e.title)
   items.querySelector('[aria-current]')?.removeAttribute('aria-current')
   items.children[focus-first].setAttribute('aria-current','true')
  }
  function close(){
   if(box.hidden)return
   stop()
   if(!active)savedRoll={ratio:dragY/M.h,id:data[focus]?.id,mid:M.mid}
   box.hidden=nav.hidden=strip.hidden=true
   slider.disabled=false;band.hidden=false
   if(box.classList.contains('vacant'))items.replaceChildren()
   box.classList.remove('vacant')
   lastFrame=null
   root.classList.remove('magnifying')
   toggle.setAttribute('aria-pressed','false')
   if(active)render()
   else resizeRuler()
  }
  function remember(id){focus=data.findIndex(e=>e.id===id)}
  function open(pin){
   if(!visible.length)return
   filters.hidden=true;hideSearch();hideTip()
   if(active&&pin!=null)remember(pin)
   if(active&&focus<0)remember(selected)
   box.hidden=nav.hidden=false
   root.classList.add('magnifying')
   toggle.setAttribute('aria-pressed','true')
   if(active)render()
   else{
    const resume=savedRoll&&Math.abs(savedRoll.mid-M.mid)<1
    dragY=M.h*(resume?savedRoll.ratio:.5)
    resizeRuler();follow(M)
    if(resume)aimAt(dragY,savedRoll.id)
   }
  }
  toggle.onclick=()=>box.hidden?open():close()
  $('#scopeClose').onclick=()=>{close();toggle.focus({preventScroll:true})}
  // 优先翻当前屏的事件，到边界才平移长卷。单年视口同样需要吸附到整数年。
  function step(dir){
   if(!active&&(dir<0?first<=0:first+capacity>=data.length)){
    const next=dir<0?before:after
    if(next){
     cancel();dragY=M.h/2
     showFrame(M.lens?snapYears(lens(w,h,next.t,M.count)):atScroll(M,M.scroll+point(M,next.t).y-dragY),true)
    }
    return
   }
   seek(first+Math.floor(capacity/2)+dir*capacity)
  }
  back.onclick=()=>step(-1)
  forward.onclick=()=>step(1)
  slider.oninput=()=>seek(+slider.value)
  function read(btn){
   const e=data.find(v=>v.id===+btn.dataset.lens)
   if(!e)return
   selected=e.id
   focus=data.indexOf(e)
   if(!active)dragY=clamp(axis[focus],top,h-8)
   markFocus()
   detail(e)
  }
  // The intersection with the overview axis is the only coordinate that affects time.
  function along(e){return vertical?e.clientY:e.clientX}
  let suppressTap=false
  // 拖动从按下位置算偏移量，超出移动阈值后取消本次点按，防止松手时意外打开详情。
  function start(e){
   if(box.hidden||!e.isPrimary||e.button!==0||e.target.closest('#scopeClose'))return
   suppressTap=!filters.hidden
   if(!filters.hidden){filters.hidden=true;return}
   const surface=e.currentTarget
   const rect=(active?sheet:stage).getBoundingClientRect()
   const origin=vertical?rect.top:rect.left
   const p=along(e)-origin
   const inside=surface===box
   const guide=e.target.closest('.lensGuide')
   const button=e.target.closest('[data-lens]')
   drag={id:e.pointerId,p,origin,offset:inside?(active?axis[focus]:dragY)-p:0,moved:!inside}
   const capture=button||surface
   capture.setPointerCapture(e.pointerId)
   if(!active&&!inside){aimAt(p);return}
   if(!inside){
    if(guide){show(data.findIndex(v=>v.id===+guide.dataset.anchor));drag.offset=axis[focus]-p}
    else show(nearestIndex(p))
   }
  }
  function move(e){
   if(!drag||drag.id!==e.pointerId)return
   const p=along(e)-drag.origin
   if(!drag.moved&&Math.abs(p-drag.p)<5)return
   suppressTap=drag.moved=true
   box.classList.add('moving')
   const edge=vertical?h:w
   pending=!active?p+drag.offset:nearestIndex(p<=(vertical?top:0)+12?-Infinity:p>=edge-12?Infinity:p+drag.offset)
   if(!frameId)frameId=requestAnimationFrame(flush)
  }
  function flush(){
   frameId=0
   if(box.hidden)return
   if(!active)aimAt(pending)
   else if(focus!==pending)show(pending)
  }
  function stop(){
   cancelAnimationFrame(frameId);frameId=0;drag=null
   box.classList.remove('moving')
  }
  function end(e){
   if(!drag||drag.id!==e.pointerId)return
   if(frameId){cancelAnimationFrame(frameId);flush()}
   stop()
  }
  for(const surface of [sheet,box,strip]){
   surface.addEventListener('pointerdown',start)
   surface.addEventListener('pointermove',move)
   surface.addEventListener('pointerup',end)
   surface.addEventListener('pointercancel',stop)
   surface.addEventListener('lostpointercapture',stop)
   surface.addEventListener('click',e=>{
    if(box.hidden||e.target.closest('#scopeClose'))return
    e.stopPropagation()
    const btn=e.target.closest('[data-lens]')
    if(btn&&(!suppressTap||e.detail===0))read(btn)
   },true)
  }
  function key(e){
   if(e.key==='Escape'){close();toggle.focus();return}
   if(e.key==='PageUp'||e.key==='PageDown'){
    e.preventDefault();step(e.key==='PageUp'?-1:1);return
   }
   const pos={ArrowLeft:focus-1,ArrowUp:focus-1,ArrowRight:focus+1,ArrowDown:focus+1,Home:0,End:data.length-1}[e.key]
   if(pos!=null){e.preventDefault();seek(pos)}
  }
  return {get open(){return !box.hidden},close,enable:open,update,key,follow,aimAt,stop,remember}
 })()

 shortMap.onclick=()=>switchTo(true)
 longMap.onclick=()=>switchTo(false)
 $('#panNext').onclick=()=>change(index+1)
 $('#panPrev').onclick=()=>change(index-1)
 $('#panFirst').onclick=()=>change(0)
 new ResizeObserver(render).observe(sheet)
 function route(){
  if(location.hash==='#overview')switchTo(true,false)
  else if(location.hash==='#world'||!location.hash)switchTo(false,false)
 }
 window.addEventListener('hashchange',route)
 return {get active(){return active},route,leave(write=true){switchTo(false,write)},refilter(){if(active){index=0;render()}else scope.follow(M,true)},follow:scope.follow,aimAt:scope.aimAt,cancelDrag:scope.stop,
  get magnifying(){return scope.open},
  key(e){
   if(scope.open){scope.key(e);return}
   if(['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();change(index+(e.key==='ArrowRight'?1:-1))
   }
  }}
})()
Panorama.route()
