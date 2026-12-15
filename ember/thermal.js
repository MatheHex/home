// Classroom transmission experiment. Units: °C, seconds, mm and SI material properties.
// Data references and assumptions are displayed in the lab's "数据依据" dialog.
window.Thermal = (() => {
 'use strict';
 const low=25,high=200,dt=.05,dx=2,band=[90,110];
 const materials=[
  {name:'高纯铁',carbon:null,rho:7874,
   // Ho, Powell, Liley, Table 78, K converted to °C, W/(cm K) to W/(m K)
   knots:[273.2,298.2,300,323.2,350,373.2,400,473.2].map(k=>k-273.15),
   conductivity:[83.5,80.4,80.2,77.4,74.4,72.0,69.5,63.4]},
  ...[[.1,59.5,57.6,53.4],[.2,51.3,50.8,48.3],[.4,48.0,47.2,46.5],
      [.5,45.2,44.7,42.6],[.6,49.2,46.4,43.8]].map(([carbon,...conductivity])=>
   ({name:'碳钢 · '+carbon.toFixed(1)+'% C',carbon,rho:7850,knots:[0,100,200],conductivity}))
 ];
 function kAt(mat,t){
  const x=mat.knots,v=mat.conductivity;
  if(t<x[0]||t>x.at(-1))throw RangeError('温度超出数据范围');
  let i=1;while(t>x[i])i++;
  return v[i-1]+(v[i]-v[i-1])*(t-x[i-1])/(x[i]-x[i-1])
 }
 function cpAt(mat,t){
  if(mat.carbon!==null)return 425+.773*t-.00169*t*t+.00000222*t*t*t;
  const z=(t+273.15)/1000;
  return (18.42868+24.64301*z-8.913720*z*z+9.664706*z*z*z-.012643/(z*z))/.055845
 }
 class Sample{
  constructor(index){
   this.mat=materials[index];this.temps=new Float64Array(21).fill(low);
   this.next=this.temps.slice();this.arrival=null
  }
  get core(){return this.temps[10]}
  get k(){return kAt(this.mat,this.core)}
  get capacity(){return cpAt(this.mat,this.core)}
  get alpha(){return this.k*1e6/(this.mat.rho*this.capacity)}
  // 1-D variable-conductivity heat equation. Fixed temperature on left,
  // insulated right face (half control volume), symmetric face conductances.
  step(boundary){
   const a=this.temps,b=this.next,mat=this.mat;
   a[0]=b[0]=boundary;
   const scale=1e6*dt/(dx*dx*mat.rho);
   let left=kAt(mat,(a[0]+a[1])*.5);
   for(let i=1;i<=20;i++){
    const t=a[i],right=i<20?kAt(mat,(t+a[i+1])*.5):0;
    const flow=left*(a[i-1]-t)+(i<20?right*(a[i+1]-t):left*(a[i-1]-t));
    b[i]=t+scale*flow/cpAt(mat,t);
    left=right
   }
   this.next=a;this.temps=b
  }
 }
 const reading=t=>Math.round(t*10)/10;
 const inBand=t=>reading(t)>=band[0]&&reading(t)<=band[1];
 class Experiment{
  constructor(i=1,j=5){
   this.samples=[new Sample(i),new Sample(j)];
   this.ticks=0;this.history=[];this.streak=0;this.enter=null;this.success=null;this.record()
  }
  get time(){return this.ticks*dt}
  record(){
   this.history.push([this.time,...this.samples.map(s=>s.core)]);
   if(this.history.length>602)this.history.shift()
  }
  step(source){
   this.ticks++;
   for(const sample of this.samples){
    sample.step(source);
    if(sample.arrival===null&&reading(sample.core)>=100)sample.arrival=this.time
   }
   if(this.success===null){
    if(this.samples.every(s=>inBand(s.core)))this.enter??=this.ticks;else this.enter=null;
    this.streak=this.enter===null?0:this.ticks-this.enter;
    if(this.streak>=100)this.success=this.time
   }
   if(this.ticks%4===0)this.record()
  }
 }
 return {materials,kAt,cpAt,low,high,dt,band,Experiment,inBand,reading}
})();
