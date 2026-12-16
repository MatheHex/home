// 一条从左上到右下的连续时间线。调用前须有可用视口（w > 0 且 h > top）。
const FoldRoute=(w,h,top)=>{
 const pi=Math.PI,ry=(h-top)/6,ys=[1,3,5].map(i=>top+i*ry)
 const narrow=Math.max(0,Math.min(1,(980-w)/500))
 const left=w*(.108+.035*narrow),right=w-left,width=right-left
 const radius=Math.min(w*.105,left*.68,ry*1.16)
 const amp=Math.min(16,ry*.14,width*.026),phase=[-.42,.8,-.85]
 // 五段依次为直行、向右折返、反向直行、向左折返、直行。
 // 返回位置与切向量。波形在两端的斜率为零，恰好接上椭圆的水平切线。
 function trace(j,t){
  const a=pi*t,s=Math.sin(a)
  if(j===1||j===3){
   const d=j===1?1:-1,k=(j-1)/2
   return [(d>0?right:left)+d*radius*s,ys[k]+ry*(1-Math.cos(a)),
           d*radius*Math.cos(a),ry*s]
  }
  const k=j/2,d=k===1?-1:1,p=phase[k]
  return [(d>0?left:right)+d*width*t,ys[k]+amp*s*s*Math.sin(2*a+p),
          d*width,2*pi*amp*s*Math.sin(3*a+p)]
 }

 // 一次采样建立弧长表。窄屏转弯更细长，按弧长而非角度分配时间，避免两端挤点。
 const n=256,dist=[0]
 let prev=trace(0,0)
 for(let j=0;j<5;j++)for(let i=1;i<=n;i++){
  const p=trace(j,i/n)
  dist.push(dist.at(-1)+Math.hypot(p[0]-prev[0],p[1]-prev[1]))
  prev=p
 }
 const total=dist.at(-1)
 const spans=[0,2,4].map(j=>[dist[j*n]/total,dist[(j+1)*n]/total])
 const split=[0,1].map(i=>(spans[i][1]+spans[i+1][0])/2)
 const rowAt=u=>u<split[0]?0:u<split[1]?1:2

 // u 为全程比例，off 为垂直于行进方向的像素偏移，正值在第一行向下。
 function point(u,off=0){
  const target=Math.max(0,Math.min(1,u))*total
  let lo=0,hi=dist.length-1
  while(hi-lo>1){
   const mid=(lo+hi)>>1
   if(dist[mid]<target)lo=mid
   else hi=mid
  }
  const t=(lo%n+(target-dist[lo])/(dist[hi]-dist[lo]))/n
  const [x,y,dx,dy]=trace(Math.floor(lo/n),t)
  const offset=off/Math.hypot(dx,dy)
  return [x-dy*offset,y+dx*offset]
 }
 return {point,rowAt,spans,left,right,ys,radius}
}
