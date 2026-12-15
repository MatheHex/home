'use strict';
const takes=[
  {
    "duration": 23.0,
    "cues": [
      [
        0.12,
        3.65,
        "这局我开两倍速，目标是保住传说。"
      ],
      [
        3.8,
        6.21,
        "我从左到右，点亮五枚印记。"
      ],
      [
        6.25,
        8.77,
        "只翻一次，沿原路回来配成五对。"
      ],
      [
        8.81,
        11.73,
        "对折占四成，五组我一组都不省。"
      ],
      [
        11.84,
        14.48,
        "青圈快贴上白圈时，我就点。"
      ],
      [
        14.55,
        16.97,
        "三拍不重试，省下等待时间。"
      ],
      [
        17.15,
        19.92,
        "节奏平均九十六，总分九十九。"
      ],
      [
        20.0,
        22.9,
        "拿到传说，离神话还差一分。"
      ]
    ],
    "score": 99,
    "time": 13.2,
    "markScore": 100,
    "foldScore": 100,
    "beatScore": 96,
    "sections": [
      3.8,
      8.8,
      11.8,
      17
    ],
    "poster": "v13-speed.jpg",
    "src": "v13-speed.mp4"
  },
  {
    "duration": 49.0,
    "cues": [
      [
        0.12,
        3.9,
        "这局我要三项全满，再拿齐三十颗星火。"
      ],
      [
        4.0,
        7.22,
        "我调到半速，先看两端的星火奖励。"
      ],
      [
        7.3,
        10.38,
        "星火单独计算，不影响最终评级。"
      ],
      [
        10.42,
        14.46,
        "两端的奖励先消失，我把中间留到最后。"
      ],
      [
        14.51,
        17.91,
        "翻面后，同一枚印记两面都亮才算一对。"
      ],
      [
        17.94,
        20.34,
        "五对集齐，先拿三十分。"
      ],
      [
        20.41,
        23.04,
        "对折看覆盖率，也看对齐度。"
      ],
      [
        23.09,
        25.75,
        "这里差一格，我往右移到百分之四十。"
      ],
      [
        25.8,
        29.34,
        "纹样变白再确认，每组能拿八分。"
      ],
      [
        29.42,
        32.21,
        "五组全齐，已经锁定七十分。"
      ],
      [
        32.33,
        35.68,
        "每拍先启动，等青圈和白圈重合再点。"
      ],
      [
        35.76,
        38.77,
        "第二拍收得更快，不能照搬上一拍。"
      ],
      [
        38.85,
        42.41,
        "最后一拍只等了一点一一秒。三拍全满。"
      ],
      [
        42.7,
        45.55,
        "一百分，神话。星火也全拿到了。"
      ],
      [
        45.63,
        48.86,
        "多用约二十五秒，奖励从一万涨到五万。"
      ]
    ],
    "score": 100,
    "time": 38.6,
    "markScore": 100,
    "foldScore": 100,
    "beatScore": 100,
    "sections": [
      4.0,
      20.4,
      32.3,
      42.6
    ],
    "poster": "v13-mastery.jpg",
    "src": "v13-mastery.mp4"
  }
];
const $=id=>document.getElementById(id);
const film=$('film'),box=$('player'),seek=$('seek'),tabs=[...document.querySelectorAll('.take')];
const positions=[0,0];
const chapters=Array.from(document.querySelectorAll('#chapters button:not(#rate)'));
chapters.forEach((b,i)=>{b.onclick=()=>jump(takes[current].sections[i]);});
$('rate').onclick=()=>{film.playbackRate=film.playbackRate===1 ? .5 : 1;$('rate').textContent=film.playbackRate===1?'1× 播放':'0.5× 回看'};
let current=-1,wanted=true,voice=null,synthesis=null,fault=false;
let active=null,spoken=-1,ready=false,loading=false,timer=0;
try{synthesis=window.speechSynthesis||null}catch(_){}
const rank=v=>{
 if(v.localService!==true)return 100;
 const lang=(v.lang||'').replace(/_/g,'-').toLowerCase();
 if(!/^(zh|cmn)(-|$)/.test(lang)||/(^|-)(hk|mo|yue)(-|$)/.test(lang)||/粤|粵|cantonese/i.test(v.name))return 100;
 if(lang.includes('cn')||lang.includes('hans'))return 0;
 if(lang.startsWith('cmn')||lang==='zh'||lang.includes('sg'))return 1;
 return /hant|tw/.test(lang)?2:100
};
function showVoice(){
 const enabled=!!(voice&&wanted&&!fault);
 $('voice').setAttribute('aria-pressed',String(enabled));
 $('note').textContent=fault?'本机朗读未能启动。可点按旁白重试，字幕和游戏声会照常播放。':
 !voice?'未检测到本地普通话语音。可直接看中文字幕、听游戏声，或点按旁白重新检测。':
 !wanted?'旁白已关闭，保留中文字幕和游戏声。':'旁白由设备本地合成。点关卡名可跳转，片头片尾不计入用时。'
}
function getVoice(){
 if(!synthesis||!window.SpeechSynthesisUtterance){showVoice();return}
 try{
  const list=synthesis.getVoices().filter(v=>rank(v)<100);
  voice=list.sort((a,b)=>rank(a)-rank(b))[0]||null
 }catch(_){voice=null}
 showVoice()
}
function volume(low){
 try{film.volume=low ? .34 : 1}catch(_){}
}
function stop(reset=true){
 const had=active!==null;
 active=null;
 if(had){try{synthesis.cancel()}catch(_){}}
 if(reset)spoken=-1;
 volume(false)
}
function speak(t){
 if(!voice||!wanted||fault||current<0||film.paused||film.ended||film.seeking||loading)return;
 const cues=takes[current].cues;
 const i=cues.findIndex(c=>t>=c[0]-.025&&t<c[1]);
 if(i<0){
  if(active&&t>active.end+.16)stop(false);
  spoken=-1;return
 }
 if(i===spoken)return;
 stop(false);spoken=i;
 const [start,end,words]=cues[i];
 let line=words,available=end-t;
 if(available<.55)return;
 // On seek or resume, start with a whole clause, never a fragment of a word.
 if(t-start>.65){
  const parts=words.match(/[^，。！？、；]+[，。！？、；]*/g)||[words];
  let used=0;
  while(parts.length>1&&used+parts[0].length*.7<words.length*(t-start)/(end-start))used+=parts.shift().length;
  line=parts.join('');
  if(line.length>available*8&&available<(end-start)*.45)return
 }
 try{
  const utter=new SpeechSynthesisUtterance(line);
  utter.voice=voice;utter.lang=voice.lang;utter.volume=1;
  if(!utter.voice||utter.voice.localService!==true)throw Error('local voice only');
  const syllables=line.replace(/[\s，。！？、；“”·]/g,'').length;
  utter.rate=Math.max(.95,Math.min(1.65,syllables/(4.3*Math.max(.5,available-.08))*film.playbackRate));
  active={utter,end};
  utter.onend=()=>{if(active?.utter===utter){active=null;volume(false)}};
  utter.onerror=()=>{if(active?.utter===utter){active=null;fault=true;volume(false);showVoice()}};
  volume(true);synthesis.speak(utter)
 }catch(_){fault=true;stop();showVoice()}
}
function clock(t){
 const n=Math.max(0,Math.floor(t+.001));
 return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')
}
function duration(){return ready&&Number.isFinite(film.duration)&&film.duration>0?film.duration:takes[current].duration}
function draw(){
 if(current<0)return;
 const end=duration(),t=ready?film.currentTime:positions[current];
 const seg=takes[current].sections;
 chapters.forEach((b,i)=>b.setAttribute('aria-current',String(t>=seg[i]&&t<(seg[i+1]??Infinity))));
 seek.max=end;seek.value=t;seek.style.setProperty('--fill',Math.min(100,t*100/end)+'%');
 $('now').textContent=clock(t);$('total').textContent=clock(end);
 seek.setAttribute('aria-valuetext',clock(t)+' / '+clock(end))
}
function state(){
 const running=!film.paused&&!film.ended;
 $('playIcon').setAttribute('d',running?'M4 3h4v14H4zM12 3h4v14h-4z':'M4 2 18 10 4 18Z');
 $('label').textContent=running?'暂停':film.ended?'重播':'播放';
 clearInterval(timer);timer=0;
 if(running)timer=setInterval(()=>{draw();speak(film.currentTime)},85);
 else stop();
 draw()
}
function load(i){
 if(current===i)return;
 if(current>=0&&ready)positions[current]=film.ended?0:film.currentTime;
 if(current>=0){film.pause();stop()}
 ready=false;loading=true;
 current=i;document.body.dataset.take=i;film.poster=takes[i].poster;$('rate').textContent='1× 播放';film.playbackRate=1;
 tabs.forEach((tab,k)=>tab.setAttribute('aria-pressed',String(k===i)));
 $('fail').hidden=true;
 film.setAttribute('aria-label',tabs[i].querySelector('strong').textContent+'录像');
 if(film.getAttribute('src')!==takes[i].src){
  film.src=takes[i].src;
  film.load()
 }else{
  ready=film.readyState>=1;
  loading=film.readyState<2;
  $('fail').hidden=!film.error
 }
 state()
}
function jump(to){
 const t=Math.max(0,Math.min(to,duration()));
 stop();positions[current]=t;
 if(ready)film.currentTime=t;
 else if(film.preload==='metadata')film.preload='auto';
 draw()
}
function toggle(){
 if(!film.paused&&!film.ended){film.pause();return}
 if(film.error){film.load();loading=true;ready=false}
 if(film.ended)jump(0);
 if(!voice)getVoice();
 $('fail').hidden=true;
 const promise=film.play();
 if(promise)promise.catch(e=>{if(e.name!=='AbortError')$('fail').hidden=false});
 if(film.readyState>=2){loading=false;speak(film.currentTime)}
}
film.addEventListener('error',()=>{if(film.error){$('fail').hidden=false;stop()}});
film.addEventListener('loadedmetadata',()=>{
 ready=true;if(positions[current]>0)film.currentTime=Math.min(positions[current],duration());
 draw()
});
film.addEventListener('play',state);
film.addEventListener('playing',()=>{loading=false;state();speak(film.currentTime)});
film.addEventListener('waiting',()=>{loading=true;stop()});
film.addEventListener('timeupdate',draw);
film.addEventListener('seeking',()=>stop());
film.addEventListener('seeked',()=>{loading=false;draw();speak(film.currentTime)});
film.addEventListener('ratechange',()=>{stop();speak(film.currentTime)});
film.addEventListener('pause',state);film.addEventListener('ended',state);
film.onclick=toggle;$('play').onclick=toggle;
$('back').onclick=()=>jump(film.currentTime-5);
$('next').onclick=()=>jump(film.currentTime+5);
seek.oninput=()=>jump(+seek.value);
$('sound').onclick=()=>{film.muted=!film.muted;$('sound').setAttribute('aria-pressed',String(!film.muted))};
$('voice').onclick=()=>{
 if(!voice||fault){wanted=true;fault=false;getVoice()}else wanted=!wanted;
 stop();showVoice();if(wanted)speak(film.currentTime)
};
tabs.forEach((tab,i)=>tab.onclick=()=>{
 const keepPlaying=!film.paused&&!film.ended;
 if(current===i)return;
 load(i);
 if(keepPlaying)toggle()
});
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing||e.target===film&&film.webkitDisplayingFullscreen)return;
 if(e.code==='Space'){
  if(e.target.matches('button')&&e.target!==$('play')&&lastWasTab)return;
  e.preventDefault();if(!e.repeat)toggle()
 }else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault();jump(film.currentTime+(e.key==='ArrowRight'?5:-5))
 }else if(e.key==='1'||e.key==='2'){
  e.preventDefault();load(+e.key-1)
 }else if(e.key==='Tab')lastWasTab=true
});
let lastWasTab=false;
document.addEventListener('pointerdown',()=>{lastWasTab=false},true);
$('full').onclick=async()=>{
 try{
  if(document.fullscreenElement)return await document.exitFullscreen();
  if(document.webkitFullscreenElement)return document.webkitExitFullscreen();
  if(box.requestFullscreen)return await box.requestFullscreen();
  if(box.webkitRequestFullscreen)return box.webkitRequestFullscreen();
  if(film.webkitEnterFullscreen)film.webkitEnterFullscreen()
 }catch(_){try{film.webkitEnterFullscreen()}catch(err){$('full').hidden=true}}
};
$('full').hidden=!(box.requestFullscreen||box.webkitRequestFullscreen||film.webkitEnterFullscreen);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!film.webkitDisplayingFullscreen)film.pause()});
window.addEventListener('pagehide',()=>{film.pause();stop()});
if(synthesis?.addEventListener)synthesis.addEventListener('voiceschanged',getVoice);
getVoice();load(0);
// Leave native controls and direct links in place until the player is ready.
document.querySelectorAll('.choices,.controls,#settings,.shortcut').forEach(el=>el.hidden=false);
film.controls=false
