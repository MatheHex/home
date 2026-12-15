// A tiny pixel-art renderer for two connected rooms. The art and particles are drawn locally.
window.Workshop = (() => {
'use strict';
const W=480,H=224, span=316, L=58, R=412, Y=133, {sin,cos,round,floor,max,min,abs,PI,pow}=Math;
let c, seed=12, scene,front,bench,fire,fireTick=-1,oldAir,embers=[],bits=[],floats=[],ripples=[],clock=0;
function surface(w,h){const t=document.createElement('canvas');t.width=w;t.height=h;return t}
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function int(a,b){return floor(rand()*(b-a+1))+a}
function pick(a){return a[floor(rand()*a.length)]}
function clamp(n,lo=0,hi=1){return min(hi,max(lo,n))}
function b(x,y,w,h,col){c.fillStyle=col;c.fillRect(round(x),round(y),round(w),round(h))}
function line(x,y,u,v,col,d=1){const n=max(abs(u-x),abs(v-y),1);for(let j=0;j<=n;j++)b(x+(u-x)*j/n,y+(v-y)*j/n,d,d,col)}
function p(col,...pt){c.fillStyle=col;c.beginPath();for(let i=0;i<pt.length;i+=2)c.lineTo(round(pt[i]),round(pt[i+1]));c.closePath();c.fill()}
function tint(x,y,w,h,...colors){let g=c.createLinearGradient(0,y,0,y+h);colors.forEach((a,i)=>g.addColorStop(i/(colors.length-1),a));b(x,y,w,h,g)}
function glow(x,y,r,color,s=1,op='lighter'){c.save();c.globalCompositeOperation=op;c.translate(x,y);c.scale(1,s);const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,color);g.addColorStop(1,'rgba(0,0,0,0)');b(-r,-r,2*r,2*r,g);c.restore()}
function rivet(x,y){b(x-1,y-1,5,5,'#110f18');b(x,y,3,3,'#4a4250');b(x,y,2,1,'#bb8970')}
function brick(x,y,w,h,warm){
 const t= warm?pick(['#482028','#341924','#521e20','#572526','#39151d','#421c25']):pick(['#232532','#2b2b38','#262633','#272835','#21202c','#2a2630']);
 const top=warm?'#8a3926':'#3c3946',shadow=warm?'#1e0e18':'#101019';
 b(x+1,y+1,w-3,h-2,t);b(x,y+3,w-1,h-6,t);b(x+2,y+1,w-6,1,top);b(x+1,y+2,1,h-6,top);b(x+1,y+h-4,w-3,3,shadow);b(x+3,y+h-5,w-7,1,'#0000002b');
 for(let j=0;j<16;j++)b(int(x+2,x+w-6),int(y+2,y+h-5),int(1,4),int(1,2),pick(['#0a090f33','#ffffff05','#fff2bf08','#11071444']));
 if(rand()<.4){let v=x+int(4,w-9);line(v,y+1,v+3,y+5,shadow);line(v+3,y+5,v+1,y+7,shadow)}
}
function plank(x,y,w,h){
 b(x-2,y,w+5,h,'#090a12');b(x,y,w,h,'#211821');b(x,y,2,h,'#6c382d');b(x+3,y,3,h,'#45272a');b(x+w-3,y,3,h,'#14121b');
 for(let i=0;i<h*.31;i++)b(int(x+1,x+w-4),int(y,y+h),int(1,2),int(1,24),pick(['#120d15aa','#8e52342a','#09091288']));
 for(let j=y+18;j<y+h;j+=73){b(x-2,j,w+4,11,'#0a0b13');b(x-2,j+1,w+4,6,'#242331');b(x-2,j,w+4,1,'#474251');rivet(x+3,j+2);rivet(x+w-7,j+2)}
}
function chain(x,y,n,dx=0,z=1){
 for(let k=0;k<n;k++){
 const i=x+round(k*dx),j=y+k*6*z,sh='#0b0a13',lit=i<220?'#a14f31':'#6b4042';
 if(k%2){
 b(i-z,j-2*z,3*z,10*z,sh);b(i,j,1*z,5*z,'#44404a');b(i+z,j,1*z,4*z,lit);
 }else{
 b(i-3*z,j,7*z,7*z,sh);b(i-2*z,j-z,5*z,9*z,sh);b(i-z,j+z,3*z,5*z,'#32202a');b(i-2*z,j,z,z*4,'#46414c');b(i+2*z,j+z,z,z*5,lit);b(i-z,j+z,z,z,'#aa7151')
 }}
}
function windowArch(x,y,r,h){
 c.save();c.translate(x,y);for(let i=0;i<2;i++){c.fillStyle=i?'#123151':'#090d17';c.beginPath();c.arc(0,0,r+7-7*i,PI,2*PI);c.lineTo(r+7-7*i,h);c.lineTo(-r-7+7*i,h);c.fill()}
 c.beginPath();c.arc(0,0,r,PI,2*PI);c.lineTo(r,h);c.lineTo(-r,h);c.clip();
 tint(-r,-r,2*r,r+h,'#1e4466','#438fb1','#ffc189');
 for(let i=0;i<54;i++)b(int(-r,r),int(-r,h),1,1,'#c4f9ff99');
 for(let i=0;i<13;i++)b(int(-r,r),int(-r,h),int(4,22),int(1,2),'#b0d4ec29');
 for(let i=0;i<3;i++){let t=['#30567b','#203a5b','#142944'][i];for(let xx=-r;xx<=r;xx++){let yy=round(h*.26+i*12+sin(xx*.087+i)*6+sin(xx*.19)*3-abs(xx)*.2+int(-1,1));b(xx,yy,1,h,t);if(i===2&&rand()<.21)for(let a=0;a<9;a++)b(xx-round(a*.24),yy-12+a,1+round(a*.5),5,t)}}
 for(let i=-1;i<=1;i++){b(27*i-2,-r,5,r+h,'#0c1728');b(27*i+3,-r,1,r+h,'#447090')}
 for(let i=-18;i<h;i+=30){b(-r,i,r*2,4,'#102034');b(-r,i+4,r*2,1,'#5095b0')}
 c.restore();b(x-r-10,y+h,r*2+20,9,'#0c111e');b(x-r-10,y+h,2*r+20,2,'#436282');glow(x,y,96,'#0e498287',1.3);
}
function wall(){
 b(0,0,W+span,H,'#100e18');
 for(let j=-1;j<13;j++)for(let x=int(-44,-1);x<820;){const w=int(25,49);brick(x,18*j,w,18,x<362);x+=w}
 windowArch(673,54,49,45);plank(739,-5,30,160);
 for(let x of [15,62,414,443,591,777])plank(x,-17,int(14,26),180);
 // Workbench, jars and hanging iron tools
 b(458,108,344,72,'#141321');b(458,109,344,3,'#403346');b(458,114,344,12,'#1a1420');b(467,111,196,2,'#885041');
 for(let i=0;i<35;i++)b(int(462,786),108,int(4,10),1,pick(['#754136','#241720','#393752']));
 for(let x of [477,508,577,608,710,728,739]){
 let h=int(8,23);b(x,109-h,12,h,'#10121d');b(x+1,106-h,10,3,'#151523');b(x+2,103-h,8,4,'#12121d');b(x+1,104-h,9,1,'#50536a');b(x,109-h,2,h-3,'#673731');b(x+11,109-h,1,h-4,'#354158')}
 b(448,28,159,9,'#100f18');b(451,28,155,1,'#764534');b(457,31,144,2,'#392430');
 for(let x of [478,494,516,536,558,578]){
 let len=int(24,47),t='#0d0d15';b(x,33,3,len,t);b(x,37,1,len-7,'#543a3a');b(x-2,32,6,4,t);b(x-1,32,4,1,'#9a6145');
 if(x%4){line(x,33+len,x-4,47+len,t,3);line(x+1,33+len,x+6,47+len,t,3);b(x-2,30+len,6,5,t);b(x,31+len,2,2,'#805143')}
 else {b(x-5,32+len,13,7,t);b(x-6,33+len,2,7,'#74504c');b(x+7,32+len,2,8,'#2d3041')}
 }
 b(506,2,289,10,'#080c13');b(506,11,289,2,'#352b35');
 glow(467,101,153,'#9c27062e');chain(611,-6,14,0);chain(768,-5,20,-.6);chain(562,-17,8,.4);
 // The deep firebox
 b(77,0,342,168,'#170e17');
 for(let j=0;j<12;j++)for(let x=79+(j%2)*-15;x<408;x+=33)brick(x,j*14,33,14,true);
 c.fillStyle='#140b14';c.beginPath();c.ellipse(242,138,149,117,0,PI,2*PI);c.fill();b(95,136,296,26,'#170c12');
 c.save();c.beginPath();c.ellipse(242,138,139,106,0,PI,2*PI);c.lineTo(381,170);c.lineTo(103,170);c.clip();
 b(94,0,293,160,'#210d13');for(let j=0;j<10;j++)for(let x=82-(j%2)*19;x<389;x+=41)brick(x,16*j,41,16,true);
 tint(85,24,314,121,'#05030bfa','#16050c8a','#b5290ac2','#fb4e11');c.restore();
 for(let i=0;i<19;i++){
 const a=PI+i*PI/19+.006,z=a+PI/19-.012;
 const pt=(t,r)=>[242+cos(t)*(139+r),138+sin(t)*(107+r*.85)];
 const q=pick(['#42313a','#392731','#412d31','#37232d','#382833']);
 p(q,...pt(a,1),...pt(a,36),...pt(z,36),...pt(z,1));
 p('#15131c',...pt(a,1),...pt(a,35),...pt(a+.025,33),...pt(a+.019,3));
 p('#7e4134',...pt(a,0),...pt(a+.02,6),...pt(z,7),...pt(z,0));
 line(...pt(a,0),...pt(z,0),'#ed7031',2);
 line(...pt(a+.028,30),...pt(z,30),'#65403c');
 for(let j=0;j<36;j++){let pt1=pt(a+.022+rand()*.104,int(5,33));b(...pt1,int(1,4),int(1,3),pick(['#130d1d52','#bc71442e','#2112204d']))}
 }
 for(let x of [59,383]){
 for(let j=0;j<7;j++)brick(x,j*19,43,19,false);
 b(x-6,100,55,12,'#110f19');b(x-4,100,51,2,'#82554a');b(x-4,102,51,6,'#44323a');b(x-1,108,45,2,'#211d28');
 b(x+(x===59?41:-2),4,3,138,'#f379361c');b(x+(x===59?42:-1),106,2,33,'#ef7034')}
 for(let i=0;i<18;i++){let x=95+i*17;b(x,124,7,45,'#260e12');b(x,124,6,2,'#b84921');b(x+5,127,2,33,'#711f17')}
 b(46,151,391,35,'#211723');for(let x=50;x<422;x+=48)brick(x,154,48,24,false);
 b(34,178,428,13,'#18121a');b(40,180,414,2,'#633635');b(38,185,413,2,'#352330');
 glow(244,121,221,'#ff5107a8',.67);glow(244,137,165,'#ff7309ab',.55);
 chain(39,-10,14,.6,2);chain(57,-10,12,-.85);chain(439,-15,22,-.9);chain(404,-14,10,.15,2);
 // Wood and cinders near the camera
 for(let j=0;j<5;j++){let y=182+j*12;b(0,y,802,11,'#241b26');b(0,y,802,1,'#543036');for(let i=0;i<155;i++)b(int(0,796),y+int(1,9),int(4,29),int(1,2),pick(['#151522','#2b1e28','#45292c','#151420']))}
 for(let i=0;i<295;i++)b(int(0,795),int(181,225),int(1,4),1,pick(['#965037','#171422','#19101a','#734535','#12101b']));
}
function coal(x,y,r,f){
 const hot=f>0.5;
 const col=hot?pick(['#ff4910','#ed3110','#bc2910','#ff9419','#fb6a0e']):pick(['#2c1c26','#231927','#14111d','#22131d']);
 let a=r*.6,h=r*.83;
 p('#100c16',x-r-1,y+1,x-a,y-h-1,x+a,y-h,x+r+2,y+1,x+a,y+h,x-a,y+h);
 p(col,x-r,y,x-a,y-h,x+a*.8,y-h,x+r,y,x+a,y+h*.8,x-a,y+h*.6);
 p(hot?'#ffb934':'#9c4024',x-r,y,x-a,y-h,x+a*.8,y-h,x+r,y,x+a*.6,y-1,x-a,y-h*.25);
 p(hot?'#581318':'#3d222b',x-r,y,x-a*.4,y-h*.7,x+a*.5,y-h*.78,x+a,y-1,x-a*.4,y+h*.18);
 p(hot?'#35121a':'#17131d',x-a*.4,y+h*.18,x+a,y-1,x+r,y,x+a*.53,y+h*.7);
 if(hot||rand()<.3)b(x-a,y-h,r*.6,1,hot?'#ffe75c':'#ff6923');
 if(r>=7){line(x-r*.5,y,x-r*.2,y+2,hot?'#ef3a0c':'#5e2a2b');b(x+a,y,2,1,'#ffa638')}
}
function coals(){
 for(let x=0;x<475;x+=4){let h=abs(x-243)*.145+int(-3,4);b(x,132+h,5,73-h,'#38171f')}
 for(let j=0;j<9;j++)for(let x=-8;x<477;){
 let r=int(5,10)+int(0,j*.65),y=128+j*8.4+abs(x-243)*.142+int(-6,5);
 coal(x,y,r,rand()*.82+1.05-j*.20-abs(x-246)*.0038);x+=r*int(9,17)*.1}
 glow(251,140,217,'#f23703a8',.26);glow(245,138,150,'#fa790c9a',.25);
 for(let i=0;i<165;i++){let x=int(9,459);b(x,int(142,190)+abs(x-240)*.12,int(1,3),1,pick(['#f77c18','#e5360b','#f23b0d','#732119']))}
}
function anvil(){
 c.save();c.translate(span,0);
 const ink='#0b0e19',gold='#efaa58';
 // Curved waist in shadow, with firelight on one cheek and skylight on the other.
 p(ink,87,163,397,163,379,179,346,192,344,200,391,215,391,227,93,227,93,215,140,200,138,192,105,179);
 p('#272a40',115,169,369,169,323,190,316,202,349,214,135,214,168,202,161,190);
 for(const s of [-1,1]){
  c.save();c.translate(242,0);c.scale(s,1);
  const warm=s<0,edge=warm?'#ff9755':'#8ccce5',lit=warm?'#aa5b45':'#496b93',mid=warm?'#6c4042':'#354768';
  p(mid,86,173,146,173,104,190,100,201,134,214,96,214,75,202,78,190);
  p(lit,119,176,141,176,104,190,100,201,121,209,100,209,91,201,96,190);
  p(edge,132,178,141,176,104,190,100,201,106,205,97,202,101,189);
  p('#14192b',65,179,108,179,82,191,78,202,100,213,83,213,68,204,69,191);
  line(86,191,82,202,mid,2);line(86,191,108,181,lit);
  p(ink,22,188,62,188,57,193,31,193);
  p('#554039',23,188,61,188,56,190,25,190);
  line(28,198,58,197,warm?'#835140':'#526080');line(38,201,58,200,'#161826');
  c.restore()
 }
 b(142,174,200,10,'#090c19c0');b(158,184,168,3,'#161a2c');
 p(ink,143,205,341,205,392,217,392,225,92,225,92,217);
 p('#4e546f',144,207,340,207,384,217,100,217);
 p('#97513c',144,207,160,207,133,217,100,217);
 p('#668bab',324,207,340,207,384,217,351,217);
 b(99,217,286,2,'#8c8591');b(99,220,286,4,'#292940');
 // Broad crown, swept left horn and square heel.
 p(ink,10,148,64,138,93,138,111,131,393,131,409,138,448,138,455,146,455,160,442,167,410,168,397,177,96,177,85,169,57,166,30,158);
 p('#553646',15,149,92,142,92,167,58,163,34,156);
 p('#c07656',15,149,59,141,91,140,85,149,59,153,34,152);
 p('#ffd18c',15,149,59,141,83,140,46,147,22,150);
 p('#865047',29,152,60,151,92,145,86,158,57,158);
 p('#382738',37,157,80,157,86,165,58,163);
 line(27,151,69,150,'#f2945c');line(48,158,78,159,'#b3573a');
 p('#334764',399,143,453,145,453,159,441,165,402,166);
 p('#8da8c1',397,140,447,140,452,144,444,147,406,147);
 p('#202b47',408,150,443,150,443,160,438,164,409,164);
 p('#506e95',443,148,452,146,452,158,443,162);
 b(408,147,35,2,'#6f8fb0');b(421,146,24,1,'#d0ecff');b(443,148,2,11,'#99c6e5');
 b(411,153,29,1,'#11192d');b(414,161,25,1,'#4e6287');
 p('#72849a',86,144,112,133,392,133,408,144);
 p('#bb8264',87,144,110,134,148,134,124,144);
 p('#a3cce0',289,144,311,134,364,134,348,144);
 b(103,139,297,4,'#202131');b(91,143,317,3,'#9babc1');
 // Stepped bevel and a steel fascia with thin oblique window reflections.
 b(85,145,324,22,ink);b(92,167,310,7,ink);
 tint(94,149,306,22,'#323446','#515875','#30364d','#24263d');
 for(const [x,w] of [[126,8],[141,19],[165,3],[287,12],[307,29],[342,6],[351,13]])
  p(x<220?'#ffc07814':'#aadaff21',x,151,x+w,151,x+w-14,170,x-14,170);
 b(94,147,306,3,'#11162a');b(94,150,306,1,'#707e9b');
 b(94,145,306,2,'#75839d');b(99,144,300,1,'#c0d4df');
 b(102,144,51,1,'#ffe2a7');b(298,144,61,1,'#dcf9ff');
 for(let i=0;i<160;i++)b(int(102,388),int(152,169),int(1,5),1,pick(['#13152944','#a6bdd320','#0b0c222e']));
 for(let i=0;i<36;i++)b(int(99,393),int(144,145),int(2,8),1,pick(['#e8d4bb','#576984','#4b5162']));
 b(98,170,297,2,'#111528');b(104,172,288,1,'#545671');
 for(const s of [-1,1]){
  c.save();c.translate(247,0);c.scale(s,1);
  const warm=s<0;
  p(warm?'#914a40':'#4c6e95',148,144,159,142,159,165,148,174);
  p(warm?'#ca6741':'#88accb',156,145,159,143,159,164,156,167);
  p(warm?'#914b35':'#725041',116,148,146,148,146,170,112,170,119,162);
  p(ink,119,149,144,149,144,169,115,169,122,162);
  p(warm?'#624046':'#333951',124,151,142,151,142,167,119,167,125,162);
  b(145,146,2,23,'#d99450');b(145,147,2,10,'#ffd389');
  b(128,154,9,9,'#16131c');b(129,155,7,6,'#b77639');b(130,155,5,2,'#ffe197');b(132,157,2,4,'#643634');
  line(121,162,115,168,gold);line(109,168,115,162,'#9d764f');
  c.restore()
 }
 // Faceted brass crest, centered just below the moving status banner.
 for(const s of [-1,1]){
  c.save();c.translate(242,193);c.scale(s,1);
  p(ink,6,-6,44,-6,37,0,24,1,18,7,10,7);
  p('#a76237',9,-4,39,-4,35,-1,23,-1,17,5,11,5);
  line(13,-4,39,-4,'#ffe696');line(23,-2,17,4,'#ffbb62',2);
  line(24,6,30,2,'#d07942',2);
  c.restore()
 }
 const gem=(r,col)=>p(col,242,193-r,242+r,193,242,193+r,242-r,193);
 gem(18,ink);gem(15,'#9f5c32');p('#ffda79',227,193,242,178,257,193,242,191);
 gem(11,'#251b2a');gem(8,'#f17b26');gem(5,'#ffe698');gem(2,'#fff9ce');
 glow(242,193,26,'#ff901646');glow(81,143,161,'#eb571335',.48);glow(406,143,99,'#57b8ff25',.75);
 for(let i=0;i<72;i++){let x=pick([int(0,93),int(402,483)]);coal(x,int(191,232),int(3,10),rand()-.32)}
 c.restore()
}

// Curling fire in a quantized, advected noise field. Each row has its own draft.
const wave=new Float32Array(4096);
for(let i=0;i<4096;i++)wave[i]=rand();
function noise(x,y){
 let i=floor(x),j=floor(y);x-=i;y-=j;
 const a=((j&63)<<6),u=(((j+1)&63)<<6),l=i&63,r=(i+1)&63;
 return (wave[a+l]*(1-x)+wave[a+r]*x)*(1-y)+(wave[u+l]*(1-x)+wave[u+r]*x)*y}
const ramp=[[185,28,6,44],[226,49,6,110],[233,57,7,207],[250,76,9,253],[255,110,13,255],[255,148,17,255],[255,177,24,255],[255,209,52,255],[255,232,97,255],[255,248,157,255],[255,254,201,255]];
let fireData;
function flames(time,air){
 let frame=floor(time*19);if(fireTick===frame&&oldAir===air)return;
 fireTick=frame;oldAir=air;
 let fc=fire.getContext('2d',{willReadFrequently:true}),buf=fireData||(fireData=fc.createImageData(300,125)),a=buf.data,T=frame*.162;a.fill(0);
 for(let i=0;i<300;i+=1){
 let pos=(i-150)/150,ht=1-pos*pos,base=109-ht*(27+air*35)*(1+.12*sin(i*.22+T*.33)+.13*sin(i*.076));
 for(let j=0;j<125;j+=1){
 let v=j*.048+T,dr=noise(i*.022+T*.21,v)*1.32,
 n=noise(i*.065+dr,j*.032+T*1.15)*.65+noise(i*.12+dr,v*1.5)*.24+noise(i*.23,v*2.15)*.11,
 q=(j-base)*( .0105+.004*(1-ht))+.18+(n-.55)*1.3;
 if(q<=0)continue;
 let t=ramp[min(10,floor(q*12))],k=(i+300*j)*4;
 a[k]=t[0];a[k+1]=t[1];a[k+2]=t[2];a[k+3]=t[3]*clamp(ht*6);
 }}
 fc.putImageData(buf,0,0)
}
function init(){
 scene=surface(W+span,H);c=scene.getContext('2d',{willReadFrequently:true});wall();
 front=surface(W+span,H);c=front.getContext('2d',{willReadFrequently:true});coals();bench=surface(W+span,H);c=bench.getContext('2d',{willReadFrequently:true});anvil();
 fire=surface(300,125);
 for(let i=0;i<124;i++)embers.push({x:int(86,392),v:rand()*19+7,y:rand()*120,f:rand()*PI*2,m:rand()*13+2});
}
const tables=new Map();
function layer(m,id){
 const scale=Prism.config(m.ore)[id];
 if(!tables.has(scale))tables.set(scale,scale.bands.map(b=>b.color.slice(1).match(/../g).map(v=>parseInt(v,16))));
 return {scale,colors:tables.get(scale),fields:Prism.field(m,id)}
}
// Material positions, hit testing and glows all follow the same moving origin.
function origin(m){return m.fused?round((W-(R-L)*m.geometry.length)/2):L}
function along(m,x){return origin(m)+(R-L)*m.geometry.place(x)}
function position(x,m){return along(m,x)/W}
function roll(m){
 const v=m.turn,tilt=m.sideView?PI/2:.43;
 return v==null?tilt:m.sideTurn?PI/2-PI*v:tilt+PI*v-tilt*sin(PI*v)-(v>=.5?PI:0)
}
function tongs(y,grip,offset){
 const g=round(clamp(grip,7,20));
 c.save();c.translate(offset,round(y));
 for(const s of [-1,1]){
  c.save();c.scale(1,s);
  if(offset>0){
   const edge=-offset-6;
   p('#0b101e',edge,29,-4,23,1,30,-4,35,edge,41);
   p('#48566b',edge,31,-4,25,-2,32,edge,39);
   p('#273044',edge,35,-4,29,-2,32,edge,39);
   line(edge,31,-4,25,s<0?'#f2bc87':'#97aec7',2);
   for(let at=-6;at>edge;at-=23){
    const v=round(24+(at+4)*6/edge);
    b(at-4,v,5,11,'#151824');b(at-3,v+1,3,8,'#a05b42');b(at-3,v+1,3,2,'#ffcb79')
   }
  }
  p('#0b101e',-5,23,20,6,31,-3,43,-4,56,g-5,78,g-5,84,g-2,84,g+3,76,g+5,52,g+5,38,6,32,6,23,14,-5,35);
  p('#48566b',-4,25,21,8,33,-1,42,-2,56,g-3,79,g-3,82,g-1,82,g+2,54,g+3,40,4,32,3,22,12,-4,32);
  p('#253044',-3,29,20,11,31,2,42,1,56,g,82,g,82,g+2,54,g+3,39,4,32,4,22,13,-3,33);
  line(-3,25,22,8,s<0?'#f2bc87':'#97aec7',2);
  line(42,-1,55,g-3,'#b2ccd7');
  line(55,g-3,80,g-3,'#f88240',2);b(60,g-3,14,1,'#ffdfa0');
  b(57,g,23,1,'#994f38');b(63,g+2,13,1,'#5e6479');
  for(const [x,v] of [[16,10],[54,g-4]]){
   c.save();c.translate(x,v);if(x<20)c.rotate(-.59);
   b(-1,0,7,8,'#2e1921');b(0,0,5,7,'#ab583a');b(0,0,5,2,'#ffd484');b(1,2,2,4,'#e28c47');c.restore()
  }
  c.restore()
 }
 p('#0b101b',25,-5,30,-10,40,-10,45,-5,45,5,40,10,30,10,25,5);
 p('#9a5539',27,-4,31,-8,39,-8,43,-4,43,4,39,8,31,8,27,4);
 p('#ffd28b',27,3,27,-4,31,-8,39,-8,43,-4,34,-3);
 b(30,-5,10,10,'#151924');b(29,-3,12,6,'#151924');
 p('#e79951',35,-5,40,0,35,5,30,0);p('#fff4bc',35,-5,36,0,30,0);b(34,-1,3,2,'#61352b');
 c.restore()
}
function hammer(ctx,x,y,angle,sz,idx,lit=true){
 const prev=c;c=ctx;c.save();c.translate(round(x),round(y));c.rotate(angle);c.scale(sz,sz);
 const a=idx?21:15,w=idx?25:15,dark='#0a101e',metal=idx?'#ffc06c':'#bde4ee',gem=idx?'#ffb343':'#67f1ff';
 const band=(x,w)=>{
  b(x-1,-a-7,w+2,14,dark);b(x,-a-6,w,12,'#834131');b(x,-a-5,w,8,'#d0773e');
  b(x,-a-5,w,3,metal);b(x,-a-5,w,1,'#ffedba')
 };
 // Wrapped grip and ferrules.
 b(w-4,-a-7,86-w,14,dark);tint(w-2,-a-5,54-w,10,'#ffc570','#ab542d','#733226','#3f2127');
 b(w,-a-3,28,1,'#ffe5a36e');b(34,-a+1,14,1,'#4e1f20');
 b(50,-a-6,29,12,'#321926');
 for(let j=0;j<5;j++){
  const u=48+6*j;
  p('#793934',u,-a-5,u+5,-a-5,u+10,-a+5,u+5,-a+5);
  p('#ad5436',u,-a-5,u+5,-a-5,u+7,-a-1,u+2,-a-1);b(u+1,-a-5,4,1,'#ec9861');b(u+4,-a+2,4,2,'#532634')
 }
 band(w,5);band(48,3);band(78,5);
 // Three planes of the head, with a cold crown and firelit lower edge.
 const top=-2*a,side=w-7,cut=idx===0?5:3;
 p(dark,-w-1,top+cut,-w+cut,top-2,w-5,top-2,w+1,top+3,w+1,-3,w-4,0,-w+2,0,-w-1,-4);
 p('#708fab',-w+1,top+cut,-w+cut,top,w-6,top,w-1,top+4,side,top+6,-w+1,top+6);
 p('#e0f3fa',-w+1,top+cut,-w+cut,top,w-7,top,side-5,top+3,-w+4,top+3);
 p('#435775',-w+1,top+5,side,top+5,side,-5,-w+1,-5);
 p('#28364f',-w+1,-10,side,top+8,side,-6,-w+1,-6);
 p('#192035',side,top+5,w-1,top+3,w-1,-6,side,-3);
 p('#607d99',-w+2,top+8,-4,top+8,-w+2,-a);
 p('#bce7fa44',-w+1,-a+3,-3,top+8,0,top+8,-w+1,-a+6);
 p('#3b4962',side+1,top+6,w-2,top+4,w-2,-a,side+1,-a+5);
 b(-w+1,top+5,3,2*a-12,'#91aabb');b(side-2,top+5,2,2*a-11,'#667997');
 b(-w+1,top+5,w+side-1,2,dark);b(-w+1,top+7,w+side-1,1,'#7d9db3');
 b(-w+1,-9,2*w-2,7,dark);b(-w+2,-7,w+side-1,4,lit?'#ba5433':'#647b9b');
 b(-w+2,-5,w+side-1,2,lit?'#ffbe66':'#c7e6ed');b(-w+2,-5,w-3,1,lit?'#fff3ba':'#fff');
 p(lit?'#8d4236':'#526987',side,-7,w-1,-9,w-1,-6,side,-3);
 // Recessed face, inlaid lozenge and weight-specific detailing.
 b(-w+2,-7,3,4,'#ffd7aa9a');b(side-3,-7,3,4,'#8e332958');
 c.translate(-3,-a+1);
 if(idx)for(const s of [-1,1]){
  b(s*15-3,-13,6,25,dark);b(s*15-2,-12,4,23,'#945039');b(s*15-2,-12,3,15,metal);b(s*15-2,-12,4,3,'#ffe998');
  rivet(s*15-1,6)
 }
 const r=6+idx;
 for(const s of [-1,1]){
  c.save();c.scale(s,1);
  p(idx===0?'#365f78':'#81402c',4,-2,w-8,-6,w-8,-1,5,4);
  p(metal,4,-2,w-8,-6,w-8,-4,5,1);
  if(idx===1)b(10,3,2,2,'#ffd899');c.restore()
 }
 p(dark,0,-r-3,r+3,0,0,r+3,-r-3,0);p(metal,0,-r-1,r+1,0,0,r+1,-r-1,0);
 p('#502c33',0,-r+1,r-1,0,0,r-1,-r+1,0);
 p(gem,0,-r+2,r-3,0,0,r-2,-r+3,0);p('#fffbdc',0,-r+2,1,0,-r+3,0);
 c.restore();c=prev
}
function torchBody(active){
 const ink='#0a1423',blue=active?'#a3ffff':'#6db7d4';
 c.save();
 // Indigo glass, amber clasps and a luminous central channel.
 p(ink,-5,-42,5,-42,5,-33,9,-29,9,-12,6,-8,6,0,-6,0,-6,-8,-9,-12,-9,-29,-5,-33);
 b(-3,-41,6,11,'#4d3740');b(-2,-41,2,10,'#bc754c');
 for(let y=-41;y<-33;y+=4)b(-4,y,8,1,'#20202e');
 b(-7,-29,14,18,'#315475');b(-6,-29,3,16,'#9ec7dc');b(4,-29,3,17,'#1d304d');
 b(-3,-26,7,15,ink);b(-2,-25,5,12,active?'#1aace0':'#16597a');b(-1,-24,2,10,blue);
 for(const s of [-1,1]){
  c.save();c.scale(s,1);
  p(ink,6,-25,11,-28,10,-15,6,-11);
  p('#b6653f',7,-24,10,-26,9,-17,7,-14);
  line(7,-24,9,-25,'#ffce79');c.restore()
 }
 for(const [y,w] of [[-33,6],[-29,9],[-13,8],[-5,6]]){
  b(-w-1,y-1,2*w+2,5,ink);b(-w,y,2*w,3,'#a24f36');b(-w,y,2*w-3,2,'#e49953');b(1-w,y,w-1,1,'#ffe4a0')
 }
 b(-4,-9,8,3,'#587694');b(-3,-9,2,3,'#b4dbea');b(-4,-2,8,2,blue);
 p(ink,0,-24,5,-20,0,-16,-5,-20);p(active?'#ebffff':'#ffd08b',0,-23,3,-20,0,-17,-3,-20);
 if(active)glow(0,-18,13,'#32dfff5e',1.35);
 c.restore()
}

// The press has its own silhouette. The hanging carriage rides overhead,
// while the polished ram and engraved shoe move with the stroke.
let beam;
function overhead(){
 if(!beam){
  const prev=c;
  beam=surface(W,20);c=beam.getContext('2d');
  b(0,0,W,17,'#0a0d1c');
  tint(0,0,W,5,'#77839a','#364965','#15192b');
  for(let x=2;x<W;x+=8)b(x,6,5,3,'#2f344c');
  for(let x=4;x<W;x+=48){
   b(x,0,10,13,'#0d121e');b(x+1,0,8,9,'#685253');rivet(x+3,3)
  }
  b(0,10,W,1,'#799fc0');b(0,11,W,2,'#3f546f');b(0,14,W,1,'#23334c');
  b(0,17,W,3,'#09091661');
  for(let x=0;x<W;x+=96){b(x+13,10,38,1,'#cceaff');b(x+27,15,14,1,'#8d553a')}
  c=prev
 }
 c.drawImage(beam,0,0)
}
function pressBody(y,energy,contact){
 const ink='#090f20',blue='#52769c',cyan=contact?'#ffffdf':'#7ffff6',brass='#dc8546';
 // Silver piston, dark ribs and moving paired side guides.
 b(-13,28,26,y-42,ink);b(-11,28,22,y-43,'#2a405d');
 for(const [x,w,col] of [[-10,2,'#d17843'],[-8,4,'#596980'],[-4,8,'#8cafcc'],[-3,3,'#f0fcff'],[4,3,'#4f6b87'],[9,1,'#88cced']])b(x,28,w,y-44,col);
 for(const s of [-1,1]){
  c.save();c.scale(s,1);
  b(18,19,8,y-34,ink);b(20,20,4,y-35,s<0?'#bc7653':blue);
  b(20,21,1,y-36,s<0?'#ffce8c':'#d0f4ff');
  b(17,19,10,17,ink);b(19,19,6,13,'#455977');b(19,21,2,11,'#8896aa');
  for(let j=0;j<3;j++){
   b(18,21+4*j,8,2,'#202637');
   if(j<energy*3)b(20,21+4*j,4,1,cyan)
  }
  // Braided loop and brass sockets.
  for(const [thick,color] of [[5,ink],[2,'#805047'],[1,'#c5804c']]){
   const d=-floor(thick/2);
   line(30+d,11+d,30+d,27+d,color,thick);
   line(30+d,27+d,26+d,31+d,color,thick);line(26+d,31+d,23+d,31+d,color,thick)
  }
  b(27,16,7,6,ink);b(28,17,5,4,brass);b(28,17,5,1,'#ffe196');
  c.restore()
 }
 // Rollers on the crossbeam and the stationary upper cylinder.
 p(ink,-37,0,37,0,37,12,31,17,-31,17,-37,12);
 tint(-34,1,68,11,'#6f92ad','#394a65','#24263b');
 for(const s of [-1,1]){
  c.save();c.scale(s,1);
  b(23,0,5,14,ink);b(24,1,3,11,brass);b(24,1,3,2,'#fff0b1');rivet(30,6);
  c.restore()
 }
 p(ink,-18,-1,18,-1,18,30,14,36,-14,36,-18,30);
 b(-16,0,32,28,'#25344e');b(-14,0,14,29,'#4e6886');
 for(const [x,w,col] of [[-15,2,'#ffc27e'],[-12,2,'#8298ae'],[10,4,'#344968'],[14,1,'#89b0d9']])b(x,2,w,27,col);
 for(const at of [3,26]){
  b(-19,at,38,8,ink);tint(-17,at+1,34,5,'#ffe19b','#c7773b','#71403b');
  b(-13,at+1,9,1,'#fff4b4');b(6,at+4,10,2,'#71312d')
 }
 b(-14,34,28,3,ink);b(-11,34,22,1,blue);
 for(const s of [-1,1])for(let j=0;j<2;j++){
  const x=s*5,v=11+j*6;
  line(x,v,0,v+4,ink,3);line(x,v,0,v+4,energy*2>j?cyan:'#4daaca',2)
 }
 // The moving shoe. Bright bevels frame a recessed, lit centre.
 c.save();c.translate(0,y);
 b(-16,-23,32,7,ink);b(-14,-21,28,3,'#9eb6cc');b(-7,-21,5,2,'#e7ffff');
 p(ink,-36,0,-36,-13,-29,-20,29,-20,36,-13,36,0);
 p('#3f587a',-34,-2,-34,-12,-28,-18,28,-18,34,-12,34,-2);
 p('#86adcc',-34,-11,-28,-18,28,-18,32,-14,-26,-14);
 p('#23354f',-34,-6,-28,-13,33,-13,33,-6);
 b(-29,-17,16,1,'#dbedfa');b(-34,-6,68,5,'#0c162a');
 b(-33,-5,66,3,'#94c8df');b(-33,-5,44,1,'#f0ffff');
 b(-32,-2,64,1,cyan);
 for(const s of [-1,1]){
  c.save();c.scale(s,1);
  p(ink,19,-19,26,-19,33,-12,33,-5,26,-5,19,-12);
  p(brass,20,-18,25,-18,31,-12,31,-7,27,-7,20,-13);
  line(20,-18,24,-18,'#ffeeb1');line(25,-17,30,-12,'#ffbf62');
  rivet(26,-13);
  for(let k=0;k<3;k++){
   const x=9+4*k;
   line(x,-9,x+2,-12,ink,2);
   line(x,-9,x+2,-12,energy*3>k?cyan:blue)
  }
  c.restore()
 }
 const crest=(r,col)=>p(col,0,-11-r,r,-11,0,-11+r,-r,-11);
 crest(10,ink);crest(8,'#f8b361');crest(6,'#12263a');crest(4,cyan);crest(2,'#fbffeb');
 glow(0,-11,13+energy*11,'#24eaff74',.69);
 if(energy>.05){
  c.save();c.globalAlpha=energy;glow(0,-2,50,'#12ccff97',.3);
  b(-31,-3,62,2,'#deffff');c.restore()
 }
 c.restore()
}
function press(m,x,top,opacity){
 const k=m.swing,charging=clamp(k/.51),returning=clamp((k-.68)/.32);
 const strength=charging*(1-returning);
 const fall=clamp((k-.18)/.4),travel=fall*fall*(1-returning*returning*(3-2*returning));
 const rest=72-round(4*clamp(k/.18)*(1-fall));
 c.save();c.globalAlpha=opacity;overhead();
 c.translate(round(x),0);
 pressBody(round(rest+(top-rest)*travel),strength,travel>.98);
 c.restore()
}
function icon(canvas,idx){
 const k=canvas.getContext('2d',{willReadFrequently:true});
 k.imageSmoothingEnabled=false;
 if(idx<2){hammer(k,idx?35:37,14,2.43,idx?.52:.54,idx,false);return}
 const prev=c;c=k;c.save();c.translate(31,2);c.scale(.78,.78);
 pressBody(63,.67,false);c.restore();c=prev
}
function impact(x,idx,cracked,delta,m){
 const u=along(m,x),r=idx+1,hydraulic=idx===2;
 const faceY=Y+EmberSolid.project(m,roll(m)).sections[round(x*(m.n-1))].low;
 for(let i=0;i<22+r*10;i++){
 const v=24+rand()*(98+r*23),t=hydraulic?rand()*.83:rand()*PI,s=hydraulic&&i%2?-1:1;
 const col=cracked?pick(['#d8a9ff','#bc7aff','#fff1fc']):hydraulic?pick(['#a7fff0','#4fdbff','#ffe090','#f5ffff']):pick(['#ffe889','#ff8f22','#ff5110','#ffffc5']);
 bits.push({x:u+(hydraulic?s*(25+rand()*9):0),y:faceY,vx:s*cos(t)*v,vy:-sin(t)*v-10,t:0,life:.19+rand()*.49,col})
 }
 floats=floats.filter(f=>abs(f.x-u)>126);floats.push({x:u,y:Y-19,t:0,delta,cracked});ripples.push({x:u,y:faceY,t:0,r,hydraulic});
}
// Same five pixel stamps as the controls. Each one keeps a separate light on each side.
function stamp(ctx,idx,x,y,unit,col,background){
 const rows=[
 [4,14,4,36,127,36,4,14,4],
 [0,18,36,73,18,36,73,0,0],
 [8,28,34,65,73,65,34,28,8],
 [0,8,20,42,73,65,127,0,0],
 [0,28,48,96,99,66,36,24,0]
 ][idx];
 ctx.save();ctx.translate(Math.round(x),Math.round(y));
 const lay=(color,edge)=>{
  ctx.fillStyle=color;
  for(let i=0;i<rows.length;i++)for(let j=0;j<7;j++){
   if(rows[i]&(1<<(6-j)))ctx.fillRect((j-3)*unit-edge,(i-4)*unit-edge,unit+2*edge,unit+2*edge)
  }
 };
 if(background)lay(background,1);
 lay(col,0);ctx.restore()
}
function markings(m,{sections,side}){
 const scale=sections[0].scale,cracks=(side===m.face?m:m.reverse).cracks;
 if(scale<.18)return;
 for(let i=0;i<m.n;i++)if(cracks[i]>.14&&(!i||cracks[i]>=cracks[i-1])&&(i===m.n-1||cracks[i]>cracks[i+1])){
  const x=along(m,i/(m.n-1)),s=sections[i],dy=min(s.bot-s.top,16*scale,cracks[i]*20*scale),t=s.top;
  if(dy<1.1)continue;
  c.save();c.translate(x,t);if(i===m.n-1)c.scale(-1,1);
  line(1,0,-2,dy*.4,'#fff9be94');line(-2,dy*.4,2,dy*.63,'#ffe0be80');
  line(0,0,-3,dy*.4,'#411a2a');line(-3,dy*.4,1,dy*.63,'#1f1425');line(1,dy*.63,-2,dy,'#251424');
  if(dy>8)line(0,dy*.55,4,dy*.47,'#3a2531');
  c.restore()
 }
 if(!m.marks||scale<.28)return;
 for(const [i,at] of EmberJourney.positions.entries()){
  const x=along(m,at),lit=m.marks[side][i],pair=lit&&m.marks[1-side][i],s=sections[round(at*(m.n-1))];
  const hue=pair?'#75ffdf':side?'#85ddff':'#ffbf5c';
  c.save();c.translate(round(x),s.center);c.scale(1,scale);
  const gem=(size,color)=>p(color,0,-size,size-2,-3,size-2,3,0,size,2-size,3,2-size,-3);
  gem(9,'#171522c9');gem(8,lit?hue:'#edd9b791');gem(7,lit?'#14172c':'#252436e0');
  if(lit){glow(0,0,12,hue+'55',1);b(-1,-8,2,1,'#fff5ce');b(-9,0,2,1,hue);b(8,0,2,1,hue)}
  stamp(c,i,0,0,1,lit?hue:'#e6ecfbab');c.restore()
 }
}
function inspect(ctx,m,angle,lenses){
 // Rotation in the viewer never exchanges the actual game faces.
 const saved=c;c=ctx;
 try{
  const reverse=cos(angle)<0;
  const model=EmberSolid.project(m,Math.atan2(sin(angle)*(reverse?-1:1),abs(cos(angle))),+reverse);
  let layers=null;
  if(lenses){
   const front=+reverse===m.face?m:{...m.reverse,ore:m.ore,n:m.n};
   layers=(m.layers||[m.mode]).map(id=>layer(front,id))
  }
  // The inspection camera already compensates for length and pans in
  // coordinates relative to L. Undo the workbench translation there.
  c.save();c.translate(L-origin(m),0);
  EmberSolid.paint(c,m,model,{x:origin(m),layers,detail:true,tool:false});
  markings(m,model);c.restore()
 }finally{c=saved}
}
function sceneBar(m,y,lift){
 const layers=(m.layers||[m.mode]).map(id=>layer(m,id)),n=m.n,selected=along(m,m.x),left=origin(m);
 c.save();c.translate(0,round(y));
 if(lift>.68){
  c.save();c.globalAlpha=clamp((lift-.68)*3.2);
  const w=along(m,1)-left;
  glow(left+w/2,14,w*.68,'#080a19d8',.056,'source-over');
  tint(left,11,w,8,'#090d1ae0','#080d1a00');c.restore()
 }
 for(let i=0;i<n;i+=4){
  const l=layers[0],color=l.colors[l.scale.at(l.fields[i])];
  glow(along(m,i/(n-1)),2,30,'rgba('+color.join(',')+',0.14)',.79)
 }
 const model=EmberSolid.project(m,roll(m)),sections=model.sections,z=sections[m.index];
 EmberSolid.paint(c,m,model,{x:left,layers,time:clock});
 window.EmberAura?.draw(c,m,sections,along,clock);
 markings(m,model);
 const grip=sections[4],reach=min(26,round(along(m,.13)-left)-10);
 tongs((grip.high+grip.low)*.5,(grip.high-grip.low)*.39,left+reach-84);
 if(m.inFire&&!m.shifting&&m.turn==null){
  const x=round(selected),top=z.low;
  c.save();c.translate(x,top);
  if(x>240)c.scale(-1,1);
  if(m.jet){
   const flick=sin(43*clock)*2;
   glow(0,-4,30,'#58eeffbb',.88);
   p('#2463ff',18,-37,25,-32,7,2+flick,2,-1,-6,3,1,-16);
   p('#24e7ff',19,-36,24,-33,0,1+flick,5,-15);
   p('#f1ffff',19,-36,23,-34,6,-11);
   for(let j=0;j<7;j++){
    const a=(clock*2+j*.37)%1;
    b(round((j%2?1:-1)*(5+j*2)*a),-round(a*12),2,2,'#fff195')
   }
  }else{
   line(17,-28,4,-7,'#8ff9ffb0',1);
   p('#b9ffff',-4,-6,4,-6,0,-1)
  }
  c.translate(21,-34);c.rotate(.55);
  torchBody(m.jet);c.restore()
 }
 if(lift>.92){
  const radius=emberRadius(m.weight,m.spread),x=round(selected),stroke=m.weight===2?'#9effff':'#fff1ca';
  // Both corners follow the affected material, including stretches and
  // changes in shape and surface height around the selected section.
  const lo=clamp(m.x-radius),hi=clamp(m.x+radius);
  let t=z.low,d=z.high;
  for(let k=round(lo*(n-1));k<=round(hi*(n-1));k++){
   t=min(t,sections[k].low);d=max(d,sections[k].high)
  }
  t=round(t)-4;d=round(d)+4;
  for(const s of [-1,1]){
   const v=round(along(m,s<0?lo:hi));
   b(v,t,1,5,stroke);b(v,d-4,1,5,stroke);b(s>0?v-4:v,t,5,1,stroke);b(s>0?v-4:v,d,5,1,stroke)
  }
  p(stroke,x,d-2,x-4,d+5,x+4,d+5)
 }
 c.restore()
}
function draw(ctx,m,dt){
 if(!scene)init();c=ctx;c.imageSmoothingEnabled=false;
 clock+=dt;
 const move=m.cam,ox=round(move*span),jump=sin(move*PI),kick=m.kick;
 c.save();c.translate(round(kick*sin(clock*183)*2),round(kick*cos(clock*134)*2));
 c.drawImage(scene,-ox,0);
 flames(clock,m.air);c.drawImage(fire,92-ox,15);
 glow(236-ox,116,193,'#fb4705'+round(55+sin(clock*13)*6+m.air*42).toString(16),.58);
 c.drawImage(front,-ox,0);if(move>.04){c.save();c.globalAlpha=clamp(move*2-.08);c.drawImage(bench,-ox,0);c.restore()}
 for(const a of embers){
 let life=((a.y+clock*a.v)%128)/128, u=a.x+sin(a.f+clock*1.4)*a.m*(life+.13)-ox,y=161-life*119;
 if(u<0||u>W||life>a.f/9+.42)continue;
 b(u,y,a.v>21?2:1,1+round(sin(a.f+clock*6)**2),life<.43?'#ffb532':'#ff681c');
 if(a.v>22)b(u,y+2,1,1,'#ff4408')}
 if(move>.01){glow(365+span-ox,65,148,'#376fb81a',.74)}
 // Keep warm silk legible against just the bright core of the fire.
 if(window.EmberAura?.enabled&&ox<422)glow(238-ox,Y-36-31*jump,184,'#0b0815a8',.24,'source-over');
 sceneBar(m,Y-31*jump+round(kick*3),move);
 if(move>.94){
 let f=clamp((move-.94)*17),u=along(m,m.x),h=(m.weight-1)*2,ang=-.46,dist=40+h+sin(clock*2.8)*1.5,flip=u>350;
 if(m.swing>=0){let k=m.swing;
 if(k<.28){dist+=12*sin(k/.28*1.57);ang-=k*.76}
 else if(k<.58){let r=((k-.28)/.30)**2;dist=(52+h)*(1-r);ang=-.67*(1-r)}
 else{let r=clamp((k-.58)/.42);dist=(40+h)*(1-(1-r)**3);ang=-.46*(1-(1-r)**3)}
 }
 const contact=Y+round(kick*3)+EmberSolid.project(m,roll(m)).sections[m.index].low;
 if(m.weight===2&&m.fused)press(m,u,contact+1,f);
 else{
  c.save();c.globalAlpha=f;c.translate(round(u),0);if(flip)c.scale(-1,1);
  hammer(c,0,round(contact-dist),ang,m.weight?1.12:1.02,m.weight,true);c.restore()
 }
 }
 for(let e of ripples){
 e.t+=dt;let r=e.t/.46;if(r>=1)continue;
 c.save();c.globalAlpha=(1-r)**2;
 if(e.hydraulic){
  const w=30+r*64;
  glow(e.x,e.y,w+15,'#46e7ffab',.18);
  for(const s of [-1,1]){
   const px=e.x+s*w,y=e.y-r*12;
   line(e.x+s*(w-19),y+2,px,y,'#b2ffff');
   line(px,y,px+s*12,y-4,'#dfffff',2)
  }
 }
 if(r<.24)glow(e.x,e.y,21+e.r*4,'#fff7cf');
 for(let s of [-1,1]){let x=e.x+s*r*(67+e.r*25);if(x>origin(m)&&x<along(m,1)){b(x,Y-9,2,15,'#dcffff');glow(x,Y,15,'#3df6fdac')}}
 c.restore()}
 ripples=ripples.filter(a=>a.t<.46);
 for(let s of bits){
 s.t+=dt;s.vy+=dt*248;s.x+=dt*s.vx;s.y+=dt*s.vy;
 line(s.x,s.y,s.x-s.vx*.019,s.y-s.vy*.019,s.col,s.t<.086?2:1)}
 bits=bits.filter(s=>s.t<s.life);
 c.restore();
 tint(0,0,W,46,'#03060db0','#05060c00');tint(0,162,W,63,'#05081000','#05070bee');
 for(let f of floats){
 f.t+=dt;c.save();c.globalAlpha=clamp((1.1-f.t)*4);
 let val=abs(f.delta)<.05?'0.0':(f.delta>0?'+':'')+f.delta.toFixed(1),label=(f.cracked?'裂纹 · ':'')+'应力 '+val;
 let u=clamp(f.x+(f.x>350?62:-62),50,W-50),v=f.y-26-f.t*45;
 c.font='bold 10px sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#151222';c.strokeText(label,u,v);c.fillStyle=f.cracked?'#ffbafb':f.delta>0?'#ffbf80':'#a4fffa';c.fillText(label,u,v);c.restore()}
 floats=floats.filter(a=>a.t<1.1);
}
return {draw,inspect,icon,position,impact,stamp,reset(){bits=[];floats=[];ripples=[]},at(x,m){return m.geometry.locate((x*W-origin(m))/(R-L))}};
})();
