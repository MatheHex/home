// 坐标与排版。所有年份先转换到连续整数轴，绘制与反向命中共用同一套换算。
/* One monotone coordinate per historical year. BCE 1 and CE 1 are neighbours. */
const Atlas=(()=>{
 // 公元前 3000 年在 0，公元前 1 年在 2999，公元 1 年在 3000，公元 2026 年在 5025。
 const T=5025, clamp=(n,a,b)=>Math.max(a,Math.min(b,n)), toT=y=>y<0?3000+y:2999+y, toY=t=>Math.round(t)-3000+(Math.round(t)>=3000?1:0)
 const MAX_ZOOM=6
 // Scroll distance and year are inverses. Keep the width bounded even on portrait phones.
 // 原生滚动距离为正，画布移动量 dy 为负。达到最大倍率时 freedom 归零，禁止横向漂移。
 function frame(w,h,z,dx=0,dy=0){
  const mobile=w<740,top=h<390?74:mobile?104:118,end=h<390?42:86
  const minZoom=clamp((h-top-end)/(T*1.5),.015,1)
  z=clamp(z,minZoom,MAX_ZOOM)
  const px=1.5*z,limit=Math.max(0,top+T*px+end-h)
  const scroll=clamp(-dy,0,limit)
  const b=Math.min(w*.34,305)*clamp(.93+.07*z,.93,1.14)
  const wave=Math.min(w*.034,46)
  const freedom=Math.min(82,w*.08)*clamp(MAX_ZOOM-z,0,1)
  dx=clamp(dx,-freedom,freedom)
  const origin=top-scroll,at=y=>clamp((y-origin)/px,0,T)
  return {w,h,mobile,z,b,dx,dy:-scroll,scroll,limit,top,origin,cx:w/2+dx,wave,px,minZoom,
    lo:at(0),hi:at(h),mid:at(h/2+22)}
 }
 // 这里的 lens 是指定同屏年数的视口，与 panorama.js 的望远镜独立。count 包括首尾年份。
 function lens(w,h,mid,count){
  count=clamp(count,1,T+1)
  const span=count-1,lo=clamp(mid-span/2,0,T-span),hi=lo+span
  const top=h<400?Math.min(110,h*.40):137,end=h<400?28:88
  const px=Math.max(1,h-top-end)/count,z=1.26+Math.log2((T+1)/count)*.54
  const m=frame(w,h,z),scroll=lo*px
  return {...m,lens:true,lo,hi,count,px,mid:(lo+hi)/2,scroll,limit:(T+1-count)*px,origin:top+.5*px-scroll,top}
 }
 // 纵坐标只由时间决定；横坐标的轻微弯曲不改变先后顺序。
 function point(m,t){
  const x=m.cx+m.wave*(.74*Math.sin(t*.0056-.47)+.26*Math.sin(t*.0104+.5))
  return {x,y:m.origin+t*m.px,nx:-1,ny:0}
 }
 function nearest(m,x,y){
  const t=clamp((y-m.origin)/m.px,0,T),p=point(m,t)
  return {t,dist:Math.hypot(x-p.x,y-p.y)}
 }
 const smooth=(a,b,n)=>{const f=clamp((n-a)/(b-a),0,1);return f*f*(3-2*f)}
 const mix=(a,b,f)=>a+(b-a)*f
 function band(m,t,k,p=point(m,t)){
  const q=.27*(1-.73*smooth(1,3.5,m.z))*Math.min(1,m.w/750)
  const a=t*.0085
  // Reserve two outer lanes only around an actual regional interval.
  const overlay=(a,b)=>smooth(a-38,a,t)*(1-smooth(b,b+38,t))
  const crowded=Math.max(overlay(toT(762),toT(1258)),overlay(toT(1776),T))
  const delta=mix(.265,.216,crowded)
  const extra=k>=4,center=extra?(k%2?-1:1)*.54:(1.5-k)*delta
  const mid=center+q*(extra?.35:1)*(.05*Math.cos(a*1.22+k*2)+.046*Math.sin(a*.68+k*.58))
  const width=(mix(.149,.121,crowded)+q*(extra?.4:1)*(.019*Math.sin(a*1.83+k*2)+.012*Math.cos(a*.83+k)))*m.b
  const offset=mid*m.b
  return {mid:offset,width,x:p.x+p.nx*offset,y:p.y+p.ny*offset}
 }
 function segments(m){
  const lo=m.lens?m.lo-.5:Math.max(0,(-m.origin-6)/m.px)
  const hi=m.lens?m.hi+.5:Math.min(T,(m.h+6-m.origin)/m.px)
  return hi>lo?[[lo,hi,Math.max(8,Math.ceil((hi-lo)*m.px/4),(hi-lo)/12|0)]]:[]
 }
 const rect=(x,y,w,h)=>({x:x-w/2,y:y-h/2,w,h})
 const overlap=(a,b,g=0)=>a.x<b.x+b.w+g&&a.x+a.w+g>b.x&&a.y<b.y+b.h+g&&a.y+a.h+g>b.y
 function ticks(m){
  const step=[1,2,5,10,20,25,50,100,200,250,500,1000,1500,2000,5000].find(n=>n*m.px>=96)||5000
  const out=[]
  const mark=t=>{
   const p=point(m,t)
   if(p.y<10||p.y>m.h-11||out.some(v=>Math.abs(v.y-p.y)<45))return
   out.push({...p,t,year:toY(t)})
  }
  if(m.lens){mark(Math.round(m.lo));mark(Math.round(m.hi))}
  else{mark(0);mark(T)}
  for(let t=Math.ceil(m.lo);t<=m.hi;t++){
   const y=toY(t)
   if(y===1||y%step===0)mark(t)
  }
  return out
 }
 // A record always has an anchor. Label prominence is continuous, with
 // a stagger within each priority so neighbouring annotations grow separately.
 function weight(e,z,filtered){
   const offset=e.order/163,first=e.priority===1
   const start=(first||filtered) ? .64+offset*.12 : e.priority===2 ? .96+offset*.57 : 1.28+offset*1.05
   return smooth(start,start+((first||filtered) ? .26 : e.priority===2 ? .46 : .68),z)
 }
 // 为可见事件尝试候选位置，同时避开已占用的矩形。没放下的文字仍可通过望远镜查看。
 function arrange(m,events,blocked,measure,chosen,locks=null){
  const {w,h,z,mobile,b}=m,balls=[],dots=[],groups=[],seen=new Set()
  const level=smooth(.72,1.75,z)
  const height=w<650?50+18*level:mix(37,54,level)
  const candidates=[]
  for(let e of events){
   const exposure=m.lens?smooth(-1,0,Math.min(e.t-m.lo,m.hi-e.t)):1
   if(!exposure)continue
   const p=point(m,e.t),g=band(m,e.t,e.k,p)
   // The dot track runs along the inner side of its own era, at the exact year.
   const shift=Math.sign(g.mid)*Math.min(m.b*.077,g.width*.66)
   g.x-=p.nx*shift;g.y-=p.ny*shift
   if(g.x< -85||g.y< -85||g.x>w+85||g.y>h+85)continue
   const emphasis=(e.id===chosen||locks?.has(e.id))?1:weight(e,z+(m.lens?.6:.48),events.length<170)
   const seed=weight(e,z+(m.lens?.83:.43),events.length<170)*(m.lens?1:smooth(.82,mobile?1.36:1.27,z))
   const dot={e,p,g,emphasis,seed,exposure,side:g.x>p.x?1:-1}
   dots.push(dot)
   if(emphasis>.002&&g.x>=-7&&g.x<=w+7&&g.y>=-10&&g.y<=h+8)candidates.push(dot)
  }
  candidates.sort((a,b)=>(b.e.id===chosen)-(a.e.id===chosen)||a.e.rank-b.e.rank||a.e.order-b.e.order)
  const avoid=blocked.slice()
  function safe(box,gap){
   return box.x>=7&&box.x+box.w<w-7&&box.y>=7&&box.y+box.h<h-6&&!avoid.some(r=>overlap(r,box,gap))
  }

  // Place rearranged cards first. Offsets refer to the physical year marker,
  // never to the viewport. Project onto nearby obstacle boundaries on resize.
  if(locks?.size){
    const byPin=new Map(candidates.filter(c=>locks.has(c.e.id)).map(c=>[c.e.id,c]))
    for(const [id,lock] of [...locks].reverse()){
      const c=byPin.get(id)
      if(!c)continue
      const {e,g}=c,width=measure(e),gap=mobile?5:8
      const x0=g.x+lock.dx,y0=g.y+lock.dy
      const X=x=>clamp(x,width*.5+9,w-width*.5-9)
      const Y=y=>clamp(y,height*.5+9,h-height*.5-9)
      let best=null,score=Infinity
      function offer(x,y){
        x=X(x);y=Y(y)
        const dist=(x-x0)**2+(y-y0)**2
        if(dist>=score)return
        const box=rect(x,y,width,height)
        if(!safe(box,gap)||Math.abs(x-g.x)<width*.5+5&&Math.abs(y-g.y)<height*.5+10)return
        score=dist;best={...c,x,y,box,s:x<g.x?-1:1,level,locked:true}
      }
      offer(x0,y0)
      if(!best){
        offer(x0,g.y-height/2-11);offer(x0,g.y+height/2+11)
        offer(g.x-width/2-6,y0);offer(g.x+width/2+6,y0)
        for(const b of avoid){
          const u=b.x-gap-width*.5-1,v=b.x+b.w+gap+width*.5+1
          const t=b.y-gap-height*.5-1,r=b.y+b.h+gap+height*.5+1
          offer(u,y0);offer(v,y0);offer(x0,t);offer(x0,r)
          if(!best){offer(u,t);offer(v,t);offer(u,r);offer(v,r)}
        }
      }
      if(best){
        balls.push(best);avoid.push(best.box);seen.add(id)
      }
    }
  }
  for(let c of candidates){
   if(seen.has(c.e.id))continue
   const {e,p,g,side}=c
   const width=measure(e),dy=height+8
   if(e.id!==chosen&&balls.some(a=>Math.abs(a.g.y-g.y)<mix(21,5,smooth(.6,3,z))&&a.side===side))continue
   let placed=false
   for(const sign of [side,-side]){
    const base=p.x+sign*(b*(e.k>=4?.70:.59)+width/2+8)
    for(const off of [0,-.5,.5,-1,1,-1.5,1.5,-2,2]){
     const y=g.y+off*dy
     const x=clamp(base,width/2+9,w-width/2-9)
     const box=rect(x,y,width,height)
     if(!safe(box,mobile?5:8)||Math.abs(x-g.x)<width/2+3)continue
     if(balls.some(a=>a.s===sign&&(a.g.y-g.y)*(a.y-y)<0))continue
     balls.push({...c,x,y,s:sign,box,level})
     avoid.push(box);seen.add(e.id);placed=true;break
    }
    if(placed)break
   }
  }
  // Even on a short display the selected record has priority over descriptive labels.
  const focus=candidates.find(c=>c.e.id===chosen)
  if(focus&&!seen.has(chosen)){
   const width=measure(focus.e)
   for(const y of [h-height*.5-8,height*.5+8, h-height*.5-30, height*.5+66]){
    const x=clamp(focus.g.x,width*.5+9,w-width*.5-9),box=rect(x,y,width,height)
    if(blocked.some(a=>overlap(a,box,3)))continue
    for(let j=balls.length-1;j>=0;j--)if(overlap(balls[j].box,box,5)){seen.delete(balls[j].e.id);balls.splice(j,1)}
    balls.push({...focus,x,y,box,level,s:x>focus.g.x?1:-1})
    seen.add(chosen);avoid.push(box);break
   }
  }
  return {balls,dots,groups}
 }
 return {MAX_ZOOM,smooth,mix,lens,weight,T,clamp,toT,toY,frame,point,nearest,band,segments,ticks,arrange,overlap,rect}
})()
if(typeof module!=='undefined')module.exports=Atlas
