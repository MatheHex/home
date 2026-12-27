import {readPreference,writePreference,notice} from './studio.js?v=20261227.1';
import {clamp} from './score.js';
import {hands,source,analyze,empty,validateEdits,at,nearest,lock} from './brick-data.js?v=20261227.3';
import {rail,paintBoard,paintOverview,preview,paintDuet} from './brick-paint.js?v=20261227.4';
import {addNeighbor,chain,restoreChain,holdControl,snapSound} from './brick-join.js?v=20261227.4';

const $=id=>document.getElementById(id);
const pressed=(el,v)=>el.setAttribute('aria-pressed',String(v));
const handName={left:'左手',right:'右手'};
const level=[6,10,16,24,36,52,78,112];
const clone=v=>JSON.parse(JSON.stringify(v));

export function mountBricks({read,player,open,close,move,train,resize:resizePiano}){
  const panel=$('brickDialog'),pane=$('bkPane'),track=$('bkTrack'),canvas=$('bkScore');
  const map=$('bkOverview'),copies=$('bkCopies'),vis=$('brickVisibility');
  const indicator=document.createElement('i');
  indicator.className='bkWindow';map.after(indicator);
  function jumpTile(b){
    editedHand=b.hand;
    move(b.start,true);
    rails.forEach(r=>r.follow());
  }
  const rails=hands.map(h=>rail(h,b=>{
    const active=read().active;
    launch(active?.join&&active.sourceHand===h&&active.start<=b.start&&b.end<=active.end?active:{block:b});
  },jumpTile));
  const soundButton=$('bkSound');
  let audible=readPreference('brick-sound',true)!==false,fx=null,skipClick=false;
  const sound=snapSound(()=>audible?Number($('volume').value)/100:0);
  pressed(soundButton,audible);
  soundButton.onclick=()=>{
    audible=!audible;pressed(soundButton,audible);writePreference('brick-sound',audible);
    if(audible)sound.arm();else sound.release();
  };
  const holding=holdControl((b,origin)=>{
    if(!panel.open||action)return;
    if(origin===copies)skipClick=true;
    if(drag)drag.consumed=true;
    extend(b,origin===copies);
  });
  function abortPress(){
    holding.cancel();drag=null;draft=null;cancelAnimationFrame(auto);queue();
  }
  panel.addEventListener('pointerdown',e=>{
    holding.cancel();skipClick=false;
    if(!e.isPrimary){abortPress();return}
    if(e.button===0&&e.target.closest('#bkPane,#bkCopies'))sound.arm();
  },true);
  panel.addEventListener('pointermove',holding.move,true);
  panel.addEventListener('pointerup',sound.unlock,true);
  panel.addEventListener('pointercancel',sound.discard,true);
  for(const event of ['pointercancel','pointerup','lostpointercapture'])panel.addEventListener(event,holding.cancel,true);
  for(const target of [copies,pane]){
    target.addEventListener('contextmenu',e=>e.preventDefault());
    target.addEventListener('scroll',holding.cancel,{passive:true});
    target.addEventListener('wheel',()=>{holding.cancel();if(drag)drag.moved=true},{passive:true});
  }
  window.addEventListener('blur',()=>{if(panel.open)abortPress()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&panel.open)abortPress()});
  let clearance=0,edgeMask=0;
  function margin(width){
    clearance=Math.min(width*.19,Math.max(...rails.map(r=>r.inset())));
    return clearance;
  }
  function edges(mask){
    if(edgeMask===mask)return;
    edgeMask=mask;
    rails.forEach((r,i)=>r.edge(!!(mask&(1<<i))));
  }
  const keys={left:$('bkLeft'),right:$('bkRight')};
  let data,edits,tracks,undo=[],selected,hash,tick=0,duet=false,zoom=3,k;
  let userScale=false,action='',draft,drag,raf=0,auto=0,storageOK=true;
  let editedHand='right',splitTick=null,tapAnchor=null,scoreBars=[];
  const get=(side,t)=>tracks[side][at(tracks[side],t)];
  const pref=()=> 'bricks-v1:'+hash;
  const value=()=>clone(edits);
  const save=()=>storageOK=writePreference(pref(),edits);
  function visibility(){
    $('stageWrap').dataset.bricks=vis.value;
    if(vis.value!=='off')rails.forEach(r=>r.follow());
  }
  vis.value=readPreference('brick-size','normal');
  if(!vis.value)vis.value='normal';
  visibility();
  vis.onchange=()=>{writePreference('brick-size',vis.value);visibility();resizePiano()};
  function rebuild(){
    tracks=analyze(data,edits);
    hands.forEach((h,i)=>{
      rails[i].bind(tracks[h],tick);
      keys[h].disabled=!data.notes[h].length;
      if(h==='right'){
        const known=data.notes[h].some(n=>!n.unknown);
        keys[h].textContent=data.unknown?(known?'右手及未分手':'未分手'):'右手';
      }
    });
  }
  function bind(){
    if(panel.open)close();
    const s=read();
    hash=s.hash;data=source(s.score);tick=s.tick;scoreBars=data.bars.map(start=>({start}));
    selected=null;undo=[];userScale=false;storageOK=true;duet=false;
    editedHand=data.notes.right.length?'right':'left';
    try{edits=validateEdits(readPreference(pref(),empty()),data.end)}catch{edits=empty()}
    rebuild();
  }
  function restore(v){
    edits=validateEdits(v,data.end);undo=[];rebuild();return save();
  }
  function position(t,playing){
    tick=t;
    if(!data)return;
    for(const r of rails)r.position(t,playing);
  }
  function measure(t){return at(scoreBars,t)+1}
  function range(b){
    const first=measure(b.start),last=measure(b.end-1);
    const bars='第 '+first+(last===first?'':'–'+last)+' 小节';
    if(data.bars[first-1]===b.start&&(data.bars[last]??data.end)===b.end)return bars;
    const length=+((b.end-b.start)/data.beat[first-1]).toFixed(2);
    return first===last?bars+' · '+length+' 拍':bars+' · 片段';
  }
  function size(){
    k=level[zoom]/data.ppq;
    const h=pane.clientHeight;
    track.style.height=Math.max(h,Math.ceil(data.end*k))+'px';
    canvas.style.height=h+'px';canvas.style.width=pane.clientWidth+'px';
    $('bkLess').disabled=zoom===0;$('bkMore').disabled=zoom===level.length-1;
  }
  const centerTime=()=>clamp((track.offsetHeight-pane.scrollTop-pane.clientHeight/2)/k,0,data.end);
  function scrollTo(t){
    pane.scrollTop=track.offsetHeight-t*k-pane.clientHeight/2;
    queue();
  }
  function paint(){
    raf=0;
    if(!panel.open||!selected)return;
    const h=pane.clientHeight,whole=track.offsetHeight;
    if(fx&&performance.now()-fx.at>=390)fx=null;
    paintBoard(canvas,pane.clientWidth,h,pane.scrollTop,k,data,tracks,selected,tick,draft,fx);
    if(fx)queue();
    const ratio=h/whole;
    const height=Math.max(7,h*ratio);
    indicator.style.height=height+'px';
    indicator.style.transform='translateY('+clamp(pane.scrollTop*ratio,0,h-height)+'px)';
    map.setAttribute('aria-valuenow',Math.round(100*centerTime()/data.end));
  }
  function queue(){if(!raf)raf=requestAnimationFrame(paint)}
  function focusBlock(){
    const mid=(selected.start+selected.end)/2;
    scrollTo(Math.min(mid,selected.start+pane.clientHeight*.34/k));
  }
  function resize(){
    if(!panel.open||!selected)return;
    const oldHeight=parseFloat(canvas.style.height)||0;
    size();
    if(!oldHeight||Math.abs(oldHeight-pane.clientHeight)>50)focusBlock();
    paintOverview(map,data,tracks,selected,tick);
    paintDuet($('bkDuet'),data,selected);queue();
  }
  if(window.ResizeObserver)new ResizeObserver(resize).observe(pane);
  else window.addEventListener('resize',resize);
  pane.addEventListener('scroll',queue,{passive:true});
  function magnify(dir){
    const center=centerTime();
    userScale=true;zoom=clamp(zoom+dir,0,level.length-1);
    size();scrollTo(center);
  }
  $('bkLess').onclick=()=>magnify(-1);
  $('bkMore').onclick=()=>magnify(1);
  function pointMap(e){
    const r=map.getBoundingClientRect();
    scrollTo(data.end*clamp(1-(e.clientY-r.top)/r.height,0,1));
  }
  map.onpointerdown=e=>{if(e.isPrimary){map.setPointerCapture(e.pointerId);pointMap(e)}};
  map.onpointermove=e=>{if(map.hasPointerCapture(e.pointerId))pointMap(e)};
  map.onkeydown=e=>{
    const n=({ArrowUp:1,ArrowDown:-1,Home:-Infinity,End:Infinity})[e.key];
    if(n){e.preventDefault();scrollTo(clamp(centerTime()+n*pane.clientHeight*.7/k,0,data.end))}
  };
  function message(str){
    $('bkTip').textContent=!storageOK?'浏览器无法保存本次划分。'+str:str;
  }
  function updateMode(){
    const can=selected.notes.some(n=>!n.unknown);
    $('bkSolo').disabled=!can;
    pressed($('bkSolo'),can&&!duet);pressed($('bkBoth'),!can||duet);
    $('bkPlay').disabled=!!action||!selected.notes.length;
    $('bkJump').disabled=!!action;
  }
  function resetAction(){
    holding.cancel();fx=null;cancelAnimationFrame(auto);auto=0;
    action='';drag=draft=tapAnchor=null;
    pressed($('bkBox'),false);$('bkBox').lastChild.textContent='框选一遍';
    pane.classList.remove('bkDrawing');queue();
  }
  function occurrenceList(b){
    copies.replaceChildren();
    copies.classList.toggle('bkChain',!!b.parts);
    copies.setAttribute('aria-label',b.parts?'临时拼接的相邻积木':'同一乐句的各次出现');
    const family=b.parts?tracks[b.hand].slice(Math.max(0,b.index-1),b.parts.at(-1).index+2):b.family;
    const focus=b.parts?b.order.at(-1):b;
    const total=family.length;
    const ordinal=b.parts?family.indexOf(focus)+1:b.ordinal;
    // A bounded window keeps thousands of ostinato occurrences cheap.
    const offset=clamp(ordinal-18,0,Math.max(total-36,0));
    const go=(delta,name)=>{
      const el=document.createElement('button');
      el.title=name;el.setAttribute('aria-label',name);el.textContent=delta<0?'‹':'›';
      el.onclick=()=>choose(family[clamp(ordinal-1+delta,0,total-1)]);
      copies.append(el);
    };
    if(!b.parts&&offset)go(-18,'前一组相同积木');
    let highlight;
    for(const other of family.slice(offset,offset+36)){
      const btn=document.createElement('button'),thumb=document.createElement('canvas');
      const rel=b.parts?0:other.shift;
      const shift=rel?' · '+(rel>0?'升':'降')+Math.abs(rel)+' 个半音':'';
      btn.title=range(other)+shift;
      btn.setAttribute('aria-label',(b.parts?'第 '+(other.index+1)+' 格':'第 '+other.ordinal+' 遍')+'，'+btn.title);
      pressed(btn,b.parts?other.index>=b.index&&other.index<=b.parts.at(-1).index:other===b);
      btn.append(thumb);preview(thumb,other);
      if(other===focus)highlight=btn;
      if(rel){
        const marker=document.createElement('i');
        marker.className=rel>0?'rise':'fall';btn.append(marker);
      }
      btn.onpointerdown=e=>{if(!action)holding.begin(e,copies,other)};
      btn.onclick=e=>{if(!skipClick||e.detail===0)choose(other);skipClick=false};
      copies.append(btn);
    }
    if(!b.parts&&offset+36<total)go(18,'后一组相同积木');
    if(highlight)copies.scrollLeft=highlight.offsetLeft-(copies.clientWidth-highlight.offsetWidth)/2;
  }
  function extend(b,recenter=false){
    const next=addNeighbor(selected,b);
    if(!next){
      message(b?.hand!==selected.hand?'请在同一只手里长按相邻格。':'只能往已选段的前后接一格。轻点可换选。');
      return;
    }
    const above=b.start===selected.end;
    choose(next,false);
    if(recenter)scrollTo((b.start+b.end)/2);
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&document.body.dataset.reducedMotion!=='true'){
      fx={block:b,above,at:performance.now()};
      const chosen=copies.querySelectorAll('button[aria-pressed=true]');
      chosen[above?chosen.length-1:0]?.animate?.(
        [{transform:'scale(.88)'},{transform:'scale(1.05)',offset:.42},{transform:'scale(.975)',offset:.7},{transform:'scale(1)'}],
        {duration:320,easing:'ease-out'});
    }
    sound.play();
    queue();
  }
  $('bkBackOne').onclick=()=>{if(selected?.parts)choose(chain(selected.order.slice(0,-1)),false)};
  $('bkSeparate').onclick=()=>{if(selected?.parts)choose(selected.order[0])};
  function choose(b,recenter=true,hint='',point=null){
    if(!b)return;
    resetAction();
    selected=b;editedHand=b.hand;splitTick=point;
    const unknown=b.notes.some(n=>n.unknown);
    const marked=b.notes.some(n=>!n.unknown);
    const label=unknown?(marked?'右手及未分手':'未分手'):handName[b.hand];
    $('bkHand').textContent=label;$('bkHand').dataset.hand=b.hand;
    $('bkRange').textContent=range(b);
    $('bkNormalEdit').hidden=!!b.parts;$('bkJoinEdit').hidden=!b.parts;
    $('bkPlay').textContent=b.parts?'练这段':'练这块';
    $('bkChange').textContent=b.parts?b.parts.length+' 格':!b.notes.length?'休止':(b.count>1?b.ordinal+' / '+b.count:'')+
      (b.shift?' · '+(b.shift>0?'+':'−')+Math.abs(b.shift)+' 半音':'');
    hands.forEach(h=>pressed(keys[h],h===b.hand));
    $('bkSplit').disabled=!!b.parts||b.origins.length<2;
    $('bkUndo').disabled=!undo.length;
    $('bkReset').disabled=!hands.some(h=>edits[h].boxes.length||edits[h].cuts.length);
    updateMode();occurrenceList(b);
    message(hint||(b.parts?'已接上 '+b.parts.length+' 格。继续长按相邻格，或轻点单格换选。':unknown?'紫色音未标手别，合练时保留。':!b.notes.length?'这里是休止段。点有音条的积木开始练习。':
      b.count>1?'轻点换格，长按相邻格临时拼接。小三角标出升降调。':'轻点换格，长按相邻格临时拼接。框选一遍可保存划分。'));
    paintOverview(map,data,tracks,b,tick);paintDuet($('bkDuet'),data,b);
    if(recenter)focusBlock();
    queue();
  }
  function launch({block,part,start,end,sourceHand,join}={}){
    if(!data)return;
    if(['starting','playing'].includes(player.getState().status))player.pause('lesson');
    tick=player.getState().tick;
    if(part)duet=part==='both';
    if(audible)sound.preload();
    if(navigator.userActivation?.isActive)sound.arm();
    let side=sourceHand||(hands.includes(part)?part:editedHand);
    if(start!==undefined&&part==='both'&&!sourceHand){
      const exact=hands.filter(h=>get(h,start).start===start&&get(h,start).end===end);
      if(!exact.includes(side)&&exact.length)side=exact[0];
    }
    let b=restoreChain(tracks[side],start,end,join)||block||get(side,start??tick);
    if(!block&&!b.notes.length){
      const other=get(side==='left'?'right':'left',start??tick);
      if(other.notes.length)b=other;
    }
    if(!panel.open)open();
    if(!userScale){
      zoom=3;
      const d=(b.end-b.start)/data.ppq;
      while(zoom>0&&d*level[zoom]>pane.clientHeight*.72)zoom--;
    }
    size();choose(b);
    pane.focus({preventScroll:true});
  }
  $('brickOpen').onclick=()=>launch(read().active??{});
  $('bkHere').onclick=()=>choose(get(editedHand,tick));
  for(const h of hands)keys[h].onclick=()=>choose(get(h,selected.start));
  $('bkSolo').onclick=()=>{duet=false;updateMode()};
  $('bkBoth').onclick=()=>{duet=true;updateMode()};
  $('bkJump').onclick=()=>{
    const t=selected.start;close();move(t);rails.forEach(r=>r.follow());
    if($('checkpointToggle').getAttribute('aria-pressed')==='true')notice('已定位。播放时仍会回到白线起点。');
  };
  $('bkPlay').onclick=()=>{
    const {start,end,hand}=selected;
    const part=duet||$('bkSolo').disabled?'both':hand;
    const repeat=+$('bkRounds').value;
    const join=selected.order?.map(b=>b.start);
    close();rails.forEach(r=>r.follow());train({start,end,part,repeat,sourceHand:hand,join});
  };
  panel.addEventListener('close',()=>{
    if(panel.open)return;
    resetAction();sound.release();selected=null;
  });
  pane.onkeydown=e=>{
    if(e.key==='Escape'&&action){e.preventDefault();choose(selected,false);return}
    const n=({ArrowUp:1,ArrowDown:-1})[e.key];
    if(n){
      const list=tracks[editedHand];
      const edge=n>0&&selected.parts?selected.parts.at(-1):selected;
      const target=list[edge.index+n];
      if(e.shiftKey&&!action){if(target&&!e.repeat){sound.arm();extend(target,true)}}
      else if(target)choose(target);
    }else if(e.key==='ArrowLeft'||e.key==='ArrowRight')keys[e.key==='ArrowLeft'?'left':'right'].click();
    else if(e.key==='Enter')$('bkJump').click();
    else return;
    e.preventDefault();
  };
  function edit(next,h,t,result){
    try{validateEdits(next,data.end)}catch{message('本曲已达到可保存的划分上限。');return}
    undo.push({edits,h:editedHand,t:selected.start});if(undo.length>32)undo.shift();
    edits=next;save();rebuild();choose(get(h,t),true,result);
  }
  $('bkUndo').onclick=()=>{
    const last=undo.pop();if(!last)return;
    edits=last.edits;save();rebuild();choose(get(last.h,last.t),true,'已撤销这次划分。');
  };
  $('bkReset').onclick=()=>edit(empty(),editedHand,selected.start,'已恢复自动划分。点撤销可找回手动划分。');
  $('bkSplit').onclick=()=>{
    const {hand,start,end,origins}=selected;
    if(origins.length<2)return;
    const point=nearest(origins.slice(1),splitTick??(start+end)/2);
    const next=value();
    lock(next,hand,start,point);lock(next,hand,point,end);
    edit(next,hand,start,'已按起音拆成两块。可以继续拆小，也可以重新框选。');
  };
  $('bkBox').onclick=()=>{
    if(action){choose(selected,false);return}
    action='box';pressed($('bkBox'),true);$('bkBox').lastChild.textContent='取消框选';
    pane.classList.add('bkDrawing');
    message('在一侧拖框，或点两次划定起止。边界吸附到起音和小节线。');
    updateMode();
  };
  function tickFrom(y){
    const r=pane.getBoundingClientRect();
    return clamp((track.offsetHeight-pane.scrollTop-y+r.top)/k,0,data.end);
  }
  function sideFrom(x){
    const r=pane.getBoundingClientRect();
    return x-r.left<r.width/2?'left':'right';
  }
  function snap(hand,y){
    const t=tickFrom(y);
    // Give a measure line a little more weight than a neighbouring
    // subdivision when the entire gesture is made on a small screen.
    const bar=nearest(data.bars,t);
    if(Math.abs(t-data.end)*k<6)return data.end;
    if(Math.abs(bar-t)*k<6)return bar;
    return nearest(data.grid[hand],t);
  }
  function selection(){
    if(!drag||!action)return;
    const {hand,anchor,y}=drag;
    const t=snap(hand,y);
    draft={hand,start:Math.min(t,anchor),end:Math.max(t,anchor)};
    if(draft.end>draft.start)message(range(draft)+' · 松手后按这一遍查找重复。');
    queue();
  }
  function nearEdge(){
    if(!drag||!action||!drag.moved)return;
    const r=pane.getBoundingClientRect(),margin=Math.min(34,r.height*.18);
    const v=clamp(drag.y-r.top-margin,-15,0)+clamp(drag.y-r.bottom+margin,0,15);
    if(v){pane.scrollTop+=v;selection()}
    auto=requestAnimationFrame(nearEdge);
  }
  pane.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    const hand=sideFrom(e.clientX);
    const anchor=tapAnchor?.hand===hand?tapAnchor.t:snap(hand,e.clientY);
    const t=tickFrom(e.clientY);
    if(!action&&(track.offsetHeight-pane.scrollTop-e.clientY+pane.getBoundingClientRect().top)>data.end*k+1)return;
    const block=get(hand,t);
    drag={id:e.pointerId,hand,anchor,block,x:e.clientX,y:e.clientY,from:e.clientY,scroll:pane.scrollTop,moved:false};
    if(!action)holding.begin(e,pane,block);
    pane.setPointerCapture(e.pointerId);
    if(action)selection();
  };
  pane.onpointermove=e=>{
    if(!drag||drag.id!==e.pointerId)return;
    drag.y=e.clientY;
    if(!drag.moved&&Math.hypot(e.clientX-drag.x,drag.y-drag.from)>6){drag.moved=true;if(action)nearEdge()}
    if(action)selection();
    else if(drag.moved&&e.pointerType!=='touch')pane.scrollTop=drag.scroll-(drag.y-drag.from);
  };
  pane.onpointercancel=pane.onlostpointercapture=()=>{
    if(!drag)return;
    cancelAnimationFrame(auto);drag=draft=null;queue();
  };
  pane.onpointerup=e=>{
    if(drag?.id!==e.pointerId)return;
    const {hand,anchor,moved,scroll,block,x,from,consumed}=drag;
    drag.y=e.clientY;selection();cancelAnimationFrame(auto);drag=null;
    if(!action){
      if(!consumed&&!moved&&Math.hypot(e.clientX-x,e.clientY-from)<=6&&Math.abs(pane.scrollTop-scroll)<3){
        const t=tickFrom(e.clientY);
        if(sideFrom(e.clientX)===hand&&get(hand,t)===block)choose(block,false,'',t);
      }
      return;
    }
    if(!draft||draft.start===draft.end){
      tapAnchor={hand,t:anchor};message('已定一端。再点同一侧的另一端，或拖到目标位置。');return;
    }
    const {start,end}=draft;
    if(!data.notes[hand].some(n=>n.start>=start&&n.start<end)){
      draft=tapAnchor=null;message('框内没有起音，请在有音条的一侧再选一次。');queue();return;
    }
    const next=value();lock(next,hand,start,end);
    edit(next,hand,start,'已记作一遍。点上方缩略谱切换，三角标出升降调。');
  };
  return {bind,position,open:launch,snapshot:value,restore,margin,edges,get clearance(){return clearance}};
}
