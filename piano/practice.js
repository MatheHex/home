import {mountRehearsal,frameKeys} from './rehearsal.js?v=20261227.4';
import {setupBackup} from './practice-backup.js?v=20261227.3';
import {createSongPicker} from './song-picker.js?v=20261227.1';
import {createLayout,dockButtons,notice} from './studio.js?v=20261227.1';
import {initPracticeTools} from './practice-tools.js?v=20261227.3';
import {catalog} from './library.js';
import {SAMPLE_BANK} from './samples.js';
import {EMBEDDED_SCHEMA,EMBEDDED_SCHEMA11,EMBEDDED_SCHEMA12,EMBEDDED_EXAMPLE} from './schemas.js';
import {DEFAULT_BPM,MIN_BPM,MAX_BPM,MIN_RATE,MAX_RATE,createPianoPlayer} from './audio.js?v=20261227.1';
import {createSampleInstrument} from './sample-instrument.js';
import {TPQ,createTimelineAxis,clamp,noteName,onsetTicks,nextOnset,previousOnset,keyboardGeometry,scoreRange,tickY,physicalKeyNotes,eventLanes,noteHorizontalBounds,scoreFingerprint,createIntervalIndex,own,parseScoreDocument,createLocalScoreLibrary} from './score.js';
import {createSeekControl,createCheckpointControl,createRollControl,createRollMotion,reconcileRollChildren,compileScoreView,createSectionMarkers,createStrikeCursor} from './controls.js?v=20261227.1';
import {createImpactLayer,createShortNoteMaterials} from './themes.js?v=20261227.1';
import './scene-packs.js?v=20261227.1';
import {createStudyMap,mountTempo} from './study-map.js?v=20261227.1';
import {createConsole} from './console.js?v=20261227.1';
import {mountSalon} from './salon.js?v=20261227.1';
import {mountAtelier} from './atelier.js?v=20261227.1';
import {mountBricks} from './bricks.js?v=20261227.4';
import {createOnsetGuides} from './onset-guides.js?v=20261227.4';
mountAtelier();

const $=id=>document.getElementById(id);
const impactLayer=$('impactCanvas')?.getContext?createImpactLayer({document,window}):null;
const noteMaterials=typeof createShortNoteMaterials==='function'&&typeof window.getComputedStyle==='function'&&$('notes')?.style?createShortNoteMaterials({document,window}):null;
let applicationReady=false,seekControl,checkpointControl,sectionMarkers,rollControl,selectedMarkerId;
const floatingButtons=[];
let dock,practiceTools,lesson,framing,bricks;
const keyLayout=createLayout({
  clearEffects:()=>impactLayer?.clear('keyboard'),
  repaint:()=>{scheduleRender(true);},
  onFocus:()=>{dock?.dock(true);resizeLayout();}
});
const visibleNoteCache=new Map();
let visibleNoteNodes=[],playbackControlsKey='',audioTransitionKey='';
let timelineAxis={tickToPosition:value=>value,positionToTick:value=>value};
let sourceIndex,displayIndex,measureIndex,pedalIndex,beatIndex,regionIndex,measureById=new Map(),measureOrder=new Map(),sourceMeasureById=new Map(),sourceNoteById=new Map(),sourceNoteOrder=new Map(),displayById=new Map();
const layerCaches={grid:new Map(),ruler:new Map(),pedalTrack:new Map()},layerNodes={grid:[],ruler:[],pedalTrack:[]};
const guideState={left:false,right:false};
const guides=createOnsetGuides($('notes'));
const rollMotion=createRollMotion([...['notes','grid','ruler','pedalTrack'].map($),guides.layer],document.timeline);
let paintedOrigin=0,paintedHeight,paintedScale,lastPlaybackFrame,lastControlPaint=-Infinity;
let forceNextPaint=false,paintEpoch,paintedSlot=-1;
const renderMetrics={frames:0,totalMs:0,maxMs:0,createdNodes:0,lastMs:0,frameGaps:0,maxFrameGapMs:0};
const monotonicNow=()=>globalThis.performance?.now?.()??Date.now();
let lastDiagnosticAt=-Infinity;
function resetTimelineLayers(){
  for(const name of Object.keys(layerCaches)){layerCaches[name].clear();layerNodes[name]=[];$(name).replaceChildren();}
}
function paintLayer(name,items,geometryChanged,make,update){
  const cache=layerCaches[name],nodes=[],keep=new Set();
  for(const item of items){
    keep.add(item.id);
    let node=cache.get(item.id);
    if(!node){node=make(item);cache.set(item.id,node);update(node,item);}
    else if(geometryChanged)update(node,item);
    nodes.push(node);
  }
  reconcileRollChildren($(name),layerNodes[name],nodes);
  layerNodes[name]=nodes;
  for(const id of cache.keys())if(!keep.has(id))cache.delete(id);
}
const NO_EVENTS=Object.freeze([]);
function setStyle(node,key,value){if(node.style[key]!==value)node.style[key]=value;}
function setText(node,value){if(node.textContent!==value)node.textContent=value;}
function setAttr(node,key,value){value=String(value);if(node.getAttribute(key)!==value)node.setAttribute(key,value);}
function setClass(node,name,value){if(node.classList.contains(name)!==!!value)node.classList.toggle(name,!!value);}
function updateDiagnostics(force=false){const node=$('playbackDiagnostics');if(!force&&(!node.open||!$('zoomDialog').open))return;const now=monotonicNow();if(!force&&now-lastDiagnosticAt<1000)return;lastDiagnosticAt=now;const a=player.getDiagnostics(),state=player.getState();const heap=globalThis.performance?.memory?.usedJSHeapSize;const mean=renderMetrics.frames?renderMetrics.totalMs/renderMetrics.frames:0;const memory=Number.isFinite(heap)?`JS堆约 ${(heap/1048576).toFixed(1)} MiB（浏览器估计，不等于总内存）`:'此浏览器未提供内存估计';const decor=impactLayer?.getDiagnostics();const decorLine=decor?.enabled&&decor.available?(decor.metricKind==='fields'?'流动光场 ':'装饰光效 ')+decor.active+' / '+decor.capacity+' · 峰值 '+decor.peak+' · 绘制提交最长 '+decor.maxDrawMs.toFixed(2)+'ms（不含GPU）\n':'';$('diagnosticText').value=`慢慢弹 · 钢琴练习室 1.0 · ${location.protocol==='file:'?'离线HTML':'网页版'}
滚谱 时间等距 · 原谱速度变化保留
音频重建 ${a.contextResets} · 时钟停顿 ${a.clockStalls} · 启动超时 ${a.startTimeouts}
状态 ${state.status} · ${score?.notes.length??0} 条源记录 · ${state.rate??1}×
预排窗口 ${Math.round(a.lookaheadSeconds*1000)}ms · 调度次数 ${a.pumps}
调度函数最长 ${a.maxPumpMs.toFixed(1)}ms · 延后填充 ${a.deferredPumps}次
调度墙钟最大间隔 ${a.maxWallGapMs.toFixed(1)}ms · 音频时钟最大间隔 ${(a.maxAudioGapSeconds*1000).toFixed(1)}ms
回调间隔超窗口 ${a.overWindowCallbacks}次 · 未排起音最大迟到 ${a.maxOnsetLatenessMs.toFixed(1)}ms（本页）
和弦提交补偿 ${a.commitRecoveries}次 · 提交最大迟到 ${a.maxCommitLatenessMs.toFixed(1)}ms（本页）
累计调度补偿 ${state.recoveredSeconds.toFixed(3)}秒 / ${state.recoveredGaps}次（只计未排起音逾期，不是原速时间）
UI ${renderMetrics.frames}帧 · 平均 ${mean.toFixed(2)}ms / 最大 ${renderMetrics.maxMs.toFixed(2)}ms（只计绘制函数，不含浏览器布局/绘制；滚谱目标≤60次/秒）
密集起音跳过 ${state.dropped} · 提前收尾 ${state.limited}（64复音上限）
播放中页面刷新回调最长间隔 ${renderMetrics.maxFrameGapMs.toFixed(1)}ms · ≥50ms 共 ${renderMetrics.frameGaps} 次 · 滚谱${rollMotion.available?'支持跨帧位移':'逐帧位移'}
音源 当前 ${a.activeVoices}+${a.releasingVoices}释放 / 峰值 ${a.peakVoices} · 创建 ${a.createdVoices} / 清理 ${a.disposedVoices}
可见DOM ${visibleNoteCache.size+Object.values(layerCaches).reduce((n,c)=>n+c.size,0)} · 累计创建 ${renderMetrics.createdNodes}
${memory}
${decorLine}仅本页计数，不上传；这是运行记录，不自动判定GC或设备故障。`;}
$('diagnosticsRefresh').onclick=()=>updateDiagnostics(true);
$('playbackDiagnostics').addEventListener('toggle',()=>updateDiagnostics(true));
const desk = createConsole();
const overview=createStudyMap(()=>({sections:sectionMarkers?.getState()??[],point:checkpointControl?.getState()}));
mountTempo();
const browserLibrary = createLocalScoreLibrary();
const personalGroup = '00 个人推荐';
const bundledCatalog = catalog.map(entry =>
  entry.group === '07 其他曲目' ? {...entry, group: personalGroup} : entry);
const bundledById = new Map(bundledCatalog.map(entry => [entry.id, entry]));
const recommendedIds = [3, 1].map(movement => bundledCatalog.find(entry =>
  entry.fileName === `贝多芬-月光奏鸣曲-Op27-No2-第${movement}乐章.pianoroll.json`)?.id).filter(Boolean);
const defaultBundledScoreId = recommendedIds[1] ?? bundledCatalog[0]?.id;
const easyCanon=bundledCatalog.find(entry=>entry.fileName==='帕赫贝尔-D大调卡农-简易版.pianoroll.json');
if(easyCanon)recommendedIds.push(easyCanon.id);
const picker=createSongPicker({
  catalog:bundledCatalog,personal:personalGroup,featured:recommendedIds,
  current:()=>sample?'':fingerprint,load:loadSavedScore
});
let scoreRequest;
function beginSelection(){
  ++importSequence;
  scoreRequest?.abort();scoreRequest=null;
  $('retryScore').hidden=true;
  return importSequence;
}
async function unpackScore(entry,controller) {
  const {signal}=controller;
  const timeout=setTimeout(()=>controller.abort('timeout'),8000);
  try{
    const response=await fetch('./'+entry.file,{signal});
    if(!response.ok)throw Error('曲谱暂时无法打开。请检查网络后重试。');
    if(typeof DecompressionStream!=='function')throw Error('此浏览器不支持解压曲谱，请换用新版浏览器。');
    const plain=response.body.pipeThrough(new DecompressionStream('gzip'));
    const data=parseScore(await new Response(plain).text());
    return {id:entry.id,fileName:entry.fileName,data};
  }catch(err){
    if(scoreRequest!==controller)throw err;
    // Editions before this one stored a full copy of each bundled piece.
    // Restore only by exact id. The view still rechecks the score fingerprint.
    try{
      const saved=await browserLibrary.load(entry.id);
      return {id:entry.id,fileName:entry.fileName,data:parseScore(JSON.stringify(saved.data)),fallback:true};
    }catch{
      if(signal.aborted)throw Error('读取曲谱超时。可重试，也可以先选其他曲目。');
      if(typeof DecompressionStream!=='function')throw err;
      throw Error('没有读到完整曲谱。请检查网络，或重新选择乐曲。');
    }
  }finally{clearTimeout(timeout);}
}

const localLibrary = {
  save: record => browserLibrary.save(record),
  async load(id,controller) {
    const entry = bundledById.get(id);
    if (!entry) return browserLibrary.load(id);
    return unpackScore(entry,controller);
  },
  async list() {
    const saved = await browserLibrary.list();
    const savedById = new Map(saved.entries.map(entry => [entry.id, entry]));
    const entries = saved.entries.filter(entry => !bundledById.has(entry.id));
    for (const entry of bundledCatalog) {
      entries.push({...entry, persisted: savedById.get(entry.id)?.persisted === true});
    }
    return {entries, warning: saved.warning ? '浏览器存储当前不可用，随包曲谱仍可直接打开。' : ''};
  }
};


if(typeof $('zoomDialog').showModal!=='function')throw Error('此浏览器不支持所需的弹窗功能，请使用较新的 Safari 或其他完整浏览器。');
let librarySequence=0;
const panelTriggers={lessonDialog:'lessonToggle',speedDialog:'speedToggle',zoomDialog:'zoomToggle',songsDialog:'songsToggle',navigationDialog:'navigationToggle',markersDialog:'markersToggle'};
// Per-device preference, independent of per-score fingering corrections.
let pianoHandLink=null,handImport=null,showFingers=true,handRequest=0;
try{showFingers=localStorage.getItem('piano:showFingers:v3')!=='off'}catch{}
const handHost={
 read:()=>({hash:fingerprint,notes:displayNotes,tick,q:score?.ticksPerQuarter}),
 layout:()=>{if(score)layout()},
 redraw:()=>{if(score)render()},
 preference:v=>{
  showFingers=v;
  try{localStorage.setItem('piano:showFingers:v3',v?'on':'off')}catch{}
 }
};
async function syncFingers(save=false){
 const seq=++handRequest;
 if(!score){$('pairStatus').textContent='请先选择乐曲';return}
 try{
  if(pianoHandLink)pianoHandLink.reset();
  else{
   const raw=$('pairEdit').value;
   if(!save){$('pairEdit').value='';$('pairHere').textContent=''}
   handImport??=import('./hand-view-v3.js?v=20261227.1');
   const m=await handImport;
   if(seq!==handRequest)return;
   pianoHandLink=m.mount(handHost);
   if(save)$('pairEdit').value=raw;
  }
  if(save||showFingers)await pianoHandLink.enable(save);
 }catch(e){handImport=null;$('pairStatus').textContent='指法载入失败，可继续使用原滚谱'}
}
$('pairToggle').onclick=()=>{
 handHost.preference(!showFingers);
 $('pairToggle').textContent=showFingers?'已开启':'已关闭';
 $('pairToggle').setAttribute('aria-pressed',String(showFingers));
 syncFingers();
};
$('pairSave').onclick=()=>syncFingers(true);
$('pairToggle').textContent=showFingers?'已开启':'已关闭';
$('pairToggle').setAttribute('aria-pressed',String(showFingers));
$('pairCurrent').onclick=()=>{
 let i=displayNotes.findIndex(n=>n.startTick>=tick);if(i<0)i=displayNotes.length;
 $('pairHere').textContent=displayNotes.slice(Math.max(0,i-1),i<0?undefined:i+6).map(n=>n.id+' · MIDI '+n.pitch+' @'+n.startTick).join('\n');
};
function closeDialog(id){$(id).close();if(panelTriggers[id])$(panelTriggers[id]).setAttribute('aria-expanded','false');}
function cancelInteractions(){keyLayout.release();rollControl?.cancel();seekControl?.cancel();checkpointControl?.cancel();sectionMarkers?.cancel();for(const control of floatingButtons)control.cancel();}
const libraryPages={sourceDialog:'sourceButton',helpDialog:'helpButton',installDialog:'installButton'};
function openDialog(id){
  cancelInteractions();
  for(const panel of Object.keys(panelTriggers)){
    if(panel===id||!$(panel).open)continue;
    // Leave the search, its scroll position, and the current result in place.
    if(panel==='songsDialog'&&Object.hasOwn(libraryPages,id))continue;
    closeDialog(panel);
  }
  $(id).showModal();
  if(id==='zoomDialog')updateDiagnostics(true);
  if(panelTriggers[id])$(panelTriggers[id]).setAttribute('aria-expanded','true');
}
function closeOnBackdrop(panel){
  const box=$(panel);
  box.addEventListener('click',e=>{
    if(e.target!==box||typeof box.getBoundingClientRect!=='function')return;
    const r=box.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog(panel);
  });
}
// The appearance controller owns its dialog; include its opener in the same
// cancellation boundary, including browsers without dialog beforetoggle.
for(const id of ['themeButton','sceneToggle'])$(id).addEventListener('click',cancelInteractions,true);
document.addEventListener('beforetoggle',event=>{if(event.target?.tagName==='DIALOG'&&event.newState==='open')cancelInteractions();},true);
function togglePanel(panel){if($(panel).open)closeDialog(panel);else{if(panel==='markersDialog')renderMarkerPanel();openDialog(panel);if(panel==='songsDialog')refreshLibrary();}}
for(const [panel,trigger] of Object.entries(panelTriggers)){
  if(panel!=='markersDialog')$(trigger).onclick=()=>togglePanel(panel);
  $(panel).addEventListener('close',()=>{
    if($(panel).open)return;
    $(trigger).setAttribute('aria-expanded','false');
    const previous=document.activeElement?.id;
    if(document.querySelector('dialog[open]'))return;
    const button=panel==='songsDialog'&&['titleSwitch','finishSongs'].includes(previous)?previous:trigger;
    $(button).focus?.({preventScroll:true});
  });
  closeOnBackdrop(panel);
}
for(const [id,trigger] of Object.entries(libraryPages)){
  $(id).addEventListener('close',()=>{
    if(!$(id).open)$($('songsDialog').open?trigger:'songsToggle').focus?.({preventScroll:true});
  });
  closeOnBackdrop(id);
}
closeOnBackdrop('fingerDialog');
$('fingerDialog').addEventListener('close',()=>{
  if(!document.querySelector('dialog[open]'))$('roll').focus({preventScroll:true});
});
$('dismissLibraryNotice').onclick=()=>$('libraryNotice').hidden=true;
let schema,schemas={},score,tick=0,fingerprint='',onsets=[],displayNotes=[],geometry,lanes,keys=new Map();
let yScale=68,xScale=1,rangeMode='score',sample=true,saveTimer,frame=0,importSequence=0,resizeReady=false,lastViewportWidth=0,lastScrollLeft=0;
let playbackBpm=DEFAULT_BPM,playbackRate=1,playbackState={status:'stopped',tick:0,bpm:DEFAULT_BPM,rate:1,hasTempoMap:false,tempoMode:'manual',originalBpm:null,dropped:0,limited:0};
// The keyboard DOM is rebuilt when the viewport, zoom or hand view changes.
// Its lifetime must never decide whether a held pitch has just been struck.
const strikes=createStrikeCursor();
const oldestVisibleStrike=()=>player.tickAtTime(Math.max(0,player.timeAtTick(tick)-.125));
const player=createPianoPlayer({
  lookaheadSeconds:0.25,
  isPageVisible:()=>document.visibilityState!=='hidden',
  instrumentFactory:context=>createSampleInstrument(context,{manifest:SAMPLE_BANK,prefetchCount:5,maxDecodedBytes:96*1024*1024}),
  onTick:value=>{setTick(value,{save:false,fromAudio:true});playbackState=player.getState();lesson?.tick(playbackState);},
  onState:state=>{
    if(state.status==='starting')strikes.begin(displayNotes,state.tick);
    else if(state.status!=='playing')strikes.clear();
    const nextKey=JSON.stringify([state.status,state.instrumentMode,state.error,state.bpm,state.rate,state.tempoMode]);
    const transition=nextKey!==audioTransitionKey;
    audioTransitionKey=nextKey;
    playbackState=state;
    playbackBpm=state.bpm;
    playbackRate=state.rate??1;
    lesson?.state(state);
    if(state.status!=='playing'){
      impactLayer?.syncFrame({keys:[],playing:false});
      resetPlaybackPaint();
      scheduleRender(true);
    }else scheduleRender();
    if(state.status!=='playing'||transition)updatePlaybackControls();
    if(state.status==='ended'||state.status==='error')saveProgress();
  }
});
function hasSourceTempo(){return !!score?.music?.tempoMap?.length;}
const tempoNumber=value=>Number(value.toFixed(3)).toString();
const beatName=event=>(event.beatDots===2?'双附点':event.beatDots===1?'附点':'')+({1:'全音符',2:'二分音符',4:'四分音符',8:'八分音符',16:'十六分音符',32:'三十二分音符',64:'六十四分音符'}[event.beatUnit]);
function updatePlaybackControls(){
  const state=playbackState;
  // Position updates remain live, while unchanged settings/button descriptions
  // do not churn DOM and accessibility trees on every 25ms audio timer.
  seekControl?.update();
  const known=hasSourceTempo(),rate=state.rate??1;
  let event=known?score.music.tempoMap[0]:null;
  if(known)for(const item of score.music.tempoMap){if(item.startTick>state.tick)break;event=item;}
  const key=JSON.stringify([fingerprint,!!score,score&&state.tick>=score.totalTicks,state.status,state.bpm,rate,state.tempoMode,state.instrumentMode,state.instrumentError,state.error,state.pauseReason,event?.startTick,checkpointControl?.getState().enabled,lesson?.active]);
  if(key===playbackControlsKey)return;playbackControlsKey=key;
  $('playButton').disabled=!score;$('stopButton').disabled=!score;$('checkpointToggle').disabled=!score;$('markersToggle').disabled=!score;
  practiceTools?.refresh(state);
  $('sourceTempoControls').hidden=!known;$('manualTempoControls').hidden=known;
  $('tempoRange').disabled=!score||known;$('rateRange').disabled=!score||!known;
  $('tempoReset').disabled=!score||!known||(state.tempoMode==='source'&&rate===1);
  $('tempoReset').textContent=known?'恢复原速 · 1×':'未提供原速 · 无法恢复';
  $('tempoRange').value=state.bpm;$('tempoValue').value=tempoNumber(state.bpm)+' BPM';
  $('rateRange').value=Math.round(rate*100);$('rateValue').value=tempoNumber(rate)+'×';
  if(known){const events=score.music.tempoMap;
    const source=tempoNumber(event.beatsPerMinute.numerator/event.beatsPerMinute.denominator);
    const standard=event.beatUnit===4&&!event.beatDots;
    const original=standard?'原速 '+source+' BPM':'原谱 '+beatName(event)+' = '+source;
    $('tempoHint').textContent=original+(standard&&rate===1?' · 四分音符为一拍':' · 当前 '+tempoNumber(state.bpm)+' BPM')+(events.length>1?' · 跟随原谱变速':'');
  }else $('tempoHint').textContent='曲谱未提供原速。按四分音符设定每分钟拍数，初始值为 80 BPM。';
  const names={stopped:'已停止',paused:'已暂停',starting:'正在启用声音…',playing:'正在播放，滚谱跟随当前位置',ended:'已到曲目终点',error:'声音不可用'};
  const instruments={unloaded:'首次播放时加载钢琴采样',loading:'正在解码真实钢琴采样…',sample:'真实钢琴采样 · Salamander',oscillator:'合成音回退'};
  $('instrumentStatus').textContent=(instruments[state.instrumentMode]||instruments.unloaded)+(state.instrumentError?'：'+state.instrumentError:'');
  const reasons={'page-hidden':'页面转到后台，已暂停；点播放可继续（启用起点时从白线重播）','audio-interrupted':'系统中断声音，已暂停；点播放重试（启用起点时从白线重播）',seek:'已手动移动谱面，播放从所选位置开始',checkpoint:'正在调整Checkpoint，已暂停'};
  $('audioStatus').textContent=(state.error?'声音提示：'+state.error:state.status==='paused'&&reasons[state.pauseReason]?reasons[state.pauseReason]:names[state.status]||'已暂停');

}
async function togglePlayback(){
  if(!score)return;cancelInteractions();
  const state=player.getState();
  if(state.status==='starting'){player.resetAudio('cancelled');saveProgress();return;}
  if(state.status==='playing'&&state.tick<score.totalTicks){player.pause();saveProgress();return;}
  if(state.pauseReason==='audio-interrupted')player.resetAudio();
  if(lesson?.active){await lesson.resume();return}
  const checkpoint=checkpointControl?.getState();
  if(checkpoint?.enabled)setTick(checkpoint.tick,{fromCheckpoint:true});
  else if(player.getState().tick>=score.totalTicks)player.stop();
  if(!sample)picker.record(fingerprint);
  try{await player.play();}catch(err){$('audioStatus').textContent='声音未能启动：'+(err.message||String(err));}
}
$('stopButton').onclick=()=>{cancelInteractions();lesson.exit();impactLayer?.clear('stop');player.stop();saveProgress();};
function setTempo(value){if(!score||hasSourceTempo()||!Number.isFinite(value))return;player.setBpm(clamp(Math.round(value),MIN_BPM,MAX_BPM));lesson?.manualTempo();scheduleSave();}
function setPlaybackRate(value){if(!score||!hasSourceTempo()||!Number.isFinite(value))return;player.setRate(clamp(value,MIN_RATE,MAX_RATE));lesson?.manualTempo();scheduleSave();}
$('tempoRange').oninput=e=>setTempo(Number(e.target.value));$('rateRange').oninput=e=>setPlaybackRate(Number(e.target.value)/100);$('tempoReset').onclick=()=>setPlaybackRate(1);
updatePlaybackControls();
seekControl=createSeekControl({
  input:$('seekRange'),orientation:'horizontal',currentLabel:$('seekCurrent'),totalLabel:$('seekTotal'),
  getState:()=>({...player.getState(),totalTicks:score?.totalTicks??0,scoreIdentity:fingerprint}),
  timeToTick:seconds=>player.tickAtTime(seconds),
  seek:value=>setTick(value,{fromSeekControl:true}),pause:()=>player.pause(),play:()=>lesson.resume(),
  onCommit:()=>saveProgress(),window,document
});

function markerViewport(){
  const width=$('stageScroller').clientWidth;
  return {scoreIdentity:fingerprint,totalTicks:score?.totalTicks??0,viewTick:tick,...timelineAxis,
    pixelsPerTick:yScale/TPQ,width,height:$('roll').clientHeight,anchorY:keyLayout.y,
    handleInsetLeft:8,handleInsetRight:8};
}
checkpointControl=createCheckpointControl({
  container:$('checkpointLayer'),line:$('checkpointLine'),handle:$('checkpointHandle'),
  getViewport:markerViewport,
  onScroll:value=>setTick(value,{fromCheckpoint:true}),
  onChange:(state)=>{$('checkpointToggle').setAttribute('aria-pressed',String(state.enabled));overview.refresh();scheduleSave();},
  onDragStart:()=>{rollControl?.cancel();seekControl?.cancel();player.pause('checkpoint');},
  window,document,requestFrame:requestAnimationFrame,cancelFrame:typeof cancelAnimationFrame==='function'?cancelAnimationFrame:undefined
});
sectionMarkers=createSectionMarkers({
  container:$('sectionMarkerLayer'),getViewport:markerViewport,
  onScroll:value=>setTick(value,{fromSection:true}),
  onDragStart:()=>{rollControl?.cancel();seekControl?.cancel();checkpointControl?.cancel();player.pause('section-marker');},
  onChange:()=>{overview.refresh();lesson?.refreshMarks();scheduleSave();if($('markersDialog').open)renderMarkerPanel();},
  window,document,requestFrame:requestAnimationFrame,cancelFrame:typeof cancelAnimationFrame==='function'?cancelAnimationFrame:undefined
});
const swatches=[['白色','#ffffff'],['松绿','#22836f'],['琥珀','#de942b'],['朱红','#c75942'],['靛蓝','#4e6cb5'],['紫藤','#965a99']];
for(const [name,color] of swatches){
  const swatch=document.createElement('button');swatch.className='marker-swatch';
  swatch.type='button';swatch.title=name;swatch.setAttribute('aria-label',name);
  swatch.dataset.color=color;swatch.style.setProperty('--swatch',color);
  swatch.onclick=()=>sectionMarkers.edit(selectedMarkerId,{color});
  $('markerPalette').append(swatch);
}
function renderMarkerPanel(){
  const markers=sectionMarkers.getState().sort((a,b)=>a.tick-b.tick);
  if(!markers.some(marker=>marker.id===selectedMarkerId))selectedMarkerId=markers[0]?.id;
  const rows=$('markerRows'),active=document.activeElement;
  const restoreFocus=rows.contains(active),top=rows.scrollTop;
  const existing=new Map(Array.from(rows.children,b=>[b.dataset.marker,b]));
  const children=markers.map(marker=>{
    const measure=measureIndex.at(marker.tick)[0]??score.measures.at(-1);
    const number=measureOrder.get(measure.id)+1;
    const b=existing.get(marker.id)??el('button','marker-list-item');
    b.type='button';b.dataset.marker=marker.id;
    b.setAttribute('aria-pressed',String(marker.id===selectedMarkerId));
    b.style.setProperty('--swatch',marker.color);
    if(!b.children.length)b.append(el('i'),el('span'),el('small'));
    b.children[1].textContent=marker.name;b.lastElementChild.textContent='第 '+number+' 小节';
    b.onclick=()=>{selectedMarkerId=marker.id;renderMarkerPanel();};
    return b;
  });
  if(rows.children.length!==children.length||children.some((b,i)=>b!==rows.children[i]))rows.replaceChildren(...children);
  rows.scrollTop=top;
  if(restoreFocus)rows.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
  const selected=markers.find(marker=>marker.id===selectedMarkerId);
  $('markerEmpty').hidden=markers.length>0;
  $('markerEditor').hidden=!selected;
  if(selected){
    if($('markerName').value!==selected.name)$('markerName').value=selected.name;
    $('markerColor').value=selected.color;
    for(const swatch of $('markerPalette').children)
      swatch.setAttribute('aria-pressed',String(swatch.dataset.color===selected.color));
  }
}
$('markerAdd').onclick=()=>{
  selectedMarkerId=sectionMarkers.add().id;renderMarkerPanel();
  $('markerRows').querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest'});
  $('markerName').focus();$('markerName').select?.();
};
$('markerName').onchange=event=>sectionMarkers.edit(selectedMarkerId,{name:event.target.value});
$('markerColor').oninput=event=>sectionMarkers.edit(selectedMarkerId,{color:event.target.value});
$('markerRemove').onclick=()=>sectionMarkers.remove(selectedMarkerId);
function applyPracticeParts(sides) {
  if(!score)return;
  const state=player.getState();
  const filtered={...score,notes:score.notes.filter(n=>sides[n.hand]!==false)};
  const draft=player.prepareScore(filtered,state.tick,{bpm:clamp(playbackBpm,MIN_BPM,MAX_BPM),rate:playbackRate});
  const position=player.getState().tick;
  player.commitPreparedScore(draft,{startTick:position});
  if(state.status==='playing'&&position<score.totalTicks)lesson.resume();
}
dock=dockButtons({
  playButton:()=>togglePlayback(),
  checkpointToggle:()=>{
    if(!score)return;
    checkpointControl.setEnabled(!checkpointControl.getState().enabled);
    updatePlaybackControls();
    notice(checkpointControl.getState().enabled?(lesson?.active?'起点已保存，退出循环后生效。':'起点已设好。下次播放从这条线开始。'):'已关闭起点，播放从当前位置继续。');
  },
  markersToggle:()=>togglePanel('markersDialog')
});
floatingButtons.push(...dock.controllers);
practiceTools=initPracticeTools({
  player,setTempo,setPlaybackRate,openDialog,closeDialog,read:()=>({score,loop:lesson?.active}),layout:keyLayout,
  repair:()=>lesson.resume(),
  play:togglePlayback,seekStart:()=>setTick(0),rebuildParts:applyPracticeParts,
  step:dir=>{if(score)setTick(dir<0?previousOnset(onsets,tick):nextOnset(onsets,tick,score.totalTicks))}
});

mountSalon();
lesson=mountRehearsal({
  player,read:()=>({score,hash:fingerprint,notes:displayNotes,selected:selectedMarkerId}),
  markers:()=>sectionMarkers.getState(),open:openDialog,close:closeDialog,
  save:saveProgress,playStarted:()=>{if(!sample)picker.record(fingerprint)},
  changeTempo:v=>hasSourceTempo()?player.setRate(v):player.setBpm(v),
  move:t=>setTick(t),source:showSource,hand:()=>pianoHandLink,fit:fitLesson,
  setParts:part=>practiceTools.setParts(part),editBlock:range=>bricks.open(range)
});
bricks=mountBricks({
  read:()=>({score,hash:fingerprint,tick,active:lesson.blockRange}), player,resize:()=>resizeLayout(),
  open:()=>openDialog('brickDialog'), close:()=>closeDialog('brickDialog'),
  move:(t,keepPlaying=false)=>{
    const resume=keepPlaying&&player.getState().status==='playing';
    lesson.exit();setTick(t);saveProgress();
    if(resume)player.play();
    else if(keepPlaying&&checkpointControl?.getState().enabled)notice('已定位。白线起点仍开启，下次播放会回到白线。');
  },
  train:range=>lesson.startBlock(range)
});
closeOnBackdrop('brickDialog');
// One transient switch per hand, accessible even with the mini rolls hidden.
for(const button of document.querySelectorAll('button[data-guide]')){
  button.onclick=()=>{
    const hand=button.dataset.guide;
    const value=guideState[hand]=!guideState[hand];
    for(const other of document.querySelectorAll('button[data-guide="'+hand+'"]'))
      other.setAttribute('aria-pressed',String(value));
    if(score)scheduleRender(true);
  };
}
function fitLesson(pitches){
  const view=$('stageScroller');
  if(!pitches){
    if(!framing)return;
    const old=framing;framing=null;
    xScale=old.xScale;rangeMode=old.rangeMode;$('rangeSelect').value=rangeMode;
    layout();view.scrollLeft=old.scrollLeft;rememberHorizontalPosition();
  }else{
    framing={xScale,scrollLeft:view.scrollLeft,rangeMode,pitches};
    alignPhrase();
  }
}
$('fitHere').onclick=()=>{
  if(!score||!geometry)return;
  const m=measureIndex.at(tick)[0]??score.measures.at(-1);
  const start=measureOrder.get(m.id),last=Math.min(score.measures.length,start+4);
  const end=score.measures[last]?.startTick??score.totalTicks;
  const notes=displayNotes.filter(n=>n.startTick<end&&n.startTick+n.durationTick>m.startTick);
  if(!notes.length){notice('接下来是休止段，已保留当前音域。');return}
  const previous=framing;
  if(!framing)framing={};
  framing.pitches=notes;alignPhrase();
  if(!previous)framing=null;
  saveProgress();closeDialog('zoomDialog');
  notice('已适合第 '+(start+1)+(start+1===last?'':'–'+last)+' 小节 · '+xScale.toFixed(1)+'×');
};
function alignPhrase(){
  const view=$('stageScroller'),width=view.clientWidth;
  layout();if(!framing||!width||!geometry)return;
  const frame=frameKeys(keys,framing.pitches,width,geometry.width);
  // Keep the lateral and depth scales of the teaching hand comparable.
  // This limit only applies to automatic framing, never the player's own zoom.
  const overlay=$('stageWrap').classList.contains('pairOn')&&!$('stageWrap').classList.contains('compact')&&$('pairStyle').value!=='digits';
  const maxKey=Math.max(17,$('keyboard').offsetHeight*.27);
  const limit=overlay?Math.max(1,Math.floor(maxKey*10*xScale/geometry.whiteWidth)/10):4;
  xScale=Math.min(frame.scale,limit);layout();
  view.scrollLeft=frame.center*geometry.width-width/2;
  rememberHorizontalPosition();scheduleRender(true);
}

function parseScore(text){return parseScoreDocument(text,schemas);}
const scoreControls=['startButton','sourceButton','previousButton','nextButton','progressSlider','measureSelect','rangeSelect','fitHere','xZoom','yZoom','xZoomOut','xZoomIn','xZoomReset','yZoomOut','yZoomIn','yZoomReset'];
for(const id of scoreControls)$(id).disabled=true;
$('importButton').disabled=true;
$('installButton').onclick=()=>openDialog('installDialog');
const localFile=globalThis.location?.protocol==='file:';
const installed=!!globalThis.navigator?.standalone||!!window.matchMedia?.('(display-mode: standalone)').matches;
$('installMode').textContent=localFile?'· 离线文件':installed?'· 主屏幕版 · 联网打开':'· 联网打开';
$('installationContext').textContent=localFile?'当前是离线 HTML，需支持脚本和 Web Audio 的完整浏览器。iPhone / iPad 主屏幕版请在 Safari 打开在线站点后添加。':installed?'当前已以主屏幕应用模式运行。iPhone 和 iPad 使用同一个版本。':'这是同一套适配 iPhone 和 iPad 的主屏幕 Web App。';

async function ensureSchemas(){if(schemas['1.0.0']&&schemas['1.1.0']&&schemas['1.2.0'])return;const responses=[EMBEDDED_SCHEMA,EMBEDDED_SCHEMA11,EMBEDDED_SCHEMA12];schemas={'1.0.0':responses[0],'1.1.0':responses[1],'1.2.0':responses[2]};schema=responses[0];$('importButton').disabled=false;}
const el=(tag,className,text)=>{renderMetrics.createdNodes++;const n=document.createElement(tag);if(className)n.className=className;if(text!==undefined)n.textContent=text;return n;};
function error(err,retryId){
  const message=(err.errors??[err.message??String(err)]).slice(0,12).join('\n');
  const retry=()=>{
    $('errorBanner').hidden=true;
    $('retryStartup').hidden=$('otherStartup').hidden=true;
    $('startupTitle').textContent='慢慢弹';$('startupDetail').textContent='正在准备曲谱…';
    loadSavedScore(retryId||defaultBundledScoreId);
  };
  if(!applicationReady){
    window.pianoStartup?.fail(message);
    $('startupTitle').textContent='暂时打不开这首曲谱';
    $('retryStartup').textContent='重试';$('retryStartup').onclick=retry;
    $('otherStartup').hidden=false;$('otherStartup').onclick=()=>togglePanel('songsDialog');
    return;
  }
  $('errorTitle').textContent=retryId?'未能打开，原曲目已保留':'未导入，原曲目已保留';
  $('retryScore').hidden=!retryId;$('retryScore').onclick=retry;
  $('errorText').textContent=message;$('errorBanner').hidden=false;
}
function completeStartup(){if(applicationReady||$('stageScroller').clientWidth<=0||$('roll').clientHeight<=0||!$('keyboard').children.length)return;applicationReady=true;$('startupNotice').hidden=true;window.pianoStartup?.ready();}
function setTick(value,{save=true,fromAudio=false,fromSeekControl=false,fromCheckpoint=false,fromSection=false,fromRoll=false}={}){if(!score)return;if(!fromAudio&&!fromRoll)rollControl?.cancel();if(!fromAudio&&!fromSeekControl&&!fromCheckpoint)seekControl?.cancel();if(!fromAudio&&!fromCheckpoint)checkpointControl?.cancel();if(!fromAudio&&!fromSection)sectionMarkers?.cancel();const position=clamp(fromCheckpoint||fromSection||fromAudio?value:Math.round(value),0,score.totalTicks);if(!fromAudio){lesson?.seeking(position);impactLayer?.clear('seek');player.seek(position);}tick=position;if(!fromAudio){setClass($('rollHint'),'used',tick>0);checkpointControl?.update();}scheduleRender(!fromAudio);if(save)scheduleSave();}
function resetPlaybackPaint(){if(frame&&typeof cancelAnimationFrame==='function')cancelAnimationFrame(frame);frame=0;forceNextPaint=false;paintEpoch=undefined;paintedSlot=-1;lastPlaybackFrame=undefined;lastControlPaint=-Infinity;if(rollMotion.moving)rollMotion.hold((timelineAxis.tickToPosition(playbackState.tick)-paintedOrigin)*yScale/TPQ);}
function scheduleRender(force=false){forceNextPaint ||= force;if(!frame)frame=requestAnimationFrame(paintFrame);}
function paintFrame(timestamp){
  frame=0;
  const state=player.getState(),playing=state.status==='playing'&&document.visibilityState!=='hidden';
  if(!playing){forceNextPaint=false;paintEpoch=undefined;paintedSlot=-1;render();return;}
  const time=Number.isFinite(timestamp)?timestamp:monotonicNow();
  if(lastPlaybackFrame!==undefined){const gap=time-lastPlaybackFrame;renderMetrics.maxFrameGapMs=Math.max(renderMetrics.maxFrameGapMs,gap);if(gap>=50)renderMetrics.frameGaps++;}
  lastPlaybackFrame=time;
  if(paintEpoch===undefined){paintEpoch=time;paintedSlot=-1;}
  // Retain the 60 Hz phase across display frames; never replay missed slots.
  const slot=Math.floor((time-paintEpoch)/(1000/60)+1e-7);
  if(forceNextPaint||slot>paintedSlot){
    forceNextPaint=false;paintedSlot=slot;
    // Visual sampling reads the audio clock without seeking or scheduling sound.
    if(score)tick=clamp(state.tick,0,score.totalTicks);
    render();
  }
  if(player.getState().status==='playing'&&document.visibilityState!=='hidden')scheduleRender();
}
function rememberHorizontalPosition(){const scroller=$('stageScroller');if(scroller.clientWidth===lastViewportWidth)lastScrollLeft=scroller.scrollLeft;}
function sessionPosition(at=tick){
  return {tick:at,yScale,xScale:framing?.xScale??xScale,rangeMode:framing?.rangeMode??rangeMode,
    bpm:lesson?.active&&!hasSourceTempo()?lesson.savedTempo:clamp(playbackBpm,MIN_BPM,MAX_BPM),
    rate:lesson?.active&&hasSourceTempo()?lesson.savedTempo:playbackRate,
    checkpoint:checkpointControl?.getState(),sectionMarkers:sectionMarkers?.getState(),
    scrollLeft:Math.max(0,framing?.scrollLeft??$('stageScroller').scrollLeft)};
}
function saveProgress(){
  rememberHorizontalPosition();clearTimeout(saveTimer);
  if(!score||!fingerprint)return false;
  try{
    localStorage.setItem('pianoroll:v1:'+fingerprint,JSON.stringify(sessionPosition()));
    $('saveStatus').textContent='位置已保存在此浏览器';return true;
  }catch{$('saveStatus').textContent='浏览器未允许保存进度';return false;}
}
const backup=setupBackup({
  read:()=>{
    if(!score)return null;
    const view=$('stageScroller'),span=view.scrollWidth-view.clientWidth;
    const progress=sessionPosition(player.getState().tick);
    progress.bricks=bricks.snapshot();
    progress.scrollRatio=framing?null:span>0?clamp(view.scrollLeft/span,0,1):0;
    return {id:fingerprint,title:score.title,total:score.totalTicks,progress};
  },
  apply:value=>{
    cancelInteractions();lesson.exit();player.pause();
    if(hasSourceTempo())setPlaybackRate(value.rate);else setTempo(value.bpm);
    xScale=value.xScale;yScale=value.yScale;rangeMode=value.rangeMode;
    $('rangeSelect').value=rangeMode;
    setTick(value.tick,{save:false,fromSection:true});
    checkpointControl.restore(value.checkpoint);sectionMarkers.restore(value.sectionMarkers);lesson.refreshMarks();
    selectedMarkerId=undefined;renderMarkerPanel();
    layout();
    const view=$('stageScroller');
    view.scrollLeft=Number.isFinite(value.scrollRatio)?value.scrollRatio*(view.scrollWidth-view.clientWidth):value.scrollLeft;
    rememberHorizontalPosition();render();
    const stored=value.bricks===undefined||bricks.restore(value.bricks);
    return saveProgress()&&stored;
  }
});
function scheduleSave(){clearTimeout(saveTimer);saveTimer=setTimeout(saveProgress,180);}
function readSessionProgress(nextScore,nextFingerprint){
  let value;
  if(score&&nextFingerprint===fingerprint){
    value=sessionPosition(player.getState().tick);
  }else try{value=JSON.parse(localStorage.getItem('pianoroll:v1:'+nextFingerprint)||'null');}catch{}
  if(!value||typeof value!=='object')value={};
  return {tick:Number.isFinite(value.tick)?clamp(value.tick,0,nextScore.totalTicks):0,
    yScale:Number.isFinite(value.yScale)?clamp(value.yScale,28,140):68,
    xScale:Number.isFinite(value.xScale)?clamp(value.xScale,1,4):1,
    rangeMode:value.rangeMode==='all'?'all':'score',
    bpm:Number.isFinite(value.bpm)?clamp(Math.round(value.bpm),MIN_BPM,MAX_BPM):DEFAULT_BPM,
    rate:Number.isFinite(value.rate)?clamp(value.rate,MIN_RATE,MAX_RATE):1,
    checkpoint:value.checkpoint??null,sectionMarkers:value.sectionMarkers??[],scrollLeft:Number.isFinite(value.scrollLeft)?Math.max(0,value.scrollLeft):0};
}
async function useScore(data,isSample=false,sequence=importSequence,expectedId){
  const hash=await scoreFingerprint(data);if(sequence!==importSequence)return;
  if(expectedId&&hash!==expectedId)throw Error('曲谱内容与索引不一致，请重新打开或导入原文件。');
  // Every data-dependent operation that can reject is prepared before touching
  // the current score, transport, persistence identity or visible layer state.
  const nextView=compileScoreView(data),progress=readSessionProgress(data,hash),sameScore=!!score&&hash===fingerprint;
  const audioScore=player.prepareScore(data,progress.tick,{bpm:progress.bpm,rate:progress.rate});
  const measureOptions=data.measures.map((m,i)=>{
    const source=nextView.sourceMeasureById.get(m.sourceMeasureId);
    const option=el('option','','第 '+(i+1)+' 小节'+(String(i+1)===String(source.label)&&m.occurrence===1?'':' · 原谱 '+source.label+(m.occurrence>1?'（第'+m.occurrence+'次）':'')));
    option.value=m.id;return option;
  });
  if(sequence!==importSequence)return;
  cancelInteractions();lesson.leave();impactLayer?.clear('score-change');const previousPlayback=player.pause();saveProgress();
  // Audio time continues while synchronous preparation occupies the main
  // thread. Reopening the same score retains its position at the actual pause.
  if(sameScore)progress.tick=previousPlayback.tick;
  strikes.clear();
  backup.reset();score=data;sample=isSample;fingerprint=hash;tick=progress.tick;
  xScale=progress.xScale;yScale=progress.yScale;rangeMode=progress.rangeMode;
  playbackBpm=progress.bpm;playbackRate=progress.rate;
  ({timelineAxis,onsets,displayNotes,lanes,sourceIndex,displayIndex,measureIndex,pedalIndex,beatIndex,regionIndex,
    measureById,measureOrder,sourceMeasureById,sourceNoteById,sourceNoteOrder,displayById}=nextView);
  visibleNoteCache.clear();noteMaterials?.setNotes([]);resetTimelineLayers();
  checkpointControl.restore(progress.checkpoint);sectionMarkers.restore(progress.sectionMarkers);selectedMarkerId=undefined;renderMarkerPanel();player.commitPreparedScore(audioScore,{startTick:progress.tick});
  for(const id of scoreControls)$(id).disabled=false;
  $('xZoom').value=xScale;$('yZoom').value=yScale;$('rangeSelect').value=rangeMode;
  practiceTools.title(score);
  lesson.bind();
  bricks.bind();
  desk.bindScore(score,displayNotes,player);
  overview.bindScore(score,displayNotes,player);
  $('songTitle').textContent=score.title;$('sampleChip').hidden=!sample;
  $('scoreMeta').textContent=score.measures.length+' 小节 · '+score.notes.length+' 条源记录 · '+displayNotes.length+' 次按键起音 · '+(score.source.scope==='excerpt'?'选定片段':'声明范围完整')+' · v'+score.version;
  $('unknownLegend').hidden=!displayNotes.some(n=>n.hand==='unknown');$('errorBanner').hidden=true;
  $('progressSlider').max=score.totalTicks;$('measureCount').textContent='共 '+score.measures.length+' 小节';
  $('measureSelect').replaceChildren(...measureOptions);
  syncFingers();
  layout();$('stageScroller').scrollLeft=progress.scrollLeft;rememberHorizontalPosition();render();
  $('saveStatus').textContent=tick?'已恢复上次位置':'进度自动记住';resizeReady=true;return hash;
}
// Keep fingers proportional on a wide screen with a short-range piece. Add
// surrounding keys before applying the user's zoom. Slim and normal modes
// share exactly the same pitch centres, even while the hand layer is loading.
const whitePitches=keyboardGeometry(21,108,1).keys.filter(k=>!k.black).map(k=>k.pitch);
function visibleRange(width){
  if(rangeMode==='all'){bricks?.margin(width);return [21,108];}
  const [low,high]=scoreRange(score);
  const first=whitePitches.indexOf(low),last=whitePitches.indexOf(high);
  const keyCap=clamp($('stageWrap').clientHeight*.044,17,40);
  // Reserve both reel widths at fit-to-score scale. Additional real keys
  // keep all notes, hands and effects in the same horizontal coordinates.
  const safe=bricks?.margin(width)??0;
  const needed=last-first+1;
  const pad=Math.max(0,Math.ceil((needed-2)*safe/Math.max(width-2*safe,1))-1);
  const count=Math.min(whitePitches.length,Math.max(needed+2*pad,Math.ceil(width/keyCap)));
  if(first<0||last<0||last-first+1>=count)return [low,high];
  const start=clamp(Math.floor((first+last+1-count)/2),0,whitePitches.length-count);
  return [whitePitches[start],whitePitches[start+count-1]];
}
function layout(){
  if(!score)return;
  rollControl?.cancel();keyLayout.place();checkpointControl?.update();sectionMarkers?.update();
  dock.dock();
  const old=$('stageScroller').scrollLeft;const width=$('stageScroller').clientWidth;const range=visibleRange(width);const unit=keyboardGeometry(...range,1);const whiteWidth=width/unit.whiteCount*xScale;
  $('stageWrap').dataset.density=whiteWidth<20?'small':whiteWidth<31?'medium':'full';
  lastViewportWidth=width;geometry=keyboardGeometry(...range,whiteWidth);$('stage').style.width=`${geometry.width}px`;keys=new Map(geometry.keys.map(k=>[k.pitch,k]));$('keyboard').replaceChildren(...geometry.keys.map(k=>{const key=el('div',`key${k.black?' black':''}`);key.dataset.pitch=k.pitch;
    key.classList.toggle('octave',k.pitch%12===0);
    if(k.pitch===60)key.classList.add('middle-c');
    key.style.left=`${k.x}px`;key.style.width=`${k.width}px`;key.setAttribute('aria-label',noteName(k.pitch));const label=el('span','',noteName(k.pitch));const impact=el('i','key-impact');impact.setAttribute('aria-hidden','true');key.append(label,impact);return key;}));$('lanes').replaceChildren(...geometry.keys.map(k=>{const line=el('div',`lane${k.black?' black':''}`);line.dataset.pitch=k.pitch;line.style.left=`${k.x}px`;line.style.width=`${k.width}px`;return line;}));$('rangeLabel').textContent=`${noteName(geometry.low)} — ${noteName(geometry.high)}`;updateZoomControls();$('stageScroller').scrollLeft=old;rememberHorizontalPosition();impactLayer?.resize({width,height:$('stageWrap').clientHeight,dpr:window.devicePixelRatio||1});scheduleRender();}

function updateZoomControls(){
  $('xZoom').value=xScale;$('yZoom').value=yScale;
  $('xZoomValue').value=xScale.toFixed(1).replace('.0','')+'×';$('yZoomValue').value=Math.round(yScale)+' px';
  $('xZoomOut').disabled=!score||xScale<=1;$('xZoomIn').disabled=!score||xScale>=4;$('xZoomReset').disabled=!score||xScale===1;
  $('yZoomOut').disabled=!score||yScale<=28;$('yZoomIn').disabled=!score||yScale>=140;$('yZoomReset').disabled=!score||yScale===68;
}
function setXZoom(value){
  if(!score||!geometry||!Number.isFinite(value))return;
  const scroller=$('stageScroller'),center=(scroller.scrollLeft+scroller.clientWidth/2)/geometry.width;
  if(framing)framing.pitches=null;
  xScale=clamp(Math.round(value*10)/10,1,4);layout();
  scroller.scrollLeft=center*geometry.width-scroller.clientWidth/2;rememberHorizontalPosition();scheduleSave();
}
function setYZoom(value){
  if(!score||!Number.isFinite(value))return;
  yScale=clamp(Math.round(value/4)*4,28,140);rollControl?.update();checkpointControl?.update();updateZoomControls();scheduleRender();scheduleSave();
}

// Keep child layout stable during playback. A shared translation moves every
// timeline layer in source-time space; rebasing bounds long-score coordinates.
// All notes, guides, pedal ranges and input inverses share the same tempo axis.
function render(){
if(!score||!geometry)return;
rollControl?.update();
const renderStarted=monotonicNow(),height=keyLayout.y,fullHeight=$('roll').clientHeight;
const left=$('stageScroller').scrollLeft,viewportWidth=$('stageScroller').clientWidth;
playbackState=player.getState();
const playing=playbackState.status==='playing'&&document.visibilityState!=='hidden';
const motionWindow=playing&&rollMotion.available?player.getRollWindow():null;
if(motionWindow)tick=motionWindow.startTick;
// All timeline layers, including both kinds of marker, use this frame's clock.
if(checkpointControl?.getState().enabled)checkpointControl.update();
sectionMarkers?.update();
lesson?.markFrame(playing);
bricks?.position(tick,playing);
if(!playing||renderStarted-lastControlPaint>=64||tick>=score.totalTicks){
  updatePlaybackControls();lastControlPaint=renderStarted;
}
if(pianoHandLink?.enabled&&(!$('stageWrap').classList.contains('compact')||$('stageWrap').dataset.fingers==='digits')){
  pianoHandLink.paint(tick,geometry,left);
}
setClass($('rollHint'),'used',tick>0);
const position=timelineAxis.tickToPosition(tick);
const endPosition=motionWindow?timelineAxis.tickToPosition(motionWindow.endTick):position;
const origin=Math.floor(position/(TPQ*64))*TPQ*64;
const geometryChanged=paintedOrigin!==origin||paintedHeight!==height||paintedScale!==yScale;
paintedOrigin=origin;paintedHeight=height;paintedScale=yScale;
rollMotion.paint((position-origin)*yScale/TPQ,(endPosition-origin)*yScale/TPQ,motionWindow,origin);
const visibleMin=Math.max(0,timelineAxis.positionToTick(position-(fullHeight-height+4)*TPQ/yScale));
const y=u=>tickY(timelineAxis.tickToPosition(u),origin,yScale,height);const active=sourceIndex.at(tick);const activeIds=new Set(active.map(n=>n.id));const visibleMax=timelineAxis.positionToTick(endPosition+height*TPQ/yScale);let edgeMask=0;const margin=bricks?.clearance||0;
guides.begin(guideState.left,guideState.right,visibleMin);
const noteEls=[],changedMaterials=[],removedMaterials=[];for(const n of displayIndex.query(visibleMin,visibleMax)){const k=keys.get(n.pitch);if(!k)continue;const lane=lanes.get(n.id);const bounds=noteHorizontalBounds(k,geometry.whiteWidth,lane);
if(guideState.left||guideState.right)guides.add(n,bounds);
const laneWidth=bounds.width;const top=y(n.startTick+n.durationTick),noteHeight=(timelineAxis.tickToPosition(n.startTick+n.durationTick)-timelineAxis.tickToPosition(n.startTick))*yScale/TPQ;const cached=visibleNoteCache.get(n.id),node=cached?.node||el('div');
if(margin&&n.startTick+n.durationTick>tick){
  const x=bounds.left-left;
  if(x<margin&&x+bounds.width>0)edgeMask|=1;
  if(x+bounds.width>viewportWidth-margin&&x<viewportWidth)edgeMask|=2;
}
const layoutKey=[bounds.left,bounds.width,yScale,noteHeight,lane.index,lane.count].join(',');
if(!cached||cached.layoutKey!==layoutKey){
changedMaterials.push(node);
node.className=`note ${n.hand}${k.black?' black-pitch':''}`;node.replaceChildren();node.dataset.id=n.id;node.dataset.sourceIds=n.sourceNoteIds.join(",");node.dataset.sourceEventCount=n.sourceEventCount;node.dataset.pitch=n.pitch;node.dataset.c=String(n.pitch%12===0);node.classList.toggle('repeat-name',desk.repeated.has(n.id));
  node.dataset.start=n.startTick;node.dataset.end=n.startTick+n.durationTick;node.style.left=`${bounds.left}px`;node.style.width=`${bounds.width}px`;node.dataset.laneIndex=lane.index;node.dataset.laneCount=lane.count;node.style.height=`${noteHeight}px`;node.style.setProperty('--note-radius',`${Math.min(4,bounds.width*.16,noteHeight/2)}px`);if(noteHeight<3)node.classList.add('tiny');else if(noteHeight<28)node.classList.add('short');node.title=`${noteName(n.pitch)} · ${n.sourceEventCount} 条源记录 · ${n.id}\n${n.startTick}–${n.startTick+n.durationTick} ticks\n${n.sourceHands.length>1?'多手别源记录':n.hand==='left'?'左手':n.hand==='right'?'右手':'手别未定'}`;if(noteHeight>18&&laneWidth>=(k.black?17:16)){
  const label=el('span','note-label',noteName(n.pitch));
  label.style.fontSize=Math.min(13,Math.max(9,Math.floor((laneWidth-1)/(k.black?1.95:1.45))))+'px';
  desk.engrave(label);node.append(label);
}node.append(el('span','attack-mark'));for(let i=1;i<n.sourceSegments.length;i++){const seg=n.sourceSegments[i];const m=measureById.get(seg.measureId);const tie=el('span','tie-mark');tie.style.top=`${(timelineAxis.tickToPosition(n.startTick+n.durationTick)-timelineAxis.tickToPosition(m.startTick+seg.offsetTick))*yScale/TPQ}px`;node.append(tie);}
visibleNoteCache.set(n.id,{node,layoutKey});
}
if(!cached||geometryChanged)setStyle(node,'top',`${top}px`);
setClass(node,'active',activeIds.has(n.id));setClass(node,'past',n.startTick+n.durationTick<=tick);noteEls.push(node);}
guides.paint(y);
bricks?.edges(edgeMask);
reconcileRollChildren($('notes'),visibleNoteNodes,noteEls);visibleNoteNodes=noteEls;
const visibleIds=new Set(noteEls.map(node=>node.dataset.id));
for(const [id,entry] of visibleNoteCache)if(!visibleIds.has(id)){removedMaterials.push(entry.node);visibleNoteCache.delete(id);}
noteMaterials?.updateNotes(changedMaterials,removedMaterials);
const beats=beatIndex.query(visibleMin,visibleMax);
paintLayer('grid',beats,geometryChanged,item=>el('div',`beat-line${item.bar?' barline':''}`),(node,item)=>setStyle(node,'top',`${y(item.startTick)}px`));
paintLayer('ruler',beats,geometryChanged,item=>{
  const label=el('span','ruler-label'+(item.bar?' bar':''),item.bar?item.label.replace(/ 小节 · /,' · '):item.label);
  if(item.bar){label.dataset.ordinal=item.label.split(' ')[0];label.title=item.label}
  return label;
},(node,item)=>setStyle(node,'top',`${y(item.startTick)}px`));
paintLayer('pedalTrack',pedalIndex.query(visibleMin,visibleMax).map((item)=>({...item,id:item.id??'pedal:'+item.startTick})),geometryChanged,()=>el('div','pedal-region'),(node,item)=>{setStyle(node,'top',`${y(item.startTick+item.durationTick)}px`);node.style.height=`${(timelineAxis.tickToPosition(item.startTick+item.durationTick)-timelineAxis.tickToPosition(item.startTick))*yScale/TPQ}px`;});
const byPitch=new Map();for(const n of active){let group=byPitch.get(n.pitch);if(!group)byPitch.set(n.pitch,group=[]);group.push(n);}
const continuousImpact=impactLayer?.isContinuous(),heldImpactKeys=continuousImpact?[]:null;
const crossed=playing&&!playbackState.beatsLeft?strikes.read(Math.min(tick,(playbackState.untilTick??Infinity)-.00001),oldestVisibleStrike):null;
for(const key of $('keyboard').children){
  const pitch=Number(key.dataset.pitch),events=byPitch.get(pitch)??NO_EVENTS;
  let hands=0,latestOnset=-1;
  for(const n of events){hands|=n.hand==='left'?1:n.hand==='right'?2:4;latestOnset=Math.max(latestOnset,n.startTick);}
  const hit=crossed?.[pitch],attack=!!hit;
  const transient=attack&&hit.startTick+hit.durationTick<=tick;
  // A late visual cue must never lengthen the notated hold, move the
  // fingers, or feed back into the sample scheduler.
  setClass(key,'fleeting',transient);
  const hand=(hands&4)?'unknown':hands===2?'right':hands===3?'both':'left';
  const effectHand=transient?(hit.sourceHands.length>1?'both':hit.hand):hand;
  if(attack){
    key.dataset.effectOnset=String(hit.startTick);
    key.dataset.strikeHand=effectHand;key.dataset.strike=key.dataset.strike==='a'?'b':'a';
    if(!continuousImpact&&impactLayer?.isEnabled()){
      const hitKey=keys.get(pitch);
      if(hitKey)impactLayer.strike({width:hitKey.width,x:hitKey.x+hitKey.width/2-left,y:height,hand:effectHand,token:pitch+':'+hit.startTick});
    }
  }
  if(continuousImpact&&!playbackState.beatsLeft&&(events.length||attack)){
    const hitKey=keys.get(pitch),x=hitKey?.center-left;
    if(hitKey&&x+hitKey.width/2>=0&&x-hitKey.width/2<=viewportWidth)
      heldImpactKeys.push({pitch,width:hitKey.width,x,y:height,hand:effectHand,onset:pitch+':'+(hit?.startTick??latestOnset),attack});
  }
  setClass(key,'active',events.length>0);setClass(key,'right',hand==='right');setClass(key,'both',hand==='both');
  setClass(key,'unknown',hand==='unknown');setClass(key,'attack',events.some(n=>n.startTick===tick));
  const ids=events.map(n=>n.id).join(',');if(key.dataset.activeIds!==ids)key.dataset.activeIds=ids;
}
if(continuousImpact)impactLayer.syncFrame({keys:heldImpactKeys,playing:playing&&!playbackState.beatsLeft});
const light=$('sceneLight');
if(playing&&crossed&&!playbackState.beatsLeft){
  // A chord gently brightens the side light. This is visual density, not
  // inferred MIDI dynamics. Never animate the pitch lanes or the strike line.
  const strength=Math.min(4,byPitch.size);
  setAttr(light,'data-level',String(strength));
}else if(!playing)setAttr(light,'data-level','0');
const measure=measureIndex.at(tick)[0]??score.measures.at(-1);const index=measureOrder.get(measure.id);const beat=3840/measure.timeSignature.denominator;const beatPosition=(tick-measure.startTick)/beat+1;const bp=Math.abs(beatPosition-Math.round(beatPosition))<1e-6?String(Math.round(beatPosition)):beatPosition.toFixed(2);setText($('positionLabel'),tick===score.totalTicks?'曲目结束':'第 '+(index+1)+' 小节');
setAttr($('navigationToggle'),'aria-label',$('positionLabel').textContent+'，第 '+Math.floor(beatPosition)+' 拍，打开定位');
const displayTick=Number(tick.toFixed(3));setText($('tickLabel'),`${displayTick} ticks`);if($('measureSelect').value!==measure.id)$('measureSelect').value=measure.id;$('progressSlider').value=tick;$('progressSlider').setAttribute('aria-valuetext',`${$('positionLabel').textContent}，${displayTick} ticks`);setText($('progressPercent'),Math.round(tick/score.totalTicks*100)+'%');overview.position();$('previousButton').disabled=tick===0;$('nextButton').disabled=tick===score.totalTicks;$('endState').hidden=tick!==score.totalTicks;const pitches=[...new Set(active.map(n=>n.pitch))];desk.active(pitches,keys,left,viewportWidth,noteName);setText($('activeLabel'),pitches.length?'当前音：'+pitches.map(noteName).join(' · '):'当前无音符');$('activeLabel').title=active.map(n=>`${noteName(n.pitch)} (${n.id})`).join(' · ');const pedal=pedalIndex.at(tick).length>0;setText($('pedalState'),score.coverage.pedal==='transcribed'?`踏板：${pedal?'踩下':'松开'}`:score.coverage.pedal==='notMarked'?'源谱未标踏板':'踏板未评估');setClass($('pedalState'),'active',pedal);updateOffscreen(active,{left,width:viewportWidth});completeStartup();const elapsed=monotonicNow()-renderStarted;renderMetrics.frames++;renderMetrics.totalMs+=elapsed;renderMetrics.lastMs=elapsed;renderMetrics.maxMs=Math.max(renderMetrics.maxMs,elapsed);updateDiagnostics();}
function updateOffscreen(active=sourceIndex.at(tick),viewport=null){const left=viewport?.left??$('stageScroller').scrollLeft,right=left+(viewport?.width??$('stageScroller').clientWidth);for(const [side,test] of [['Left',x=>x<left],['Right',x=>x>right]]){const count=new Set(active.filter(n=>keys.has(n.pitch)&&test(keys.get(n.pitch).center)).map(n=>n.pitch)).size;$('offscreen'+side).hidden=!count;setText($('offscreen'+side),side==='Left'?`← ${count} 个当前音`:`${count} 个当前音 →`);}}
function showSource(noteId){if(!score)return;const body=$('sourceContent');body.replaceChildren();const add=(heading,text)=>{body.append(el('h3','',heading),el('p','',text));};add('原始来源 · '+(score.source.scope==='excerpt'?'选定片段':'声明范围完整'),score.source.label+'\n'+score.source.description);if(score.music?.composer)add('作曲者 · 文件来源信息',score.music.composer);if(hasSourceTempo()){add('来源速度图 · 恢复原速使用1×','速度单位与证据来自导入文件；保留来源的明确变化，不猜测未量化的渐快/渐慢。');for(const e of score.music.tempoMap)add(`${e.startTick} ticks · ${beatName(e)} = ${tempoNumber(e.beatsPerMinute.numerator/e.beatsPerMinute.denominator)}`,e.evidence.description+`\n来源小节 ${e.evidence.sourceMeasureId}，偏移 ${e.evidence.offsetTick} ticks`);}else add('来源速度','文件未提供，不把手动80 BPM当作原速。');if(score.music?.keyMap?.length)for(const k of score.music.keyMap)add(`${k.startTick} ticks · 调号`,`${k.fifths===0?'无升降号':Math.abs(k.fifths)+(k.fifths>0?'个升号':'个降号')} · ${k.mode==='major'?'大调':k.mode==='minor'?'小调':'调式未提供'}\n${k.evidence.description}`);const selectedIds=noteId?(displayById.get(noteId)?.sourceNoteIds??[noteId]):null;const selected=selectedIds?selectedIds.map(id=>sourceNoteById.get(id)).filter(Boolean).sort((a,b)=>sourceNoteOrder.get(a.id)-sourceNoteOrder.get(b.id)):sourceIndex.at(tick);body.append(el('h3','',noteId?'所选按键的全部源记录 · '+selected.length+' 条':'当前线上的音符'));if(!selected.length)body.append(el('p','','当前无记谱音符。'));for(const n of selected){const node=el('div','source-row');node.append(el('strong','',`${noteName(n.pitch)} · ${n.id}`),el('div','note-detail',`${n.startTick}–${n.startTick+n.durationTick} ticks · ${n.voiceId}`));for(const seg of n.sourceSegments){const m=measureById.get(seg.measureId),s=sourceMeasureById.get(m.sourceMeasureId);node.append(el('div','fine-print',`第 ${s.page} 页 / 原谱 ${s.label} / 第 ${m.occurrence} 次：${seg.locator}`));}body.append(node);}body.append(el('p','fine-print','同一时刻同一音高显示为一次按键，长度取这些源记录的最长记谱时值；本页保留每条源记录。稍后的同键再起音不会合并。踏板、连奏和声音延续不会改变记谱高亮终点。'));openDialog('sourceDialog');}
async function refreshLibrary(){
  const sequence=++librarySequence;
  try{
    const result=await localLibrary.list();
    if(sequence===librarySequence)picker.update(result.entries,result.warning);
  }catch{
    if(sequence===librarySequence)picker.update(bundledCatalog,'本机存储暂不可用，内置曲谱仍可打开。');
  }
}
async function finishChoice(data,sequence,fileName,saveCopy,expectedId){
  const id=await useScore(data,false,sequence,expectedId);if(!id||sequence!==importSequence)return;
  if($('songsDialog').open)closeDialog('songsDialog');
  if(saveCopy||id!==defaultBundledScoreId||sequence>1)picker.record(id);
  $('libraryNotice').hidden=true;
  if(saveCopy){
    $('libraryStatus').textContent='正在将曲谱副本保存到此浏览器…';
    const result=await localLibrary.save({id,data,fileName});
    if(sequence===importSequence){
      const pinned=picker.imported(result.entry);
      notice(pinned?'已导入个人推荐，点爱心可以移出。':'已导入。打开曲库，点爱心可加入个人推荐。');
    }
    if(sequence===importSequence&&!result.saved){$('libraryNoticeText').textContent=result.warning;$('libraryNotice').hidden=false;}
  }
  if(sequence===importSequence)await refreshLibrary();
}
async function chooseScore(data,sequence,fileName,saveCopy){
  if(sequence!==importSequence)return;
  await finishChoice(data,sequence,fileName,saveCopy);
}
async function loadSavedScore(id){
  const sequence=beginSelection(),controller=new AbortController();
  scoreRequest=controller;
  try{
    await ensureSchemas();
    if(sequence!==importSequence)return;
    const record=await localLibrary.load(id,controller);
    if(sequence!==importSequence)return;
    const data=bundledById.has(id)?record.data:parseScore(JSON.stringify(record.data));
    await finishChoice(data,sequence,record.fileName,false,id);
    if(sequence===importSequence&&record.fallback)notice('已使用浏览器中保存的同一份曲谱。');
  }catch(err){
    if(sequence!==importSequence)return;
    if($('songsDialog').open)closeDialog('songsDialog');
    error(err,id);
  }finally{
    if(controller===scoreRequest)scoreRequest=null;
  }
}
async function importFile(file){
  if(!file)return;const sequence=beginSelection();
  try{
    if(!/\.json$/i.test(file.name))throw Error('请选择 JSON 曲谱文件。文件名可含下载编号；内容必须符合 pianoroll 规范，PDF、图片、MIDI 不能在这里转谱。');
    if(file.size>8*1024*1024)throw Error('文件超过 8 MiB。请先拆为清楚标注范围的片段。');
    const data=parseScore(new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(await file.arrayBuffer()));
    await chooseScore(data,sequence,file.name,true);
  }catch(err){if(sequence===importSequence)error(err);}finally{$('fileInput').value='';}
}
$('importButton').onclick=()=>{closeDialog('songsDialog');$('fileInput').click();};$('fileInput').onchange=e=>importFile(e.target.files[0]);$('dismissError').onclick=()=>$('errorBanner').hidden=true;$('sourceButton').onclick=()=>showSource();$('helpButton').onclick=()=>openDialog('helpDialog');document.querySelectorAll('.close-dialog').forEach(button=>button.onclick=()=>closeDialog(button.closest('dialog').id));$('exampleButton').onclick=async()=>{const sequence=beginSelection();try{await ensureSchemas();const text=await Promise.resolve(EMBEDDED_EXAMPLE);await useScore(parseScore(text),true,sequence);if(sequence===importSequence){if($('songsDialog').open)closeDialog('songsDialog');refreshLibrary();}}catch(err){if(sequence===importSequence)error(err);}};$('startButton').onclick=()=>setTick(0);$('previousButton').onclick=()=>setTick(previousOnset(onsets,tick));$('nextButton').onclick=()=>{if(score)setTick(nextOnset(onsets,tick,score.totalTicks));};$('progressSlider').oninput=e=>setTick(Number(e.target.value));$('measureSelect').onchange=e=>{const m=score&&measureById.get(e.target.value);if(m)setTick(m.startTick);};$('yZoom').oninput=e=>setYZoom(Number(e.target.value));$('xZoom').oninput=e=>setXZoom(Number(e.target.value));$('xZoomOut').onclick=()=>setXZoom(xScale-.1);$('xZoomIn').onclick=()=>setXZoom(xScale+.1);$('xZoomReset').onclick=()=>setXZoom(1);$('yZoomOut').onclick=()=>setYZoom(yScale-4);$('yZoomIn').onclick=()=>setYZoom(yScale+4);$('yZoomReset').onclick=()=>setYZoom(68);$('rangeSelect').onchange=e=>{if(framing)framing.pitches=null;rangeMode=e.target.value;layout();$('stageScroller').scrollLeft=0;rememberHorizontalPosition();scheduleSave();};
$('stageScroller').addEventListener('scroll',()=>{
  if(!score)return;
  rememberHorizontalPosition();
  updateOffscreen();
  // Native horizontal scrolling moves the keybed but not the fixed hand canvases.
  // While paused, no audio frame will repaint them at the new offset.
  if(pianoHandLink?.enabled&&player.getState().status!=='playing')scheduleRender();
  scheduleSave();
},{passive:true});
$('roll').addEventListener('wheel',e=>{if(!score||e.ctrlKey)return;if(e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)){return;}e.preventDefault();const factor=e.deltaMode===1?16:e.deltaMode===2?$('roll').clientHeight:1;if(!Number.isFinite(e.deltaY)||Math.abs(e.deltaY*factor)<0.5)return;const target=clamp(Math.round(timelineAxis.positionToTick(timelineAxis.tickToPosition(tick)+e.deltaY*factor*TPQ/yScale)),0,score.totalTicks);if(target!==Math.round(tick))setTick(target);},{passive:false});
rollControl=createRollControl({element:$('roll'),
  getState:()=>({scoreIdentity:fingerprint,totalTicks:score?.totalTicks??0,tick,...timelineAxis,pixelsPerTick:yScale/TPQ}),
  onSeek:value=>setTick(value,{fromRoll:true}),
  onNoteTap:event=>{const note=event.target.closest?.('.note');if(note)lesson.showNote(displayById.get(note.dataset.id));},
  onDragChange:active=>document.body.classList.toggle('dragging',active),window,document,
});
document.addEventListener('keydown',e=>{if(!score||document.querySelector('dialog[open]')||['INPUT','SELECT','TEXTAREA','BUTTON'].includes(e.target.tagName))return;if(e.key==='ArrowRight'){e.preventDefault();setTick(nextOnset(onsets,tick,score.totalTicks));}else if(e.key==='ArrowLeft'){e.preventDefault();setTick(previousOnset(onsets,tick));}else if(e.key==='ArrowDown'){e.preventDefault();setTick(tick+TPQ/4);}else if(e.key==='ArrowUp'){e.preventDefault();setTick(tick-TPQ/4);}else if(e.key==='Home'){e.preventDefault();setTick(0);}else if(e.key==='End'){e.preventDefault();setTick(score.totalTicks);}});
// Saving at the last heard tick is independent of browser back/forward caching.
let parked = false;
function park() {
  if(parked)return;
  parked=true;
  cancelInteractions();
  player.resetAudio('page-hidden');lesson?.persist(true);
  resetPlaybackPaint(); impactLayer?.clear('page-hidden'); saveProgress();
}
function restoreView() {
  if(document.hidden||!parked)return;
  parked=false;
  resetPlaybackPaint();
  resizeLayout();scheduleRender(true);
}
window.addEventListener('pagehide',park);
window.addEventListener('pageshow',restoreView);
document.addEventListener('visibilitychange',()=>document.hidden?park():restoreView());
document.addEventListener('freeze',park);
document.addEventListener('resume',restoreView);
window.addEventListener('resize',resizeLayout);
window.visualViewport?.addEventListener('resize',resizeLayout);
try{if(typeof ResizeObserver==='function')new ResizeObserver(resizeLayout).observe($('stageWrap'));}catch{/* Window resize remains available if observation is restricted. */}
function resizeLayout(){dock?.dock();if(!resizeReady)return;if(framing?.pitches){alignPhrase();return}const scroller=$('stageScroller'),center=geometry?(lastScrollLeft+lastViewportWidth/2)/geometry.width:null;layout();if(center!==null)scroller.scrollLeft=center*geometry.width-scroller.clientWidth/2;rememberHorizontalPosition();scheduleRender();}

picker.update(bundledCatalog);
// Practice links. These links open a form only. It never plays
// audio, seeks or persists a lesson before the user presses Start.
const practiceExample=new URLSearchParams(location.search).get('exercise')==='moon3-42'&&recommendedIds[0];
if(new URLSearchParams(location.search).get('exercise')==='blocks'){
  loadSavedScore(defaultBundledScoreId).then(()=>{
    if(importSequence===1&&fingerprint===defaultBundledScoreId&&!document.querySelector('dialog[open]'))bricks.open();
  });
}else if(practiceExample){
  loadSavedScore(practiceExample).then(()=>{
    if(importSequence===1&&fingerprint===practiceExample&&!document.querySelector('dialog[open]'))lesson.example();
  });
}else loadSavedScore(defaultBundledScoreId);
