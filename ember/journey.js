// Only fictional collectible scores. The separate experiment is never consulted.
(() => {
'use strict';
const id=()=>Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,9);
const positions=[.13,.315,.5,.685,.87];
const legacyKey='ember.playthrough.1',priorKey='ember.playthrough.14',saveKey='ember.playthrough.15',shelfKey='ember.collection.1';
const grade=[
 [100,'神剑','#ff778d',50000],[95,'传说','#ffab56',10000],[85,'史诗','#c795ff',3000],
 [75,'精良','#6cbfff',800],[60,'优良','#72deb2',200],[40,'普通','#e1e7f4',50],[0,'废品','#a6a9b4',5]
];
const face=f=>f?'背面':'正面',names=['星芒','潮汐','日轮','山岚','月影'];
const weights=['小锤','大锤','液压锤'];
const safeRead=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const clone=obj=>JSON.parse(JSON.stringify(obj));
// Read both physical faces. Transient on-screen pulses don't enter the award.
function inspect(m){
 let sum=0,peak=-1,peakFace=0,peakX=0,cracked=false,maxThickness=0,thickX=0;
 let minThickness=Infinity,thinX=0,inRange=0;
 const cells=m.geometry.cells;
 for(let i=0;i<m.n;i++){
  const t=Math.round(1000*cells[i].height)/10;
  if(t>=80&&t<=105)inRange++;
  if(cells[i].height<minThickness){minThickness=cells[i].height;thinX=i/(m.n-1)}
  if(cells[i].height>maxThickness){maxThickness=cells[i].height;thickX=i/(m.n-1)}
  for(const side of [m,m.reverse]){
   const value=side.base[i];sum+=value;
   if(value>peak){peak=value;peakFace=side===m?m.face:1-m.face;peakX=i/(m.n-1)}
   if(side.cracks[i]>=.14)cracked=true
  }
 }
 // Snap once at the display precision before comparing any cutoffs.
 const tenth=v=>Math.round(v*10)/10;
 return {mean:tenth(sum/(m.n*2)),peak:tenth(peak),peakFace,peakX,cracked,
   fused:m.fused,thinX,minThickness:tenth(minThickness*100),thicknessCoverage:tenth(100*inRange/m.n),maxThickness:tenth(maxThickness*100),thickX}
}
// Heat gates are based on the weakest result, independently of the rounded score.
function heatGrade(h={}){
 const {coverage=0,temperCoverage=0,toughMin=0,goal=65}=h;
 const pct=(v,target)=>Math.min(1,Math.max(0,v/target));
 const reason=coverage<95?'入水温区覆盖不足':temperCoverage<95?'回火温区覆盖不足':toughMin<goal?'最低韧性未达标':'';
 const points=40*pct(coverage,95)+30*pct(temperCoverage,95)+30*pct(toughMin,goal);
 return {...h,coverage,temperCoverage,toughMin,goal,score:Math.min(reason?99:100,Math.round(points)),passed:!reason,reason}
}
function workScore(paired,stats,heat,practice=false){
 const {mean,peak,fused,cracked,maxThickness,minThickness=100}=stats;
 const markScore=paired*20;
 const treatment=practice||!heat?null:heatGrade(heat),heatScore=treatment?.score||0;
 const releaseScore=Math.max(0,100-Math.ceil(1.38*Math.max(0,mean-7)+.79*Math.max(0,peak-12)));
 const formScore=fused?Math.max(0,100-Math.ceil(Math.max(0,maxThickness-105)*.84+Math.max(0,80-minThickness)*4)):0;
 const raw=Math.round(.5*releaseScore+.2*formScore+.1*markScore+.2*heatScore);
 let cap=100,why='';
 if(!fused){cap=59;why='尚未对折融合'}
 else if(practice||!treatment){cap=80;why='未完成热处理'}
 else if(cracked){cap=84;why='剑坯出现裂纹'}
 else if(minThickness<80){cap=84;why='最薄处低于 80%'}
 else if(maxThickness>105){cap=84;why='最厚处超过 105%'}
 else if(peak>12||mean>7){cap=94;why=peak>12?'残余峰值超过 12':'平均残余应力超过 7'}
 else if(!treatment.passed){cap=94;why=treatment.reason}
 else if(paired<5){cap=99;why='双面印记未集齐'}
 const score=Math.min(cap,raw);
 const [,tier,color,coins]=grade.find(g=>g[0]<=score);
 return {...stats,releaseScore,formScore,markScore,heatScore,heat:treatment,score,tier,color,coins,
   limitReason:why?why+'，最高 '+cap+' 分':''}
}
class Journey{
 constructor(data){
  this.data=data||{id:id(),marks:[Array(5).fill(false),Array(5).fill(false)],flips:0,fold:null,process:null,events:[],result:null}
 }
 get paired(){return this.data.marks[0].filter((v,i)=>v&&this.data.marks[1][i]).length}
 get mask(){return this.data.marks.flat().reduce((acc,lit,i)=>acc+(lit?1<<i:0),0)}
 get layers(){return this.data.fold?.folds.length||0}
 get done(){return !!this.data.result}
 log(m,kind,detail,extra={}){
  const d=this.data;
  const event={kind,detail,t:+m.time.toFixed(2),side:m.face,mask:this.mask,foldCount:this.layers,axis:d.fold?.folds.at(-1)?.at??50,beat:null,...extra};
  d.revision=(d.revision??d.events.length)+1;
  d.events.push(event);
  if(d.events.length>600){
   const duplicate=d.events.findIndex((v,i,a)=>i>0&&v.kind==='锤击'&&v.mask===a[i-1].mask);
   d.events.splice(duplicate<0?1:duplicate,1)
  }
 }
 track(m,event){
  if(this.done)return;
  const d=this.data,{face:f,kind,x}=event;
  if(kind==='翻面'){d.flips++;this.log(m,kind,'切换到'+face(f));return}
  if(kind==='融合'){
   d.fold={fused:true,folds:[{at:50}]};
   this.log(m,kind,'整坯对折 · 入模 · 融合粉 · 双层厚坯');
   return
  }
  if(event.detail){this.log(m,kind,event.detail);return}
  if(kind!=='锤击'){this.log(m,kind,face(f)+' · '+kind);return}
  const i=positions.findIndex(p=>Math.abs(x-p)<.085);
  const lit=i>=0&&!d.marks[f][i];
  if(lit)d.marks[f][i]=true;
  const status=lit?(d.marks[1-f][i]?' · 配对':' · 点亮')+names[i]:'';
  this.log(m,kind,face(f)+' · '+weights[event.weight]+' · '+Math.round(x*100)+'%'+status,{x});
  return lit?i:-1
 }
 complete(m,result){
  if(this.done)return this.data.result;
  const d=this.data,skipped=!!result.skipped||!result.heat;
  if(skipped)this.log(m,'练习','跳过热处理');
  const paired=this.paired;
  const stats=workScore(paired,inspect(m),result.heat,skipped);
  d.process=null;
  const stem=['夜航','流萤','云海','逐光','星落','曜石','暮雪','长风'];
  const seal=['初焰','回声','浮光','潮生','双月','星河'];
  const name=stem[(this.mask+d.flips+stats.formScore+m.count)%stem.length]+' · '+seal[paired];
  this.log(m,'鉴定',name+' · '+stats.tier+' '+stats.score+' 分');
  const work={version:15,id:d.id,created:Date.now(),name,paired,...stats,skipped,beats:[],
   marks:clone(d.marks),fold:clone(d.fold),hits:m.count,stars:m.stars,flips:d.flips,events:d.events.slice()};
  d.result=work;
  return work
 }
 save(m){
  if(!this.data.events.length&&!this.done)return true;
  // A second open tab can outlive the round that it originally loaded.
  // Never replace its finished snapshot with an earlier one.
  if(!this.done&&Journey.contains(this.data.id))return true;
  const last=safeRead(saveKey)?.progress;
  if(last?.id===this.data.id&&!this.done){
   if((last.revision||0)>(this.data.revision||0)||last.fold?.fused&&!m.fused)return true
  }
  // The collection already stores the result and replay. Keep only its ID in the draft.
  const progress={...this.data,result:this.done?this.data.id:null};
  return write(saveKey,{version:1,progress,model:m.snapshot()})
 }
 static load(works){
  const s=safeRead(saveKey)??safeRead(priorKey)??safeRead(legacyKey);
  if(!s||s.version!==1||!s.progress?.marks?.every(a=>a.length===5)||!s.model)return null;
  const match=works.find(w=>w.id===s.progress.id);
  if(s.progress.result&&!match)return null;
  // Also handle an interruption between saving the collection and saving the draft.
  if(match){
   Object.assign(s.progress,{marks:clone(match.marks),flips:match.flips,fold:clone(match.fold),
    process:null,beats:match.beats?.slice()||[],events:match.events.slice(),result:match})
  }
  // Preserve legacy items and open drafts, but do not award fusion for
  // the retired alignment puzzle.
  if(!match){
   if(!s.model.stack)s.progress.fold=null;
   delete s.progress.beats;
   s.progress.process??=null
  }
  return s
 }
 static clear(){write(saveKey,{blank:true})}
 static works(){
  const arr=safeRead(shelfKey);
  return Array.isArray(arr)?arr.filter(w=>w&&w.id&&w.marks&&w.events):[]
 }
 static contains(id){
  // Check for the ID before decoding a large collection on every autosave.
  try{return localStorage.getItem(shelfKey)?.includes('"id":'+JSON.stringify(id))||false}
  catch{return false}
 }
 static collect(works,work){
  const seen=new Set();
  return [...Journey.works(),...works,work].filter(item=>{
   if(seen.has(item.id))return false;
   seen.add(item.id);return true
  }).sort((a,b)=>b.created-a.created).slice(0,12)
 }
 static store(works){return write(shelfKey,works.slice(0,12))}
}
window.EmberJourney={Journey,positions,names,face,inspect,heatGrade,workScore,grade};
})();
