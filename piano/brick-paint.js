import {hands,at} from './brick-data.js?v=20261227.3';
import {clamp} from './score.js';

const ink={left:'#67dbce',right:'#ffc078'};
const accent={left:['#79edd2','#90c6ff','#c2afff','#88dbf1','#b7e791'],
              right:['#ffca79','#ef9a8b','#f6e39b','#ffabd5','#ffa467']};
function familyTone(b){
  const table=accent[b.hand];
  return b.count>1?table[parseInt(b.group.slice(2),36)%table.length]:ink[b.hand];
}
function canvas2d(c,w,h){
  const d=Math.min(window.devicePixelRatio||1,2);
  const W=Math.max(1,Math.ceil(w*d)),H=Math.max(1,Math.ceil(h*d));
  if(c.width!==W)c.width=W;if(c.height!==H)c.height=H;
  const ctx=c.getContext('2d');
  ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);
  return ctx;
}
function rect(c,x,y,w,h,r){
  c.beginPath();
  if(c.roundRect)c.roundRect(x,y,w,h,Math.max(0,Math.min(r,h/2,w/2)));
  else c.rect(x,y,w,h);
}
// Pitch increases to the right. The bottom of a tile is its first attack,
// just like the keyboard edge of the large score. No rasterised text.
function tile(c,b,x,y,w,h,mode='normal',small=false){
  if(h<.2||w<=1)return;
  const a=familyTone(b),lit=mode==='active',linked=mode==='linked';
  c.save();
  const gap=Math.min(h*.06,small?1.8:3);
  y+=gap;h-=2*gap;
  rect(c,x+.9,y,w-1.8,h,small?4:7);
  c.fillStyle=lit?a+'36':linked?a+'25':b.notes.length?a+'12':'#b8cae007';c.fill();
  if(!b.notes.length)c.setLineDash([3,4]);
  c.strokeStyle=lit?'#fff2cd':linked?a+'cf':a+(b.notes.length?'52':'28');
  c.lineWidth=lit?1.7:linked?1.3:.8;c.stroke();c.clip();c.setLineDash([]);
  if(b.notes.length){
    const pad=Math.min(w*.11,small?5:14),bottom=y+h-Math.min(3,h*.08);
    const sy=(2*(bottom-y)-h)/(b.end-b.start);
    const span=Math.max(b.high-b.low+2,small?11:15);
    const key=(w-2*pad)/span;
    const center=(b.high+b.low)/2;
    const sx=p=>x+w/2+(p-center)*key;
    c.fillStyle='#bbe2ee13';
    for(let i=-Math.floor(span/4);i<=span/4;i++)c.fillRect(sx(center+i*2),y,.65,h);
    if(h>15)for(let i=1;i<4;i++)c.fillRect(x,y+h*i/4,w,.7);
    const width=clamp(key*.81,small?1.65:2,small?4:11);
    for(const n of b.notes){
      const y1=bottom-(n.start-b.start)*sy,y2=bottom-(Math.min(n.end,b.end)-b.start)*sy;
      const height=Math.max(small?1:1.8,y1-y2-Math.min((y1-y2)*.18,2));
      const px=sx(n.pitch)-width/2;
      c.fillStyle=n.unknown?'#cbb4f2':a;
      if(!small&&width>4&&height>3){rect(c,px,y1-height,width,height,2.2);c.fill()}
      else c.fillRect(px,y1-height,width,height);
    }
    if(b.count>1){
      c.fillStyle=a;
      const side=b.hand==='left'?x+2:x+w-(small?3.5:4.5);
      for(const factor of [-1,1])c.fillRect(side,y+h*.5+factor*Math.min(h*.11,5)-Math.min(h*.07,3),small?1.6:2.6,Math.min(h*.14,6));
    }
  }
  c.restore();
}
export function preview(canvas,b,width=52,height=width){
  tile(canvas2d(canvas,width,height),b,0,0,width,height,'normal',true);
}
const hereIcon='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/></svg>';
const expandIcon='<svg viewBox="0 0 24 24"><path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/></svg>';
export function rail(hand,choose){
  const name=hand==='left'?'左手':'右手';
  const root=document.createElement('aside');
  root.className='bkRail '+hand;
  root.setAttribute('aria-label',name+'积木缩略谱');
  root.innerHTML='<button class="bkExpand" aria-haspopup="dialog" aria-controls="brickDialog"></button><div class="bkScroll" tabindex="0" role="group"><div><canvas aria-hidden="true"></canvas></div></div>';
  const btn=root.firstChild,view=root.lastChild,track=view.firstChild,canvas=track.firstChild;
  let title=name+'积木教程';
  view.setAttribute('aria-label',title+'，滚动浏览，回车放大');
  document.getElementById('stageWrap').append(root);
  let list=[],current=-1,tick=0,step=0,w=0,h=0,lock=false,aim=0,frame=0,drag;
  function manual(value){
    if(lock===value&&btn.innerHTML)return;
    lock=value;
    btn.innerHTML=lock?hereIcon:expandIcon;
    btn.title=lock?'回到当前积木':title+' · 放大';
    btn.setAttribute('aria-label',btn.title);
  }
  function center(index){
    return clamp((list.length-index-.5)*step-h*.64,0,Math.max(0,list.length*step-h));
  }
  function render(){
    frame=0;
    if(!list.length||!h||!w)return;
    const offset=view.scrollTop,ctx=canvas2d(canvas,w,h);
    const first=Math.max(0,Math.floor(offset/step)),last=Math.min(list.length,Math.ceil((offset+h)/step));
    for(let j=first;j<last;j++){
      const b=list[list.length-1-j],y=j*step-offset;
      tile(ctx,b,2,y,w-4,step,b.index===current?'active':b.group===list[current]?.group?'linked':'normal',true);
      if(b.index===current){
        const y0=y+step-3-clamp((tick-b.start)/(b.end-b.start),0,1)*(step-6);
        ctx.fillStyle='#fff4c7';ctx.fillRect(2,y0,w-4,1.45);
      }
    }
  }
  function draw(){if(!frame)frame=requestAnimationFrame(render)}
  function follow(){
    manual(false);
    aim=center(current);view.scrollTop=aim;draw();
  }
  function layout(){
    w=view.clientWidth;h=view.clientHeight;
    step=Math.max(28,Math.min(w,Math.floor(h/3)));
    track.style.height=Math.max(h,list.length*step)+'px';
    canvas.style.height=h+'px';canvas.style.width=w+'px';
    follow();
  }
  function position(t,playing,force=false){
    if(!list.length)return;
    const index=at(list,t),b=list[index],moved=index!==current;
    if(!force&&!moved&&Math.abs(t-tick)*step/(b.end-b.start)<.5)return;
    tick=t;current=index;
    if(!lock&&(moved||force))follow();
    else draw();
  }
  function bind(items,t){
    list=items;current=list.length?at(list,t):-1;tick=t;
    root.hidden=!list.some(b=>b.notes.length);
    const unknown=hand==='right'&&list.some(b=>b.notes.some(n=>n.unknown));
    title=unknown?(list.some(b=>b.notes.some(n=>!n.unknown))?'右手及未分手积木教程':'未分手积木教程'):name+'积木教程';
    root.setAttribute('aria-label',title+'缩略谱');
    view.setAttribute('aria-label',title+'，滚动浏览，回车放大');
    btn.innerHTML='';
    root.style.setProperty('--bk-length',list.length);

    layout();
  }
  btn.onclick=()=>{if(lock)follow();else if(list[current])choose(list[current])};
  view.onscroll=()=>{if(Math.abs(view.scrollTop-aim)>1.5)manual(true);draw()};
  view.onkeydown=e=>{
    if(e.key==='Enter'||e.key===' '){
      e.preventDefault();e.stopPropagation();
      const j=lock?clamp(Math.floor((view.scrollTop+h/2)/step),0,list.length-1):list.length-current-1;
      choose(list[list.length-1-j]);
    }else if(e.key==='Escape')follow();
    else e.stopPropagation();
  };
  view.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    drag={y:e.clientY,top:view.scrollTop,id:e.pointerId,moved:false};
    view.setPointerCapture(e.pointerId);
  };
  view.onpointermove=e=>{
    if(drag?.id!==e.pointerId)return;
    if(Math.abs(e.clientY-drag.y)>5)drag.moved=true;
    if(drag.moved&&e.pointerType!=='touch')view.scrollTop=drag.top-(e.clientY-drag.y);
  };
  view.onpointercancel=view.onlostpointercapture=()=>{drag=null};
  view.onpointerup=e=>{
    if(drag?.id!==e.pointerId)return;
    const tap=!drag.moved&&Math.abs(view.scrollTop-drag.top)<4;
    drag=null;
    if(tap){
      const j=Math.floor((view.scrollTop+e.clientY-view.getBoundingClientRect().top)/step);
      choose(list[list.length-1-j]||list[current]);
    }
  };
  if(window.ResizeObserver)new ResizeObserver(layout).observe(view);
  else window.addEventListener('resize',layout);
  return {bind,position,follow,
    inset:()=>root.offsetWidth?root.offsetWidth+Math.max(3,Math.min(12,innerWidth*.0065))+2:0,
    edge:active=>root.classList.toggle('bkEdge',active)
  };
}

export function paintBoard(canvas,w,h,offset,k,data,tracks,selected,tick,draft){
  const ctx=canvas2d(canvas,w,h),base=Math.max(data.end*k,h)-offset;
  const y=t=>base-t*k;
  const min=(base-h)/k,max=base/k;
  const col=w/2;
  for(const side of hands){
    const list=tracks[side],x=side==='left'?0:col;
    for(let i=at(list,min);i<list.length&&list[i].start<max;i++){
      const b=list[i];
      tile(ctx,b,x+5,y(b.end),col-10,(b.end-b.start)*k,
        b===selected?'active':b.group===selected.group?'linked':'normal');
    }
  }
  ctx.fillStyle='#fff2cb91';
  for(let t=Math.max(0,Math.ceil(min/data.ppq)*data.ppq);t<=Math.min(data.end,max);t+=data.ppq)
    ctx.fillRect(col-2,y(t),4,1);
  ctx.fillStyle='#ffe6ac';ctx.fillRect(0,y(tick)-.7,w,1.4);
  if(draft){
    const x=draft.hand==='left'?4:col+4,a=y(draft.end),b=y(draft.start);
    ctx.fillStyle='#f8db8d24';ctx.fillRect(x,a,col-8,b-a);
    ctx.fillStyle='#ffebb7';
    for(const edge of [a,b]){
      ctx.fillRect(x,edge-1,col-8,2);
      for(const side of [x+5,x+col-13]){
        ctx.beginPath();ctx.arc(side,edge,4.5,0,Math.PI*2);ctx.fill();
      }
    }
    ctx.setLineDash([5,4]);ctx.strokeStyle='#ffebb7';ctx.lineWidth=2;
    ctx.strokeRect(x,a,col-8,b-a);
  }
}
export function paintOverview(canvas,data,tracks,selected,tick){
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(!w||!h)return;
  const ctx=canvas2d(canvas,w,h),k=h/data.end;
  for(const hand of hands){
    const x=hand==='left'?0:w/2;
    for(const b of tracks[hand]){
      const y=h-b.end*k;
      if(b.group===selected.group){
        ctx.fillStyle=b===selected?'#f3ca8466':'#d9cb903a';
        ctx.fillRect(x,y,w/2,Math.max(1,(b.end-b.start)*k));
      }
      ctx.fillStyle=ink[hand]+'b0';
      for(const n of b.notes){
        const dx=(n.pitch-data.low+1)/(data.high-data.low+2)*(w/2-4);
        ctx.fillRect(x+1+dx,h-n.end*k,1.6,Math.max(.8,(n.end-n.start)*k));
      }
    }
  }
  ctx.fillStyle='#fff4cf';ctx.fillRect(0,clamp(h-tick*k,0,h-2),w,2);
}

// Overlay both parts on one pitch axis, with the same keyboard spacing as
// the roll. This shows the opposing rhythm even before choosing both hands.
export function paintDuet(canvas,data,b){
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(!w||!h)return;
  const ctx=canvas2d(canvas,w,h);
  let lo=127,hi=0;
  const stack=[];
  for(const hand of hands)for(const n of data.notes[hand]){
    if(n.end<=b.start||n.start>=b.end)continue;
    lo=Math.min(lo,n.pitch);hi=Math.max(hi,n.pitch);
    stack.push({hand,n});
  }
  if(!stack.length)return;
  const unit=(w-12)/Math.max(15,hi-lo+2);
  const x=p=>w/2+(p-(hi+lo)*.5)*unit;
  const y=t=>h-6-(t-b.start)/(b.end-b.start)*(h-12);
  ctx.fillStyle='#c4e5fa0e';
  for(let i=lo-8;i<hi+9;i++){
    if([1,3,6,8,10].includes((i+12)%12))ctx.fillRect(x(i)-unit*.5,0,unit,h);
  }
  ctx.fillStyle='#c4e5fa20';
  for(let t=b.start;t<b.end;t+=Math.max(1,Math.ceil((b.end-b.start)/(data.ppq*24)))*data.ppq)
    ctx.fillRect(0,y(t),w,.7);
  for(const {n,hand} of stack){
    const a=y(Math.max(n.start,b.start)),z=y(Math.min(n.end,b.end));
    const key=Math.min(unit*.8,11);
    ctx.fillStyle=n.unknown?'#d5c0ff':ink[hand];
    rect(ctx,x(n.pitch)-key/2,z,key,Math.max(1.5,a-z-1.5),2);ctx.fill();
  }
}
