// All four stages share a single continuous game object. Only the last frame
// of the merge commits the new billet to the active run.
window.EmberFold=(()=>{
 'use strict';
 const W=480,H=236,X=W/2,Y=H/2;
 const {cos,sin,PI,abs,round,max,min}=Math;
 const clamp=x=>min(1,max(0,x));
 const ease=x=>{const a=clamp(x);return a*a*(3-2*a)};
 const dark='#0d0c18',light='#fff4d4',gold='#ffb362',cyan='#7cf7f2';
 const powders=[cyan,'#b69dff',light,'#55e3f1'];
 function art(c){
  function b(x,y,w,h,col){
   c.fillStyle=col;c.fillRect(round(x),round(y),round(w),round(h))
  }
  function poly(col,...p){
   c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(round(p[i]),round(p[i+1]));
   c.closePath();c.fillStyle=col;c.fill()
  }
  function diamond(x,y,w,h,col){poly(col,x-w,y,x,y-h,x+w,y,x,y+h)}
  function gleam(x,y,size,col){
   const r=round(size);
   if(r<1)return;
   b(x-r,y,2*r+1,1,col);b(x,y-r-1,1,2*r+3,col);b(x-1,y-1,3,3,col);b(x,y,1,1,'#fff')
  }
  function glow(x,y,r,col,t=1){
   if(r<=0)return;
   c.save();c.globalCompositeOperation='lighter';c.translate(x,y);c.scale(1,t);
   const g=c.createRadialGradient(0,0,0,0,0,r);
   g.addColorStop(0,col);g.addColorStop(1,'#00000000');
   b(-r,-r,r*2,r*2,g);c.restore()
  }
  function grad(x,y,w,h,...colors){
   const g=c.createLinearGradient(0,y,0,y+h);
   colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));b(x,y,w,h,g)
  }
  function bolt(x,y){
   b(x-3,y-3,7,7,dark);b(x-2,y-2,5,5,'#815046');b(x-2,y-2,4,2,'#e69f57');b(x-1,y-2,2,1,light)
  }
  return {b,poly,diamond,gleam,glow,grad,bolt}
 }
 // The alcove is drawn once per visit. No texture changes between frames.
 function alcove(){
  const room=document.createElement('canvas');room.width=W;room.height=H;
  const c=room.getContext('2d'),{b,diamond,bolt,glow,grad,poly}=art(c);
  let seed=123;
  const rnd=n=>Math.floor(n*((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296));
  b(0,0,W,H,dark);
  for(let y=-10;y<220;y+=19){
   for(let x=-rnd(45);x<W;){
    const w=30+rnd(24);
    b(x+1,y+1,w-2,17,['#232332','#23212e','#272334','#201f29'][rnd(4)]);
    b(x+2,y+1,w-5,1,'#433342');b(x+1,y+15,w-1,3,'#181522');
    for(let k=0;k<8;k++)b(x+2+rnd(w-8),y+3+rnd(11),1+rnd(6),1,'#14122085');
    x+=w
   }
  }
  // Brass-rimmed recess and a celestial dial behind the billet.
  for(const [radius,color] of [[149,dark],[146,'#4b3440'],[142,'#2b2330'],[132,dark],[130,'#704840'],[129,'#111522']]){
   c.beginPath();c.arc(X,Y,radius,0,2*PI);c.fillStyle=color;c.fill()
  }
  glow(X,Y,129,'#1433546e');
  for(let i=0;i<96;i++){
   const a=PI*i/48,dx=cos(a),dy=sin(a),q=i%6===0;
   const x=X+138*dx,y=Y+138*dy;
   if(q){bolt(x,y);diamond(X+109*dx,Y+109*dy,3,3,'#645052')}
   else b(x,y,1,2,'#765655');
   if(i%2===0){
    c.save();c.translate(X+119*dx,Y+119*dy);c.rotate(a);b(-2,0,q?11:5,1,q?'#765656':'#383344');c.restore()
   }
  }
  for(let i=0;i<106;i++){
   const a=rnd(9999),d=rnd(120);
   b(X+d*cos(a),Y+d*sin(a),rnd(2)+1,1,['#626c894c','#96817480','#97def26a'][rnd(3)])
  }
  for(const side of [-1,1]){
   c.save();c.translate(X,0);c.scale(side,1);
   b(197,0,41,220,'#130f19');b(204,0,20,217,'#38212c');b(204,0,3,210,'#794437');
   for(let j=0;j<89;j++)b(206+rnd(17),rnd(201),1,2+rnd(13),j%2?'#27151d':'#563032');
   for(const y of [13,169]){
    b(197,y,39,16,dark);b(199,y+2,35,10,'#302e40');b(199,y+2,35,1,'#70505b');
    bolt(206,y+6);bolt(227,y+6)
   }
   for(let i=0;i<10;i++){
    const x=158,y=i*6;
    b(x-1,y-1,3,7,dark);b(x,y,1,6,'#b47b45');
    if(i%2===0){b(x-4,y,9,9,dark);b(x-3,y,7,7,'#804638');b(x-2,y+1,5,5,'#231729');b(x-3,y,1,4,gold)}
   }
   c.translate(158,68);
   glow(0,6,66,'#d64b1355');
   poly(dark,-6,-15,6,-15,18,-4,14,16,0,30,-14,16,-18,-4);
   poly('#945634',-4,-13,4,-13,15,-4,-15,-4);
   grad(-11,-1,22,16,'#ff6a29','#ffca59','#f05922');
   b(-6,1,12,12,'#ffdb82');b(-4,2,8,9,light);
   for(const x of [-7,5])b(x,-1,2,16,'#733a2a');
   b(-16,-5,32,2,gold);b(-12,16,24,1,'#bf7439');diamond(0,22,3,4,gold);
   glow(0,6,33,'#ff660e66');c.restore()
  }
  grad(0,201,W,35,'#100f1b','#55302a','#201c2c');
  for(let y=205;y<=238;y+=11){
   b(0,y,W,2,'#100d19');b(0,y+2,W,1,'#694032');
   for(let i=0;i<90;i++)b(rnd(W),y+3+rnd(7),2+rnd(22),1,['#d7764338','#100c1870'][rnd(2)])
  }
  glow(X,205,151,'#c844196c',.17);return room
 }

 // Generate a curved strip in material order. A central arc takes up more
 // of the strip as the two ends lift. Its outer faces track the old dents.
 function strip(c,a,cells,ore,bend,close,turn,polish,time){
  const angle=bend*PI/2,R=55-45*close,arc=R*angle,len=174;
  const rise=R*(1-cos(angle))+(len-arc)*sin(angle);
  const rot=turn*PI/2,rx=cos(rot),ry=sin(rot);
  const node=(u,edge)=>{
   const l=abs(u)*len,sign=u<0?-1:1;
   const v=min(l/R,angle),d=max(0,l-arc);
   let h=10;
   if(cells?.length){
    const cell=cells[round((u+1)*.5*(cells.length-1))];
    h-=clamp(1-cell.height)*6*(1-close)
   }
   const r=R+h*edge;
   const x=sign*(sin(v)*r+d*cos(angle)),y=rise*.5-R+r*cos(v)-d*sin(angle);
   return [X+x*rx-y*ry,Y+x*ry+y*rx]
  };
  const n=180;
  function stripe(col,top,bottom,shift=0){
   c.beginPath();
   for(let i=0;i<=n;i++){
    const [x,y]=node(i/90-1,top);c.lineTo(x,y+shift)
   }
   for(let i=n;i>=0;i--){
    const [x,y]=node(i/90-1,bottom);c.lineTo(x,y+shift)
   }
   c.fillStyle=col;c.fill()
  }
  for(let j=0;j<=19;j++){
   const [x,y]=node(j/9.5-1,0);a.glow(x,y,43,'#d8451330')
  }
  stripe(dark,-1.2,1.2,6);
  stripe('#78282d',-1.04,1.06,4);
  stripe('#c54628',-1,1,2);
  stripe('#ed692e',-1,1);
  stripe('#ff9b41',-.84,.84);
  stripe(['#ffd287','#ccdbff','#ffe57c'][ore]||'#ffd287',-.7,.61);
  stripe('#ffecb8',-.4,.16);stripe('#fffcdc',-.85,-.7);
  stripe('#9e2727',.81,.95);stripe('#ffbe58',.55,.65);
  const wave=sin(1.9*time);
  for(let j=1;j<120;j++){
   const u=j/60-1,v=.55*sin(j*37.3);
   const [x,y]=node(u,v),[x1,y1]=node(u+.01,v+.04);
   a.b(x,y,max(1,abs(x-x1)),max(1,abs(y-y1)),j%5?'#f77c294d':'#fff9dddb');
   if(j%4===0){const [xx,yy]=node(u,.9);a.b(xx,yy,2,1,'#ffbe6e')}
   if(j%11===0){
    const [xx,yy]=node(u,-.22);a.glow(xx,yy,16+wave*3,'#ffc34d35')
   }
  }
  if(close<1)for(const side of [-1,1]){
   const [x,y]=node(side,0);a.glow(x,y,16,'#ffe6a96a')
  }
  if(bend===0){
   for(const side of [-1,1]){
    const x=X+side*174;
    a.b(x-1,Y-10,2,24,'#9d4c36');a.b(x,Y-7,1,13,light)
   }
  }
  if(polish>0){
   c.save();c.globalAlpha=polish;
   a.grad(159,Y-17,163,35,'#ffdf92','#ff9b4c','#d45139','#ad322a','#ff7026','#fbaa4b','#ae422e');
   for(let i=0;i<156;i++){
    const x=160+i,y=sin(i/9)+2*sin(i/29);
    for(let j=0;j<5;j++){
     const yy=y*.63+sin(i/7+j)+Y-13+j*6;
     a.b(x,yy,1,1,['#ffebae9e','#ffb449b9','#99294580','#ffd8608a','#a7312189'][j])
    }
   }
   a.b(161,Y-1,163,3,'#793a39');a.b(161,Y,164,1,'#ffc978');
   a.b(174,Y-18,146,1,light);a.b(322,Y-16,2,32,'#ffc387');
   a.glow(X,Y,93,'#ff761127',.39);
   for(let j=-2;j<=2;j++){
    const x=X+j*28;
    a.diamond(x,Y,7,7,'#823e31');a.diamond(x,Y,5,5,'#38243a');a.diamond(x,Y,3,3,cyan);
    a.glow(x,Y,12,'#46cece99')
   }
   const gleamX=X+75*sin(time*.84);
   a.gleam(gleamX,Y-18,3,light);
   c.restore()
  }
 }
 function die(c,a,entry,close){
  if(!entry)return;
  const edge=67+195*(1-entry)-45*close;
  for(const s of [-1,1]){
   c.save();c.translate(X,0);c.scale(s,1);c.translate(round(edge),0);
   for(const y of [84,139]){
    a.b(12,y-2,250,23,dark);
    a.grad(12,y,250,17,'#545375','#a3a6ba','#3f445d','#1d2135','#4f4657');
    for(let x=65;x<240;x+=44){
     a.b(x,y-1,7,19,'#141627');a.b(x,y,3,17,'#c17642');a.b(x+1,y,2,4,'#ffd497')
    }
   }
   a.poly(dark,-2,42,13,32,47,32,62,48,62,177,41,200,8,201,-2,190);
   a.poly('#41354b',1,45,15,35,45,35,59,49,59,175,40,197,11,197,1,187);
   a.poly('#758198',1,45,15,35,45,35,59,49,18,49,9,55,1,55);
   a.poly('#b4c8d8',1,45,15,35,45,35,41,38,16,38,5,47);
   a.poly('#62657d',11,54,20,47,50,47,56,53,56,170,38,190,11,190);
   a.poly('#22243b',15,56,21,49,48,49,53,55,53,166,36,186,15,186);
   a.b(2,47,7,138,'#928192');a.b(0,43,2,144,'#ffd494');
   a.b(4,47,2,137,'#d57e4c');a.b(7,51,3,129,'#4d3b50');
   for(const y of [59,74,150,165])a.b(20,y,26,4,'#404058');
   for(const y of [65,157])a.b(23,y,21,2,'#ab714f');
   for(const y of [57,171])a.bolt(32,y);
   for(const [r,color] of [[25,'#0d111e'],[22,'#985437'],[20,gold],[17,'#302034'],[10,cyan],[7,'#0c6a83'],[4,light]])a.diamond(32,Y,r*.78,r,color);
   a.glow(32,Y,17,'#28c3dc82');a.glow(4,Y,15,'#ff660633',5);
   c.restore()
  }
 }
 function dust(c,a,amount,close,time){
  if(amount<=0||close>.97)return;
  c.save();c.globalAlpha=1-close;
  const extent=(1-close)*39;
  const scatter=clamp(amount*1.62-.12);
  const neck=X+sin(scatter*PI*2)*21;
  if(amount<1){
   // Small celestial flask sweeps the mouth of the U.
   c.save();c.translate(round(neck),round(50*ease(min(amount,1-amount)*7)-10));c.rotate(-.45);
   a.poly('#0c162f',-7,0,-7,-8,-17,-18,-17,-31,-10,-41,10,-41,17,-31,17,-18,7,-8,7,0);
   a.poly('#6fc0cd',-5,0,-5,-9,-15,-19,-15,-30,-9,-39,9,-39,15,-30,15,-19,5,-9,5,0);
   a.poly('#114167',-4,0,-4,-9,-13,-20,-13,-29,-8,-37,8,-37,13,-29,13,-20,4,-9,4,0);
   a.diamond(0,-24,10,11,'#437ee2');a.diamond(0,-24,7,8,cyan);a.gleam(0,-24,4,light);
   a.b(-8,-6,16,5,'#bd6e32');a.b(-8,-6,16,2,light);
   a.glow(0,-22,19,'#43cbf84e');c.restore()
  }
  if(amount>.35){
   const strength=ease((amount-.35)/.62);
   a.glow(X,168,52*strength,'#47c9e251',.55);
   for(const side of [-1,1])a.glow(X+side*extent,111,14*strength,'#4ae0ff75',5)
  }
  for(let j=0;j<152;j++){
   const q=(j+.5)/152,fall=clamp((amount-.06-q*.58)/.35);
   if(!fall)continue;
   const side=j%2?-1:1;
   const h=abs(sin(j*3.5723)),endX=side*extent*(1-.13*h);
   const x=X+(1-fall)*sin((q*.93)*2*PI)*21+fall*endX+sin(j*34+time*2.3)*(2+9*(1-fall));
   const y=43+(101*h+12+25*(j%3===0))*fall*fall+sin(time*3+j)*1.5;
   a.b(x,y,j%3?1:2,2,powders[j%4]);
   if(j%8===0){a.glow(x,y,10,'#22a1f369');a.gleam(x,y,2+sin(time*3+j),cyan)}
  }
  for(let i=0;i<30;i++){
   if(i>amount*34)break;
   const x=X+extent*sin(20*i),y=176-sin(i*20)**2*18+sin(time*4+i)*2;
   a.b(x,y,2,2,powders[i%4]);a.glow(x,y,8,'#1ac2fc64')
  }
  c.restore()
 }
 function paint(canvas,room,model,phase,time,direction){
  const c=canvas.getContext('2d'),a=art(c);
  const fold=ease(phase),fuse=clamp(phase-3),close=ease(fuse/.44);
  const turn=ease((fuse-.48)/.4),polish=ease((fuse-.88)/.12);
  const entry=ease(phase-1)*(1-ease((fuse-.4)/.24));
  c.save();c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
  c.imageSmoothingEnabled=false;c.drawImage(room,0,0);
  for(let i=0;i<42;i++){
   const x=14+(i*47.47)%448+sin(i+time)*5,y=209-(i*87.5+time*(7+i%8))%203;
   a.b(x,y,i%5?1:2,1,'#f48f497d');if(i%7===0)a.glow(x,y,5,'#ff803f56')
  }
  a.glow(X,204,145-(fold-turn)*62,'#e75d1b55',.11);
  die(c,a,entry,close);
  strip(c,a,model?.geometry?.cells,model?.ore,fold,close,turn,polish,time);
  dust(c,a,clamp(phase-2),close,time);
  if(fuse>0&&fuse<1){
   const flash=sin(PI*ease((fuse-.22)/.7));
   a.glow(X,Y,108*flash,'#ffa34498',1.35);
   const spread=clamp((fuse-.32)/.68);
   for(let i=0;i<64&&spread>0;i++){
    const t=i*34,r=spread*(40+115*abs(cos(i*7.89)));
    const x=X+cos(t)*r,y=Y+sin(t)*r*.76;
    a.gleam(x,y,(1-spread)*(2+3*abs(sin(i))),i%3?gold:cyan)
   }
  }
  if(direction&&phase<1){
   const y=Y+24+fold*65;
   a.diamond(X,y,7,7,dark);a.diamond(X,y,5,5,light);a.diamond(X,y,3,3,gold);
   for(let i=0;i<3;i++)a.diamond(X,y+12+i*8+sin(time*3)*2,2,2,['#ffbe69','#ffbe6999','#ffbe695f'][i])
  }
  c.restore()
 }

 // Retain the original artwork for pre-fusion V13 collection cards.
 // Carved symbols are drawn as matching geometry, rather than font characters.
 const shapes=[
  'M0 -21L17 0 0 21 -17 0Z M-8 0L0 -9 8 0 0 9Z M-21 0H-17 M17 0H21',
  'M0 20V-18 M-15 -17V-3L0 8 15 -3V-17 M-7 -12L0 -20 7 -12 M-7 20H7',
  'M0 -22L6 -7 19 0 6 7 0 22 -6 7 -19 0 -6 -7Z M-14 -15L-10 -11 M14 -15L10 -11 M14 15L10 11 M-14 15L-10 11',
  'M0 -20L18 15H-18Z M-10 0L0 20 10 0 M-5 0H5',
  'M-16 -10L0 -20 16 -10V10L0 20 -16 10Z M-16 -10L0 0 16 -10 M0 0V20'
 ];
 let runes;
 function draw(canvas,marks,state){
  const X=p=>30+5.4*p;
  const slots=[10,30,50,70,90],back=i=>(i+2)%5;
  const mint='#69eddb',amber='#ffb663',ice='#f1fffd',data={best:[]};
  for(const f of state?.folds||[]){
   if(!Number.isInteger(f.at))continue;
   const at=f.at,i=slots.findIndex((x,j)=>Math.abs((x+slots[back(j)])/2-at)<=4);
   if(i<0)continue;
   const q=100-15*Math.abs((slots[i]+slots[back(i)])/2-at);
   if(q>(data.best[i]?.q||0))data.best[i]={at,q}
  }

  const c=canvas.getContext('2d');
  if(!c||!canvas.width||!canvas.height)return;
  const h=150;
  const top=7,bottom=h-top,m=h/2,ys=45,yt=h-ys,size=.88;
  const rect=(x,y,w,l,col)=>{c.fillStyle=col;c.fillRect(x,y,w,l)};
  function path(points,color,width=1,fill=false){
   c.beginPath();
   for(let k=0;k<points.length;k+=2)c.lineTo(points[k],points[k+1]);
   if(fill){c.closePath();c.fillStyle=color;c.fill()}
   else {c.strokeStyle=color;c.lineWidth=width;c.stroke()}
  }
  function glow(x,y,r,col){
   const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');
   rect(x-r,y-r,r*2,r*2,g)
  }
  function diamond(x,y,r,col){path([x-r,y,x,y-r,x+r,y,x,y+r],col,0,true)}
  function glyph(i,x,y,col,opacity,s=1){
   if(!runes)runes=shapes.map(d=>new Path2D(d));
   c.save();c.translate(x,y);c.scale(size*s,size*s);c.globalAlpha=opacity;
   c.lineJoin='round';c.lineCap='round';c.strokeStyle=col;c.lineWidth=3.1;
   c.shadowColor=col;c.shadowBlur=7*canvas.width/600;c.stroke(runes[i]);
   c.restore()
  }
  function seal(x,y,lit,col){
   for(const d of [-1,1]){
    if(lit)glow(x+d*36,y,14,col+'80');
    diamond(x+d*36,y,lit?5:3,lit?col:'#465166');
    if(lit)diamond(x+d*36,y,2,ice)
   }
  }
  c.save();c.setTransform(canvas.width/600,0,0,canvas.height/h,0,0);
  rect(0,0,600,h,'#0a0f16');
  const bevel=c.createLinearGradient(0,top,0,bottom);
  ['#4a626c','#152633','#101623','#251e21','#675143'].forEach((v,i)=>bevel.addColorStop(i*.25,v));
  rect(17,top,566,bottom-top,bevel);rect(20,top+3,560,bottom-top-6,'#0f1621');
  for(let j=0;j<5;j++){
   const x=X(slots[j]);
   glow(x,ys,56,'#18778252');glow(x,yt,56,'#bc6e1e38');
   for(const d of [-1,1]){
    const color=d<0?'#4d908e66':'#b4834b61',y=d<0?top+9:bottom-9;
    path([x-54,y,x-20,y,x-14,y-d*5,x+14,y-d*5,x+20,y,x+54,y],color,1.5);
    for(let k=-1;k<=1;k++)diamond(x+8*k,y,2.5,color)
   }
   path([x-54,m-9,x-44,m,x-9,m,x,m-5,x+9,m,x+44,m,x+54,m-9],'#455161',1.5);
   path([x-54,m+9,x-44,m,x-9,m,x,m+5,x+9,m,x+44,m,x+54,m+9],'#455161',1.5);
   diamond(x,m,3,data.best[j]?ice:'#657082')
  }
  // Repeating chiselled edge and corner details.
  for(const sign of [-1,1]){
   const x=sign<0?18:582;
   for(const d of [-1,1]){
    const y=d<0?top+2:bottom-2;
    path([x-sign*38,y,x,y,x,y-d*22,x-sign*6,y-d*28],d<0?'#94ded8':'#eeb469',3);
    diamond(x-sign*10,y-d*10,3,d<0?mint:amber)
   }
   path([x,m-13,x-sign*10,m,x,m+13,x+sign*10,m],'#b8895b',2,true);diamond(x,m,5,'#2e2a31')
  }
  for(let i=0;i<5;i++){
   const j=back(i),x=X(slots[i]),source=X(slots[j]),layer=data.best[i];
   seal(source,ys,marks[1][j],mint);seal(x,yt,marks[0][i],amber);
   glyph(i,source,ys,mint,marks[1][j]?1:.75);
   if(layer){
    glow(x,yt,44,'#38f6cb44');
    glyph(i,X(2*layer.at-slots[j]),yt,mint,.86);
    if(marks[1][j])diamond(x,yt+24,4,mint);
    if(layer.q===100){
     const r=23;
     for(const s of [-1,1])for(const d of [-1,1]){
      path([x+s*(r-10),yt+d*r,x+s*r,yt+d*r,x+s*r,yt+d*(r-10)],mint,2)
     }
    }
   }
   glyph(i,x,yt,layer?.q===100?ice:amber,layer?.q===100||marks[0][i]?1:.86)
  }
  c.restore()
 }
 const steps=[
  ['U 形对折','整块钢坯','向下拖动钢坯，或点下方按钮，让两端一起抬起。','开始对折','正在弯折'],
  ['模具','U 形钢坯','两端已经竖起。放入模具，固定两侧。','放入模具','模具就位中'],
  ['融合粉','模具就绪','让发光的融合粉落进两层之间。','撒入融合粉','正在撒粉'],
  ['融合','融合粉已加入','确认后两层将合成一块厚坯，无法撤销。','融合成厚坯','正在融合'],
  ['','厚坯已成形','液压锤已解锁。回到工坊，继续压薄新坯。','返回工坊','']
 ];
 const durations=[1200,750,1350,1600];
 let active=null;
 function open({model,onFuse,onClose}={}){
  if(active)return;
  const d=document.createElement('dialog');
  d.className='ember-fold';d.setAttribute('aria-labelledby','ef-heading');d.setAttribute('aria-describedby','ef-hint');
  d.innerHTML=`
   <div class="ef-title">
    <h2 id="ef-heading">整坯对折</h2>
    <button id="ef-cancel" type="button" aria-label="关闭对折窗口"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5L19 19M19 5L5 19"/></svg></button>
   </div>
   <ol class="ef-steps" aria-label="融合进度">${steps.slice(0,4).map(([name],i)=>'<li id="ef-step'+i+'"><span>'+name+'</span></li>').join('')}</ol>
   <canvas id="ef-tile" width="480" height="236" role="img"></canvas>
   <div id="ef-hint" role="status"><strong id="ef-state"></strong><span id="ef-help"></span></div>
   <div class="ef-actions">
    <button id="ef-undo" type="button">上一步</button>
    <button id="ef-commit" type="button" autofocus></button>
   </div>`;
  const el=id=>d.querySelector('#ef-'+id);
  const tile=el('tile'),btn=el('commit'),undo=el('undo'),room=alcove();
  const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  let phase=0,step=0,closed=false,anim=null,frame=0,drag=null,last=-Infinity;
  function show(){
   const info=steps[step],busy=!!anim;
   d.dataset.step=step;d.dataset.busy=busy?'yes':'no';
   el('state').textContent=info[1];el('help').textContent=info[2];
   tile.setAttribute('aria-label',info[1]);
   btn.textContent=busy?(anim.to>step?info[4]:'正在还原'):info[3];
   btn.setAttribute('aria-disabled',String(busy));undo.disabled=busy||step===0||step===4;
   undo.hidden=step===4;
   for(let i=0;i<4;i++){
    const item=el('step'+i);
    item.dataset.state=i===step?'active':i<step?'done':'pending';
    if(i===step)item.setAttribute('aria-current','step');else item.removeAttribute('aria-current')
   }
  }
  function render(now){
   last=now;paint(tile,room,model,phase,reduced?0:now/1000,step===0&&!anim)
  }
  function tick(now){
   frame=0;
   if(closed||!d.open)return;
   if(anim){
    const p=reduced?1:clamp((now-anim.start)/anim.duration);
    phase=anim.from+(anim.to-anim.from)*p;
    if(p>=1){
     step=phase=anim.to;anim=null;show();
     if(step===4)onFuse?.()
    }
    if(closed)return;
    render(now)
   }else if(now-last>=1000/22)render(now);
   if(!reduced||anim)frame=requestAnimationFrame(tick)
  }
  function go(to){
   if(anim||closed||step===4||to<0||to>4)return;
   const duration=max(150,abs(to-phase)*durations[max(0,min(3,to,Math.floor(phase)))]);
   anim={from:phase,to,start:performance.now(),duration};show();
   if(!frame)frame=requestAnimationFrame(tick)
  }
  function leave(){
   if(closed)return;
   closed=true;cancelAnimationFrame(frame);
   if(d.open)d.close();
   d.remove();active=null;onClose?.()
  }
  function commit(){
   if(anim||drag||closed)return;
   if(step===4)leave();else go(step+1)
  }
  function pointer(ev){
   if(drag?.id!==ev.pointerId)return;
   phase=clamp((ev.clientY-drag.y)/drag.travel);render(performance.now())
  }
  tile.onpointerdown=ev=>{
   if(step||anim||drag||ev.button!==0||!ev.isPrimary)return;
   const r=tile.getBoundingClientRect();
   if(!r.height||abs((ev.clientY-r.top)/r.height-.5)>.23)return;
   drag={id:ev.pointerId,y:ev.clientY,travel:r.height*.3};tile.setPointerCapture(ev.pointerId)
  };
  tile.onpointermove=pointer;
  tile.onpointerup=ev=>{
   if(drag?.id!==ev.pointerId)return;
   pointer(ev);drag=null;go(phase>=.65||phase===0?1:0)
  };
  tile.onpointercancel=tile.onlostpointercapture=ev=>{
   if(drag?.id!==ev.pointerId)return;drag=null;go(0)
  };
  btn.onclick=commit;
  undo.onclick=()=>{if(!undo.disabled){btn.focus({preventScroll:true});go(step-1)}};
  el('cancel').onclick=leave;
  d.oncancel=e=>{e.preventDefault();leave()};d.onclose=leave;
  d.onkeydown=e=>{
   e.stopPropagation();
   if(e.key==='Escape'){e.preventDefault();leave()}
   else if((e.key==='Enter'||e.key===' ')&&e.repeat)e.preventDefault()
  };
  d.onclick=e=>{
   if(e.target!==d)return;
   const r=d.getBoundingClientRect();
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)leave()
  };
  document.body.appendChild(d);active=d;show();d.showModal();
  btn.focus({preventScroll:true});render(performance.now());
  if(!reduced)frame=requestAnimationFrame(tick)
 }
 return {open,draw}
})();
