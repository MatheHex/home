// 背景版画按地区与时期编号取图。图片只作氛围提示，不能作为该年史料。
// The imagery is a period motif, not a dated archaeological reconstruction.
// Only request the small engravings actually visible in the current view.
const Plates=(()=>{
 const keys=[
 'liangzhu liangzhu ding ding bells bells army que que que chibi hills lanting grotto zhaozhou changan hills bian pagoda pasture ship heaven bund pudong',
 'minos lions galley galley galley athens galley forum rome castle castle florence frigate steam paris paris paris paris paris',
 'bath bath bath village village village ashoka sanchi sanchi shore tower tower tower taj train train lotus',
 'nile giza farm cliff nile abu nile farm nile pharos philae coptic coptic tulun gate gate gate mosque canal canal canal dam',
 'baghdad baghdad baghdad baghdad baghdad','meiji meiji','hall liberty liberty liberty liberty','kremlin kremlin kremlin sputnik kremlin'
 ].map(s=>s.split(' '))
 const key=p=>keys[p.k][p.i],url=name=>window.embeddedPlates?.[name]||'plates/'+name+'.webp'
 const images=new Map()
 // 每个图片键只新建一次 Image，解码完成后请求重绘。
 function load(name){
  if(!images.has(name)){
   const img=new Image()
   img.decoding='async';img.onload=requestDraw
   images.set(name,img);img.src=url(name)
  }
  return images.get(name)
 }
 // Fill empty margins with period artwork. Never cover existing cards or the date rail.
 // 尝试把装饰画放入空白区域，避开已排好的事件和年份。
 function detail(m,blocked){
  const {point,rect,clamp,overlap}=Atlas
  const out=[],seen=new Set(),choices=[]
  for(const lane of civs)for(const a of periods[lane]){
   const l=Math.max(a.ta,m.lo),r=Math.min(a.tb,m.hi)
   if(r<=l)continue
   const span=(r-l)*m.px
   if(span<40)continue
   choices.push({a,l,r,score:Math.min(span,380)+(lane>3?24:0)})
  }
  choices.sort((a,b)=>b.score-a.score)
  for(const {a,l,r} of choices){
   const img=key(a)
   if(seen.has(img))continue
   const side=a.k>=4?(a.k%2?1:-1):a.k<2?-1:1
   let found
   for(const f of [.5,.28,.72,.12,.88]){
    const t=l+(r-l)*f,p=point(m,t)
    const iw=Math.min(m.w*.275,220,m.h*.34),ih=iw*ratios[img]
    const ix=clamp(p.x+side*(m.b*.7+iw*.65),iw/2+9,m.w-iw/2-9)
    const box=rect(ix,p.y,iw,ih)
    if(box.y<10||box.y+ih>m.h-9||blocked.some(q=>overlap(q,box,13))||out.some(q=>overlap(q.box,box,60)))continue
    found={k:a.k,t,ix,y:p.y+ih/2,iw,ih,alpha:.86,img,box,plain:true,reveal:1}
    break
   }
   if(found){out.push(found);seen.add(img)}
   if(out.length>=(m.mobile?3:5))break
  }
  return out
 }
 const ratios={"abu":0.5752,"army":0.5411,"ashoka":0.6375,"athens":0.5198,"baghdad":0.5939,"bath":0.5195,"bells":0.457,"bian":0.5646,"bund":0.61,"canal":0.581,"castle":0.5808,"changan":0.4636,"chibi":0.5923,"cliff":0.5672,"coptic":0.5635,"dam":0.5114,"ding":0.5548,"farm":0.5784,"florence":0.6246,"forum":0.5449,"frigate":0.7016,"galley":0.6489,"gate":0.524,"giza":0.5105,"grotto":0.5506,"hall":0.6803,"heaven":0.6212,"hills":0.5714,"kremlin":0.6553,"lanting":0.5674,"liangzhu":0.4554,"liberty":0.6962,"lions":0.5766,"lotus":0.5849,"meiji":0.5728,"minos":0.557,"mosque":0.6333,"nile":0.562,"pagoda":0.6364,"paris":0.6981,"pasture":0.5361,"pharos":0.6159,"philae":0.5922,"pudong":0.6502,"que":0.5079,"rome":0.6329,"sanchi":0.5943,"ship":0.6582,"shore":0.6339,"sputnik":0.6513,"steam":0.5971,"taj":0.625,"tower":0.6506,"train":0.6515,"tulun":0.6211,"village":0.5538,"wall":0.492,"zhaozhou":0.5374}
 return {key,keys,url,load,detail,ratios}
})()
