import {clamp,noteName} from './score.js';
import {notice,readPreference,writePreference} from './studio.js?v=20261227.1';

const $=id=>document.getElementById(id);
const set=(el,value)=>{if(el.textContent!==String(value))el.textContent=value};
const node=(tag,value)=>{const el=document.createElement(tag);el.textContent=value;return el};
const option=(value,name)=>{const el=node('option',name);el.value=value;return el};
const prettyTime=sec=>sec>=3600?Math.floor(sec/3600)+' 时 '+Math.floor(sec%3600/60)+' 分':
  sec>=60?Math.floor(sec/60)+' 分 '+Math.floor(sec%60)+' 秒':Math.floor(sec)+' 秒';
const number=(n,a,b,otherwise=a)=>Number.isInteger(n)&&n>=a&&n<=b?n:otherwise;
const barName=(a,b)=>'第 '+a+(a===b?'':'–'+b)+' 小节';
const inScore=(m,t)=>{
  let lo=0,hi=m.length;
  while(lo<hi){const k=(lo+hi)>>>1;if(m[k].startTick<=t)lo=k+1;else hi=k}
  return Math.max(1,lo);
};

export function frameKeys(keys,pitches,width,fullWidth){
  let min=Infinity,max=-Infinity;
  for(const n of pitches){
    const k=keys.get(n.pitch);
    if(k){min=Math.min(min,k.x);max=Math.max(max,k.x+k.width)}
  }
  if(!Number.isFinite(min)||width<=0||fullWidth<=0)return {scale:1,center:.5};
  const padding=Math.min(width*.052,23);
  const scale=clamp(Math.floor(10*(width-2*padding)/(max-min)*fullWidth/width+1e-7)/10,1,4);
  return {scale,center:(min+max)/(2*fullWidth)};
}

// Keep a separate journal keyed to the immutable score fingerprint. A seek,
// page suspension, count-in or tail never adds time to the visited bars.
export function mountRehearsal({player,read,markers,open,close,layout,save,playStarted,changeTempo,move,source,hand,fit,setParts,editBlock}) {
  let score,notes,hash,bars=[],known,active=null,record,visits,visited,tracked=null,cacheMarks=[];
  let changed=false,writeAt=0,blocked=false,selected,prior,selectionEpoch=0;
  const lesson=$('lessonDialog'),finger=$('fingerDialog');
  const intro=$('phraseFrom'),outro=$('phraseTo'),rounds=$('phraseRounds'),base=$('phraseRate'),target=$('phraseTarget');
  const step=$('phraseStep'),count=$('phraseCount'),auto=$('phraseFit'),markerSelect=$('phraseMarked');
  const label=v=>known?(v/100).toFixed(2).replace(/0$/,'')+'×':v+' BPM';
  const bar=t=>inScore(bars,t);
  const point=n=>bars[n-1]?.startTick??score.totalTicks;
  const speed=()=>{const s=player.getState();return known?Math.round(100*s.rate):Math.round(s.bpm)};
  // Session progress expects the playback multiplier, not a percentage.
  const savedTempo=()=>(active?.original??speed())/(known?100:1);
  const tune=n=>changeTempo(known?n/100:n);
  const possibleRounds=[0,1,2,3,4,5,6,8,10,12,16,20];
  const key=()=> 'journal-v1:'+hash;
  function persist(force=false){
    if(!score||!changed||!force&&performance.now()<writeAt)return;
    writeAt=performance.now()+5000;
    record.bars=[...visited];record.visits=[...visits.entries()];
    blocked=!writePreference(key(),record);
    if(!blocked)changed=false;
  }
  function refreshMarks(){
    cacheMarks=markers().slice().sort((a,b)=>a.tick-b.tick);
    // Keep counts only for the current score and known marker IDs.
    const ids=new Set(cacheMarks.map(m=>m.id));
    if(visits)for(const id of visits.keys())if(!ids.has(id)){visits.delete(id);changed=true}
  }
  function markAt(t){
    let lo=0,hi=cacheMarks.length;
    while(lo<hi){const k=(lo+hi)>>>1;if(cacheMarks[k].tick<=t)lo=k+1;else hi=k}
    return lo;
  }
  function account(s){
    if(!tracked||!score)return;
    if(s.tick>tracked.tick && s.pauseReason!=='seek'){
      const from=tracked.tick,to=Math.min(score.totalTicks,s.tick);
      const elapsed=player.timeAtTick(to)-player.timeAtTick(from);
      if(elapsed>0){
        record.seconds+=elapsed;
        // The boundary is exclusive. A completed loop hasn't played the next bar.
        record.tick=s.pauseReason==='section-end'?
          (active?.block?active.start:point(bar(Math.max(from,to-1e-5)))):to;
        record.date=Date.now();
        for(let k=bar(from),end=bar(to);k<=end&&point(k)<to;k++)visited.add(k);
        // Count each entrance, including a resume inside a named passage.
        const low=markAt(from),high=markAt(to-1e-6);
        if(tracked.first&&low) {
          for(let n=low-1;n>=0&&cacheMarks[n].tick===cacheMarks[low-1].tick;n--){
            const id=cacheMarks[n].id;visits.set(id,(visits.get(id)||0)+1);
          }
        }
        for(let n=low;n<high;n++){const id=cacheMarks[n].id;visits.set(id,(visits.get(id)||0)+1)}
        tracked.first=false;changed=true;persist();
      }
    }
    tracked.tick=s.tick;
  }
  function bind(){
    const data=read();score=data.score;hash=data.hash;notes=data.notes;bars=score.measures;
    known=!!score.music?.tempoMap?.length;
    selected=prior=tracked=null;selectionEpoch++;active=null;
    const old=readPreference(key(),{})||{};
    visited=new Set((Array.isArray(old.bars)?old.bars:[]).filter(n=>number(n,1,bars.length,0)));
    visits=new Map((Array.isArray(old.visits)?old.visits:[]).filter(v=>Array.isArray(v)&&typeof v[0]==='string'&&number(v[1],1,1e9,0)));
    record={seconds:Number.isFinite(old.seconds)?clamp(old.seconds,0,1e10):0,rounds:number(old.rounds,0,1e9),tick:clamp(Number(old.tick)||0,0,score.totalTicks),
      date:number(old.date,0,Date.now()),plan:number(old.plan?.from,1,bars.length,0)&&
        number(old.plan.to,old.plan.from,bars.length,0)?old.plan:null};
    changed=blocked=false;writeAt=0;refreshMarks();
    $('lessonToggle').disabled=false;showStatus();
    if(finger.open)finger.close();
    if(lesson.open)lesson.close();
  }
  function showStatus(s=player.getState()){
    const lit=!!active;
    $('phraseStatus').hidden=!lit;
    $('lessonToggle').classList.toggle('loop-on',lit);
    const beats=lit?s.beatsLeft||0:0;
    $('beatCue').hidden=!beats;
    if(beats)set($('beatCue'),beats);
    if(!lit)return;
    const {from,to,repeat,round}=active;
    const name=active.block?({left:'左手',right:'右手',both:'双手'}[active.block]+(active.join?' · '+active.join.length+' 格':'积木')):from+(from===to?'':'–'+to)+' 小节';
    const labelText=name+' · '+round+' / '+(repeat||'∞');
    set($('phraseLive'),labelText);
    $('phraseEdit').setAttribute('aria-label',(active.block?'查看积木练习':'调整循环')+' · '+labelText);
  }
  function tick(s){
    if(!score)return;
    if(s.status==='playing'||s.pauseReason==='section-end'||s.status==='ended'||s.status==='paused'&&s.pauseReason!=='seek')account(s);
    if(active&&s.beatsLeft!==active.lastCount){
      active.lastCount=s.beatsLeft;showStatus(s);
    }
  }
  function state(s){
    const playing=s.status==='playing';
    $('stageWrap').classList.toggle('rolling',playing);
    if(!score)return;
    if(playing){
      if(tracked)account(s);
      if(!tracked)tracked={tick:s.tick,first:true};
    }else{
      if(s.status==='paused'&&s.pauseReason!=='seek')account(s);
      tracked=null;
      persist(true);
    }
    if(active)showStatus(s);
    if(s.pauseReason==='section-end'&&active&&!active.ending){
      const done=active;done.ending=true;
      record.rounds++;changed=true;persist(true);
      queueMicrotask(()=>{
        if(done!==active||player.getState().pauseReason!=='section-end')return;
        if(done.repeat && done.round>=done.repeat){
          exit(true);
          notice((done.block?'积木':barName(done.from,done.to))+' · 已练完 '+done.round+' 遍');
        }else{
          done.ending=false;done.round++;
          if(!done.block){
            done.now=Math.min(done.target,done.now+done.step);
            tune(done.now);
          }
          player.seek(done.start);showStatus();
          if(!document.hidden)resume(true);
        }
      });
    }
  }
  function resume(restart=false){
    if(!active)return player.play();
    const a=active;
    let t=player.getState().tick;
    if(t<a.start||t>=a.end){player.seek(a.start);t=a.start}
    a.ending=false;
    const meter=bars[a.from-1].timeSignature;
    const beats=a.count&&(restart||t===a.start)?Math.min(64,meter.numerator):0;
    return player.play({untilTick:a.end,beats,unit:meter.denominator});
  }
  function exit(rewind=false){
    if(!active)return;
    const done=active;
    active=null;
    if(player.getState().status!=='paused')player.pause('section-exit');
    if(rewind)player.seek(done.start);
    else player.seek(player.getState().tick);
    tune(done.original);
    if(done.fit)fit(null);
    done.restoreParts?.();
    showStatus();persist(true);save();
  }
  function leave(){
    exit();persist(true);tracked=null;
  }
  function seeking(t){
    if(!active)return;
    if(t<active.start||t>=active.end){exit();notice('已移出练习范围，循环已结束。')}
  }
  function markerRange(id){
    const m=cacheMarks.find(item=>item.id===id);
    if(!m)return;
    const a=bar(m.tick),next=cacheMarks.find(item=>bar(item.tick)>a);
    return [a,next?bar(next.tick)-1:bars.length];
  }
  function range(a,b){
    if(!score)return;
    intro.value=clamp(a,1,bars.length);
    outro.value=clamp(b,+intro.value,bars.length);update();
  }
  function rememberPlan(){
    return {from:+intro.value,to:+outro.value,repeat:+rounds.value,initial:+base.value,step:+step.value,target:+target.value,count:count.checked,fit:auto.checked};
  }
  function configure(seed){
    const first=bar(player.getState().tick);
    const plan=(!active?.block&&active)||record.plan||{};
    intro.max=outro.max=bars.length;
    const min=known?25:30,max=known?200:240;
    target.min=base.min=min;target.max=base.max=max;
    const value=number(plan.initial,min,max,speed());
    const goal=number(plan.target,min,max,Math.max(value,known?100:80));
    step.replaceChildren(...(known?[0,1,2,5,10,15,20]:[0,1,2,3,4,5,8,10]).map(v=>option(v,v?'+'+(known?label(v):v):'固定')));
    step.value=+plan.step||0;if(step.selectedIndex<0)step.selectedIndex=0;
    base.value=value;target.value=goal;rounds.value=possibleRounds.includes(plan.repeat)?plan.repeat:3;
    $('phraseStartLabel').textContent=known?'起始速度 (%)':'起始 BPM';
    $('phraseTargetLabel').textContent=known?'目标速度 (%)':'目标 BPM';
    count.checked=plan.count===true;
    auto.checked=typeof plan.fit==='boolean'?plan.fit:window.innerWidth<800;
    markerSelect.hidden=!cacheMarks.length;
    markerSelect.replaceChildren(option('','按分段选择'),...cacheMarks.map(m=>option(m.id,m.name)));
    const from=number(plan.from,1,bars.length,first);
    const to=number(plan.to,from,bars.length,Math.min(bars.length,from+3));
    range(...(seed||[from,to]));
  }
  function plot(a,b){
    const el=$('phraseMap'),w=el.clientWidth,h=el.clientHeight;
    if(!w||!h||!score||!lesson.open)return;
    const ctx=el.getContext('2d');if(!ctx)return;
    const dpr=Math.min(2,devicePixelRatio||1);
    el.width=Math.ceil(w*dpr);el.height=Math.ceil(h*dpr);ctx.scale(dpr,dpr);
    const first=point(a),last=point(b+1);
    const x=t=>clamp((t-first)/(last-first),0,1)*w;
    const list=notes.filter(n=>n.startTick<last&&n.startTick+n.durationTick>first);
    let high=0,low=128;
    for(const n of list){low=Math.min(low,n.pitch);high=Math.max(high,n.pitch)}
    const span=Math.max(12,high-low),mid=(high+low)/2;
    ctx.lineWidth=1;ctx.fillStyle='#bbd2dd29';
    for(let y=1;y<=3;y++)ctx.fillRect(0,Math.floor(h*y/4),w,.6);
    for(let i=a;i<=b;i+=Math.max(1,Math.ceil(22*(b-a+1)/w)))ctx.fillRect(Math.floor(x(point(i))),0,1,h);
    for(const n of list){
      const pos=x(n.startTick);
      ctx.fillStyle=n.hand==='left'?'#65d7c9':n.hand==='right'?'#efc27e':'#c6c1fa';
      ctx.fillRect(pos,Math.round(h*.5-(n.pitch-mid)*(h-11)/span),Math.max(1.6,x(n.startTick+n.durationTick)-pos-1),2.5);
    }
  }
  function update(){
    if(!score)return;
    const p=rememberPlan(),{from:a,to:b,initial,repeat,target:goal,step:rise}=p;
    target.disabled=!rise;
    const validBars=intro.validity.valid&&outro.validity.valid&&b>=a;
    const validSpeed=base.validity.valid&&(!rise||(target.validity.valid&&goal>=initial));
    const start=point(a),end=point(b+1);
    const empty=validBars&&!notes.some(n=>n.startTick>=start&&n.startTick<end);
    const error=!validBars?'请按先后顺序填写 1 到 '+bars.length+' 之间的整数小节。':!validSpeed?
      '速度范围为 '+base.min+'–'+base.max+(known?'%':' BPM')+'，提速目标不能低于起始速度。':empty?'这段没有起音，请扩大练习范围。':'';
    $('phraseStart').disabled=!!error;
    $('phraseStop').hidden=!active;
    set($('phraseCaption'),validBars?barName(a,b):'选择练习小节');
    const seconds=validBars&&validSpeed?(player.timeAtTick(end)-player.timeAtTick(start))*speed()/initial:0;
    set($('phraseDuration'),seconds?'首轮约 '+(seconds<10?seconds.toFixed(1):Math.round(seconds))+' 秒':'');
    if(validBars)plot(a,b);else $('phraseMap').width=$('phraseMap').width;
    const stages=Array.from({length:Math.min(4,repeat||4)},(_,i)=>label(rise?Math.min(goal,initial+rise*i):initial));
    const last=rise?Math.min(goal,initial+rise*((repeat||Infinity)-1)):initial;
    const ladder=rise&&initial<last?[...new Set(stages)].join(' → ')+(stages.at(-1)===label(last)?'':' → … → '+label(last)):
      '保持 '+label(initial);
    set($('phraseRamp'),validSpeed?ladder+'　·　'+(repeat?repeat+' 遍':'不限遍数'):'');
    set($('phraseHint'),error||'含结束小节。循环时白线暂不回跳，退出后恢复原速。');
    $('phraseHint').classList.toggle('invalid',!!error);
    $('phraseNext').disabled=!validBars||b>=bars.length;
  }
  function journal(){
    persist(true);
    set($('journalTitle'),$('workTitle').textContent);
    set($('journalTime'),prettyTime(record.seconds));
    const nav=$('journalProgress'),metric=$('journalMetrics'),groups=$('journalSections'),edits=$('journalFingers');
    const total=bars.length,bins=Math.min(100,total);
    nav.replaceChildren();metric.replaceChildren();groups.replaceChildren();edits.replaceChildren();
    const hit=new Set([...visited].map(n=>Math.floor((n-1)/total*bins)));
    for(let i=0;i<bins;i++){const b=node('i','');if(hit.has(i))b.className='done';nav.append(b)}
    set($('journalSummary'),'已练 '+visited.size+' / '+total+' 小节　·　完整循环 '+record.rounds+' 遍');
    function row(container,title,value,click,color){
      const item=node(click?'button':'div','');
      item.append(node('span',title),node('strong',value));
      if(color)item.firstChild.style.setProperty('--tag',color);
      if(click)item.onclick=click;
      container.append(item);
    }
    const jump=t=>{exit();close('lessonDialog');move(t)};
    row(metric,'当前位置',barName(bar(player.getState().tick),bar(player.getState().tick))+' ›',()=>jump(player.getState().tick));
    if(record.date){
      const d=new Date(record.date);
      row(metric,'最近播放 · '+(d.getMonth()+1)+' 月 '+d.getDate()+' 日','第 '+bar(record.tick)+' 小节 ›',()=>jump(record.tick));
    }
    row(metric,'当前速度',label(speed()));
    if(record.plan?.from&&number(record.plan.to,record.plan.from,total,0)){
      row(metric,'上次循环',barName(record.plan.from,record.plan.to)+' ›',()=>page(false,[record.plan.from,record.plan.to]));
    }
    if(cacheMarks.length){
      groups.append(node('h3','分段 · 进入次数'));
      for(const m of cacheMarks)row(groups,m.name+' · 第 '+bar(m.tick)+' 小节',(visits.get(m.id)||0)+' 次 ›',()=>page(false,markerRange(m.id)),m.color);
    }
    const list=hand()?.commands?.()??[];
    const ids=new Map();
    if(list.length)for(const n of notes)for(const id of n.sourceNoteIds)ids.set(id,n);
    const items=list.filter(c=>c?.id&&ids.has(c.id)),patterns=list.length-items.length;
    if(list.length)edits.append(node('h3','指法调整 · '+items.length+(patterns?'　组合指令 '+patterns+' 条':'')));
    for(const c of items){
      const n=ids.get(c.id);
      row(edits,'第 '+bar(n.startTick)+' 小节 · '+noteName(n.pitch),((c.hand||n.hand)==='left'?'左手':'右手')+' '+(c.finger||'自定')+' ›',()=>{jump(n.startTick);showNote(n)});
    }
    set($('journalHint'),blocked?'当前浏览器无法持久保存，本次数据只在当前页面有效。':'仅保存在此浏览器。按谱面实际播放记录，暂停、跳转和预备拍不计时。点分段可反复练习。');
  }
  function page(showJournal,seed){
    $('planPage').hidden=showJournal;$('journalPage').hidden=!showJournal;
    $('planTab').setAttribute('aria-pressed',String(!showJournal));
    $('journalTab').setAttribute('aria-pressed',String(!!showJournal));
    if(showJournal)journal();
    else if(seed)configure(seed);
    else update();
    lesson.querySelector('.dialog-body').scrollTop=0;
  }
  function launch(showJournal=false,seed){
    if(!score)return;
    if(['starting','playing'].includes(player.getState().status)){player.pause('lesson');save()}
    refreshMarks();open('lessonDialog');configure(seed);page(showJournal);
  }
  function begin(){
    update();if($('phraseStart').disabled)return;
    const p=rememberPlan();
    exit();player.pause('lesson');
    record.plan=p;changed=true;persist(true);
    active={...p,start:point(p.from),end:point(p.to+1),round:1,original:speed(),now:p.initial};
    close('lessonDialog');
    player.seek(active.start);tune(p.initial);
    if(p.fit)fit(notes.filter(n=>n.startTick<active.end&&n.startTick+n.durationTick>active.start));
    showStatus();save();playStarted();resume(true);
  }
  // Reuse the same transport, journal and loop boundary as a bar lesson.
  // The bar numbers are only for the meter. Never round a brick to a bar.
  function startBlock({start,end,repeat=3,part='both',sourceHand,join}){
    if(!score||!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||
       start<0||end<=start||end>score.totalTicks||!Number.isSafeInteger(repeat)||repeat<0||
       !['left','right','both'].includes(part))return Promise.resolve(false);
    if(!score.notes.some(n=>n.startTick>=start&&n.startTick<end&&(part==='both'||n.hand===part))){
      notice('这段没有对应的起音，请换一块或选择双手。');
      return Promise.resolve(false);
    }
    exit();player.pause('lesson');
    const restoreParts=setParts(part);
    active={start,end,from:bar(start),to:bar(end-1),block:part,repeat,round:1,original:speed(),restoreParts,sourceHand,join};
    player.seek(start);
    showStatus();save();playStarted();
    return resume(true);
  }
  $('lessonToggle').onclick=()=>launch();
  $('journalHere').onclick=()=>launch(true);
  $('markerLoop').onclick=()=>{refreshMarks();launch(false,markerRange(read().selected))};
  $('loopHere').onclick=()=>{
    const a=bar(player.getState().tick);launch(false,[a,Math.min(a+3,bars.length)]);
  };
  $('planTab').onclick=()=>page(false);
  $('journalTab').onclick=()=>page(true);
  $('phraseStart').onclick=begin;
  $('phraseStop').onclick=()=>{exit();close('lessonDialog');notice('已退出循环，原速度已恢复。')};
  function blockRange(){
    if(!active?.block)return null;
    const {start,end,block:part,sourceHand,join}=active;
    return {start,end,part,sourceHand,join};
  }
  $('phraseEdit').onclick=()=>{
    if(!active?.block)return launch();
    player.pause('lesson');save();
    editBlock(blockRange());
  };
  $('phraseExit').onclick=()=>{exit();notice('已退出循环，原速度已恢复。')};
  $('phraseNext').onclick=()=>{const next=+outro.value+1;markerSelect.value='';range(next,next+(+outro.value-+intro.value))};
  $('phraseCurrent').onclick=()=>{const now=bar(player.getState().tick);markerSelect.value='';range(now,now+3)};
  markerSelect.onchange=()=>{const v=markerRange(markerSelect.value);if(v)range(...v)};
  for(const input of [intro,outro,base,target,step,rounds])input.oninput=()=>{
    if(input===intro||input===outro)markerSelect.value='';
    if(input===base&&base.validity.valid&&+target.value<+base.value)target.value=base.value;
    update();
  };
  lesson.addEventListener('close',()=>{if(!lesson.open)persist(true)});
  if(window.ResizeObserver)new ResizeObserver(()=>{if(lesson.open&&!$('planPage').hidden)update()}).observe($('phraseMap'));
  document.addEventListener('keydown',e=>{
    if(e.code!=='KeyL'||e.defaultPrevented||e.metaKey||e.altKey||e.ctrlKey||e.isComposing||e.repeat||
       document.querySelector('dialog[open]')||e.target.closest?.('input,select,textarea,[contenteditable=true]'))return;
    e.preventDefault();launch();
  });
  const tone=$('toneMode');
  tone.value=readPreference('piano-tone','original');if(!tone.value)tone.value='original';
  function voice(){
    player.setTone(tone.value);
    set($('toneInfo'),{original:'保留原采样的自然尾音。',clear:'按谱面时值收音，跟随已标出的踏板，适合听清快速音群。',hall:'按谱面踏板延音，加入柔和的左右空间反射。'}[tone.value]);
  }
  voice();tone.onchange=()=>{voice();writePreference('piano-tone',tone.value)};
  let side,busy=false;
  function highlightSide(){
    for(const b of $('fingerSide').children)b.setAttribute('aria-pressed',String(b.dataset.side===side));
  }
  function fingerState(text=''){
    const value=hand()?.assignment(selected)||selected;
    side=value.hand==='left'?'left':'right';
    highlightSide();
    for(const b of $('fingerChoices').children)b.setAttribute('aria-pressed',String(value.finger===+b.dataset.finger));
    $('fingerAuto').disabled=!value.manual;
    $('fingerUndo').disabled=!prior;
    set($('fingerMessage'),text||(value.manual?'已指定指法，点数字可更改。':value.finger?'自动建议 · 点数字换指，拇指为 1。':'此音没有自动建议，请选用手和指号。'));
  }
  function showNote(n){
    if(!n)return;
    if(!hand()||['playing','starting'].includes(player.getState().status)){source(n.id);return}
    selected=n;prior=null;selectionEpoch++;
    set($('fingerPitch'),noteName(n.pitch));set($('fingerPosition'),'第 '+bar(n.startTick)+' 小节 · '+(n.hand==='unknown'?'未定手别':n.hand==='left'?'左手声部':'右手声部'));
    fingerState();open('fingerDialog');
  }
  async function adjust(v,undo=false){
    if(busy||!selected)return;
    const epoch=selectionEpoch;
    busy=true;
    try{
      const result=await hand().override(selected,side,v,undo?prior?.text:undefined);
      if(epoch!==selectionEpoch)return;
      if(result.error){set($('fingerMessage'),result.error);return}
      prior=undo?null:{text:result.before};
      fingerState((undo?'已撤销':v?'已更新指法':'已恢复自动指法')+(result.stored?' · 本曲已保存':' · 本次有效，浏览器无法保存'));
    }finally{busy=false}
  }
  for(const b of $('fingerSide').children)b.onclick=()=>{side=b.dataset.side;highlightSide();set($('fingerMessage'),'再点一个指号即可应用。')};
  for(const b of $('fingerChoices').children)b.onclick=()=>adjust(+b.dataset.finger);
  $('fingerAuto').onclick=()=>adjust(0);
  $('fingerUndo').onclick=()=>adjust(0,true);
  $('fingerSource').onclick=()=>{close('fingerDialog');source(selected.id)};
  let ribbonKey='';
  const ribbon=$('markerRibbon');
  function markFrame(playing){
    // Preserve the actual handle positions and their 44 px touch areas on pause.
    // The non-interactive edge legend is derived from the visible markers only.
    if(!playing){
      if(ribbonKey){ribbonKey='';ribbon.replaceChildren()}
      return;
    }
    const handles=[];
    if(!$('checkpointHandle').hidden)handles.push($('checkpointHandle'));
    for(const h of $('sectionMarkerLayer').children)if(!h.hidden&&h.dataset.markerId)handles.push(h);
    const tag=handles.map(h=>h.dataset.markerId||'start').join('|');
    if(tag===ribbonKey)return;
    ribbonKey=tag;
    const rows=handles.slice(0,2).map(h=>{
      const row=node('span',h.textContent);row.style.setProperty('--tag',h.style.getPropertyValue('--marker-color')||'#ffffef');return row;
    });
    if(handles.length>2)rows.push(node('span','+'+(handles.length-2)));
    ribbon.replaceChildren(...rows);
  }
  function example(){
    if(!score||!known||bars.length<45)return;
    launch(false,[42,45]);
    base.value=60;target.value=100;step.value=5;rounds.value=3;
    count.checked=auto.checked=true;update();
  }
  return {bind,state,tick,exit,leave,seeking,resume,startBlock,refreshMarks,showNote,markFrame,showStatus,persist,example,
    get active(){return !!active},get blockRange(){return blockRange()},get savedTempo(){return savedTempo()},
    get fitEnabled(){return !!active?.fit},
    manualTempo(){if(active){active.now=speed();active.target=active.now;active.step=0;showStatus()}},
    current(){return active?{from:active.from,to:active.to,round:active.round}:null}
  };
}
