// Optional visual experiment. Remove this script tag to remove the effect and UI.
(()=>{
 const key='ember.aura.trial',reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let enabled=true;
 try{enabled=localStorage.getItem(key)!=='off'}catch{}
 const hues=['#ff9a35','#ff396d','#c56bff','#30ffc6','#369aff','#ffde59'];
 const colors=hues.map(hex=>hex.slice(1).match(/../g).map(v=>parseInt(v,16)));
 const button=document.createElement('button');
 button.id='auraTrial';
 button.title='01 极细丝 · 靠近表示风险高，飘远表示风险低。点击关闭或开启。';
 const style=document.createElement('style');
 style.textContent=`
 body.auraOn #meters button b:before,#guideTabs button:before{content:"";display:inline-block;width:7px;height:7px;background:var(--aura);box-shadow:0 0 6px var(--aura),0 0 0 1px #0004;border-radius:50%;margin-right:5px;vertical-align:2px}
 ${hues.map((h,i)=>'#meters button:nth-child('+(i+1)+'),#guideTabs button:nth-child('+(i+1)+'){--aura:'+h+'}').join('')}
 #guideTabs button{gap:0}
 #auraNote{margin:10px 0;line-height:1.65;font-size:13px;color:#c2cbdd}
 body.auraOn #scene{image-rendering:auto}
 #auraTrial{margin-left:auto;margin-right:8px;border:1px solid #8fffe878;border-radius:7px;height:32px;padding:0 10px;font-size:13px;color:#affff2;background:#0c232be6;gap:6px}
 #auraTrial:before{content:"";width:6px;height:6px;border-radius:50%;background:#74ffed;box-shadow:0 0 8px 2px #44ffdaaa}
 #auraTrial[aria-pressed=false]{border-color:#ffffff30;background:#141721cc;color:#ccc}
 #auraTrial[aria-pressed=false]:before{background:#8894a1;box-shadow:none}
 @media(max-width:940px){#sceneBottom #hint{display:none}#auraTrial{font-size:11px;padding:0 7px;height:29px;margin-right:5px}}
 `;
 document.head.append(style);
 const help=document.createElement("p");help.textContent="极细丝同时显示六项游戏指标。看指标名前的光点辨认每束光，越靠近剑面风险越高。选中指标会提亮对应光束。下锤提示单独预测下一锤。点场景右下角的极细丝按钮即可关闭。";document.getElementById("instructions").content.append(help);
 const note=document.createElement('p');note.id='auraNote';
 note.textContent='极细丝 · 橙色温度、玫红应力、紫色脆度、薄荷绿韧性、蓝色强度、金色完整度。光越贴近剑面，风险越高。温度偏离推荐区越多、应力或脆度越高、其余三项越低，光就越近。开启后六层同时显示，切换眼镜可提亮对应光束。下方色阶只表示数值。';
 document.getElementById('guideTabs').before(note);
 document.getElementById('expand').before(button);
 const label=()=>{
  document.body.classList.toggle('auraOn',enabled);
  button.textContent=enabled?'极细丝':'极细丝 · 关';
  button.setAttribute('aria-pressed',String(enabled))
 };
 label();
 button.onclick=()=>{
  enabled=!enabled;label();
  try{localStorage.setItem(key,enabled?'on':'off')}catch{}
  window.dispatchEvent(new CustomEvent('aura-toggle',{detail:enabled}))
 };
 const clamp=x=>Math.max(0,Math.min(1,x));
 function risk(m,j,i){
  const v=Prism.value(m,j,i);
  if(j===0){
   const {low,high}=EmberOres[m.ore];
   return clamp(Math.max((low-v)/low,(v-high)/(100-high)))
  }
  return clamp(j<3?v/100:1-v/100)
 }
 // 01 极细丝. Units are the original 480 × 224 scene pixels. Absolute
 // motion comes from the current face's scores; only the shimmer is periodic.
 const {sin,cos,PI,abs,min,max,round,floor,ceil}=Math;
 const S=3,H=72*S,W=480*S,WIDTH=1.5;
 const rank=[3,5,4,2,1,0];
 const smooth=x=>{const a=clamp(x);return a*a*(3-2*a)};
 const buffer=document.createElement('canvas');
 buffer.width=W;buffer.height=H;
 const ctx=buffer.getContext('2d'),image=ctx.createImageData(W,H);
 const paths=colors.map(()=>new Float32Array(97));
 const accum=new Float32Array(H*4);
 const gap=r=>8+.54*(23-52*.34*Math.atan((r-.5)*2.25));
 function draw(c,m,sections,along,clock){
  if(!enabled)return;
  const p=reduced?0:clock*PI/4,n=m.n,pixels=image.data;
  pixels.fill(0);
  for(let j=0;j<6;j++){
   const path=paths[j];
   for(let i=0;i<n;i++){
    const u=i/(n-1),r=risk(m,j,i);
    const weave=.4*(rank[j]-2.5)*8.8+4.7*sin(10*u+j*1.15)+2.3*cos(17*u+j);
    const drift=.49*sin(9*u-p+.66*j)+.15*cos(12*u+2*p+j);
    path[i]=sections[i].low-gap(r)+.54*weave+drift
   }
   // Suppress staircase edges from the pixel-art profile, preserving local peaks.
   let prev=path[0];
   for(let i=1;i<n-1;i++){
    const y=path[i];path[i]=.22*prev+.56*y+.22*path[i+1];prev=y
   }
  }
  let left=along(m,0);
  for(let i=0;i<n-1;i++){
   const next=along(m,(i+1)/(n-1));
   for(let ix=ceil(left*S);ix<ceil(next*S);ix++){
    const f=(ix/S-left)/(next-left),u=(i+f)/(n-1);
    const fade=smooth(u*14)*smooth((1-u)*14);
    let lo=H,hi=-1;
    for(let j=0;j<6;j++){
     const a=paths[j],y=H/S+a[i]+f*(a[i+1]-a[i]),hue=colors[j];
     const turn=cos(11.1*u+1.55*j+1.05*sin(7*u-1.12*j));
     const half=WIDTH*.5*(.27+.73*abs(turn));
     const sheen=.5+.5*cos(13*u-2*p+j*1.9);
     const glint=(.5+.5*cos(2*PI*u-p+j*2.4))**23;
     const start=max(0,floor((y-half)*S)),end=min(H-1,ceil((y+half)*S));
     lo=min(lo,start);hi=max(hi,end);
     for(let iy=start;iy<=end;iy++){
      const dy=iy/S-y,q=dy/half,dist=abs(dy)-half;
      // Only pixel coverage softens the contour. No bloom or particle pass.
      const mask=smooth(.5-dist*S);
      if(!mask)continue;
      const rim=clamp(1-abs(q-.66*turn)/.39);
      const light=.46*rim+.42*glint*rim+.09*sheen+.15*glint;
      const alpha=fade*mask*min(.99,.42+.48*q*q+.08*sheen+.14*glint+.46*(1-abs(turn))+.25*rim+(m.mode===j?.11:0));
      const k=iy*4;
      for(let ch=0;ch<3;ch++)accum[k+ch]+=alpha*(hue[ch]+(255-hue[ch])*light);
      accum[k+3]+=alpha
     }
    }
    for(let iy=lo;iy<=hi;iy++){
     const k=iy*4,a=accum[k+3];
     if(a===0)continue;
     const pos=(iy*W+ix)*4,scale=(1+.1*clamp(a-.8))/a;
     for(let q=0;q<3;q++)pixels[pos+q]=scale*accum[k+q];
     pixels[pos+3]=255*min(.955,a);
     accum[k]=accum[k+1]=accum[k+2]=accum[k+3]=0
    }
   }
   left=next
  }
  ctx.putImageData(image,0,0);
  c.save();
  try{
   c.imageSmoothingEnabled=true;
   c.drawImage(buffer,0,-H/S,W/S,H/S)
  }finally{c.restore()}
 }
 window.EmberAura={draw,risk,gap,get enabled(){return enabled}};
})();
