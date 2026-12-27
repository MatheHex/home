import {clamp} from './score.js';
import {notice,readPreference,writePreference} from './studio.js?v=20261227.1';
const $=id=>document.getElementById(id);
export function labelFor(title){
 const clean=title.replace(/\.pianoroll\.json$/i,'').split('__')[0].replace(/\s*·\s*AI.*$/,'');
 const movement=clean.match(/月光奏鸣曲.*第(\d)乐章/);
 if(movement)return {title:'月光奏鸣曲 · 第'+movement[1]+'乐章',by:'贝多芬  /  Op. 27 No. 2',tempo:clean.split(' · ')[1]};
 const m=/^([^《]+)《([^》]+)》(.*)$/.exec(clean);
 if(m)return {title:m[2]+(m[3].split(' · ')[0]?' '+m[3].split(' · ')[0].trim():''),by:m[1].trim()};
 return {title:clean||title,by:'钢琴练习'};
}

export function initPracticeTools({player,setTempo,setPlaybackRate,openDialog,closeDialog,read,layout,play,seekStart,step,rebuildParts,repair}){
 const speed=$('speedFine'),sound=$('volume');
 let sides={left:true,right:true,unknown:true},blockMix=null;
 let known,lastStatus='',lastMode='';
 function loadPartButtons(){
   const {score}=read();
   if(!score)return;
   sides={left:true,right:true,unknown:true};blockMix=null;
   const found=new Set(score.notes.map(n=>n.hand));
   for(const hand of ['left','right']){
     const button=$(hand+'Part');
     button.disabled=!found.has(hand);
     button.title=button.disabled?'此曲没有标注该手的音符':'开关'+(hand==='left'?'左':'右')+'手声音';
     button.setAttribute('aria-pressed','true');
   }
   document.body.classList.remove('mute-left','mute-right');
 }
 function applyMix({left,right}){
    // Only an isolated brick needs strict filtering. Outside the tutorial,
    // preserve the existing behaviour for scores with uncertain hand labels.
    const unknown=!blockMix||(left&&right);
    if(sides.left===left&&sides.right===right&&sides.unknown===unknown)return;
    sides={left,right,unknown};
    for(const h of ['left','right']){
      $(h+'Part').setAttribute('aria-pressed',String(sides[h]));
      document.body.classList.toggle('mute-'+h,!sides[h]);
    }
    rebuildParts(sides);
 }
 function setParts(part){
    const prior=sides;
    blockMix=prior;
    applyMix({left:part!=='right',right:part!=='left'});
    return ()=>{
      if(blockMix!==prior)return;
      blockMix=null;
      applyMix(prior);
    };
 }
 for(const hand of ['left','right'])$(hand+'Part').onclick=()=>{
    const other=hand==='left'?'right':'left';
    const next={...sides};
    if(next[hand]&&(!next[other]||$(other+'Part').disabled)) {
      if($(other+'Part').disabled)return notice('曲谱只标注了一只手。');
      next[other]=true;
    }
    next[hand]=!next[hand];
    applyMix(next);
    const hasUnknown=read().score.notes.some(n=>!['left','right'].includes(n.hand));
    notice(sides.left&&sides.right?'双手播放':'只听'+(sides.left?'左':'右')+'手'+(hasUnknown&&sides.unknown?' · 保留未标手别音符':''),1800);
 };
 function speedChange(value){
   const v=clamp(value,Number(speed.min),Number(speed.max));
   if(known)setPlaybackRate(v/100);else setTempo(v);
   renderSpeed(player.getState());
 }
 function renderSpeed(state){
   const source=state.hasTempoMap;
   if(known!==source){
     known=source;
     const options=known?[50,75,100,125,150]:[50,60,80,100,120];
     speed.min=known?25:30;speed.max=known?200:240;speed.step=known?5:1;
     $('speedChoices').replaceChildren(...options.map(v=>{
       const b=document.createElement('button');
       b.type='button';b.textContent=known?(v===100?'原速':v/100+'×'):v;
       b.dataset.rate=v;b.onclick=()=>speedChange(v);return b;
     }));
     $('speedTip').textContent=known?'保留谱中速度变化。调速不会改变音高。':'此谱没有标注原速，按每分钟四分音符数练习。';
   }
   const v=known?Math.round((state.rate||1)*100):Math.round(state.bpm);
   const label=known?(v===100?'1.0':String(v/100))+'×':v+' BPM';
   $('quickRate').textContent=label;
   const reading=document.createElement('strong');
   reading.textContent=label;
   const bpm=document.createElement('small');
   bpm.textContent=known?Number(state.bpm.toFixed(1))+' BPM':'手动速度';
   $('speedLabel').replaceChildren(reading,bpm);
   speed.setAttribute('aria-valuetext',known?label+' · '+bpm.textContent:label);
   speed.value=v;
   $('slower').disabled=v<=Number(speed.min);$('faster').disabled=v>=Number(speed.max);
   for(const b of $('speedChoices').children)b.setAttribute('aria-pressed',String(+b.dataset.rate===v));
 }
 function refresh(state){
   const {score}=read();
   const endpoint=score&&state.tick>=score.totalTicks&&!read().loop;
   const action=endpoint?'again':state.status==='playing'?'pause':state.status==='starting'?'wait':
    state.status==='error'||state.pauseReason==='audio-interrupted'?'retry':'play';
   const name={pause:'暂停',play:'播放',retry:'重试声音',again:'重新播放',wait:'取消加载'}[action];
   const btn=$('playButton');
   btn.textContent=name;
   btn.dataset.state=action;
   btn.setAttribute('aria-label',action==='play'&&read().loop?'继续循环练习':action==='play'&&$('checkpointToggle').getAttribute('aria-pressed')==='true'?'从 Checkpoint 起点播放':name);
   btn.title=name+' (空格)';
   if(action!==lastStatus){
     if(action==='retry')notice(state.error?.match(/[\u3400-\u9fff]/)?state.error:'声音已中断，点重试继续。',0);
     else if(state.pauseReason==='page-hidden'&&lastStatus==='pause')notice('已在离开时暂停，点播放继续。');
     else if(action==='wait')notice('正在准备钢琴音色…',0);
     else if(action==='pause'&&+sound.value===0)notice('钢琴已静音。请到“设置 → 声音”调高音量。',4800);
     else if(lastStatus==='wait'||lastStatus==='retry')notice('');
     lastStatus=action;
   }
   if(action==='pause'&&state.instrumentMode==='oscillator'&&lastMode!=='oscillator')notice('采样未能加载，正在使用合成音。可在声音设置里重连。',5500);
   lastMode=state.instrumentMode;
   renderSpeed(state);
   $('backStep').disabled=$('forwardStep').disabled=$('speedToggle').disabled=!score;
 }
 function title(score){
   const work=labelFor(score.title);
   $('workTitle').textContent=work.title;
   $('finishedWork').textContent=work.title;
   $('workMeta').textContent=work.by;
   $('titleSwitch').title=score.title+' · 选择乐曲';
   document.title=work.title+' · 慢慢弹';
   loadPartButtons();
 }
 function volume(value,persist){
   const v=clamp(Number.isFinite(value)?value:100,0,100);
   sound.value=v;$('volumeValue').textContent=v+'%';
   $('mutedWarning').hidden=v>0;
   $('repairAudio').disabled=v===0;
   $('zoomToggle').dataset.muted=String(v===0);
   $('zoomToggle').setAttribute('aria-label',v===0?'设置，钢琴已静音':'设置');
   player.setVolume(v/100);
   if(persist)writePreference('volume',v);
 }
 volume(readPreference('volume',100),false);
 sound.oninput=()=>volume(+sound.value,true);
 $('repairAudio').onclick=()=>{
   if(!read().score)return;
   closeDialog('zoomDialog');
   player.resetAudio();if(player.getState().status==='ended')player.stop();repair();
 };
 for(const id of ['titleSwitch','finishSongs'])$(id).onclick=()=>$('songsToggle').click();
 $('playAgain').onclick=()=>{seekStart();play();};
 $('backStep').onclick=()=>step(-1);$('forwardStep').onclick=()=>step(1);
 speed.oninput=()=>speedChange(+speed.value);
 $('slower').onclick=()=>speedChange(+speed.value-5);
 $('faster').onclick=()=>speedChange(+speed.value+5);
 for(const b of $('settingNav').children)b.onclick=()=>{
   for(const c of $('settingNav').children)c.setAttribute('aria-pressed',String(c===b));
   for(const pane of document.querySelectorAll('[data-settings]'))pane.hidden=pane.dataset.settings!==b.dataset.pane;
   document.querySelector('.settings-body').scrollTop=0;
 };
 document.addEventListener('keydown',e=>{
    if(e.isComposing||e.ctrlKey||e.metaKey||e.altKey||e.defaultPrevented||document.querySelector('dialog[open]'))return;
    if(e.key==='Escape'&&layout.focused){e.preventDefault();layout.focus(false);return;}
    if(['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)||e.target.isContentEditable)return;
    if(e.code==='KeyF'){e.preventDefault();if(!e.repeat)layout.focus();}
    if(e.code==='Space'&&!e.target.closest?.('button,summary,a')){
      e.preventDefault();if(!e.repeat)play();
    }
 });
 return {refresh,title,setParts};
}
