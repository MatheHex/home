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
 function render(){
  if(!active)return
  const W=sheet.clientWidth,H=sheet.clientHeight
  if(!W||!H)return
  const top=$('#tools').getBoundingClientRect().bottom-sheet.getBoundingClientRect().top+5
  const tall=W<690&&H>W*.92||H>W*1.13
  const height=H-top
  const tight=height<240
  sheet.classList.toggle('panWide',!tall)
  const span=tall?height:W
  const pad=tall?35:Math.min(82,W*.108),length=span-pad*2
  const room=tall?length:span-22
  const cols=Math.max(2,Math.min(15,Math.floor(room/(tall?(W<370?81:76):tight?142:145))))
  const cap=cols*2
  const size=tall?clamp(Math.floor(W/26),13,18):tight?13:clamp(Math.floor(W/79),14,18)
  const all=visible.slice().sort((a,b)=>a.t-b.t||a.id-b.id)
  pages=groups(all,cap)
  index=clamp(index,0,pages.length-1)
  const page=pages[index]
  $('#panCount').textContent=(index+1)+' / '+pages.length
  $('#panCount').setAttribute('aria-label','大事件第 '+(index+1)+' 组，共 '+pages.length+' 组')
  $('#panFirst').setAttribute('aria-pressed',String(!index))
  $('#panPrev').disabled=$('#panNext').disabled=pages.length===1
  $('#panEmpty').hidden=!!all.length
  labels.replaceChildren();ink.replaceChildren()
  sheet.onclick=sheet.onpointermove=null
  if(!all.length)return
  const cross=tall?W:height,center=cross/2
  const amp=tall?Math.min(14,W*.026):Math.min(height*.073,38)
  const breadth=tall?Math.min(6,W*.012):clamp(height*.021,4,13)
  const curve=u=>center+amp*(.81*Math.sin(u*9.6-.7)+.19*Math.cos(u*15.2))
  const xy=(along,across)=>tall?[across,top+along]:[along,top+across]
  const point=(u,offset=0)=>xy(pad+length*u,curve(u)+offset)
  const spots=new Map()
  const place=e=>.028+.944*(.36*e.t/T+.64*rank.get(e.id)/Math.max(1,milestones.length-1))
  const offset=k=>k<4?k-1.5:k%2?2.42:-2.42
  const dot=(x,y,r,fill,stroke='none',width=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'"/>'
  const stroke=(d,color,lw,alpha=1)=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+lw+'" opacity="'+alpha+'" stroke-linecap="round" stroke-linejoin="round"/>'
  let svg=''
  function ribbon(k,start,end){
   let d=''
   for(let i=0;i<=170;i++){
    const u=mix(start,end,i/170)
    const shift=k==null?0:breadth*(offset(k)+.16*Math.sin(u*18+2*k))
    d+=(i?'L':'M')+point(u,shift).map(n=>n.toFixed(2)).join(' ')
   }
   if(k==null)return stroke(d,'#59472e',1,.68)
   return stroke(d,colors[k],breadth*1.42,.30)+stroke(d,colors[k],.75,.5)
  }
  for(let k=0;k<names.length;k++){
   if(!civs.has(k))continue
   const range=milestones.filter(e=>belongs(e,k))
   if(k>=4&&!range.length)continue
   svg+=ribbon(k,k<4?0:place(range[0])-.007,k<4?1:place(range.at(-1))+.007)
  }
  svg+=ribbon(null,0,1)
  for(const e of all){
   const [x,y]=point(place(e),offset(e.k)*breadth)
   spots.set(e,[x,y])
   svg+=dot(x,y,tall?1.5:2,colors[e.k],'#fff9ed',.5)
  }
  for(const u of [0,1]){
   const [x,y]=point(u)
   svg+=dot(x,y,5,'#fffdf5','#8b6937',1.3)+dot(x,y,2.5,'#9b6838')
   const stamp=document.createElement('div')
   stamp.className='panEnd';stamp.textContent=u?'2026 年':'前 3000 年'
   stamp.style.left=(tall?x:u?W-pad/2:pad/2)+'px'
   stamp.style.top=(y+(tall?(u?20:-20):0))+'px'
   if(!tall)stamp.textContent=u?'2026':'前3000'
   ink.append(stamp)
  }
  const count=Math.max(1,Math.ceil(page.length/2))
  const width=tall?Math.floor(W/2-amp-4*breadth-20):Math.min(200,Math.floor(room/count-10))
  sheet.style.setProperty('--label',size+'px')
  sheet.style.setProperty('--date',(size<=14?12:14)+'px')
  const nodes=[]
  page.forEach((e,i)=>{
   const bank=i%2?1:-1
   const sideCount=bank===1?Math.floor(page.length/2):count
   const f=(Math.floor(i/2)+.5+bank*(tall?.18:0))/sideCount
   const along=tall?pad+length*f:clamp(11+room*f,width/2+8,W-width/2-8)
   const rise=tall?0:Math.min(cross*(tight?.324:.257),158)
   const across=tall?center+bank*(amp+breadth*3.7+width/2+7):center+bank*rise
   const [x,y]=xy(along,across)
   const b=document.createElement('button')
   const date=short(e.year,e.approx)
   b.dataset.bank=tall?(bank<0?'left':'right'):(bank<0?'top':'bottom')
   b.dataset.pin=e.id
   b.style.cssText='--hue:'+inks[e.k]+';left:'+x+'px;top:'+y+'px;width:'+width+'px'
   b.innerHTML='<time>'+esc(date)+'</time><span>'+esc(briefs[e.uid]||e.title)+'</span>'
   b.setAttribute('aria-label',names[e.k]+' · '+date+' · '+e.title)
   b.title=names[e.k]+' · '+e.title
   if(e.id===selected)b.setAttribute('aria-current','true')
   b.onclick=()=>{
    labels.querySelector('[aria-current]')?.removeAttribute('aria-current')
    b.setAttribute('aria-current','true');selected=e.id
    detail(e)
   }
   labels.append(b)
   nodes.push({b,x,y,e,bank})
  })
  let dots=''
  for(const {b,x,y,e,bank} of nodes){
   const [a,c]=spots.get(e)
   const X=tall?x-bank*(width/2-1):x,Y=tall?y:y-bank*(b.offsetHeight/2+3)
   const control=tall?[mix(a,X,.65),c,mix(a,X,.35),Y]:[a,mix(c,Y,.68),X,mix(c,Y,.32)]
   svg+=stroke('M'+a+','+c+'C'+control+' '+X+','+Y,colors[e.k],1.15,.82)
   dots+=dot(a,c,tall?4.5:5.5,'#fffdf5',colors[e.k],1.5)+dot(a,c,tall?2.4:3.1,colors[e.k])
  }
  ink.insertAdjacentHTML('beforeend','<svg aria-hidden="true" viewBox="0 0 '+W+' '+H+'">'+svg+dots+'</svg>')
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
   const highlighted=around.find(p=>p.d<7&&page.includes(p.e))
   if(highlighted||around.length===1){
    const e=(highlighted||around[0]).e
    const button=labels.querySelector('[data-pin="'+e.id+'"]')
    if(button)button.click()
    else detail(e)
   }else cluster(around.slice(0,12).map(p=>p.e))
  }
  sheet.onpointermove=event=>{
   if(event.pointerType==='mouse')sheet.style.cursor=nearby(event).length?'pointer':''
  }
  // These engravings are decorative; their space is separate from the labels.
  if(tall&&height>470){
   for(const [name,x,y] of [['giza',.80,top+23],['pudong',.20,H-22]]){
    const tile=document.createElement('img')
    tile.alt='';tile.src=Plates.url(name)
    tile.style.cssText='width:'+Math.min(82,W*.19)+'px;height:40px;top:'+y+'px;left:'+x*100+'%'
    ink.append(tile)
   }
  }
  if(!tall&&height>=380){
   const heightArt=Math.min(105,(height/2-Math.min(height*.257,158)-50)*.91)
   const skyline=['giza','athens','changan','baghdad','frigate','liberty','pudong']
   skyline.forEach((img,i)=>{
    const tile=document.createElement('img')
    tile.alt='';tile.src=Plates.url(img)
    tile.style.cssText='width:'+Math.min(W*.17,heightArt*1.86)+'px;height:'+heightArt+'px;top:'+(top+(i%2?height-heightArt*.57:heightArt*.57))+'px;left:'+((i+.64)/7.28*100)+'%'
    ink.append(tile)
   })
  }
 }
 function change(n){
  index=(n+pages.length)%pages.length
  render()
 }
 function switchTo(on,write=true){
  if(active===on)return
  cancel();hideTip();filters.hidden=true;hideSearch()
  if(on)previous={focusT,marker,target}
  else if(previous){focusT=previous.focusT;target=visible.some(e=>e.id===previous.target)?previous.target:null;marker=previous.marker}
  active=on
  sheet.hidden=!on
  root.classList.toggle('panoramic',on)
  shortMap.setAttribute('aria-pressed',String(on))
  longMap.setAttribute('aria-pressed',String(!on))
  $('#panPager').hidden=$('#panNote').hidden=!on
  if(write)history.replaceState(null,'',on?'#overview':'#world')
  refreshRegions(M,true)
  if(on)render()
  else resize()
 }
 // A deliberate one-finger swipe changes labels, never the time scale.
 let swipe=null
 sheet.addEventListener('touchstart',e=>{
  swipe=e.touches.length===1?e.touches[0]:null
 },{passive:true})
 sheet.addEventListener('touchcancel',()=>{swipe=null})
 sheet.addEventListener('touchend',e=>{
  const start=swipe
  swipe=null
  if(!start||!active||e.touches.length||pages.length<2)return
  const end=e.changedTouches[0]
  const dx=end.clientX-start.clientX,dy=end.clientY-start.clientY
  if(Math.abs(dx)<Math.max(48,Math.abs(dy)*1.6))return
  if(e.cancelable)e.preventDefault()
  change(index+(dx<0?1:-1))
 },{passive:false})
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
 return {get active(){return active},route,leave(){switchTo(false)},refilter(){if(active){index=0;render()}},
  key(e){
   if(['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();change(index+(e.key==='ArrowRight'?1:-1))
   }
  }}
})()
Panorama.route()
