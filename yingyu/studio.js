'use strict';
const $=id=>document.getElementById(id), film=$('film'), dlg=$('dialog'), body=$('body'), wordSound=new Audio();
const fmt=n=>[Math.floor(n/60000),Math.floor(n%60000/1000)].map(x=>String(x).padStart(2,'0')).join(':');
function el(tag,content,cls){const x=document.createElement(tag);if(content!=null)x.textContent=content;if(cls)x.className=cls;return x}
function btn(label,fn,cls){const b=el('button',label,cls);b.onclick=fn;return b}
function on(id,fn){$(id).onclick=fn}
function active(x,a){x.setAttribute('aria-pressed',!!a)}
let toast;
function say(msg,delay=3700){clearTimeout(toast);$('toast').textContent=msg;$('toast').hidden=!msg;if(delay)toast=setTimeout(()=>say('',0),delay)}
let pack,m,track,pure,i,lang,known,rate=1,reveal,repeat,a,b,once,filterKnown,focusWord;
let busy=false,frame=0,opening=false,graph=null,selected=[],lastSave=0;
function key(){return 'yingyu.progress.'+m.id}
function save(){
  if(!m||opening)return;
  try{localStorage.setItem(key(),JSON.stringify({cue:m.cues[i].id,known:[...known],rate,lang,track,revision:m.revision}))}catch{}
}
function progress(){try{return JSON.parse(localStorage.getItem(key()))||{}}catch{return {}}}
async function library(){
  let list=$('saved');list.replaceChildren();
  try{
    const keys=await shelf('keys');
    for(const id of keys.reverse()){
      const row=await shelf('get',id);
      if(!row)continue;
      const entry=el('article',null,'entry');
      const open=btn(row.title,()=>read(row.file,false),'resume');
      entry.append(open,el('small',row.info),btn('移除',()=>{
        panel('移除本机课包');
        body.append(el('p','从此浏览器移除《'+row.title+'》？原文件和学习进度都会保留。'),btn('确认移除',async()=>{
          await shelf('delete',id);dlg.close();library();
        },'gold'));
      }));
      list.append(entry);
    }
  }catch{$('remember').disabled=true}
}
function home(){
  if(!pack)return;
  save();film.pause();wordSound.pause();cancelAnimationFrame(frame);
  film.removeAttribute('src');film.removeAttribute('poster');film.load();wordSound.removeAttribute('src');wordSound.load();
  pack.dispose();pack=m=null;opening=false;
  $('library').hidden=$('back').hidden=false;
  $('studio').hidden=$('tabs').hidden=$('toShelf').hidden=true;
  $('captions').replaceChildren();$('lines').replaceChildren();body.replaceChildren();selected=[];
  const url=new URL(location.href);
  if(url.searchParams.get('course')==='downfall'){
    url.searchParams.delete('course');url.searchParams.delete('chapter');
    history.replaceState(null,'',url);
  }
  document.title='映语 · 影片精听';library();
}
on('home',home);on('toShelf',home);on('choose',()=>$('file').click());
$('file').onchange=e=>{const f=e.target.files[0];if(f)read(f,$('remember').checked);e.target.value=''};
document.ondragover=e=>{e.preventDefault();if(!m)$('drop').classList.add('over')};
document.ondragleave=()=>$('drop').classList.remove('over');
document.ondrop=e=>{e.preventDefault();$('drop').classList.remove('over');if(!m&&e.dataTransfer.files[0])read(e.dataTransfer.files[0],$('remember').checked)};
on('try',async()=>{
  try{const r=await fetch('express.vlesson');if(!r.ok)throw Error();await read(await r.blob(),false)}
  catch{say('未能读取体验课，请刷新后重试。')}
});
async function read(file,remember,chapter=null){
  if(busy||pack)return;
  busy=true;say('正在本机校验课包…',0);
  let opened;
  try{
    opened=await unpack(file);
    const data=opened.m;
    say('');
    if(remember){
      try{
        const old=await shelf('get',data.id);
        if(!old||data.revision>=old.revision)
          await shelf('put',data.id,{title:data.title,info:data.chapters.length+' 章　·　'+fmt(data.durationMs)+'　·　修订 '+data.revision,revision:data.revision,file});
        else say('本机已有较新版本，本次只临时打开。');
      }catch{say('浏览器没有足够空间保存，仍可临时播放。')}
    }
    pack=opened;m=data;
    const p=progress();
    lang=[m.sourceLanguage,...m.languages.map(l=>l.code).filter(l=>l!==m.sourceLanguage)].slice(0,3);
    if(Array.isArray(p.lang)&&p.lang.length&&p.lang.length<=3&&p.lang.every(k=>m.languages.some(l=>l.code===k)))lang=p.lang;
    track=p.track==='guide'?'guide':'original';
    known=new Set(p.known||[]);
    pure=filterKnown=once=repeat=reveal=false;
    a=b=null;focusWord=-1;
    const target=m.chapters.find(h=>h.id===chapter);
    i=target?.index??Math.max(0,m.cues.findIndex(c=>c.id===p.cue));
    $('title').textContent=m.title;
    $('title').title=m.description||m.subtitle||m.title;
    $('library').hidden=$('back').hidden=true;
    $('studio').hidden=$('tabs').hidden=$('toShelf').hidden=false;
    $('duration').textContent=fmt(m.durationMs);
    $('seek').max=m.durationMs;
    wordSound.src=pack.words;
    setRate(p.rate||1);
    resetRange();
    createList();
    swap((target||p.cue)?m.cues[i][track][0]:0,false);
    window.scrollTo(0,0);
  }catch(err){
    if(pack)home();else opened?.dispose();
    say(err instanceof TypeError||err instanceof SyntaxError?'课包内容有误，请重新导出。':err.message,6400);
  }finally{busy=false}
}
function setRate(n){
  rate=Math.max(.35,Math.min(2.5,+n||1));
  film.defaultPlaybackRate=film.playbackRate=rate;
  film.preservesPitch=true;
  $('speed').textContent=rate.toFixed(2)+'×';
}
function level(){
  const db=Number(m.gain?.[track+'Db'])||0;
  if(graph)graph.gain.gain.value=Math.pow(10,Math.max(-15,Math.min(15,db))/20);
}
function audio(){
  if(!graph&&window.AudioContext){
    try{
      const ctx=new AudioContext(), src=ctx.createMediaElementSource(film), gain=ctx.createGain();
      src.connect(gain).connect(ctx.destination);graph={ctx,gain};level();
    }catch{}
  }
  if(graph?.ctx.state==='suspended')graph.ctx.resume().catch(()=>{});
}
function swap(ms,resume){
  opening=true;film.pause();wordSound.pause();$('play').textContent='▶';
  active($('watch'),!pure);active($('listen'),pure);
  for(const t of ['original','guide'])active($(t),track===t);
  $('recall').hidden=!pure;film.hidden=pure;$('coverPlay').hidden=pure;
  if(pure)film.removeAttribute('poster');else film.poster=pack.image('poster');
  film.onloadedmetadata=()=>{
    if(!m)return;
    if(Math.abs(film.duration*1000-m.durationMs)>200){home();say('视频时长与课包不符。');return}
    opening=false;setRate(rate);go(ms);draw();
  };
  film.src=pack.media(track,pure);
  setRate(rate);level();render();
  if(resume)play();
}
film.onerror=()=>{if(pack){home();say('无法解码。请用支持 H.264 与 AAC 的浏览器打开。')}};
function play(){wordSound.pause();audio();film.play().catch(err=>{if(err.name!=='AbortError')say('请点击播放以继续。')})}
function toggle(){
  if(!film.paused){film.pause();return}
  if(pure&&b===null){hear();return}
  if(film.ended)go(0);
  play();
}
function go(ms){
  ms=Math.max(0,Math.min(ms,m.durationMs));
  if(ms||film.currentTime)film.currentTime=ms/1000;
  sync(ms);
}
function jump(n,start=false){
  if(n<0||n>=m.cues.length)return;
  if(a!==null)resetRange();
  if(pure||!start)film.pause();
  reveal=false;once=false;i=n;
  go(m.cues[i][track][0]);render();
  if(start){if(pure)hear();else play()}
}
function move(by){
  let n=i+by;
  while(n>=0&&n<m.cues.length&&filterKnown&&!known.has(m.cues[n].id))n+=by;
  if(!m.cues[n]){say(by>0?'已到最后一句':'已到第一句');return}
  jump(n,!pure&&!film.paused);
}
for(const t of ['original','guide'])on(t,()=>{
  if(t===track||opening)return;
  const c=m.cues[i], [s,e]=c[track], [u,v]=c[t], p=(film.currentTime*1000-s)/(e-s);
  const ms=p<0||p>=1?film.currentTime*1000:u+p*(v-u);
  track=t;resetRange();createList();swap(ms,!film.paused);
});
function mode(listen){
  if(pure===listen||opening)return;
  pure=listen;reveal=false;filterKnown=pure&&m.cues.some(c=>known.has(c.id));
  if(filterKnown&&!known.has(m.cues[i].id))i=m.cues.findIndex(c=>known.has(c.id));
  resetRange();createList();swap(m.cues[i][track][0],false);
}
on('watch',()=>mode(false));on('listen',()=>mode(true));
on('prev',()=>move(-1));on('next',()=>move(1));
for(const id of ['play','film','coverPlay'])on(id,toggle);
on('hear',hear);
function hear(){once=true;go(m.cues[i][track][0]);play()}
on('reveal',()=>{reveal=!reveal;render()});
function chapterIndex(){return m.chapters.findLastIndex(h=>h.index<=i)}
function createList(){
  // Window the list for feature-length courses.
  const box=$('lines');box.replaceChildren();selected=[];
  let range=m.cues.map((_,n)=>n).filter(n=>!filterKnown||known.has(m.cues[n].id));
  const from=Math.max(0,range.indexOf(i)-75),end=Math.min(range.length,from+151);
  const more=(pos,label)=>btn(label,()=>jump(range[pos]),'more');
  if(from)box.append(more(from-1,'更早的句子 ↑'));
  for(const n of range.slice(from,end)){
    const c=m.cues[n], line=btn('',()=>jump(n,!pure),'line');
    const text=el('div');
    for(const l of pure?[promptLanguage()]:lang.slice(0,2))text.append(el('span',c.text[l]));
    line.append(el('time',fmt(c[track][0])),text,el('small',known.has(c.id)?'✓':''));
    box.append(line);selected[n]=line;
  }
  if(end<range.length)box.append(more(end,'接下来的句子 ↓'));
}
function promptLanguage(){return lang.find(l=>l!==m.sourceLanguage)||m.languages.find(l=>l.code!==m.sourceLanguage).code}
function render(){
  const c=m.cues[i],h=chapterIndex();
  $('chapter').textContent=String(h+1).padStart(2,'0')+'　'+m.chapters[h].title+'　⌄';
  $('known').textContent=pure?(filterKnown?'只看已学 ✓':'全部句子'):(known.has(c.id)?'已学会 ✓':'标记学会');
  active($('known'),pure?filterKnown:known.has(c.id));
  $('languages').textContent='字幕 · '+lang.length;
  $('recallCount').textContent='回想　/　'+(i+1)+' · '+m.cues.length;
  $('prompt').textContent=c.text[promptLanguage()];
  $('reveal').textContent=reveal?'隐藏答案':'看答案';
  const hide=pure&&!reveal;
  $('note').textContent=hide?'先用原语复述，再听一遍对照。':c.note;
  const cap=$('captions');cap.replaceChildren();focusWord=-1;
  cap.hidden=hide;
  if(!hide)for(const l of pure?[m.sourceLanguage,...lang.filter(k=>k!==m.sourceLanguage)].slice(0,3):lang){
    if(pure&&l===promptLanguage())continue;
    const row=el('div',null,l===m.sourceLanguage?'source':'translation');
    row.lang=l;
    const add=(s,n)=>{
      const token=btn(s,()=>card(n));token.dataset.word=n;row.append(token);
    };
    if(l===m.sourceLanguage){
      let p=0;
      c.words.forEach((w,n)=>{
        const at=c.text[l].indexOf(w.text,p);
        row.append(c.text[l].slice(p,at));add(w.text,n);p=at+w.text.length;
      });
      row.append(c.text[l].slice(p));
    }else c.links[l].forEach(t=>add(t.text,t.word));
    cap.append(row);
  }
  if(!selected[i])createList();
  const box=$('lines'), line=selected[i];
  box.querySelector('[aria-current]')?.removeAttribute('aria-current');
  if(line){
    line.setAttribute('aria-current','true');
    if(line.offsetTop<box.scrollTop||line.offsetTop+line.offsetHeight>box.scrollTop+box.clientHeight)
      box.scrollTop=line.offsetTop-box.clientHeight*.34;
  }
  save();
}
function mark(yes){
  const id=m.cues[i].id;
  if(yes)known.add(id);else known.delete(id);
  if(filterKnown&&!known.has(id))filterKnown=false;
  createList();render();
}
on('known',()=>{
  if(!pure){mark(!known.has(m.cues[i].id));return}
  if(!filterKnown&&!m.cues.some(c=>known.has(c.id))){say('先在影片里标记学会的句子。');return}
  filterKnown=!filterKnown;
  if(filterKnown&&!known.has(m.cues[i].id))i=m.cues.findIndex(c=>known.has(c.id));
  createList();jump(i);
});
on('learn',()=>{mark(true);move(1)});
on('again',()=>{mark(false);reveal=false;render();hear()});
function resetRange(){a=b=null;once=repeat=false;active($('repeat'),false);active($('ab'),false);$('ab').textContent='设 A 点';$('hint').textContent=''}
on('repeat',()=>{
  const on=!repeat;resetRange();repeat=on;active($('repeat'),repeat);
  if(repeat){go(m.cues[i][track][0]);play()}
});
on('ab',()=>{
  const now=Math.round(film.currentTime*1000);
  if(b!==null){resetRange();draw();return}
  if(a===null){resetRange();a=now;$('ab').textContent='设 B 点';$('hint').textContent='A '+fmt(a)}
  else if(now>a+180){b=now;active($('ab'),true);$('ab').textContent='清除 A–B';$('hint').textContent=fmt(a)+' – '+fmt(b);go(a);play()}
  else say('B 点要在 A 点之后。');
  draw();
});
$('seek').oninput=e=>{if(b!==null||repeat)resetRange();once=false;go(+e.target.value)};
function draw(){
  if(!m)return;
  const cv=$('wave'),dpr=Math.min(2,devicePixelRatio||1);
  const w=cv.width=Math.floor(cv.clientWidth*dpr),h=cv.height=Math.floor(cv.clientHeight*dpr),g=cv.getContext('2d');
  const n=Math.floor(w/(dpr*4));
  for(let j=0;j<n;j++){
    const ms=j/n*m.durationMs,v=m.wave[Math.floor(j/n*m.wave.length)],y=(.08+.88*v/100)*h;
    g.fillStyle=a!==null&&ms>=a&&ms<=(b??a+1000)?'#97d2c7':ms<=+$('seek').value?'#f4bf73':'#596269';
    g.fillRect(j*w/n,(h-y)*.5,2.5*dpr,y);
  }
}
let lastDraw=0;
function sync(ms){
  if(!m||opening)return;
  const [start,end]=m.cues[i][track];
  if(!film.paused){
    if(b!==null&&ms>=b){go(a);return}
    if(repeat&&ms>=end){go(start);return}
    if(once&&ms>=end){
      film.pause();once=false;go(start);return;
    }
  }
  let l=0,r=m.cues.length;
  while(l<r){const mid=(l+r)>>1;if(m.cues[mid][track][0]<=ms)l=mid+1;else r=mid}
  const next=Math.max(0,l-1);
  if(next!==i){
    if(filterKnown&&!known.has(m.cues[next].id)){filterKnown=false;createList()}
    i=next;reveal=false;render();
  }
  const w=m.cues[i].words.findIndex(t=>ms>=t[track][0]&&ms<t[track][1]);
  if(focusWord!==w){
    focusWord=w;
    for(const token of $('captions').querySelectorAll('button'))token.classList.toggle('lit',+token.dataset.word===w);
  }
  $('seek').value=ms;$('elapsed').textContent=fmt(ms);
  if(film.paused||performance.now()-lastDraw>60){draw();lastDraw=performance.now()}
}
function tick(){cancelAnimationFrame(frame);if(!m||film.paused)return;sync(film.currentTime*1000);frame=requestAnimationFrame(tick)}
function transport(){
  $('play').textContent=film.paused?'▶':'Ⅱ';$('coverPlay').hidden=!film.paused||pure;
  if(!film.paused)tick();else save();
}
film.onplay=film.onpause=transport;
film.ontimeupdate=()=>sync(film.currentTime*1000);
film.onended=()=>{
  if(!m)return;
  if(repeat||b!==null){go(b!==null?a:m.cues[i][track][0]);play()}
  else if(pure){once=false;go(m.cues[i][track][0])}
};
window.onresize=draw;
window.addEventListener('pagehide',save);
function panel(title){
  film.pause();wordSound.pause();$('heading').textContent=title;body.replaceChildren();
  if(!dlg.open)dlg.showModal();
}
on('close',()=>dlg.close());
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
dlg.onclose=()=>wordSound.pause();
on('chapter',()=>{
  panel('选择章节');
  const n=m.chapters.length;
  m.chapters.forEach((h,k)=>{
    const row=btn('',()=>{dlg.close();filterKnown=false;createList();jump(h.index,!pure)},'ch');
    const img=el('div',null,'thumb');
    img.style.backgroundImage='url('+pack.image('chapters')+')';
    img.style.backgroundPosition='0 '+(n===1?0:100*k/(n-1))+'%';
    const text=el('div');text.append(el('strong',(k+1)+'　'+h.title),el('p',h.summary));
    if(!pure)row.append(img);
    row.append(text,el('time',fmt(m.cues[h.index][track][0])));
    active(row,k===chapterIndex());body.append(row);
  });
});
on('languages',()=>{
  panel('字幕语言');
  body.append(el('p','按选择顺序显示，最多三行。点亮或关闭一种语言即可切换。'));
  for(const l of m.languages){
    const row=btn('',()=>{
      if(lang.includes(l.code)){
        if(lang.length===1)return;
        lang=lang.filter(v=>v!==l.code);
      }else{
        if(lang.length===3){$('body').firstChild.textContent='已选三行，请先关闭一种语言。';return}
        lang.push(l.code);
      }
      createList();render();$('languages').click();
    },'language');
    const at=lang.indexOf(l.code);
    row.textContent=(at===-1?'＋':at+1)+'　'+l.name+(l.code===m.sourceLanguage?'　·　原语':'');
    active(row,at!==-1);body.append(row);
  }
});
on('speed',()=>{
  panel('播放速度');
  const title=el('h2',rate.toFixed(2)+'×'), slider=el('input');
  slider.type='range';slider.min='.35';slider.max='2.5';slider.step='.01';slider.value=rate;
  slider.setAttribute('aria-label','播放速度');
  slider.oninput=()=>{setRate(slider.value);title.textContent=$('speed').textContent;save()};
  const presets=el('div',null,'row');
  for(const s of [.5,.75,1,1.25,1.5,2])presets.append(btn(s+'×',()=>{slider.value=s;slider.oninput();dlg.close()}));
  body.append(title,slider,presets);
});
let pulse;
function card(n){
  const c=m.cues[i], w=c.words[n], entry=m.lexicon[w.ref];
  panel('词语精听');
  const row=el('div',null,'row');
  function speak(speed){
    const [s,e]=entry.sound;clearInterval(pulse);
    wordSound.pause();wordSound.currentTime=s/1000;wordSound.playbackRate=speed;
    wordSound.play().catch(()=>{});
    pulse=setInterval(()=>{
      if(wordSound.paused||wordSound.currentTime*1000>=e){wordSound.pause();clearInterval(pulse)}
    },12);
  }
  row.append(btn('▶　听读音',()=>speak(1),'gold'),btn('慢读',()=>speak(.72)),btn('回到原句',()=>{dlg.close();resetRange();hear()}));
  body.append(el('h2',w.text),el('small',entry.lemma+'　/'+entry.ipa+'/　'+entry.pos),el('h3',entry.gloss),el('p',entry.tip),row);
  speak(1);
}
document.onkeydown=e=>{
  if(!m||dlg.open||e.target.tagName==='INPUT'||e.ctrlKey||e.altKey||e.metaKey)return;
  const fn={Space:toggle,ArrowRight:()=>move(1),ArrowLeft:()=>move(-1),KeyR:hear,KeyL:()=>$('repeat').click()}[e.code];
  if(fn){e.preventDefault();fn()}
};
library();
if('serviceWorker'in navigator){
  navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{
    $('offline').textContent='●　播放器可离线使用';
  }).catch(()=>{});
}
