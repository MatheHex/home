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
 function load(name){
  if(!images.has(name)){
   const img=new Image()
   img.decoding='async';img.onload=requestDraw
   images.set(name,img);img.src=url(name)
  }
  return images.get(name)
 }
 // Positions are tied to the time scale, never the current pointer.
 // period lane, representative year, caption, direction of the drawing, lower bank
 const features=[
  [0,745,'唐',-1],[2,-2025,'哈拉帕',1],[0,-2840,'新石器晚期',-1],
  [1,1440,'文艺复兴',1,true],[3,-1240,'新王国',-1],
  [1,101,'罗马帝国',-1],[4,925,'巴格达',-1,true],
  [6,1890,'美国',1,true],[1,-1750,'爱琴青铜时代',-1],
  [1,1140,'中世纪',1,true],[0,1085,'北宋',1],[0,-1140,'商',1]
 ]
 function places(m,enabled,avoid){
  if(m.lens)return []
  const {z,b,w,h}=m,{smooth,mix,point,toT,clamp,rect,overlap}=Atlas
  const reveal=smooth(.66,1,z),fade=1-smooth(1.13,1.82,z)
  if(!fade)return []
  const out=[],blocked=avoid.slice()
  // Keep labels on their year. Alternate banks when two drawings share space.
  const original=[[0,-214,'秦',1],[1,-401,'古典希腊',-1,true],[3,-2543,'古王国',1],[2,1632,'莫卧儿',-1,true]]
  for(const [k,year,title,dir,below] of original.concat(reveal>.55?features:[])){
   if(!enabled.has(k))continue
   const t=toT(year),p=point(m,t),era=periods[k].find(e=>e.ta<=t&&t<e.tb)
   if(!era||p.x<0||p.x>w)continue
   const primary=out.length<4&&original.some(v=>v[1]===year)
   const img=primary?null:key(era),ratio=primary?[.51,.535,.63,.517][k]:ratios[img]
   const fs=clamp(b*(primary?.135:.108),13,m.mobile?16:primary?23:19)
   const tw=fs*mix(2.3,title.length*1.04,reveal)
   const aim=Math.min(b*.87,w*(m.mobile?.168:.113),primary?157:126)*reveal
   let found
   for(const lower of [!!below,!below]){
    const bank=p.y+(lower?1:-1)*b*(.63+smooth(3620,3760,t)*.1)
    for(const scale of [1,.77,.58]){
     const iw=aim*scale,ih=iw*ratio,hh=Math.max(fs*1.68,ih)
     const y=bank+(lower?hh:0)
     const xx=clamp(p.x,tw/2+8,w-tw/2-8)
     for(const sign of [dir,-dir]){
      const gap=7*reveal,ix=xx+sign*(tw/2+iw/2+gap)
      const box=rect(xx+sign*(iw+gap)/2,y-hh/2+fs*.62*(1-reveal),tw+iw+gap,hh+4)
      if(box.x<5||box.x+box.w>w-5||box.y<6||box.y+box.h>h-5||blocked.some(v=>overlap(v,box,9)))continue
      found={k,t,title,xx,ix,y,fs,iw,ih,img,box,reveal,alpha:fade}
      break
     }
     if(found)break
    }
    if(found)break
   }
   if(found){out.push(found);blocked.push(found.box)}
   if(out.length>=(m.mobile?4:w<1050?6:8))break
  }
  return out
 }
 // At reading scale the decorative layer yields to event labels. Only place
 // engravings in unused paper outside the bands, without reserving card slots.
 function detail(m,blocked,items){
  const {smooth,overlap,point,rect,clamp}=Atlas
  const alpha=.83*(m.lens?1:smooth(1.34,2.15,m.z))
  if(alpha<.01||m.h<395)return []
  const out=[],seen=new Set(),margin=7,choices=[],spans=Atlas.segments(m)
  for(const lane of civs)for(const a of periods[lane]){
   const img=key(a)
   for(const [l,r] of spans){
    const lo=Math.max(l,a.ta-(m.lens?.5:0)),hi=Math.min(r,a.tb-(m.lens&&a.tb!==5025?.5:0))
    if(hi<=lo)continue
    const left=Math.max(0,point(m,lo).x),right=Math.min(m.w,point(m,hi).x)
    if(right-left<42)continue
    const x=(left+right)/2,mid=Atlas.nearest(m,x,0).t,p=point(m,mid)
    if(p.y<0||p.y>m.h)continue
    choices.push({k:lane,img,x,t:mid,p,score:Math.min(right-left,265)-Math.abs(x-m.w/2)*.04+(lane>=4?40:0)})
   }
  }
  choices.sort((a,b)=>b.score-a.score)
  for(const {k,img,x,t,p} of choices){
   if(seen.has(img))continue
   let found
   for(const scale of [1,.72]){
    const iw=Math.min(m.w*.28,179,m.h*.252)*scale,ih=iw*ratios[img]
    for(const side of [k%2?1:-1,k%2?-1:1]){
     const lo=m.lens?6:Math.max(6,p.y-m.R-ih*.48),hi=m.lens?m.h-6:Math.min(m.h-6,p.y+m.R+ih*.48)
     for(const gap of [14,71,133,194]){
      const ix=clamp(x,iw/2+10,m.w-iw/2-10),cy=p.y+side*(m.b*.69+ih/2+gap)
      const box=rect(ix,cy,iw,ih)
      if(box.y<lo||box.y+ih>hi||blocked.some(b=>overlap(box,b,margin))||out.some(b=>overlap(box,b.box,40)))continue
      found={img,k,t,ix,y:cy+ih/2,iw,ih,alpha,box,plain:true,reveal:1}
      break
     }
     if(found)break
    }
    if(found)break
   }
   if(found){out.push(found);seen.add(img)}
   if(out.length>=(m.mobile?2:4))break
  }
  return out
 }
 const ratios={"abu":0.5752,"army":0.5411,"ashoka":0.6375,"athens":0.5198,"baghdad":0.5939,"bath":0.5195,"bells":0.457,"bian":0.5646,"bund":0.61,"canal":0.581,"castle":0.5808,"changan":0.4636,"chibi":0.5923,"cliff":0.5672,"coptic":0.5635,"dam":0.5114,"ding":0.5548,"farm":0.5784,"florence":0.6246,"forum":0.5449,"frigate":0.7016,"galley":0.6489,"gate":0.524,"giza":0.5105,"grotto":0.5506,"hall":0.6803,"heaven":0.6212,"hills":0.5714,"kremlin":0.6553,"lanting":0.5674,"liangzhu":0.4554,"liberty":0.6962,"lions":0.5766,"lotus":0.5849,"meiji":0.5728,"minos":0.557,"mosque":0.6333,"nile":0.562,"pagoda":0.6364,"paris":0.6981,"pasture":0.5361,"pharos":0.6159,"philae":0.5922,"pudong":0.6502,"que":0.5079,"rome":0.6329,"sanchi":0.5943,"ship":0.6582,"shore":0.6339,"sputnik":0.6513,"steam":0.5971,"taj":0.625,"tower":0.6506,"train":0.6515,"tulun":0.6211,"village":0.5538,"wall":0.492,"zhaozhou":0.5374}
 return {key,keys,url,load,places,detail,ratios}
})()
