'use strict';

// One non-modal card for the sentence, the selected occurrence and its dictionary entry.
const micro=(()=>{
  const card=$('micro'),pane=$('microBody'),trigger=$('syntaxToggle'),caption=$('captions');
  const tabs=['passage','whole','token','sense'];
  let origin=null,mode='whole',current=0,part=-1,s=null,pulse,frame;
  const opened=()=>!card.hidden;
  function stop(){clearInterval(pulse);wordSound.pause()}
  function locate(){
    if(!opened())return;
    const cap=caption.getBoundingClientRect(),side=$('lines').getBoundingClientRect(),stage=$('desk').getBoundingClientRect();
    const v=window.visualViewport,w=v?.width||innerWidth,h=v?.height||innerHeight;
    const left=v?.offsetLeft||0,top=v?.offsetTop||0;
    const wide=side.left>=stage.right-1&&side.width>255&&side.left+w/8<left+w;
    const width=Math.min(w-20,wide?side.width-12:336,344);
    card.style.width=width+'px';
    const below=top+h-cap.bottom-12,above=cap.top-top-12;
    const under=below>=244||below>=above;
    const available=wide?h-24:Math.max(under?below:above,Math.min(210,h*.56));
    card.style.maxHeight=Math.min(306,h-22,available)+'px';
    if(mode==='whole'){
      const row=pane.querySelector('.syntaxParts');
      if(row){
        pane.classList.remove('tight');
        // Never hide a clause explanation below a tall stack of word groups.
        if(row.offsetHeight>131||pane.scrollHeight>pane.clientHeight+2)pane.classList.add('tight');
      }
    }
    const ch=card.offsetHeight;
    const x=wide?side.left+(side.width-width)/2:stage.left+(stage.width-width)/2;
    const y=wide?Math.max(side.top+6,Math.min(side.bottom-ch-6,cap.top-ch*.45)):
      under?cap.bottom+7:cap.top-ch-7;
    card.style.left=Math.round(Math.max(left+9,Math.min(left+w-width-9,x)))+'px';
    card.style.top=Math.round(Math.max(top+9,Math.min(top+h-ch-9,y)))+'px';
  }
  function reposition(){
    if(!opened())return;
    cancelAnimationFrame(frame);frame=requestAnimationFrame(locate);
  }
  addEventListener('resize',reposition);
  addEventListener('scroll',reposition,{passive:true});
  window.visualViewport?.addEventListener('resize',reposition);
  window.visualViewport?.addEventListener('scroll',reposition);
  function illuminate(){
    const group=mode==='whole'?s?.parts[part]:null;
    const lo=mode==='passage'?-1:mode==='whole'?(group?group.start:-1):current;
    const hi=group?.end??lo+1;
    for(const b of caption.querySelectorAll('button')){
      const at=(s?.start||0)+Number(b.dataset.word);
      b.classList.toggle('inStudy',opened()&&lo<=at&&at<hi);
    }
  }
  function close(restore=false){
    if(!opened())return;
    if(card.hidePopover&&card.matches(':popover-open'))card.hidePopover();
    card.hidden=true;stop();illuminate();pane.replaceChildren();
    caption.classList.remove('studying');
    trigger.setAttribute('aria-expanded','false');
    if(restore&&origin?.isConnected)origin.focus({preventScroll:true});
    s=origin=null;
  }
  function speak(entry,speed=1){
    stop();
    const [start,end]=entry.sound;
    wordSound.currentTime=start/1000;wordSound.playbackRate=speed;
    wordSound.play().catch(e=>{if(e.name!=='AbortError')say('点一下读音再试')});
    pulse=setInterval(()=>{if(wordSound.ended||wordSound.currentTime*1000>=end)stop()},12);
  }
  const span=(start,end)=>(start+1)+(start===end?'':'–'+(end+1));
  function paragraph(){
    const steps=s.passage;
    const heading=el('h2',steps[0].lead,'syntaxName');
    const row=el('div',null,'syntaxSteps'),note=el('p',null,'syntaxTip');
    const goHere=btn('看这句',()=>{jump(target);open(null,trigger)},'goClause');
    let target=s.first;
    note.setAttribute('aria-live','polite');
    const select=step=>{
      target=step.first;
      for(const [n,b] of Array.from(row.children).entries())active(b,step===steps[n]);
      note.textContent=step.note;
      goHere.hidden=pure||step.first===s.first;
      if(row.isConnected)locate();
    };
    for(const step of steps){
      const b=btn('',()=>select(step),'syntaxStep');
      if(step.first===s.first)b.setAttribute('aria-current','true');
      b.append(el('small',span(step.first,step.last)),el('span',step.role));row.append(b);
    }
    select(steps.find(v=>v.first===s.first));
    pane.append(heading,row,note,goHere);
  }
  function sentence(){
    const {unit,parts}=s;
    const title=el('h2',unit.kind,'syntaxName'),partsList=el('div',null,'syntaxParts');
    const tip=el('p',part<0?unit.summary:parts[part].note,'syntaxTip');
    const excerpt=el('p',part<0?'':parts[part].label,'syntaxExcerpt');
    excerpt.lang=m.sourceLanguage;
    tip.setAttribute('aria-live','polite');
    parts.forEach((piece,j)=>{
      const b=btn('',()=>{
        part=part===j?-1:j;
        if(part>=0)current=piece.start;
        for(const [k,v] of Array.from(partsList.children).entries())active(v,k===part);
        excerpt.textContent=part<0?'':piece.label;
        tip.textContent=part<0?unit.summary:piece.note;
        illuminate();locate();
      },'syntaxPiece');
      const phrase=el('span',piece.label);phrase.lang=m.sourceLanguage;
      b.setAttribute('aria-label',piece.role+'　'+piece.label);
      b.append(phrase,el('small',piece.role));active(b,j===part);partsList.append(b);
    });
    pane.append(title,partsList,excerpt,tip);
  }
  function detail(auto){
    const {cue,word}=s?s.at[current]:{cue:i,word:m.cues[i].words[current]};
    const gram=s?.unit.words[current],entry=m.lexicon[word.ref];
    const heading=el('div',null,'wordTop'),form=el('strong',word.text),gloss=el('span',gram?.gloss||entry.gloss);
    form.lang=m.sourceLanguage;heading.append(form,gloss);
    const base=gram?.lemma||entry.lemma;
    const info=el('p',base+'   ·   '+(gram?.pos||entry.pos),'wordForm');
    function pair(label,text){
      const row=el('p',null,'wordPair');row.append(el('small',label),el('span',text));pane.append(row);
    }
    pane.append(heading,info);
    if(mode==='token'&&gram){
      pair('作用',gram.role);
      pair('形式',gram.why);
    }else{
      pair('音标','/'+entry.ipa+'/');
      pair('提示',entry.tip);
    }
    const actions=el('div',null,'wordActions');
    actions.append(btn('▶ 读音',()=>speak(entry)),btn('慢读',()=>speak(entry,.72)),
      btn('听原句',()=>{
        close();resetRange();
        if(cue!==i)jump(cue);
        hear();
      }));
    pane.append(actions);
    if(auto)speak(entry);
  }
  function display(auto=false){
    const size=s?s.at.length:m.cues[i].words.length;
    for(const key of tabs){
      $(key).hidden=key==='passage'?!s?.passage:!s&&key!=='sense';
      active($(key),mode===key);
    }
    const isSentence=mode==='whole'||mode==='passage';
    $('beforeWord').hidden=$('afterWord').hidden=isSentence;
    $('beforeWord').disabled=current===0;$('afterWord').disabled=current===size-1;
    $('microIndex').textContent=isSentence
        ?'第 '+(mode==='passage'?span(s.passage[0].first,s.passage.at(-1).last):span(s.first,s.first+s.unit.cues.length-1))+' 条'
        :(current+1)+' / '+size;
    $('microIndex').title=isSentence?'字幕范围':'这个词在整句中的位置';
    pane.replaceChildren();pane.classList.remove('tight');pane.scrollTop=0;
    if(mode==='passage')paragraph();else if(isSentence)sentence();else detail(auto);
    if(!opened()){
      card.hidden=false;
      if(card.showPopover)card.showPopover();
      caption.classList.add('studying');trigger.setAttribute('aria-expanded','true');
    }
    illuminate();locate();
  }
  function open(n,node,pronounce=true){
    if(!m||opening||dlg.open||caption.hidden||pure&&!reveal)return;
    s=m.cues[i].syntax;
    if(!s&&n===null)return;
    film.pause();stop();
    origin=node;part=-1;
    current=(s?.start||0)+(n??Math.max(0,focusWord));
    mode=n===null?'whole':s?'token':'sense';
    display(n!==null&&pronounce);
  }
  function cycle(by){
    const size=s?s.at.length:m.cues[i].words.length;
    if(current+by<0||current+by>=size)return;
    stop();current+=by;part=-1;display();
  }
  for(const key of tabs)on(key,()=>{
    if(mode===key)return;
    const from=mode;stop();mode=key;
    if(mode==='whole'&&from!=='passage')part=s.parts.findIndex(g=>current>=g.start&&current<g.end);
    display();
  });
  on('beforeWord',()=>cycle(-1));on('afterWord',()=>cycle(1));
  on('closeMicro',()=>close(true));
  on('syntaxToggle',()=>opened()&&mode==='whole'?close(true):open(null,trigger));
  document.addEventListener('pointerdown',e=>{
    if(opened()&&!card.contains(e.target)&&!trigger.contains(e.target)&&!e.target.closest('#captions button'))close();
  });
  function handle(e){
    if(e.code==='KeyG'&&!trigger.hidden){
      e.preventDefault();trigger.click();
      if(opened())$('whole').focus({preventScroll:true});
      return true;
    }
    if(!opened())return false;
    if(e.key==='Escape'){e.preventDefault();close(true);return true}
    if(e.target.closest('#micro')&&e.code==='Space')return true;
    if((mode==='token'||mode==='sense')&&['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();cycle(e.key==='ArrowLeft'?-1:1);return true;
    }
    return false;
  }
  // A shared link may focus an example, but must never start audio.
  function inspect(which){
    if(!m?.cues[i]?.syntax||opening||pure||dlg.open)return;
    const n=Number(which)-1;
    if(Number.isInteger(n)&&n>=0&&n<m.cues[i].words.length){
      open(n,trigger,false);return;
    }
    open(null,trigger,false);
    if(which==='passage'&&!$('passage').hidden)$('passage').click();
    if(which?.startsWith('part-'))pane.querySelectorAll('.syntaxPiece')[Number(which.slice(5))-1]?.click();
  }
  return {close,handle,inspect,word:(n,node)=>open(n,node)};
})();
