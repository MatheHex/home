// A 480 × 208 pixel bench. The chamber is cached, the two strips use the
// same temperature scale and the same physical screen coordinates.
(() => {
  'use strict';
  const W=480, H=208, L=60, R=420;
  const stops=[
    [20,36,83,191],[55,24,186,218],[90,69,229,175],
    [110,206,234,105],[150,255,173,54],[200,255,78,53]
  ];
  const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
  const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
  const ink=(rgb,k=1,offset=0)=>'rgb('+rgb.map(v=>clamp(Math.round(v*k+offset),0,255)).join(',')+')';
  const colors=Array.from({length:721},(_,i)=>{
    const t=20+i/4;
    let j=1;
    while(t>stops[j][0]) j++;
    const [a,...start]=stops[j-1], [b,...end]=stops[j];
    const rgb=mix(start,end,(t-a)/(b-a));
    return {rgb,face:ink(rgb),light:ink(rgb,.77,59),shade:ink(rgb,.73),bevel:ink(rgb,.47)};
  });
  const color=t=>colors[clamp(Math.round((t-20)*4),0,720)];
  let c,back;
  const box=(x,y,w,h,fill)=>{c.fillStyle=fill;c.fillRect(x,y,w,h)};
  function fade(x,y,w,h,top,bottom){
    const g=c.createLinearGradient(0,y,0,y+h);
    g.addColorStop(0,top);g.addColorStop(1,bottom);
    box(x,y,w,h,g);
  }
  function halo(x,y,w,h,rgb,alpha){
    c.save();c.translate(x,y);c.scale(w,h);
    const g=c.createRadialGradient(0,0,0,0,0,1);
    const rgba='rgba('+rgb.join(',')+',';
    g.addColorStop(0,rgba+alpha+')');g.addColorStop(1,rgba+'0)');
    box(-1,-1,2,2,g);c.restore();
  }
  function bolt(x,y){
    box(x-2,y-1,5,4,'#080e19');box(x-1,y-2,3,5,'#080e19');
    box(x-1,y-1,3,3,'#546578');box(x-1,y-1,3,1,'#96adbd');box(x-1,y,2,1,'#202b3b');
  }
  function chamber(canvas){
    const bg=canvas.ownerDocument.createElement('canvas');
    bg.width=W;bg.height=H;c=bg.getContext('2d',{alpha:false});
    fade(0,0,W,H,'#0c1520','#111d2d');
    // Recessed back panels and a pair of rails behind the carriers.
    for(const y of [75,154]){
      fade(0,y-30,W,54,'#111e2d','#16293c');
      box(0,y-24,W,46,'#081221');
      box(0,y-23,W,1,'#314258');
      fade(0,y-22,W,44,'#172a3f','#0e1726');
      for(let x=2;x<W;x+=6)box(x,y-21,2,41,'#070e183d');
      for(let x=72;x<R;x+=72){
        box(x-5,y-23,10,47,'#080e19');
        box(x-4,y-22,8,44,'#25384b');box(x-4,y-22,1,44,'#425468');
        for(const v of [-19,19])box(x-1,y+v-1,2,2,'#09121c');
      }
      box(0,y+22,W,1,'#293b50');
      box(43,y-18,395,40,'#060a1399');
      box(55,y-17,372,34,'#040b15');
      box(56,y-16,370,1,'#263951');
      box(58,y+16,365,1,'#405165');
      // Insulated end caps, twin retaining screws and split steel jaws.
      box(419,y-19,48,41,'#050b14');box(422,y-21,40,44,'#050b14');
      fade(422,y-19,42,39,'#526379','#273449');
      box(423,y-19,40,1,'#8493a1');box(423,y+16,40,3,'#172436');
      box(421,y-15,11,31,'#151d2b');
      box(421,y-14,3,29,'#b6bec2');box(424,y-14,4,29,'#748390');
      box(425,y-13,2,24,'#8e9ca3');box(421,y+10,7,4,'#4e5e69');
      box(433,y-16,13,32,'#1a2634');box(434,y-15,10,29,'#394e60');
      box(435,y-15,2,29,'#697e8b');
      for(let n=0;n<5;n++){
        box(438,y-11+n*5,5,2,'#141f2d');
        box(438,y-9+n*5,5,1,'#596874');
      }
      bolt(455,y-12);bolt(455,y+11);
      box(448,y-5,18,10,'#0a1422');box(448,y-4,18,6,'#455668');
      box(448,y-4,18,1,'#79889a');box(451,y-2,13,2,'#1c2a3e');
      // Contact housings frame the active copper terminals at the left.
      box(9,y-20,48,42,'#050b14');box(12,y-22,39,45,'#050b14');
      fade(10,y-19,45,38,'#405267','#203143');
      box(11,y-19,43,1,'#778c9e');
      box(11,y+16,43,3,'#111c2a');box(14,y-16,33,32,'#0c1421');
      box(48,y-16,12,33,'#0a111d');box(49,y-15,9,31,'#586674');
      for(const yy of [-13,13])bolt(44,y+yy);
    }
    // Side uprights stay clear of the two label areas.
    for(const x of [0,468]){
      box(x,0,12,H,'#070e18');box(x+2,0,8,H,'#1e2b3c');
      box(x+3,0,1,H,'#354658');box(x+8,0,2,H,'#101c29');
      for(const y of [12,48,104,181,199])bolt(x+6,y);
    }
    for(const y of [0,190]){
      box(12,y,456,2,'#070e19');box(12,y+2,456,1,'#27374b');
    }
    fade(11,193,457,15,'#172434','#0b131e');
    for(let x=21;x<460;x+=9){
      if((x>54&&x<130)||(x>348&&x<424)){
        box(x,196,5,6,'#07101b');box(x,202,5,1,'#2b394a');
      }
    }
    for(const x of [23,145,335,456])bolt(x,199);
    let seed=17;
    for(let i=0;i<850;i++){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      box(seed%W,(seed>>>16)%H,1,1,seed&2?'#a6dfff09':'#00000014');
    }
    return bg;
  }
  function heater(temp,time){
    const t=clamp((temp-20)/180,0,1);
    const metal=t<.23?mix([55,103,182],[196,105,65],t/.23):
      mix([196,105,65],[255,125,55],(t-.23)/.77);
    const wire=t<.23?mix([74,176,255],[255,146,56],t/.23):
      mix([255,146,56],[255,235,139],(t-.23)/.77);
    const pulse=.5+.5*Math.sin(time*2.7);
    halo(27,115,42,91,metal,.18+t*.16);
    box(16,86,19,57,'#08111b');box(18,86,15,56,ink(metal,.46));
    box(19,86,11,56,ink(metal,.86));box(20,86,3,56,ink(metal,1,28));
    box(26,86,2,56,ink(metal,.62));
    for(const y of [98,124]){
      box(15,y,21,6,'#07111c');box(15,y+1,21,3,'#4f6272');
      box(15,y+1,21,1,'#899cac');box(19,y+1,3,3,'#96a8b4');
    }
    for(const y of [75,154]){
      halo(37,y,47,32,metal,.20+t*(.23+.08*pulse));
      box(36,y-10,20,21,ink(metal,.58));box(36,y-9,20,15,ink(metal,.86));
      box(36,y-9,20,2,ink(metal,1,32));
      box(50,y-14,10,29,ink(metal,.56));box(51,y-14,7,26,ink(metal));
      box(51,y-14,7,2,ink(metal,1,46));box(52,y-11,2,23,ink(metal,1,25));
      box(56,y-12,2,24,ink(metal,.75));box(59,y-14,1,29,ink(wire));
      for(let i=0;i<6;i++){
        const v=y-16+6*i;
        box(14,v,24,5,'#0a111a');box(15,v,22,4,ink(metal,.55));
        box(16,v,19,3,ink(metal,.88));box(17,v,16,1,ink(metal,1,40));
        box(18,v+1,13,1,ink(wire,.84+.16*Math.sin(time*2-i*.6)));
        box(33,v,2,3,ink(metal,.71));
      }
      box(39,y-5,6,10,'#251f25');box(40,y-4,4,8,ink(wire,.9+pulse*.1));
    }
  }
  function coupon(temps,y,band,time){
    // Soft reflected light is outside the flat, calibrated colour face.
    for(let i=1;i<21;i+=3)halo(L+i*18,y,51,27,color(temps[i]).rgb,.22);
    for(let x=L;x<=R;x++){
      const u=(x-L)/18,i=Math.min(19,Math.floor(u));
      const p=color(temps[i]+(temps[i+1]-temps[i])*(u-i));
      box(x,y-14,1,29,p.bevel);box(x,y-14,1,1,p.light);
      box(x,y-13,1,24,p.face);box(x,y+11,1,2,p.shade);
    }
    box(L,y-12,361,1,'#ffffff20');box(L,y+9,361,1,'#06102420');
    box(L,y+14,361,1,'#02070e55');
    for(let i=0;i<=20;i++){
      const x=L+i*18,h=i%5===0?5:3;
      box(x,y+13-h,1,h,'#050e1f85');
      if(i<20)box(x+1,y+13-h,1,h,'#ffffff52');
    }
    // The white centre pin and a small readout lamp on its connector.
    const t=temps[10],ok=Math.round(t*10)>=band[0]*10&&Math.round(t*10)<=band[1]*10;
    const lamp=ok?[117,255,191]:color(t).rgb;
    box(239,y-15,3,30,'#0711268c');box(240,y-15,1,30,'#ffffff');
    box(234,y-24,13,8,'#060b15');box(235,y-24,11,6,'#57697c');
    box(235,y-24,11,1,'#9bafbc');box(236,y-23,9,4,'#101b28');
    box(237,y-22,7,2,ink(lamp));
    if(ok)halo(240,y-21,12,7,lamp,.25+.12*Math.sin(time*4));
    box(237,y-17,7,2,'#ffffff');box(238,y-15,5,1,'#ffffff');
    box(237,y+15,7,2,'#ffffff');box(238,y+14,5,1,'#ffffff');
  }
  window.drawLab=function drawLab(canvas,samples,sourceTemp,time,band=[90,110]){
    if(canvas.width!==W)canvas.width=W;
    if(canvas.height!==H)canvas.height=H;
    if(!back)back=chamber(canvas);
    c=canvas.getContext('2d',{alpha:false});
    c.save();c.setTransform(1,0,0,1,0,0);c.imageSmoothingEnabled=false;
    c.drawImage(back,0,0);
    heater(sourceTemp,time);
    coupon(samples[0].temps,75,band,time);
    coupon(samples[1].temps,154,band,time);
    c.restore();
  };
})();
