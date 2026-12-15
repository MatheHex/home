// Separate pointer owners allow either thumb to land first.
window.EmberHands=function({pads,hit,allowed,onAim,onHit,onRepeat,onEnd}){
 let aiming=null,hammer=null,timer=null;
 function release(e){
  if(aiming?.id===e.pointerId)aiming=null;
  if(hammer===e.pointerId){
   hammer=null;clearTimeout(timer);hit.classList.remove('pressed');onEnd()
  }
 }
 const bind=pad=>{
  pad.onpointerdown=e=>{
   if(e.button!==0||!allowed())return;
   if(pad===hit){
    if(hammer!==null)return;
    hammer=e.pointerId;hit.classList.add('pressed');
    onHit();timer=setTimeout(()=>{if(hammer===e.pointerId&&allowed())onRepeat()},330)
   }else{
    if(aiming)return;
    aiming={id:e.pointerId,pad};onAim(pad,e)
   }
   e.preventDefault();pad.setPointerCapture(e.pointerId)
  };
  pad.onpointermove=e=>{if(aiming?.id===e.pointerId&&pad===aiming.pad&&allowed())onAim(pad,e)};
  pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=release;
  pad.oncontextmenu=e=>e.preventDefault()
 };
 [...pads,hit].forEach(bind);
 hit.onclick=e=>{if(e.detail===0&&allowed())onHit()};
 return ()=>{aiming=null;if(hammer!==null)release({pointerId:hammer})}
}
