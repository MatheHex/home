// Fantasy material indices only. Nothing here uses the separate lab's units,
// composition data or timings. A cycle lives in the same save as its mesh.
window.EmberHeat=(()=>{
 'use strict';
 const round=x=>Math.round(x*10)/10,clip=(x,b=100)=>Math.max(0,Math.min(b,x));
 const sides=m=>m.face?[m.reverse,m]:[m,m.reverse];
 const outside=(t,lo,hi)=>Math.max(lo-round(t),round(t)-hi,0);
 const duration=192;
 function survey(m,temper=false){
  const {low,high,tl,th,goal}=EmberOres[m.ore].bath,lo=temper?tl:low,hi=temper?th:high;
  let count=0,total=0,tough=101,cold=0,hot=0,peak=0,stMin=101,stMax=-1,coreMin=101,coreMax=-1;
  let problem=null,weak=null;
  const {n}=m;
  for(const [f,row] of sides(m).entries()){
   for(let i=0;i<n;i++){
    const t=row.temp[i],core=m.core[i],v=Prism.value(row,3,i);
    total+=t;peak=Math.max(peak,row.base[i]);
    stMin=Math.min(stMin,t);stMax=Math.max(stMax,t);coreMin=Math.min(coreMin,core);coreMax=Math.max(coreMax,core);
    if(v<tough){tough=v;weak={i,f}}
    const a=outside(t,lo,hi),b=outside(core,lo,hi);
    if(!a&&!b){count++;continue}
    const isCore=b>a,val=isCore?core:t,delta=Math.max(a,b);
    if(val<lo)cold++;else hot++;
    if(!problem||problem.delta<delta)problem={i,f,isCore,val:round(val),cold:val<lo,delta}
   }
  }
  return {lo,hi,goal,coverage:round(100*count/(2*n)),count,cold,hot,problem,weak,
   toughMin:round(tough),peak:round(peak),surface:round(total/(2*n)),stMin:round(stMin),stMax:round(stMax),
   coreMin:round(coreMin),coreMax:round(coreMax)}
 }
 const quenchSpan=duration/60;
 const zeros=n=>Array(n).fill(0);
 class Cycle{
  constructor(model,restore){
   this.m=model;const m=this.m;
   this.rows=sides(m);this.heights=m.geometry.cells.map(cell=>cell.height);
   const r=EmberOres[m.ore].bath;
   this.config=r;
   const entry=survey(m);
   this.s=restore||{phase:'inspect',tick:0,power:50,ore:m.ore,entry,cooled:null,exposure:zeros(2*m.n),excess:zeros(2*m.n),
    mismatch:this.rows.flatMap(row=>Array.from(row.temp,(t,i)=>Math.max(outside(t,r.low,r.high),outside(m.core[i],r.low,r.high)))),
    dwell:0,history:[]};
   if(this.s.phase==='inspect')this.sample();
  }
  get phase(){return this.s.phase}
  get live(){return this.phase==='quench'||this.phase==='temper'}
  get progress(){return this.phase==='quench'?this.s.tick/duration:this.phase==='temper'?clip(this.s.tick/240,1):1}
  sample(){
   const s=this.s,m=this.m;
   const a=survey(m,true);
   s.history.push({time:s.dwell/60,surface:a.surface,core:m.core.reduce((sum,v)=>sum+v,0)/m.n,tough:a.toughMin,peak:a.peak});
   if(s.history.length>180)s.history.splice(12,1)
  }
  start(){
   const m=this.m,s=this.s;
   if(s.phase!=='inspect')return;
   m.inFire=m.jet=m.auto=m.shifting=false;m.cam=1;m.changedAt=m.time;
   s.phase='quench';s.tick=0;
   for(const row of this.rows){
    row.pulse.fill(0);row.drift.fill(0);row.stress.set(row.base)
   }
   m.note({kind:'入水',detail:'温区覆盖 '+s.entry.coverage+'% · 最低韧性 '+s.entry.toughMin});
  }
  temper(){
   if(this.phase!=='cooled'&&this.phase!=='finish')return;
   this.s.phase='temper';this.s.tick=0
  }
  stop(){
   if(this.phase!=='temper')return;
   this.s.phase='finish';this.sample();
   const status=survey(this.m,true);
   this.m.record();this.m.note({kind:'回火',detail:'温区覆盖 '+status.coverage+'% · 最低韧性 '+status.toughMin})
  }
  // Fixed clock. The skin responds first, then heat moves in either direction
  // between the two faces and the common core, including during the bath.
  step(){
   if(!this.live)return;
   const {m,s,rows,heights,config}=this,{tl,th}=config;
   const quench=s.phase==='quench',dt=1/60,n=m.n;
   const bath=quench?7:6+s.power*.86;
   const wet=quench?clip(s.tick/24,1):1;
   for(let f=0;f<2;f++){
    const row=rows[f];
    for(let i=0;i<n;i++){
     const k=f*n+i,h=heights[i],t=row.temp[i],inner=m.core[i];
     const neighbors=row.temp[Math.max(0,i-1)]+row.temp[Math.min(n-1,i+1)]-2*t;
     const rate=quench?(1.52+.19*row.rune[i])*wet:.72+.11*row.rune[i];
     const change=((bath-t)*rate+.34*(inner-t))/h+2.2*neighbors;
     row.nt[i]=clip(t+dt*change);
     const miss=clip(s.mismatch[k]/22,1);
     const offset=Math.abs(inner-t);
     if(quench){
      const tension=(.042*offset+.025*Math.abs(t-rows[1-f].temp[i])+.30*Math.max(0,h-1)+.96*miss)*wet;
      const loss=(3.6+1.8*miss+offset*.085+Math.max(0,.84-h)*4)*wet;
      row.base[i]=clip(row.base[i]+dt*tension);
      row.brittle[i]=clip(row.brittle[i]+dt*loss);
     }else{
      const delta=Math.max(outside(t,tl,th),outside(inner,tl,th));
      const effective=clip(1-delta/9,1);
      const old=s.exposure[k],next=clip(old+effective*dt*.53,1),gain=next-old;
      s.exposure[k]=next;
      const extra=clip((t-th)/24,1)*dt;
      s.excess[k]+=extra;
      row.brittle[i]=clip(row.brittle[i]-gain*(27-15*miss)+extra*5.1);
      row.base[i]=clip(row.base[i]-gain*Math.min(3.7,row.base[i]*.71)+extra*1.2);
     }
     row.stress[i]=row.base[i]
    }
   }
   for(let i=0;i<n;i++){
    const h=heights[i],avg=(rows[0].nt[i]+rows[1].nt[i])*.5;
    m.core[i]=clip(m.core[i]+dt*(avg-m.core[i])*.83/(h*h))
   }
   for(const row of rows)[row.temp,row.nt]=[row.nt,row.temp];
   m.time+=dt;s.tick++;s.dwell++;
   if(s.dwell%12===0)this.sample();
   if(m.time>=m.nextSample){m.record();m.nextSample+=m.period}
   if(quench&&s.tick>=duration){
    s.phase='cooled';s.cooled=survey(m,true);
    m.note({kind:'淬火',detail:'入水覆盖 '+s.entry.coverage+'% · 最低韧性 '+s.entry.toughMin+' → '+s.cooled.toughMin});
    m.record()
   }
  }
  result(){
   const {m,s,config}=this,a=survey(m,true);
   const at=s.entry.coverage<95?s.entry.problem:a.coverage<95?a.problem:a.weak;
   return EmberJourney.heatGrade({...config,ore:s.ore,coverage:s.entry.coverage,temperCoverage:a.coverage,
    beforeMin:s.entry.toughMin,quenchedMin:s.cooled?.toughMin??a.toughMin,toughMin:a.toughMin,
    issueX:at.i/(m.n-1),issueFace:at.f,issueCore:!!at.isCore,
    weakX:a.weak.i/(m.n-1),weakFace:a.weak.f,
    beforePeak:s.entry.peak,quenchedPeak:s.cooled?.peak??a.peak,afterPeak:a.peak,
    beforeSkin:[s.entry.stMin,s.entry.stMax],beforeCore:[s.entry.coreMin,s.entry.coreMax],
    afterSkin:[a.stMin,a.stMax],afterCore:[a.coreMin,a.coreMax]})
  }
 }
 return {survey,Cycle,quenchSpan};
})();
