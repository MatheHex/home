// A self-contained pixel stage for the fantasy workshop. Only the game's
// dimensionless readings are used. A single material coordinate drives the
// profile, colour, highlights, reflected image and selection marker.
window.EmberBathArt=(()=>{
 'use strict';
 const W=480,H=156,mid=W/2,ink='#090e1b',cream='#fff3b6',copper='#ffb468',ice='#adfcff';
 const {PI,min,max,abs,cos,sin,floor,round}=Math;
 const clamp=(v,l=0,h=1)=>min(h,max(l,v)),mix=(a,b,t)=>a+(b-a)*t;
 const ease=v=>(v=clamp(v),v*v*(3-2*v));
 const fract=v=>v-floor(v);
 function surface(w=W,h=H){
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv
 }
 function painter(c){
  function box(x,y,w,h,col){
   c.fillStyle=col;c.fillRect(round(x),round(y),round(w),round(h))
  }
  function poly(col,...points){
   c.fillStyle=col;c.beginPath();
   for(let j=0;j<points.length;j+=2)c.lineTo(round(points[j]),round(points[j+1]));
   c.closePath();c.fill()
  }
  function grad(x,y,w,h,...cols){
   const g=c.createLinearGradient(x,y,x,y+h);
   cols.forEach((col,i)=>g.addColorStop(i/(cols.length-1),col));
   box(x,y,w,h,g)
  }
  function glow(x,y,w,h,colour){
   if(w<.5||h<.5)return;
   c.save();c.translate(round(x),round(y));c.scale(w,h);
   const g=c.createRadialGradient(0,0,0,0,0,1);
   g.addColorStop(0,colour);g.addColorStop(1,colour.slice(0,7)+'00');box(-1,-1,2,2,g);c.restore()
  }
  function gem(x,y,r,col){
   for(let j=-r;j<=r;j++)box(x-r+abs(j),y+j,2*(r-abs(j))+1,1,col)
  }
  function glint(x,y,r,col){box(x-r,y,r*2+1,1,col);box(x,y-r,1,2*r+1,col)}
  function sides(cb){
   for(let s=0;s<2;s++){
    c.save();if(s){c.translate(W,0);c.scale(-1,1)}
    cb(s);c.restore()
   }
  }
  return {box,poly,grad,glow,gem,glint,sides}
 }
 // Two registered layers share the same perspective, masonry and copperwork.
 // They can be dissolved without a jump in the fixed workshop scenery.
 function room(hot){
  const cv=surface(),c=cv.getContext('2d'),{box,grad,glow,sides,poly}=painter(c);
  let seed=382;
  const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const rim=hot?'#ffb655':'#78dfeb',reflection=hot?'#c46336':'#417691';
  // View into the mountains behind the open gallery.
  grad(0,0,W,82,'#081329','#194875','#ffbf93');
  glow(248,40,140,60,'#2ccfff59');
  for(let i=0;i<95;i++)box(100+rnd()*280,rnd()*48,1,1,i%6?'#b1f6ffa5':'#fff5d9');
  glow(254,24,55,55,'#79d4ff69');glow(254,24,30,30,'#d1f3ff5f');
  for(let j=-13;j<=13;j++){
   const r=floor(Math.sqrt(13.76**2-j*j));
   box(254-r,24+j,2*r+1,1,j<4?'#e8ffff':'#c7effb')
  }
  for(let i=0;i<50;i++){
   const x=80+rnd()*300,y=12+rnd()*39;
   box(x,y,4+rnd()*24,1,'#a6dcec40');box(x+5,y+2,rnd()*13,1,'#bafcff30')
  }
  for(let n=0;n<3;n++){
   for(let x=75;x<405;x++){
    const y=round(44+n*9+sin(x*.091+n*2)*3+cos(x*.056-1.7*n)*4+sin(x*.2)*1.4-abs(x-244)*.112+rnd()*1.7);
    box(x,y,1,81-y,['#346186','#203f64','#112946'][n]);
    if(n===0&&y<36)box(x,y,1,rnd()*3,'#93bbc5');
    if(n===2&&rnd()<.22){
     const t=y-4-rnd()*13;
     for(let k=0;k<4;k++)box(x-k,t+k*3,2*k+1,6,'#112946')
    }
   }
  }
  for(const [x,y,size] of [[164,34,4],[309,41,3],[324,45,3]]){
   box(x,y-6,1,13,'#132c43');
   for(let r=0;r<size;r++){
    const b=y+6*r,u=4+r;
    box(x-u,b,u*2,8,'#152a46');box(x-u,b+2,u*2,1,'#536073');
    for(let k=-1;k<2;k++)box(x+k*3,b+3,1,2,'#ffb876');
    poly('#10213a',x-u-4,b-1,x-u,b,x,b-5,x+u,b,x+u+4,b-1,x+u+2,b+2,x-u-2,b+2)
   }
  }
  if(hot){
   grad(0,0,W,83,'#100c1a','#391321','#ac3c22','#ffac30');
   for(let y=1;y<78;y+=14)for(let x=y%4?-20:0;x<W;x+=32){
    box(x,y,30,12,'#1d0f1d7c');box(x+1,y+1,27,1,'#ea623423');box(x+2,y+9,27,3,'#0f0c1838')
   }
   glow(mid,87,184,83,'#ff7a1ab0');
   for(let x=80;x<405;x+=12){
    box(x,60,5,18,'#5b2117');box(x+1,59,4,2,'#ffb446')
   }
  }
  const archX=158;
  sides(()=>{
   // Segmented arch with inset gold lip.
   const arch=(a,d)=>[240+cos(a)*(archX+d),76+sin(a)*(85+d*.81)];
   for(let i=0;i<13;i++){
    const a=PI+i*PI/26,z=a+PI/26-.006;
    poly('#090d1a',...arch(a,-3),...arch(a,31),...arch(z+.01,31),...arch(z+.01,-3));
    poly(i%2?'#2a2939':'#262637',...arch(a,0),...arch(a,26),...arch(z,26),...arch(z,0));
    poly('#514052',...arch(a,20),...arch(a,23),...arch(z,23),...arch(z,20));
    poly(hot?'#a44723':'#39516a',...arch(a,1),...arch(a,6),...arch(z,6),...arch(z,1));
    poly(hot?'#ff9932':'#6691a5',...arch(a,1),...arch(a,2),...arch(z,2),...arch(z,1))
   }
   poly('#15141f',0,0,132,0,108,13,80,35,67,80,0,80);
   for(let j=0;j<6;j++)for(let x=-16*(j%2);x<94-j*6;x+=32){
    const y=j*14;box(x+1,y,30,13,'#242433');box(x+2,y,28,1,'#493847');
    box(x+1,y+10,30,3,'#090f1b');
    for(let k=0;k<8;k++)box(x+rnd()*25,y+2+rnd()*8,1+rnd()*5,2,k%2?'#4933454c':'#17142975')
   }
   for(const x of [4,59]){
    box(x,0,15,83,'#080e1b');box(x+2,0,11,83,'#3a2331');box(x+4,0,5,83,'#231925');
    box(x+12,0,1,80,'#854339');
    for(const y of [3,41,66]){
     box(x-2,y,19,8,ink);box(x-1,y+1,17,3,'#393745');box(x+2,y+2,2,2,'#857370');box(x+11,y+2,2,2,copper)
    }
   }
   // Cage lanterns, with faceted glazing.
   const lx=39;
   for(let i=0;i<4;i++)box(lx-(i%2?0:2),i*3,i%2?1:5,4,'#080c16');
   poly(ink,lx-11,15,lx,6,lx+11,15,lx+7,34,lx,38,lx-7,34);
   poly('#ac5729',lx-10,14,lx,7,lx+10,14);
   box(lx-7,16,15,16,'#96502b');box(lx-6,17,13,13,'#ff9741');
   box(lx-4,17,9,13,'#ffd069');box(lx-2,18,5,10,cream);
   for(const x of [-5,4])box(lx+x,16,2,16,'#983920');
   box(lx-9,14,19,1,copper);box(lx-7,23,15,1,'#ae5729');box(lx-5,33,11,1,copper);
   glow(lx,23,39,38,'#ff7a2348');glow(lx,23,16,18,'#ff9c3885')
  });
  grad(0,48,W,31,'#10142b00','#0b111ea7',hot?'#691628':'#112535');
  // Wide trough with three bands of bevels. The far and near sills remain
  // in the same places as the scene changes.
  box(0,77,W,79,ink);
  grad(0,77,W,79,'#294962','#0d1629','#070e1a');
  poly('#3b394c',0,125,22,73,458,73,480,125,480,144,0,144);
  box(21,72,438,3,reflection);box(22,75,436,2,'#0c101c');box(26,77,428,1,rim);
  if(hot){
   grad(0,78,W,60,'#bd4424','#ff851e','#792016','#2c1523');
   for(let j=0;j<6;j++){
    for(let x=-5;x<W;x+=5+rnd()*16){
     const y=83+j*9+rnd()*5,r=5+rnd()*10;
     const glow=rnd()<.67-.09*j;
     poly(glow?'#a92f18':'#1b101b',x-r,y,x-r*.5,y-r*.45,x+r*.3,y-r*.52,x+r,y,x+r*.5,y+r*.4,x-r*.55,y+r*.43);
     poly(glow?'#ff8d1d':'#653033',x-r,y,x-r*.5,y-r*.45,x+r*.3,y-r*.52,x+r,y,x,y+r*.08);
     poly(glow?'#f54b12':'#281321',x-.73*r,y,x-.3*r,y-r*.4,x+.24*r,y-r*.4,x+r*.75,y,x,y+r*.04);
     if(glow)box(x-r*.45,y-4,r*.48,1,'#ffda48')
    }
   }
   glow(mid,84,234,42,'#ff841b77')
  }else{
   grad(0,78,W,64,'#113553','#155476','#0b385f','#0b1e3a');
   glow(mid,93,195,36,'#27aabe66');
   for(let j=0;j<700;j++)box(rnd()*W,79+rnd()*59,1+rnd()*16,1,j%2?'#86faff28':'#020e2d40');
   for(const x of [49,431,254]){
    glow(x,94,18,52,x===254?'#94dbff42':'#ff933953');
    for(let j=0;j<35;j++){
     const y=79+rnd()*52;
     box(x+rnd()*17-9,y,1+rnd()*10,1,x===254?'#98f5ff9a':'#ffb97491')
    }
   }
  }
  return cv
 }
 function rim(){
  const cv=surface(),c=cv.getContext('2d'),{box,grad,gem,poly,sides}=painter(c);
  grad(0,130,W,26,ink,'#384458','#171f30','#080e1d');
  box(0,132,W,2,'#674436');box(0,132,W,1,'#f1ba76');
  box(0,137,W,1,'#808098');box(0,139,W,1,'#222338');
  sides(()=>{
   poly(ink,0,51,23,73,23,79,2,139,0,139);
   poly('#6e5958',0,66,21,74,21,79,1,136,0,136);
   poly('#d99252',0,80,17,75,17,79,0,123);
   poly('#1d2539',0,91,14,77,0,116);
   for(let x=12;x<204;x+=48){
    box(x,130,12,26,ink);box(x+2,132,8,24,'#68473d');box(x+3,132,5,24,'#a26543');
    box(x+3,133,5,3,copper);box(x+2,139,8,2,'#563335');
    gem(x+5,146,4,ink);gem(x+5,146,2,'#eebb80');box(x+4,145,2,1,cream);
    for(let i=x+16;i<x+46&&i<196;i+=5)box(i,144,2,3,'#0b101b')
   }
   // Decorative wings centred on the brass escutcheon.
   poly(ink,190,136,233,136,237,154,207,154);
   poly('#a0562e',196,138,234,138,234,150,222,150,216,144,203,144);
   box(196,138,36,2,copper);box(205,146,11,1,copper);
   poly(ink,220,141,235,126,245,126,245,156,235,156)
  });
  for(const [radius,col] of [[17,ink],[14,'#9a4c31'],[13,'#ffc36b'],[11,'#563231'],[10,'#101826']])gem(mid,141,radius,col);
  return cv
 }
 function tongs(c,p,x,y,h){
  c.save();c.translate(x,y);
  const {box,poly,gem}=p;
  const spacer=round(h);
  for(let row=-29;row>-155;row-=11){
   box(-2,row-8,5,7,ink);box(-1,row-7,2,5,'#7e89a1');
   box(-4,row-3,9,9,ink);box(-3,row-2,7,6,'#5b6376');box(-2,row-1,5,4,ink);
   box(-3,row-2,3,1,copper);box(2,row,1,3,'#8bdcee')
  }
  for(const flip of [0,1]){
   c.save();if(flip)c.scale(-1,1);
   poly(ink,-8,-33,-11,-24,-9,-spacer-3,-4,-spacer+1,0,-spacer+1,0,-spacer-5,-4,-spacer-6,-5,-24,1,-30);
   poly('#536580',-7,-31,-9,-24,-7,-spacer-4,-3,-spacer-1,-1,-spacer-3,-5,-spacer-5,-6,-24,0,-29);
   box(-9,-24,1,max(1,19-spacer),flip?'#7ce7e6':'#f1a155');
   c.restore()
  }
  box(-4,-30,9,13,ink);box(-2,-23,5,spacer+27,ink);
  box(-1,-22,3,spacer+23,'#707588');box(0,-20,1,spacer+20,'#988372');
  box(-5,-spacer-2,11,4,ink);box(-4,-spacer-1,9,2,copper);
  box(-5,spacer-1,11,4,ink);box(-4,spacer,9,2,'#aa6440');
  for(const [radius,col] of [[9,ink],[7,'#bb6839'],[6,copper],[4,'#202537'],[2,ice]])gem(0,-28,radius,col);
  c.restore()
 }
 const palette=[[101,150,195],[129,158,202],[157,146,180],[180,102,121],[225,96,66],[249,103,35],[255,141,37],[255,180,58],[255,208,98],[255,231,157],[255,250,216]];
 function billet(){
  const cv=surface(404,48),c=cv.getContext('2d'),img=c.createImageData(404,48),buf=img.data;
  const top=new Int8Array(404),localTemp=new Float32Array(404),texture=new Float32Array(404*48);
  for(let i=0;i<404;i++)for(let a=-24;a<24;a++){
   const vein=sin(a*2.18+sin(i*.08)*1.3+sin(i*.15+a*.6)*.55);
   texture[(24+a)*404+i]=vein*6+(((i*71+a*127)**2&15)-8)*.45
  }
  const rgb=new Float32Array(3);
  function project(temps,heights,geometry,time,heat){
   const length=geometry?.length||1,w=clamp(round(length*340),1,404),left=mid-round(w/2);
   buf.fill(0);
   for(let i=0;i<w;i++){
    const x=(i+.5)/w,u=geometry?geometry.locate(x*length):x;
    const k=u*96,j=min(95,floor(k)),fraction=k-j;
    const temp=clamp(mix(temps[j],temps[j+1],fraction),0,100);
    const z=temp*.1,level=min(9,floor(z));
    const h=mix(heights[j],heights[j+1],fraction);
    const width=geometry?mix(geometry.cells[j].width,geometry.cells[j+1].width,fraction):1;
    const tip=geometry?clamp(1-geometry.cells[j].baseWidth):clamp((u-.89)/.11);
    // Show a side elevation with a shallow top bevel, keeping changes in
    // thickness visible even when the material simultaneously gets wider.
    const r=clamp(round(h*8.8*(1-.64*tip)+width*2.7),2,21);
    localTemp[i]=temp;top[i]=r;
    for(let ch=0;ch<3;ch++)rgb[ch]=mix(palette[level][ch],palette[level+1][ch],z-level);
    const flicker=sin(u*43+time)*.04,swash=sin(u*25+time*1.3)*.085+cos(u*39+time*.44)*.035;
    const edge=clamp(1-abs(u*9-4.5)),sheen=i+7*sin(u*10)+time*7;
    for(let a=-r-1;a<=r+1;a++){
     const pos=4*((24+a)*404+i);
     const dark=abs(a)>r||i===0||i===w-1;
     if(dark){buf[pos]=21;buf[pos+1]=17;buf[pos+2]=32;buf[pos+3]=255;continue}
     const band=a/r;
     const seam=abs(a-1)===0,near=band>.68;
     const spec=(sheen+.71*a)%71;
     const highlight=spec<2?.15:spec<4?.08:spec<12?.03:spec<19?-.035:0;
     const gain=(band<-.72?.82:band<-.5?1.03:band<0?1.09:band<.18?.68:near?.69:.83)
      +swash+highlight+flicker+edge*.03;
     const grain=texture[pos>>2];
     const line=a===-r?88:a===-r+1?-24:a===-2?25:a===0?67:seam?-26:a===r?53:0;
     const light=grain+line;
     buf[pos]=rgb[0]*gain+light+heat*(near?63:19);
     buf[pos+1]=rgb[1]*gain+light+heat*(near?20:5);
     buf[pos+2]=rgb[2]*gain+light+(1-heat)*(near?33:7)+max(0,temp-40)*.26;
     buf[pos+3]=255
    }
   }
   c.putImageData(img,0,0);
   return {cv,w,left,top,localTemp,screen:u=>clamp(round((geometry?geometry.place(u)/length:u)*w),0,w-1)}
  }
  return project
 }
 // Broken, perspective-compressed rings. Their radius follows water contact.
 function wave(c,x,y,r,col,seed){
  c.fillStyle=col;
  for(let j=0;j<74;j++){
   const a=j*PI/37;
   if(sin(5*a+seed)<-.34)continue;
   const dx=round(x+cos(a)*r),dy=round(y+sin(a)*r*.189);
   if(dx>20&&dx<460&&dy>78&&dy<131)c.fillRect(dx,dy,round(1+r*.06),1)
  }
 }
 function create(canvas){
  canvas.width=W;canvas.height=H;
  const c=canvas.getContext('2d',{alpha:false}),p=painter(c),{box,poly,grad,glow,gem,glint}=p;
  const cool=room(false),warm=room(true),front=rim(),project=billet();
  const defaultHeights=new Float32Array(97).fill(1);
  const defaultTemps=new Float32Array(97).fill(56);
  c.imageSmoothingEnabled=false;
  return function draw({phase='inspect',progress=0,time=0,temps=defaultTemps,heights=defaultHeights,focus=null,geometry}){
   const q=phase==='quench'?clamp(progress):0,t=time;
   const fire=phase==='temper'?ease(progress*5):phase==='finish'?1:0;
   const depth=ease(q/.29)*(1-ease((q-.71)/.29)),dip=round(61+depth*44);
   const y=dip+round(.8*sin(t*1.3)*(1-depth));
   const {cv,w,left,top,localTemp,screen}=project(temps,heights,geometry,t,fire);
   const effect=sin(PI*ease((q-.105)/.85));
   c.drawImage(cool,0,0);
   if(fire>0){
    c.globalAlpha=fire;c.drawImage(warm,0,0);
    for(let i=0;i<66;i++){
     const x=73+(i*129.76)%338,v=sin(t*4+i)*3+cos(t*9+i*1.34)*3;
     const h=7+v+sin(i*12+t)*6+sin(i*5.1)*7;
     if(h<4)continue;
     const a=x+4*sin(t*5+i);
     poly('#ff48155e',x-8,88,x-5,77,a,76-h,x+7,80,x+9,86);
     poly('#ffc02a99',x-5,87,x-3,79,a,82-h*.72,x+4,81,x+7,88)
    }
    glow(mid,84,205,31,'#ff82119f');
    for(let i=0;i<65;i++){
     const u=fract(i*.483+t*(.25+.027*(i%7))),x=55+i*131%370+7*sin(9*u+i),yy=107-u*103;
     c.globalAlpha=fire*sin(u*PI);
     box(x,yy,1,1+i%3,i%4?copper:cream);
     if(i%6===0)glow(x,yy,5,7,'#ff7e1c9c')
    }
    c.globalAlpha=1
   }
   if(fire<1){
    c.globalAlpha=1-fire;
    for(let i=0;i<118;i++){
     const a=sin(i*3+t*2);
     if(a>0)box(31+i*73%415+4*cos(i+t),80+(i*17)%49,1+a*7,1,'#a2fcff4b')
    }
    for(let i=0;i<6;i++)wave(c,75+i*66,97+13*sin(i*.55),8+fract(t*.5+i*.34)*37,'#79dfff5c',t*.7+i);
    // Ray-broken reflection of this exact frame of the workpiece.
    for(let i=0;i<26;i++){
     const at=round(116-depth*16)+i,shift=round(sin(i*3.23+t*2)*5+cos(i*.8+t*4)*4);
     if(at>130)break;
     c.globalAlpha=(1-fire)*(.19+.12*sin(i*3))*(1-i/26);
     c.drawImage(cv,0,round(41-i*1.39),w,1,left+shift,at,w,1)
    }
    c.globalAlpha=1
   }
   for(let i=0;i<28;i++){
    const x=(i*193+48)%460,y=(i*31+9)%72;
    if(sin(t*1.8+i*2)>.84)box(x,y,i%3?1:2,1,fire>.5?'#ffe28899':'#b3f4ff9a')
   }
   for(let i=0;i<10;i++){
    const k=floor((i+.5)*w/10),temp=localTemp[k],x=left+k;
    const col=temp>57?'#ff6d18aa':temp>35?'#ff40366a':'#43c9ff8c';
    glow(x,y,w*.128,17+.18*temp,col)
   }
   c.drawImage(cv,left,y-24);
   for(const u of [.061,.854]){
    const k=screen(u);tongs(c,p,left+k,y,top[k])
   }
   if(depth>0){
    c.save();c.beginPath();c.rect(20,89,W-40,41);c.clip();
    c.globalAlpha=depth;grad(20,89,W-40,41,'#69eaff77','#2778b05a','#053159b0');
    for(let i=0;i<106;i++){
     const x=left+i*149%w,y=89+i*41%35;
     box(x+sin(i+t*3)*2,y,1+(i%7),1,'#7ef7ff85')
    }
    for(let i=0;i<9;i++)wave(c,left+(i+.5)*w/9,96+i%3*6,8+fract(3*q+i*.17)*55,'#a1f8ffb3',i+q*3);
    c.restore();
    // Ballistic spray at contact, a small trail of drops on withdrawal.
    for(let i=0;i<102;i++){
     const a=(q-.11-(i%13)*.009)/(.2+(i%7)*.044);
     if(a<0||a>1)continue;
     const x=left+fract(i*.3777)*w+sin(i*11)*a*29,y=98-4*a*(1-a)*(8+32*abs(sin(i*33)));
     box(x,y,i%3?1:2,i%2?2:3,ice);
     if(i%6===0)glint(x,y,1,cream)
    }
    for(let i=0;i<19;i++){
     const a=(q-.765-i%4*.021)/.17;
     if(a<0||a>1)continue;
     const k=floor(fract(i*.477)*w);
     box(left+k,y+top[k]+a*a*24,1,3,ice)
    }
   }
   if(effect>0){
    for(let i=0;i<38;i++){
     const v=fract(q*1.8+i*.237),x=left+(i+.5)*w/38+sin(t*2+i)*4;
     const yy=92-v*(43+i%7*7),r=5+v*15;
     c.globalAlpha=effect*sin(PI*v)*.68;
     glow(x,yy,r,r*1.75,'#d2ffff8d');
     for(let j=0;j<6;j++)box(x+sin(i+j*.63+t*2)*4-r*.4,yy+j*3,r*.82,4,'#e3ffff38')
    }
    c.globalAlpha=1
   }
   if(phase==='finish'){
    for(let i=0;i<27;i++){
     const shine=sin(t*2.4+i*6.577);
     if(shine>.45){
      const k=floor(fract(i*.359)*w),x=left+k,h=y-top[k]-1-abs(sin(i*2))*12;
      glow(x,h,8,9,'#ffd47779');glint(x,h,round(2*shine),cream)
     }
    }
   }
   c.drawImage(front,0,0);
   const accent=fire>.5?'#ffa52b':'#4ce6fc';
   glow(mid,141,20,18,fire>.5?'#ff5c214c':'#19c7f44d');gem(mid,141,7,accent);gem(mid,141,4,'#fffce1');
   gem(mid,141,2,accent);
   if(Number.isFinite(focus)){
    const k=screen(clamp(focus)),x=left+k;
    for(const s of [-1,1]){
     const v=y+s*(top[k]+3);
     poly(ink,x,v-s,x+6,v+s*6,x-6,v+s*6);
     poly(cream,x,v+s,x+4,v+s*5,x-4,v+s*5)
    }
   }
  }
 }
 return {create}
})();
