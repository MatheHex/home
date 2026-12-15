// Fictional game state. All quantities, time constants and scores are unitless design choices.
// A fixed update clock makes the recorded history independent of display frame rate.
(()=>{
const ores=window.EmberOres=[
 {name:'霞纹铁',low:50,high:74,bath:{low:49,high:80,tl:30,th:46,goal:65},tone:'#ffab66',desc:'宽温区，适合初次体验'},
 {name:'霜蓝钢',low:29,high:47,bath:{low:29,high:51,tl:20,th:32,goal:62},tone:'#85ceff',desc:'低温区，出炉冷却时收集'},
 {name:'日耀钢',low:72,high:88,bath:{low:65,high:94,tl:41,th:55,goal:70},tone:'#ffda71',desc:'高温区，趁余热收集'}
];
function perk(index,temp){
 const o=ores[index],t=Math.round(temp*10)/10;
 return t<o.low?0:t<=o.high?1:2
}
window.emberPerk=perk;
window.emberRadius=(weight,spread)=>[.032,.058,.155][weight]+spread*[.075,.098,.088][weight];
const FIELDS=['temp','base','stress','brittle','cracks','dent','pulse','drift','nt','ns','rune'];
const STORED=FIELDS.filter(k=>!['nt','ns','rune'].includes(k));
window.Forge=class Forge {
 constructor(warm=true){
  this.jet=false;this.fused=false;this.stack=null;this.ore=0;this.stars=0;this.n=97;this.mode=0;this.air=.8;this.spread=.34;this.weight=0;this.x=.5;
  this.time=0;this.changedAt=0;this.inFire=true;this.cam=0;this.shifting=false;this.kick=0;
  this.swing=-1;this.next=null;this.auto=false;this.count=0;this.last=null;
  this.trace=[];this.events=[];this.period=.125;this.nextSample=.125;
  this.core=new Float32Array(this.n).fill(6);
  for(let a of FIELDS)this[a]=new Float32Array(this.n);
  for(let i=0;i<this.n;i++){
   let v=i/(this.n-1);this.temp[i]=6;this.rune[i]=.45+.2*Math.cos(21*v)+.12*Math.sin(41*v)+.1*Math.sin(13*v);
   this.stress[i]=this.base[i]=41+23*this.rune[i]+8*Math.cos(14*v+.8);this.brittle[i]=58+this.rune[i]*23;
  }
  this.face=0;this.reverse={trace:[]};
  for(const key of FIELDS)this.reverse[key]=this[key].slice();
  this.record();if(warm)for(let i=0;i<8*60;i++)this.step(1/60);
 }
 // A stylized solid made of material cells. Coordinates follow the material,
 // so the same mark can be located again after its cell changes size.
 get geometry(){
  if(this.mesh?.count===this.count)return this.mesh;
  const front=this.face?this.reverse.dent:this.dent,back=this.face?this.dent:this.reverse.dent;
  const cells=[],n=this.n;
  let length=0,volume=0,initial=0;
  for(let i=0;i<n;i++){
   const x=i/(n-1),dx=((i===0||i===n-1) ? .5 : 1)/(n-1);
   const tile=this.stack?.[i],baseWidth=tile?tile.mass/dx:1-.84*Math.max(0,(x-.89)/.11);
   // After the U-turn each station stores two plies. Their thickness
   // histories are independent; mass never leaves the paired station.
   const a=tile?tile.a-(tile.a-.37)*front[i]:.5-.15*front[i];
   const b=tile?tile.b-(tile.b-.37)*back[i]:.5-.15*back[i];
   const height=a+b;
   const stretch=tile?tile.scale*((tile.a+tile.b)/height)**.74:1+.27*(1-height);
   const span=dx*stretch,width=baseWidth/(height*stretch);
   cells.push({left:length,right:length+span,from:Math.max(0,(i-.5)/(n-1)),a,b,width,baseWidth,height,stretch});
   length+=span;volume+=height*width*span;initial+=baseWidth*dx
  }
  const place=t=>{
   const k=Math.min(1,Math.max(t,0)),s=cells[Math.round(k*(n-1))];
   return s.left+(k-s.from)*s.stretch
  };
  const locate=u=>{
   if(u<=0)return 0;if(u>=length)return 1;
   let lo=0,hi=n-1;
   while(lo<hi){const mid=(lo+hi)>>1;if(cells[mid].right<u)lo=mid+1;else hi=mid}
   const s=cells[lo];return s.from+(u-s.left)/s.stretch
  };
  // Compare an equal-length window around this material point before and after.
  const band=(x,current=true)=>{
   const center=current?place(x):x,extent=current?length:1;
   const start=Math.max(0,Math.min(extent-.1,center-.05));
   let sum=0;
   for(let i=0;i<n;i++){
    const s=cells[i],l=current?s.left:s.from,r=current?s.right:(cells[i+1]?.from??1);
    sum+=Math.max(0,Math.min(r,start+.1)-Math.max(l,start))*(current?s.width*s.height:s.baseWidth)
   }
   return {start,end:start+.1,volume:100*sum/initial}
  };
  return this.mesh={count:this.count,cells,length,volume:100*volume/initial,place,locate,band}
 }
 // Pair mirror intervals of the complete mesh, including both half-weight
 // endpoints. Each interval is integrated in material coordinates so the
 // old tip, dents and narrow stress spikes survive resampling.
 fuse(){
  if(this.fused||this.moving||this.next)return false;
  const old=this.geometry.cells,N=this.n-1;
  const face=this.face?this.reverse:this,back=this.face?this:this.reverse;
  const copy=side=>Object.fromEntries(['temp','brittle','base','cracks','rune'].map(k=>[k,side[k].slice()]));
  const sides=[copy(face),copy(back)],stack=[],oldCore=this.core.slice();
  for(let i=0;i<=N;i++){
   const lo=Math.max(0,i-.5),hi=Math.min(N,i+.5);
   const halves=[[.5*(N-hi),.5*(N-lo)],[.5*(N+lo),.5*(N+hi)]];
   let totalMass=0,totalSpan=0,inner=0;
   const h=halves.map(([l,r],f)=>{
    const row=f?back:face;
    let span=0,depth=0,peak=0,damage=0,temp=0,brittle=0,rune=0;
    for(let j=Math.max(0,Math.floor(l));j<=Math.min(N,Math.ceil(r));j++){
     const part=Math.min(j+.5,r)-Math.max(j-.5,l);
     if(part<=0)continue;
     const cell=old[j],dx=part*cell.stretch/N;
     inner+=part*cell.baseWidth/N*oldCore[j];totalMass+=part*cell.baseWidth/N;span+=dx;depth+=cell.height*dx;
     for(const side of sides){
      peak=Math.max(peak,side.base[j]);damage=Math.max(damage,side.cracks[j]);
      temp+=side.temp[j]*part/2;brittle+=side.brittle[j]*part/2;rune+=side.rune[j]*part/2
     }
    }
    totalSpan+=span;
    row.base[i]=row.stress[i]=Math.min(100,peak+4+4*Math.sin(i/N*Math.PI)**2);
    row.cracks[i]=damage;row.temp[i]=temp/(r-l);row.brittle[i]=brittle/(r-l);row.rune[i]=rune/(r-l);
    row.dent[i]=row.pulse[i]=row.drift[i]=0;
    return depth/span
   });
   this.core[i]=inner/totalMass;
   stack.push({a:h[0],b:h[1],scale:totalSpan*N/(2*(hi-lo)),mass:totalMass});
  }
  this.stack=stack;this.fused=true;this.mesh=null;
  this.jet=this.auto=this.shifting=this.inFire=false;
  this.cam=1;this.changedAt=this.time;this.x=.5;this.weight=2;
  this.note({kind:'融合'});this.record();return true
 }
 get index(){return Math.round(this.x*(this.n-1))}
 get phase(){return this.time-this.changedAt}
 get moving(){return this.shifting||this.swing>=0}
 values(at){
  return [this.temp,this.stress,this.brittle].map(a=>at==='avg'?a.reduce((s,v)=>s+v,0)/a.length:a[at])
 }
 // Each face keeps its own effects and graph. Both advance on the same clock.
 exchange(){
  const pair=this.reverse;
  for(const key of FIELDS){let a=this[key];this[key]=pair[key];pair[key]=a}
  const history=this.trace;this.trace=pair.trace;pair.trace=history;
  this.face=1-this.face
 }
 flip(){
  if(this.moving)return false;
  this.next=null;this.auto=false;this.exchange();this.note({kind:'翻面'});return true
 }
 snapshot(){
  const pack=side=>{
   const data={rune:Array.from(side.rune)};
   for(const key of STORED)data[key]=Array.from(side[key]);
   const every=Math.max(1,Math.ceil(side.trace.length/96));
   data.trace=side.trace.filter((p,i)=>i%every===0||i===side.trace.length-1)
     .map(p=>[p.t,btoa(String.fromCharCode(...p.a))]);
   return data
  };
  const out={rules:15,core:Array.from(this.core),stack:this.stack,active:pack(this),reverse:pack(this.reverse),events:this.events.slice(-250)};
  for(const k of ['ore','stars','air','x','mode','weight','spread','face','inFire','time','changedAt','last','count','nextSample'])out[k]=this[k];
  return out
 }
 restore(data){
  this.mesh=null;this.ore=ores[data.ore]?data.ore:0;this.stars=data.stars||0;
  for(const key of ['air','x','mode','weight','spread','face','inFire','time','changedAt','last','count','nextSample'])this[key]=data[key];
  if(data.stack && (data.stack.length!==this.n||!data.stack.every(row=>['a','b','mass','scale'].every(k=>row[k]>0&&Number.isFinite(row[k])))))throw Error('折坯存档不完整');
  this.stack=data.stack||null;this.fused=!!this.stack;
  if(!this.fused)this.weight=Math.min(1,this.weight);
  const apply=(side,record)=>{
   for(const key of STORED){
    if(record[key].length!==this.n||!record[key].every(Number.isFinite))throw Error('存档数据不完整');
    side[key].set(record[key])
   }
   if(record.rune)side.rune.set(record.rune);
   side.trace=record.trace.map(([t,b])=>({t,a:Uint8Array.from(atob(b),c=>c.charCodeAt(0))}))
  };
  apply(this,data.active);apply(this.reverse,data.reverse);
  if(data.core?.length===this.n&&data.core.every(Number.isFinite))this.core.set(data.core);
  else for(let i=0;i<this.n;i++)this.core[i]=(this.temp[i]+this.reverse.temp[i])/2;
  this.cam=+!this.inFire;this.events=data.events;
  this.record()
 }
 record(){
  if(this.probe)return;
  this.recordHere();this.exchange();this.recordHere();this.exchange()
 }
 recordHere(){
  const pack=new Uint8Array(3*this.n+3);
  [this.temp,this.stress,this.brittle].forEach((ar,k)=>{
   let sum=0;for(let i=0;i<this.n;i++){let s=Math.round(ar[i]*2.5);pack[3*i+k]=s;sum+=s}
   pack[3*this.n+k]=Math.round(sum/this.n)
  });
  let sample={t:this.time,a:pack};
  if(this.trace.at(-1)?.t===this.time)this.trace.pop();this.trace.push(sample);
  if(this.trace.length>2600){
   this.trace=this.trace.filter((v,i)=>!(i%2)||i>1600)
  }
 }
 note(v){
  if(this.probe)return;
  this.events.push({...v,t:this.time,face:this.face});if(this.events.length>1000)this.events.shift();
  if(this.onEvent)this.onEvent(this.events.at(-1))
 }
 move(){
  if(this.shifting||this.swing>=0)return false;
  this.jet=false;this.auto=false;this.inFire=!this.inFire;this.shifting=true;this.changedAt=this.time;
  this.note({kind:this.inFire?'入炉':'出炉'});this.record();return true
 }
 strike(x=this.x){
  if(this.weight===2&&!this.fused)return false;
  this.next=this.actionAt(x);
  if(this.inFire&&!this.shifting)this.move();
 }
 // Run the next game action on a short-lived copy, including animation
 // time. Never write into the live arrays, history, sound or effects.
 previewStrike(){
  if(this.moving||this.auto||this.next)return null;
  const probe=Object.assign(Object.create(Forge.prototype),this,{trace:[],events:[],onHit:null,onEvent:null,probe:true});
  for(const key of Object.keys(this)){
   if(ArrayBuffer.isView(this[key]))probe[key]=this[key].slice()
  }
  probe.reverse={trace:[]};
  for(const k of FIELDS)probe.reverse[k]=this.reverse[k].slice();
  probe.strike();
  for(let i=0;i<90;i++){
   probe.step(1/60);
   if(probe.count!==this.count)return probe.last
  }
  return null
 }
 actionAt(x){
  const level=perk(this.ore,this.temp[Math.round(x*(this.n-1))]);
  const spread=Math.min(1,this.spread*[.7,1,1.35][level]+(level===2?.08:0));
  const weight=this.weight===2&&!this.fused?0:this.weight;
  return {x,weight,spread,stars:level===1?3:1,ore:this.ore}
 }
 start(){
  let h=this.next||this.actionAt(this.x);
  this.next=null;this.swing=0;this.hitData=h
 }
 hit(){
  const {x,weight,spread}=this.hitData;
  const at=Math.round(x*(this.n-1)),press=weight===2;
  const strength=[.68,1.12,1.38][weight],w=window.emberRadius(weight,spread);
  const t=this.temp[at],pre=this.base[at],brittle=this.brittle[at];
  const initial=this.geometry.cells;
  let cracked=false,tooThin=false;
  const thinBefore=this.dent[at],underBefore=this.reverse.dent[at];
  for(let i=0;i<this.n;i++){
   const d=Math.abs(i/(this.n-1)-x)/w;if(d>3.25)continue;
   const focus=press?Math.exp(-.54*d**4):Math.exp(-.5*d*d);
   const ripple=press?0:Math.exp(-.5*(d-1.95)**2/.21);
   const warmth=this.temp[i]*.01,b=this.brittle[i]*.01,affinity=.84+.34*this.rune[i];
   const amount=focus*strength;
   // Fictional tradeoff. Quick flattening leaves almost all residual
   // burden in place. The two hand tools have distinct ranges and risks.
   if(press){
    // A centred press stroke approaches its stop without over-compressing
    // adjacent thin spots. Repeated strokes on an already thin spot can overshoot.
    const over=initial[at].height<.91&&d<.57;
    for(const side of [this,this.reverse]){
     const start=this.stack[i][side===this?(this.face?'b':'a'):(this.face?'a':'b')];
     const end=over?1:(start-.42)/(start-.37);
     const pressed=Math.min(Math.max(0,end-side.dent[i]),focus*.46);
     side.dent[i]+=pressed;
     side.base[i]=Math.max(0,side.base[i]-pressed*3.4);
     side.pulse[i]=Math.min(51,side.pulse[i]+13*focus);
     side.stress[i]=Math.min(100,side.base[i]+side.pulse[i]);
    }
    continue
   }
   const drain=(weight?15.4:10.3)*(.47+warmth)*affinity*(1-.23*spread);
   const change=(Math.max(0,b-.42)*(weight?33:20)-drain)*focus;
   const damage=Math.max(0,b+.035*this.dent[i]-(weight?.55:.74))*amount*1.8;
   if(this.cracks[i]<.14&&this.cracks[i]+damage>=.14)cracked=true;
   this.cracks[i]=Math.min(1,this.cracks[i]+damage);
   const relief=(weight?.205:.086)*focus*(.82+warmth*.37);
   if(this.fused){
    // A small tool has a much softer tail near the target size.
    for(const side of [this,this.reverse]){
     const start=this.stack[i][side===this?(this.face?'b':'a'):(this.face?'a':'b')];
     const amount=relief*(side===this?1:.28);
     const remaining=Math.max(0,(start-.409)/(start-.37)-side.dent[i]);
     const extra=weight?Math.max(0,amount-remaining)*.018:0;
     side.dent[i]=Math.min(1,side.dent[i]+Math.min(remaining,amount)+extra)
    }
   }else this.dent[i]=Math.min(1,this.dent[i]+relief);
   this.base[i]=Math.max(0,Math.min(100,this.base[i]+change+ripple*strength*.43+damage*8));
   this.pulse[i]=Math.min(51,this.pulse[i]+(11+12*b)*amount);
   this.temp[i]=Math.min(100,this.temp[i]+1.7*amount);
   this.brittle[i]=Math.min(100,this.brittle[i]+amount*1.4+damage*16);
   this.stress[i]=Math.min(100,this.base[i]+this.pulse[i]);
  }
  const reduced=this.dent[at]>thinBefore||this.reverse.dent[at]>underBefore;
  this.stars+=this.hitData.stars;this.count++;this.kick=.55*strength;
  const reshaped=this.geometry.cells;
  for(let i=0;i<this.n;i++)if(reshaped[i].height<initial[i].height-1e-5&&Math.round(reshaped[i].height*1000)<800){tooThin=true;break}
  if(this.auto&&this.fused&&((press&&reshaped[at].height<=1.05)||(weight===1&&reshaped.some((p,i)=>p.height<.805&&p.height<initial[i].height-1e-5)))){
   this.auto=false;this.next=null
  }
  let h=this.last={tooThin,depthBefore:Math.round(initial[at].height*1000)/10,thickness:Math.round(reshaped[at].height*1000)/10,kind:'锤击',stars:this.hitData.stars,ore:this.hitData.ore,face:this.face,num:this.count,t:this.time,x,weight,spread,temp:t,brittle,pre,post:this.base[at],reduced,delta:this.base[at]-pre,cracked};
  this.note(h);this.record();if(this.onHit)this.onHit(h)
 }
 step(dt){
  this.time+=dt;this.kick*=Math.exp(-dt*19);
  if(this.shifting){
    const p=Math.min(1,this.phase/.54),s=p*p*(3-2*p);this.cam=this.inFire?1-s:s;
    if(p===1)this.shifting=false
  }
  if(!this.inFire&&!this.moving&&(this.next||this.auto))this.start();
  if(this.next&&this.inFire&&!this.shifting)this.move();
  if(this.swing>=0){
   const before=this.swing;this.swing+=dt/[.345,.505,.455][this.hitData.weight];
   if(before<.58&&this.swing>=.58)this.hit();
   if(this.swing>=1)this.swing=-1
  }
  this.updateFields(dt,true);
  this.exchange();this.updateFields(dt);this.exchange();
  const cells=this.geometry.cells;
  for(let i=0;i<this.n;i++){
   const h=cells[i].height,t=this.core[i],r=(this.temp[i]+this.reverse.temp[i])*.5;
   // Stored heat follows the two surface fields with a lag. Both phases
   // read this same history rather than inferring it from a single frame.
   this.core[i]=t+(r-t)*dt*.72/(h*h)
  }
  if(this.time+1e-7>=this.nextSample){this.record();this.nextSample+=this.period}
 }
 updateFields(dt,front=false){
  const end=this.n-1,cells=this.geometry.cells;
  for(let i=0;i<this.n;i++){
   let x=i/end,l=Math.max(0,i-1),r=Math.min(end,i+1),t=this.temp[i],p=this.pulse[i];
   let center=Math.exp(-(((x-.505)/.457)**2));
   const brightness=(.53+.47*center)*(.994+.018*Math.sin(x*13+this.time*.9));
   let goal=this.inFire?(22+this.air*78)*brightness:6;
   const inertia=cells[i].height;
   this.nt[i]=Math.max(0,Math.min(100,t+dt*((goal-t)*(this.inFire ? .16+.14*center:.053+.028*(1-center))/inertia+(this.core[i]-t)*.09/inertia+(this.temp[l]+this.temp[r]-2*t)*3.1)));
   // A local game bonus on the visible side only. The existing field spreads it.
   if(front&&this.jet&&this.inFire&&!this.moving){
    const falloff=Math.exp(-(((x-this.x)/.064)**2));
    this.nt[i]+=(100-this.nt[i])*(1-Math.exp(-1.6*falloff*dt))
   }
   const warp=Math.abs(this.temp[r]-this.temp[l]);
   this.ns[i]=Math.max(0,Math.min(100,this.base[i]+dt*((this.base[l]+this.base[r]-2*this.base[i])*.26+(.011*warp-.025*(t/100)**2*Math.max(0,this.base[i]-22-12*this.rune[i]))+(this.inFire?0:.06)*(t-6)/100)));
   // Fast impulse travels across neighboring tiles and fades independently of the lasting score.
   this.drift[i]+=(315*(this.pulse[l]+this.pulse[r]-2*p)-46*p-10*this.drift[i])*dt;
   let target=7+(100-t)*.63+this.cracks[i]*36+this.dent[i]*7+this.rune[i]*7;
   this.brittle[i]=Math.min(100,Math.max(0,this.brittle[i]+(target-this.brittle[i])*dt*.63));
  }
  [this.temp,this.nt]=[this.nt,this.temp];[this.base,this.ns]=[this.ns,this.base];
  for(let i=0;i<this.n;i++){
   this.pulse[i]+=this.drift[i]*dt;
   this.stress[i]=Math.max(0,Math.min(100,this.base[i]+this.pulse[i]))
  }
 }
};
})();

// Shared game-only scale definitions for the desk, lens renderer and guide.
window.Prism=(()=>{
 const names=['温度','应力','脆度','韧性','强度','完整度'];
 const info=['白框为星火奖励区。淬火另看两面表温和芯温，目标按当前材料显示。','应力镜包含短暂冲击。神剑鉴定只看双面残余应力，平均不超过 7，任何一段不超过 12。','表示游戏中的开裂倾向，分数越高越容易积累裂纹。','由脆度、应力和完整度共同决定。回火完成时，以正反两面中最低的韧性判定是否达标。','承载余量评分。综合基础应力余量、完整度和印记亲和度，不随瞬时冲击跳动。','当前面的局部完好程度。100 表示无裂纹，裂纹积累会持续扣分。'];
 const labels=[
 ['冷区·精细','微热·精细','奖励·下段','奖励·上段','热区·扩散','极热·扩散'],
 ['松弛','轻载','中等','偏紧','高压','峰值'],
 ['低脆','较低','中等','偏脆','易裂','极脆'],
 ['极弱','不足','有限','中等','充足','优异'],
 ['很低','较弱','一般','稳定','较强','很强'],
 ['重损','多裂','受损','轻损','微损','近完整']];
 const hot=['#627bff','#27ddff','#48ee92','#ffe33b','#ff8328','#ff365d'];
 const risk=['#23e7b1','#31bbff','#aa83ff','#ffdc37','#ff842a','#ff355d'];
 const good=['#ff355d','#ff842a','#ffdc37','#aa83ff','#31bbff','#23e7b1'];
 const cache=[];
 function config(ore){
  if(cache[ore])return cache[ore];
  const {low:l,high:h}=EmberOres[ore];
  const starts=[[0,Math.round(l/2),l,Math.round((l+h)/2),h+.1,Math.round((h+100)/2)],
   [0,12.1,30,45,60,80],[0,15,30,45,60,80],[0,20,35,50,65,85],[0,20,35,50,65,85],[0,30,55,75,90,98]];
  return cache[ore]=names.map((name,i)=>{
   const colors=i===0?hot:i<3?risk:good;
   const bands=starts[i].map((a,k)=>{
    const b=k===5?100:+(starts[i][k+1]-.1).toFixed(1);
    return {a,b,color:colors[k],label:labels[i][k],range:a+'–'+b}
   });
   const [lo,hi]=[[l,h],[0,12],[0,29.9],[EmberOres[ore].bath.goal,100],[65,100],[90,100]][i];
   const lookup=Array.from({length:1001},(_,v)=>bands.findIndex(b=>v<=Math.round(10*b.b)));
   const gradient='linear-gradient(90deg,'+bands.map((b,k)=>b.color+' '+b.a+'% '+(starts[i][k+1]??100)+'%').join(',')+')';
   return {name,info:info[i],bands,lo,hi,gradient,lookup,at:v=>lookup[Math.min(1000,Math.max(0,Math.round(v*10)))]}
  })
 }
 function value(m,j,i){
  if(!j)return m.temp[i];
  if(j===1)return m.stress[i];
  if(j===2)return m.brittle[i];
  const health=100*(1-m.cracks[i]);
  if(j===3)return .55*(100-m.brittle[i])+.25*(100-m.stress[i])+.2*health;
  if(j===4)return .55*(100-m.base[i])+.35*health+10*m.rune[i];
  return health
 }
 function field(m,j){return [m.temp,m.stress,m.brittle][j]||Float64Array.from({length:m.n},(_,i)=>value(m,j,i))}
 function legend(s,v){
  const k=s.at(v);
  return '<p>'+s.info+'</p>'+s.bands.map((b,i)=>'<div class="bandRow '+(k===i?'current':'')+'" style="--ink:'+b.color+'"><i></i><b>'+b.range+'</b><span>'+b.label+'</span><small>'+(k===i?'当前':b.a>=s.lo&&b.b<=s.hi?'推荐':'')+'</small></div>').join('')
 }
 return {names,config,value,field,legend}
})();
