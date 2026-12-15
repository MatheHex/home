/* One monotone coordinate per historical year. BCE 1 and CE 1 are neighbours. */
const Atlas=(()=>{
 const T=5025, clamp=(n,a,b)=>Math.max(a,Math.min(b,n)), toT=y=>y<0?3000+y:2999+y, toY=t=>Math.round(t)-3000+(Math.round(t)>=3000?1:0)
 // The horizontal axis is linear in years. The whole ribbon shares a gentle
 // vertical drift, so dates in different lanes always align at the same x.
 function frame(w,h,z,dx=0,dy=0){
  const mobile=w<740,top=h<430?46:mobile?60:65,half=w/2
  const sx=Math.min(w*.06,51),X=(half-sx)*z
  const R=Math.max(60,(h-top-8)*.50),b=clamp(R*.55,52,Math.min(195,w*.33+Math.max(0,z-1)*48))*Math.min(1.2,z**.52)
  const cx=half+dx,cy=(h+top-8)*.5+dy
  const wave=Math.min(w*.033,35,R*.14)*Math.min(1,z)
  return {w,h,top,mobile,z,R,b,X,cx,cy,dx,dy,half,sx,wave,px:2*X/T}
 }
 // Explicit intervals use cell centres, including adjacent BCE 1 and CE 1.
 function lens(w,h,mid,count,dy=0){
  count=clamp(count,1,T+1)
  const span=count-1,lo=clamp(mid-span/2,0,T-span),hi=lo+span
  const pad=Math.min(55,w*.095),px=(w-2*pad)/count
  const z=1.26+Math.log2((T+1)/count)*.54
  const m=frame(w,h,z,0,dy)
  return {...m,readout:(1-smooth(3,15,count))*smooth(500,658,h),lens:true,lo,hi,count,px,mid:(lo+hi)/2,cy:h*.5+(w<760?36:23)+dy,b:clamp((h-105)*.33,45,190),R:Math.max(68,(h-66)*.48),X:count*px/2}
 }
 function edgeTicks(m){
   const out=[],step=[1,2,5,10,20,25,50,100,200,250,500,1000,2000,5000].find(v=>v*m.px>=(m.mobile?79:111))||5000
   const start=Math.round(m.lo),end=Math.round(m.hi)
   for(let t of [start,end,...Array.from({length:Math.ceil(m.count)},(_,i)=>i+start)]){
    const year=toY(t),p=point(m,t)
    if(t>end||t!==start&&t!==end&&year%step!==0||out.some(a=>Math.abs(a.x-p.x)<(m.mobile?71:93)))continue
    out.push({...p,t,year})
   }
   return out
 }


 function point(m,t){
  const x=m.lens?m.half+(t-m.mid)*m.px:m.cx+(t-T/2)*m.px
  const f=t/T,dy=m.wave*(.8*Math.sin(3*Math.PI*f-.32)+.2*Math.sin(5*Math.PI*f+.4))
  return {x,y:m.cy+dy,nx:0,ny:-1}
 }
 function nearest(m,x,y){
  const t=clamp(m.lens?m.mid+(x-m.half)/m.px:T/2+(x-m.cx)/m.px,0,T)
  const p=point(m,t)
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
   if(m.lens)return [[m.lo-.5,m.hi+.5,Math.max(30,Math.round(m.w/5))]]
   if(Math.abs(m.cy-m.h/2)>m.h/2+m.b+m.wave)return []
   const lo=Math.max(0,T/2-(m.cx+6)/m.px),hi=Math.min(T,T/2+(m.w+6-m.cx)/m.px)
   return hi>lo?[[lo,hi,Math.max(5,Math.ceil((hi-lo)*m.px/4))]]:[]
 }
 const rect=(x,y,w,h)=>({x:x-w/2,y:y-h/2,w,h})
 const overlap=(a,b,g=0)=>a.x<b.x+b.w+g&&a.x+a.w+g>b.x&&a.y<b.y+b.h+g&&a.y+a.h+g>b.y
 function ticks(m){
  if(m.lens)return edgeTicks(m)
  const {z,w,px}=m,r=[]
  let step=[1,2,5,10,20,25,50,100,200,250,500,1000,1500].find(v=>px*v>(w<700?100:128))||1500
  if(z<=.66)return r
  if(z<1.2)step=Math.max(500,step)
  for(let y=-3000;y<=2026;y++){
   if(y===0)continue
   let t=toT(y)
   if(y!==2026&&y!==-3000&&(y===1?step===1:y%step!==0))continue
   const p=point(m,t)
   if(p.x< -60||p.x>w+60||p.y<-50||p.y>m.h+30)continue
   if(y!==2026&&px*(2026-y)<(m.mobile?72:102))continue
   if(y!==1&&Math.abs(y)<step)continue
   if(r.some(a=>Math.abs(a.x-p.x)<76&&Math.abs(a.y-p.y)<38))continue
   r.push({...p,t,year:y})
  }
  return r
 }
 // A record always has an anchor. Label prominence is continuous, with
 // a stagger within each priority so neighbouring annotations grow separately.
 function weight(e,z,filtered){
   const offset=e.order/163,first=e.priority===1
   const start=(first||filtered) ? .64+offset*.12 : e.priority===2 ? .96+offset*.57 : 1.28+offset*1.05
   return smooth(start,start+((first||filtered) ? .26 : e.priority===2 ? .46 : .68),z)
 }
 function arrange(m,events,blocked,measure,chosen,locks=null){
  const {w,h,z,mobile,b}=m,balls=[],dots=[],groups=[],seen=new Set()
  const compact=mobile&&h>340
  const level=h<340?0:smooth(1.25,2.32,z)
  const height=mix(h<340||compact?31:36,51,level)+62*(m.readout||0)
  const radius=Math.min(Math.max(45,h/2-height/2-9),b*.72+height*.5+12+(!m.lens&&mobile?Math.max(0,h*.05-13):0))
  const layers=Math.max(1,Math.ceil((h/2+Math.abs(m.cy-h/2)+m.wave)/(height+8)))
  const candidates=[]
  for(let e of events){
   const exposure=m.lens?smooth(-1,0,Math.min(e.t-m.lo,m.hi-e.t)):1
   if(!exposure)continue
   const p=point(m,e.t),g=band(m,e.t,e.k,p)
   // The dot track runs along the inner side of its own era, at the exact year.
   const shift=Math.sign(g.mid)*Math.min(m.b*.077,g.width*.66)
   g.x-=p.nx*shift;g.y-=p.ny*shift
   if(g.x< -85||g.y< -85||g.x>w+85||g.y>h+85)continue
   const emphasis=(e.id===chosen||locks?.has(e.id))?1:weight(e,z+(m.lens?.38:0),events.length<170)
   const seed=weight(e,z+(m.lens?.83:.43),events.length<170)*(m.lens?1:smooth(.82,mobile?1.36:1.27,z))
   const dot={e,p,g,emphasis,seed,exposure,side:g.y>p.y?1:-1}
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
        score=dist;best={...c,x,y,box,s:y<g.y?-1:1,level,locked:true}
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
   let placed=false
   const dense=m.lens?Math.min(32,6+m.count*.055):mix(Math.min(78,w*.083),24,smooth(1,3,z))
   if(balls.some(a=>Math.abs(a.g.x-g.x)<dense&&Math.abs(a.g.y-g.y)<100)&&e.id!==chosen)continue
   for(let l=0;l<layers&&!placed;l++){
    for(let s of [side,-side]){
      let y=p.y+s*(radius+l*dy)
      if(y<height*.5+8||y>h-height*.5-6)continue
      const offsets=[0,-.24,.24,-.47,.47,-.72,.72]
      for(let f of offsets){
       const x=clamp(g.x+f*width,width/2+9,w-width/2-9)
       const box=rect(x,y,width,height)
       if(!safe(box,mobile?5:8))continue
       if(Math.abs(x-g.x)>width*.84)continue
       if(balls.some(a=>a.s===s&&(a.g.x-g.x)*(a.x-x)<0))continue
       balls.push({...c,x,y,s,box,level})
       avoid.push(box);seen.add(e.id);placed=true;break
      }
      if(placed)break
    }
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
    balls.push({...focus,x,y,box,level,s:y>focus.g.y?1:-1})
    seen.add(chosen);avoid.push(box);break
   }
  }
  return {balls,dots,groups}
 }
 return {smooth,mix,lens,weight,T,clamp,toT,toY,frame,point,nearest,band,segments,ticks,arrange,overlap,rect}
})()
if(typeof module!=='undefined')module.exports=Atlas
