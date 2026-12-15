/* The collection only reads completed works. Replays never step the game. */
window.EmberGallery = (() => {
  'use strict';
  const clamp = (n, max = 100) => Math.max(0, Math.min(max, +n || 0));
  const points = value => Math.round(clamp(value));
  const hue = work => /^#[\da-f]{6}$/i.test(work.color) ? work.color : '#efb660';
  const coins = work => Math.max(0, Math.round(+work.coins || 0)).toLocaleString('zh-CN')+' 金币';
  const createdAt = work => {
    const d = new Date(+work.created);
    const pad = n => String(n).padStart(2,'0');
    return Number.isNaN(d.getTime()) ? '' : d.getFullYear()+'.'+pad(d.getMonth()+1)+'.'+pad(d.getDate())+'  '+pad(d.getHours())+':'+pad(d.getMinutes());
  };
  const symbols = {
    close: 'M5 5l14 14M5 19 19 5',
    library: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    coin: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6l4 6-4 6-4-6z',
    back: 'm15 5-7 7 7 7',
    play: 'M6 4l13 8-13 8Z',
    pause: 'M6 5h3v14H6zM15 5h3v14h-3z',
    prev: 'M5 5v14M19 5 9 12l10 7Z',
    next: 'M19 5v14M5 5l10 7L5 19Z',
    replay: 'M3 4v6h6M3 10a9 9 0 1 1 1 7',
    award: 'M12 2l3 6 6 1-4.5 5 1 7-5.5-3-5.5 3 1-7L3 9l6-1Z',
    plus: 'M12 5v14M5 12h14'
  };
  function stamp(c,i,x,y,size,ink) {
    if (window.Workshop?.stamp) window.Workshop.stamp(c,i,x,y,size,ink);
    else {
      c.font='bold '+size*8+'px sans-serif';c.textAlign='center';c.textBaseline='middle';
      c.fillStyle=ink;c.fillText(['✧','≈','☉','△','☾'][i],x,y)
    }
  }
  function svg(d) {
    const ns = 'http://www.w3.org/2000/svg';
    const icon = document.createElementNS(ns,'svg'), path = document.createElementNS(ns,'path');
    icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('aria-hidden','true');
    path.setAttribute('d',d);icon.append(path);
    return icon;
  }
  function add(parent, tag, cls, text) {
    const el = document.createElement(tag);if (cls) el.className = 'eg-'+cls;
    if (text != null) el.textContent = text;
    parent.append(el);return el;
  }
  function button(parent, cls, caption, icon, action) {
    const b = add(parent,'button',cls);b.type='button';
    if (icon) b.append(svg(symbols[icon]));
    if (caption) b.append(caption);
    b.onclick=action;
    return b;
  }
  const current = w => w.version >= 14 || w.releaseScore != null;
  const thermal = w => w.version >= 15;
  const tooThin = w => thermal(w) && w.minThickness < 80;
  const atSpot = (x,face) => (face?'背面':'正面')+' '+Math.round(100*clamp(x,1))+'%';
  const divine = w => current(w) && w.tier==='神剑';
  // A collectible illustration, distinct from the live mesh. The five inlays
  // preserve the paired marks; only the special reward has a solar halo.
  function portrait(canvas,w) {
    const c=canvas.getContext('2d'),gold=divine(w),ink=gold?'#64ffe0':hue(w);
    const bright=gold?'#fff0ad':'#f7d3ab',brass=gold?'#f4aa43':'#af734f';
    const poly=(fill,...pts)=>{
      c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
      c.closePath();c.fillStyle=fill;c.fill()
    };
    const gem=(x,y,r,color)=>poly(color,x-r,y,x,y-r,x+r,y,x,y+r);
    const glow=(x,y,rx,ry,col)=>{
      c.save();c.translate(x,y);c.scale(rx,ry);
      const grad=c.createRadialGradient(0,0,0,0,0,1);
      grad.addColorStop(0,col);grad.addColorStop(1,col.slice(0,7)+'00');
      c.fillStyle=grad;c.fillRect(-1,-1,2,2);c.restore()
    };
    const glint=(x,y,r)=>{
      glow(x,y,r*2,r*2,ink+'80');
      poly('#fffde3',x-r,y,x-2,y-2,x,y-r*1.6,x+2,y-2,x+r,y,x+2,y+2,x,y+r*1.6,x-2,y+2);
    };
    c.save();c.setTransform(canvas.width/800,0,0,canvas.height/200,0,0);
    c.fillStyle='#0d141f';c.fillRect(0,0,800,200);
    glow(395,94,475,125,ink+(gold?'50':'2b'));
    glow(170,117,190,126,brass+'48');
    for(let i=0;i<85;i++){
      const x=(i*i*73+73*i+28)%799,y=(i*i*51+93*i+17)%197;
      gem(x,y,i%3+1,(i%2?ink:bright)+(i%4?'64':'b3'))
    }
    c.translate(400,100);c.rotate(-.074);c.translate(-400,0);
    if(!w.fused||w.maxThickness>105||tooThin(w)){
      const extra=w.fused?clamp(w.maxThickness-100)/100:0;
      const half=Math.round(298-extra*126),left=400-half,right=400+half;
      const thick=17+extra*34,depth=tooThin(w)&&!extra?4:11+extra*10;
      const tint=c.createLinearGradient(0,-thick-19,0,thick+depth);
      ['#ddeafa','#7896b1','#455c7a','#1a283e'].forEach((stop,i)=>tint.addColorStop(i/3,stop));
      glow(400,thick+11,half*1.23,35,'#ff953830');
      poly(tint,left,-thick,right,-thick,right,thick+depth,left,thick+depth);
      poly('#d7e0ea',left,-thick,left+13,-thick-13,right+13,-thick-13,right,-thick);
      poly('#354a60',right,-thick,right+13,-thick-13,right+13,thick+depth-13,right,thick+depth);
      poly('#192439',left,thick,right,thick,right,thick+depth,left,thick+depth);
      poly('#fffac6',left,-thick,right,-thick,right,-thick+3,left,-thick+3);
      for(let i=0;i<11;i++){
        const x=left+((i*91)%Math.max(1,half*2-39));
        poly('#ffffff14',x,-thick,x+13,-thick,x+39,thick,x+26,thick)
      }
      if(w.fused){
        glow(400,0,half,15,'#ffbb4640');
        poly(brass,left,-2,right,-2,right,2,left,2)
      }
      for(let i=0;i<5;i++){
        const x=left+2*half*(.13+i*.185),lit=w.marks[0][i]&&w.marks[1][i];
        gem(x,0,17,lit?ink:'#647486');gem(x,0,14,'#172837');
        stamp(c,i,x-1,-1,2,lit?bright:'#7b889d')
      }
      c.restore();return
    }
    if(gold){
      c.save();c.translate(180,0);
      for(const r of [64,76,79]){
        c.strokeStyle=bright+'80';c.lineWidth=r===76?2:1;
        c.beginPath();c.arc(0,0,r,0,2*Math.PI);c.stroke();
      }
      for(let i=0;i<32;i++){
        gem(70,0,i%4===0?5:1.5,bright);
        c.rotate(Math.PI/16)
      }
      c.restore()
    }
    const metal=c.createLinearGradient(180,0,745,0);
    [ink,'#fcfaff','#99b7d9','#f7fbff',ink,'#ecfcff'].forEach((col,i)=>metal.addColorStop(i/5,col));
    poly(metal,180,-27,659,-17,761,0,659,17,180,27);
    poly('#16293c88',180,0,761,0,659,17,180,27);
    poly('#ffffffbd',180,-27,659,-17,761,0,655,-12,180,-20);
    poly('#ddfaff',180,25,657,13,761,0,659,17,180,27);
    poly('#132438',197,-13,645,-4,699,0,645,4,197,13);
    poly(ink,195,-2,684,0,195,2);
    for(let i=0;i<5;i++){
      const x=272+84*i,lit=w.marks[0][i]&&w.marks[1][i];
      gem(x,0,19,lit?bright:'#577086');gem(x,0,16,'#162233');
      if(lit)glow(x,0,33,33,ink+'65');
      stamp(c,i,x-1,-1,2,lit?'#fffbe9':'#7890aa')
    }
    poly('#362733',47,-14,164,-14,164,14,47,14);
    for(let i=0;i<8;i++){
      const x=53+12*i;
      poly('#746079',x,-11,x+9,-11,x+19,11,x+10,11);
      poly('#342434',x,-2,x+9,-2,x+10,1,x+1,1)
    }
    for(const x of [53,151,180]){
      gem(x,0,x===180?35:20,brass);gem(x,0,x===180?28:15,bright);
      gem(x,0,x===180?23:10,'#251c29');gem(x,0,x===180?18:6,ink);
    }
    for(const sign of [-1,1]){
      c.save();c.scale(1,sign);
      poly(brass,154,11,167,56,211,66,189,43,220,26,205,15,180,32);
      poly(bright,154,11,174,48,211,66,167,56);
      poly('#633443',172,31,193,51,187,42,216,27,206,23,182,40);
      poly(bright,203,11,235,22,212,28);
      if(gold)poly('#ffe39f',188,44,245,32,221,48,207,49,223,54,196,53);
      c.restore()
    }
    if(gold){
      for(const [x,y,r] of [[180,0,20],[236,-26,15],[491,19,13],[640,-17,16],[758,0,11],[107,-54,8],[429,-59,7]])glint(x,y,r)
    }
    c.restore()
  }
  function picture(cv,work){
    if(current(work))portrait(cv,work);
    else if (window.EmberFold?.draw) window.EmberFold.draw(cv,work.marks,work.fold);
    else frame(cv, {mask:work.marks.flat().reduce((a,b,i)=>a+(b?1<<i:0),0)}, 1, false);
  }
  function pic(parent, work) {
    const area=add(parent,'div','art');
    const cv=add(area,'canvas','tile');
    cv.width=800;cv.height=200;cv.setAttribute('aria-label',current(work)?work.tier+' · '+work.name:'旧版作品');
    picture(cv,work)
  }
  function money(parent, work) {
    const price=add(parent,'span','price');price.append(svg(symbols.coin),coins(work));
  }
  function pairedRows(parent, marks) {
    const rows=add(parent,'div','faces');
    for (let s=0;s<2;s++) {
      const row=add(rows,'div','face');
      add(row,'span','faceName',s?'背面':'正面');
      for (let i=0;i<5;i++) {
        const el=add(row,'span','rune'), lit=!!marks[s][i], pair=lit&&marks[1-s][i];
        el.dataset.state=pair?'pair':lit?'lit':'off';
        el.setAttribute('role','img');
        el.title=(window.EmberJourney?.names[i]||'第 '+(i+1)+' 枚')+' · '+(pair?'已配对':lit?'已点亮':'未点亮');
        el.setAttribute('aria-label',el.title);
        const glyph=add(el,'canvas','seal');glyph.width=glyph.height=48;
        stamp(glyph.getContext('2d'),i,22,22,4,pair?'#ffd183':lit?'#75f6e4':'#717f93');
      }
    }
  }
  function diagnosis(parent,w) {
    const box=add(parent,'section','diagnosis');
    box.setAttribute('aria-label','双面残余应力与成形鉴定');
    const status=add(box,'div','status');
    add(status,'b','',divine(w)?'神剑达成':'神剑条件');
    add(status,'span','',w.fused?'已融合':'未融合').dataset.pass=!!w.fused;
    add(status,'span','',w.cracked?'有裂纹':'无裂纹').dataset.pass=!w.cracked;
    const tests=add(box,'div','tests');
    const criteria=[['平均残余应力',w.mean,7,''],['残余应力峰值',w.peak,12,'']];
    if(!thermal(w))criteria.push(['最厚处',w.maxThickness,105,'%']);
    for(const [label,value,threshold,unit] of criteria){
      const item=add(tests,'div','test');
      const pass=value<=threshold;
      item.dataset.pass=pass;
      add(item,'span','',label);
      // Preserve near-misses instead of rounding e.g. 7.01 down to 7.
      const rounded=clamp(value,999).toFixed(1);
      add(item,'b','',(!pass&&+rounded<=threshold?'>'+threshold:rounded)+unit);
      add(item,'small','','目标 ≤ '+threshold+unit)
    }
    if(thermal(w)){
      const item=add(tests,'div','test');
      item.dataset.pass=!tooThin(w)&&w.maxThickness<=105;
      add(item,'span','','厚度达标率');
      add(item,'b','',clamp(w.thicknessCoverage)+'%');
      add(item,'small','','目标 100%');
      const range=add(box,'div','range');
      add(range,'span','','全坯厚度 '+w.minThickness+'–'+w.maxThickness+'%');
      add(range,'span','','目标 80–105%')
    }
    const hint=add(box,'p','advice');
    if(divine(w)){
      hint.textContent=thermal(w)?'双面应力、全坯厚度和韧性全部达标。神剑已收入作品集。':'双面残余应力达标，整坯无裂纹。神剑已收入作品集。'
    }else{
      const pos=atSpot(w.peakX,w.peakFace);
      if(w.limitReason)add(hint,'b','',w.limitReason+'。');
      const next=!w.fused?'下次先完成整坯对折和融合。':
        thermal(w)&&w.skipped?'下次挑战淬火与回火，争取最后 20 分。':
        w.cracked?'下次留意红色裂纹预警。':
        tooThin(w)?'最薄处位于 '+Math.round(100*clamp(w.thinX,1))+'%，厚度仅 '+w.minThickness+'%。':
        w.maxThickness>105?'最厚处位于 '+Math.round(100*clamp(w.thickX,1))+'%，可用液压锤快速压薄。':
        w.peak>12||w.mean>7?'应力峰值位于'+pos+'，下次用应力镜检查两面。':
        thermal(w)&&!w.heat?.passed?'两次温区覆盖都要达到 95%，最低韧性按回火后的数值判定。':
        w.paired<5?'还有 '+(5-w.paired)+' 对印记未配齐。':
        thermal(w)?'应力、厚度和韧性均达标。':
        w.skipped?'下次完成三拍节奏，争取最后 10 分。':
        w.beatScore<100?'在节奏关重试，争取三拍全满。':'应力和厚度已达标。';
      hint.append(next)
    }
  }
  function heatReport(panel,w) {
    const h=w.heat;
    if(w.skipped||!h){
      add(panel,'p','note',w.skipped?'练习作品未计淬火与回火，该项为 0 分。':'本局没有记录温区和韧性。');
      return
    }
    const box=add(panel,'section','heat');
    const header=add(box,'div','heatHead');
    add(header,'b','',(window.EmberOres?.[h.ore]?.name||'材料')+' · 游戏温标');
    add(header,'span','','覆盖目标 ≥ 95%');
    const rows=add(box,'div','bands');
    for(const [stage,low,high,coverage] of [['淬火',h.low,h.high,h.coverage],['回火',h.tl,h.th,h.temperCoverage]]){
      add(rows,'span','',stage);
      add(rows,'b','',low==null||high==null?'—':low+'–'+high);
      add(rows,'span','',coverage+'%').dataset.pass=coverage>=95
    }
    const target=add(box,'div','heatHead');
    add(target,'b','','最低韧性');
    add(target,'span','','回火后目标 ≥ '+h.goal);
    const progression=add(box,'div','progression');
    for(const [label,n] of [['淬火前',h.beforeMin],['淬火后',h.quenchedMin],['回火后',h.toughMin]]){
      const stage=add(progression,'div','phase');
      add(stage,'span','',label);add(stage,'b','',n??'—')
    }
    progression.dataset.pass=h.toughMin>=h.goal;
    if(Number.isFinite(h.afterPeak)){
      const delta=add(box,'div','deltaHeat');
      add(delta,'span','','应力峰值');add(delta,'b','',[h.beforePeak,h.quenchedPeak,h.afterPeak].join(' → '));
    }
    if(!h.passed){
      const reason=h.reason||'未达标';
      add(box,'p','issue',reason+(Number.isFinite(h.issueX)?' · '+(h.issueCore?'芯部 '+Math.round(h.issueX*100)+'%':atSpot(h.issueX,h.issueFace)):''))
      if(h.toughMin<h.goal&&Number.isFinite(h.weakX)&&h.reason!=='最低韧性未达标'){
        add(box,'p','issue','最低韧性未达标 · '+atSpot(h.weakX,h.weakFace))
      }
    }
  }
  function breakdown(parent, w) {
    const panel=add(parent,'div','result');
    const head=add(panel,'div','total');
    const value=add(head,'div','score');add(value,'b','',points(w.score));add(value,'span','',' / 100');
    const tier=add(head,'div','tier',w.tier);tier.prepend(svg(symbols.award));
    money(panel,w);
    panel.dataset.thermal=thermal(w);
    const rows = current(w)?[
      ['应力释放',w.releaseScore,thermal(w)?'50%':'60%','#5be7d2'],
      ['压薄成形',w.formScore,'20%','#90bdff'],
      ['双面印记',w.markScore,'10%','#d19bff'],
      thermal(w)?['淬火与回火',w.heatScore,'20%','#ffac63']:['节奏',w.beatScore,'10%','#ffac63']
    ]:[
      ['双面印记',w.markScore,w.skipped?'3/7':'30%','#52dfcf'],
      ['叠纹',w.foldScore,w.skipped?'4/7':'40%','#d19bff'],
      ['节奏',w.beatScore,'30%','#ffac63']
    ];
    rows.forEach(([label,score,rate,color],i)=>{
      const skip=i===rows.length-1&&w.skipped&&!current(w);
      const row=add(panel,'div','row');
      add(row,'span','',label);add(row,'small','',skip?'未计入':rate);
      const bar=add(row,'div','track');const fill=add(bar,'span','');
      fill.style.background=color;fill.style.width=(skip?0:points(score))+'%';
      add(row,'b','',skip?'—':points(score));
    });
    if(thermal(w))heatReport(panel,w);
    else if (w.skipped) add(panel,'p','note',current(w)?'本局跳过节奏，该项记 0 分。':'本局跳过节奏，印记与叠纹按 3∶4 计分。');
    else {
      const beats=add(panel,'div','beats');add(beats,'span','','三拍得分');
      for(let i=0;i<3;i++) add(beats,'b','',w.beats?.[i]==null?'—':points(w.beats[i]));
    }
  }

  // Each replay frame comes from the recorded event snapshot. Scrubbing is exact,
  // including after undo, and the short animation changes only presentation.
  const isHeatEvent=(work,e)=>thermal(work)&&(e.kind==='淬火'||e.kind==='回火');
  function frame(canvas, e, p, flip, modern=false, heat=false) {
    const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
    const t=1-p,face=e.side===1?1:0,mask=e.mask|0;
    const a='#ffb663',b='#69eddb',light='#ffd783';
    c.setTransform(w/800,0,0,h/244,0,0);c.clearRect(0,0,800,244);
    const rect=(x,y,width,height,col)=>{c.fillStyle=col;c.fillRect(x,y,width,height)};
    const line=(x,y,x2,y2,col,s=1)=>{c.strokeStyle=col;c.lineWidth=s;c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke()};
    const ring=(x,y,r,col,size=3)=>{c.strokeStyle=col;c.lineWidth=size;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.stroke()};
    for(let s=0;s<2;s++) {
      const y=65+s*114,col=s?b:a,active=s===face;
      c.save();c.translate(0,y);
      if(flip) c.scale(1,0.24+0.76*Math.sin(p*Math.PI/2));
      rect(44,-46,712,92,'#273443');rect(46,-44,708,88,'#111b27');
      if(active) {
        rect(44,-46,712,3,col);rect(44,43,712,3,col);rect(44,-46,6,92,col);rect(750,-46,6,92,col);
      }
      for(let j=1;j<5;j++){const x=44+712*(.13+.185*(j-.5));line(x,-35,x,35,'#334353',2)}
      for(let i=0;i<5;i++){
        const cx=44+712*(window.EmberJourney?.positions[i]??(.13+.185*i)), lit=(mask & 1<<(s*5+i)),paired=lit&&(mask & 1<<((1-s)*5+i));
        const ink=paired?light:lit?col:'#485767';
        c.save();c.shadowColor=ink;c.shadowBlur=lit?10:0;
        stamp(c,i,cx-2,-2,5,ink);c.restore();
        if(paired) rect(cx-12,33,24,3,light);
      }
      c.restore();
    }
    if(modern && e.foldCount>0){
      const shine=e.kind==='融合'?t*.6+.25:.15;
      const seam=c.createLinearGradient(0,93,0,151);
      seam.addColorStop(0,'#ffc56000');seam.addColorStop(.5,'#ffe7a1');seam.addColorStop(1,'#ffcf7700');
      c.save();c.globalAlpha=shine;rect(44,93,712,58,seam);c.restore();
      line(44,122,756,122,'#ffc56c',3);
      for(let i=0;i<5;i++)ring(44+712*(.13+.185*i),122,4+10*(e.kind==='融合'?t:0),'#fff8c7',4)
    }else if(e.foldCount>0 && e.axis!=null){
      const x=44+7.12*clamp(e.axis);
      const reach=Math.min(x-44,756-x)*(.35+.65*p);
      rect(x-reach,14,2*reach,216,'#cf93ff15');
      for(let y=10;y<230;y+=13)rect(x-2,y,4,8,'#efcfff');
    }
    if (Number.isFinite(e.x)) {
      const x=44+712*clamp(e.x,1),y=65+114*face;
      c.save();c.globalAlpha=.7*t+.3;ring(x,y,12+p*39,'#ffae66',4);c.restore();
      line(x,y-38,x,y+38,'#ffb67a',3);
      for(let i=0;i<8;i++){
        const a=i*Math.PI/4,u=Math.cos(a),v=Math.sin(a),r=9+35*p;
        line(x+u*r,y+v*r,x+u*(r+t*12),y+v*(r+t*12),'#ffd496',3)
      }
    }
    if(heat){
      const cool=e.kind==='淬火',color=cool?'#5bd9ff':'#ffb24a';
      const gradient=c.createLinearGradient(0,0,0,244);
      gradient.addColorStop(0,color+'15');gradient.addColorStop(1,color+'50');
      rect(0,0,800,244,gradient);
      const B=x=>213-p*181+Math.sin(x/28+p*12)*4+Math.sin(x/9+p*2)*2;
      for(let x=0;x<800;x+=4){
        const y=B(x);rect(x,y,4,244-y,color+'24');rect(x,y,4,3,color)
      }
      for(let i=0;i<35;i++){
        const x=30+(i*107)%740,y=235-((i*121+p*138)%220);
        if(cool)ring(x,y,2+(i%5),color+'8a',2);
        else rect(x,y,3,3+i%7,'#ffd88aab')
      }
    }else if (e.beat!=null) {
      const perfect=points(e.beat);
      rect(0,0,800,244,'#090e1cc7');
      for(let i=0;i<3;i++){
        const r=(p*57+i*39)%117;
        c.globalAlpha=(1-r/117)*.6;ring(400,122,80+r,a,2);
      }
      c.globalAlpha=1;ring(400,122,76,'#cbdcee91',3);
      ring(400,122,76+(100-perfect)*.35+38*t,a,5);
      c.fillStyle='#f6f9ff';c.font='bold 48px monospace';c.textAlign='center';c.textBaseline='middle';
      c.fillText(String(perfect),400,123);
    }
  }
  function replay(parent, work){
    const list=work.events || [];
    if(!list.length){add(parent,'p','note','这件作品没有回放记录。');return ()=>{}}
    const panel=add(parent,'div','replay');
    const head=add(panel,'div','sceneHead');
    const front=add(head,'span','','正面'),back=add(head,'span','','背面');
    const layers=add(head,'span','layers');
    const canvas=add(panel,'canvas','film');canvas.width=960;canvas.height=294;
    const cap=add(panel,'div','caption');
    const kind=add(cap,'strong',''),time=add(cap,'span','time'),detail=add(cap,'p','');
    let pos=0,playing=false,animate=0,started=0;
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const deck=add(panel,'div','deck');
    const toggle=button(deck,'toggle','播放','play',()=>playing?pause():play());
    const prev=button(deck,'step','','prev',()=>seek(pos-1));
    prev.setAttribute('aria-label','上一步');
    const seekBar=add(deck,'input','seek');
    seekBar.type='range';seekBar.min=0;seekBar.max=list.length-1;seekBar.step=1;
    seekBar.setAttribute('aria-label','回放进度');seekBar.oninput=()=>seek(+seekBar.value);
    const next=button(deck,'step','','next',()=>seek(pos+1));next.setAttribute('aria-label','下一步');
    const counter=add(deck,'span','counter');
    const index=add(parent,'div','index');
    add(index,'h3','','过程记录');
    const feed=add(index,'div','feed');
    function render(fraction) {
      const evt=list[pos];
      if(evt.kind==='鉴定'){
        const art=document.createElement('canvas');art.width=960;art.height=240;
        picture(art,work);
        const ctx=canvas.getContext('2d');ctx.setTransform(1,0,0,1,0,0);
        ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(art,0,27);
      }else frame(canvas,evt,fraction,pos>0&&evt.side!==list[pos-1].side,current(work),isHeatEvent(work,evt));
    }
    function choose(i){
      feed.children[pos]?.removeAttribute('aria-current');
      pos=clamp(i,list.length-1);
      const e=list[pos], el=feed.children[pos];
      el.setAttribute('aria-current','step');
      if(el.offsetTop<feed.scrollTop)feed.scrollTop=el.offsetTop;
      else if(el.offsetTop+el.offsetHeight>feed.scrollTop+feed.clientHeight)feed.scrollTop=el.offsetTop+el.offsetHeight-feed.clientHeight;
      seekBar.value=pos;seekBar.style.setProperty('--val',100*pos/Math.max(1,list.length-1)+'%');
      seekBar.setAttribute('aria-valuetext','第 '+(pos+1)+' 步，'+e.kind);
      prev.disabled=pos===0;next.disabled=pos===list.length-1;
      counter.textContent=(pos+1)+' / '+list.length;
      const both=isHeatEvent(work,e);
      front.dataset.active=e.side===1&&!both?'no':'yes';back.dataset.active=e.side===1||both?'yes':'no';
      layers.textContent=current(work)?(e.foldCount?'已融合':'未融合'):'叠纹 '+(+e.foldCount||0)+' 层';
      kind.textContent=e.kind;time.textContent=(+e.t||0).toFixed(1)+' s';detail.textContent=e.detail||'';
      canvas.setAttribute('aria-label',(both?'双面':e.side?'背面':'正面')+'，'+e.kind+'，'+detail.textContent);
      render(1);
      if(!playing)toggle.replaceChildren(svg(symbols.play),pos===list.length-1?'重播':'播放');
    }
    function pause(){seek(pos)}
    function seek(i){
      playing=false;cancelAnimationFrame(animate);choose(i)
    }
    function tick(now){
      if(!playing)return;
      const elapsed=now-started;
      if(elapsed>=1250){
        if(pos===list.length-1){pause();return}
        choose(pos+1);started=now;
      }
      if(!reduce && list[pos].kind!=='鉴定' && now-started<900)render(Math.min(1,(now-started)/670));
      animate=requestAnimationFrame(tick)
    }
    function play(){
      playing=true;started=performance.now();
      if(pos===list.length-1)choose(0);
      toggle.replaceChildren(svg(symbols.pause),'暂停');
      animate=requestAnimationFrame(tick)
    }
    list.forEach((e,i)=>{
      const b=button(feed,'entry','',null,()=>seek(i));
      add(b,'small','',String(i+1).padStart(2,'0'));add(b,'span','',e.kind);
      add(b,'small','',isHeatEvent(work,e)?'双面':e.beat!=null?points(e.beat)+' 分':e.side?'背面':'正面');
      add(b,'time','',(+e.t||0).toFixed(1)+' s')
    });
    const onVisibility=()=>{if(document.hidden&&playing)pause()};
    document.addEventListener('visibilitychange',onVisibility);choose(0);
    return ()=>{playing=false;cancelAnimationFrame(animate);document.removeEventListener('visibilitychange',onVisibility)}
  }
  function open({works=[],selected=null,onCancel,onNew,saved=true}={}){
    if(document.getElementById('emberGallery'))return;
    const dialog=add(document.body,'dialog','dialog');dialog.id='emberGallery';
    dialog.setAttribute('aria-labelledby','egTitle');
    const header=add(dialog,'div','head');
    const back=button(header,'back','作品集','back',()=>collection());
    const title=add(header,'h2','title');title.id='egTitle';title.tabIndex=-1;
    const close=button(header,'close','','close',()=>finish(false));close.setAttribute('aria-label','关闭');
    const body=add(dialog,'div','body'),footer=add(dialog,'div','foot');
    let dispose=()=>{},scroll=0,done=false;
    function finish(fresh){
      if(done)return;
      done=true;dispose();
      if(dialog.open)dialog.close();dialog.remove();
      (fresh?onNew:onCancel)?.();
    }
    dialog.addEventListener('cancel',e=>{e.preventDefault();finish(false)});
    dialog.addEventListener('close',()=>finish(false));
    dialog.addEventListener('keydown',e=>e.stopPropagation());
    dialog.addEventListener('click',e=>{
      if(e.target===dialog){
        const box=dialog.getBoundingClientRect();
        if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)finish(false)
      }
    });
    function begin(name,isCollection){
      dispose();dispose=()=>{};body.replaceChildren();footer.replaceChildren();
      title.textContent=name;back.hidden=isCollection;body.scrollTop=0;
      if(dialog.open)title.focus({preventScroll:true});
      if(!saved) add(body,'p','warning','本次未能保存到设备，请在关闭页面前查看作品。');
      const note=add(footer,'span','storage',saved?'作品保存在此设备的浏览器中':'仅本次可见');
      if(!works.length)note.hidden=true;
      button(footer,'secondary','返回工坊',null,()=>finish(false));
      if(selected!=null && typeof onNew==='function')button(footer,'primary','再来一局','plus',()=>finish(true));
    }
    function recordings(parent){
      const link=add(parent,'a','recordings','旧版双局录像');
      link.href='replays.html';link.prepend(svg(symbols.play))
    }
    function collection(){
      begin('作品集'+(works.length?' · '+works.length:''),true);
      if(!works.length){
        const box=add(body,'div','empty');box.append(svg(symbols.library));
        add(box,'h3','','第一件作品，等你完成');
        add(box,'p','','完成一局后，可以在这里查看残余应力、成品评级和过程回放。');
        recordings(box);
        return
      }
      recordings(body);
      const grid=add(body,'div','grid');
      works.forEach(w=>{
        const card=button(grid,'card','',null,()=>{scroll=body.scrollTop;show(w,false)});
        card.style.setProperty('--tier',hue(w));card.dataset.divine=divine(w);pic(card,w);
        const line=add(card,'div','cardTitle');
        add(line,'b','',w.name);add(line,'strong','',points(w.score)+' 分');
        const meta=add(card,'div','cardMeta');
        add(meta,'span','',w.tier+(w.skipped?' · 练习':''));money(meta,w);
        add(card,'small','date',(thermal(w)?'':current(w)?'V14 · ':'旧版 · ')+createdAt(w))
      });
      body.scrollTop=scroll
    }
    function show(w,watch){
      begin(watch?'过程回放':'成品鉴定',false);
      const top=add(body,'div','intro');add(top,'h3','',w.name);
      add(top,'span','date',(thermal(w)?'':current(w)?'V14 · ':'旧版 · ')+(w.skipped?'练习作品':'挑战作品')+'  ·  '+createdAt(w));
      const tabs=add(body,'div','tabs');
      for(const [flag,label,sym] of [[false,'成品鉴定','award'],[true,'过程回放','replay']]){
        const btn=button(tabs,'tab',label,sym,()=>{if(watch!==flag)show(w,flag)});
        btn.setAttribute('aria-pressed',String(watch===flag))
      }
      const main=add(body,'div',watch?'viewer':'overview');
      main.style.setProperty('--tier',hue(w));main.dataset.divine=divine(w);
      if(watch){dispose=replay(main,w);return}
      const art=add(main,'div','showcase');pic(art,w);
      const meta=add(art,'div','meta');
      add(meta,'b','','已配对 '+clamp(w.paired,5)+' / 5');
      add(meta,'span','','锤击 '+(+w.hits||0)+' 次　翻面 '+(+w.flips||0)+' 次'+(w.stars?'　✦ '+w.stars:''));
      if(current(w))diagnosis(art,w);
      else pairedRows(art,w.marks);
      breakdown(main,w)
    }
    const target=works.find(w=>w.id===selected);
    if(target)show(target,false);else collection();
    dialog.showModal();title.focus({preventScroll:true})
  }
  return {open}
})();
