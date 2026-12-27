import './brick-patterns.js?v=20261227.3';

export const hands=['left','right'];
export const empty=()=>({left:{boxes:[],cuts:[]},right:{boxes:[],cuts:[]}});
export function validateEdits(raw,end){
  const out=empty();
  const valid=t=>Number.isSafeInteger(t)&&t>=0&&t<=end;
  const invalid=()=>{throw Error('积木分界无效，已保留当前练习。')};
  for(const h of hands){
    const side=raw?.[h];
    if(!Array.isArray(side?.boxes)||!Array.isArray(side?.cuts)||side.boxes.length+side.cuts.length>4096)invalid();
    for(const t of side.cuts){
      if(!valid(t)||!t||t===end)invalid();
      out[h].cuts.push(t);
    }
    for(const b of side.boxes){
      if(!valid(b?.start)||!valid(b?.end)||b.start>=b.end)invalid();
      out[h].boxes.push({start:b.start,end:b.end});
    }
  }
  return out;
}
export function at(list,t){
  let lo=0,hi=list.length;
  while(lo<hi){const m=(lo+hi)>>1;if(list[m].start<=t)lo=m+1;else hi=m}
  return Math.max(0,lo-1);
}
export function nearest(points,t){
  let lo=0,hi=points.length;
  while(lo<hi){const m=(lo+hi)>>1;if(points[m]<t)lo=m+1;else hi=m}
  if(!lo)return points[0];
  if(lo===points.length)return points[lo-1];
  return points[lo]-t<t-points[lo-1]?points[lo]:points[lo-1];
}
export function source(score){
  const end=score.totalTicks,ppq=score.ticksPerQuarter||960;
  const bars=score.measures.map(m=>m.startTick);
  const beat=score.measures.map(m=>ppq*4/m.timeSignature.denominator);
  const notes={left:[],right:[]};
  let unknown=0,low=128,high=0;
  // Keep unassigned voices in a neutral colour. Never guess a practice hand.
  for(const n of score.notes){
    const point={start:n.startTick,end:n.startTick+n.durationTick,pitch:n.pitch};
    if(hands.includes(n.hand))notes[n.hand].push(point);
    else {unknown++;point.unknown=true;notes.right.push(point)}
    low=Math.min(low,n.pitch);high=Math.max(high,n.pitch);
  }
  const grid={};
  for(const h of hands){
    grid[h]=[...new Set([...bars,...notes[h].map(n=>n.start),end])].sort((a,b)=>a-b);
  }
  return {end,bars,beat,ppq,notes,grid,low,high,unknown};
}
export function analyze(data,edits){
  const tracks={};
  for(const h of hands){
    const {end,bars,ppq}=data;
    const list=globalThis.BrickPatterns.analyze({end,bars,ppq,notes:data.notes[h],hand:h[0].toUpperCase(),...edits[h]});
    const groups=new Map();
    for(const [index,b] of list.entries()){
      if(!groups.has(b.group))groups.set(b.group,[]);
      b.index=index;b.hand=h;b.family=groups.get(b.group);b.family.push(b);
      b.low=128;b.high=0;
      for(const n of b.notes){b.low=Math.min(b.low,n.pitch);b.high=Math.max(b.high,n.pitch)}
      b.origins=[...new Set(b.notes.map(n=>n.start))];
    }
    tracks[h]=list;
  }
  return tracks;
}
// Keep manual spans independent across hands. A fresh selection overrides
// only intersecting spans. Preserve both tails when cutting a previous span.
export function lock(edits,h,start,end){
  const side=edits[h];
  side.cuts=side.cuts.filter(t=>t<=start||t>=end);
  side.boxes=side.boxes.flatMap(b=>{
    if(b.end<=start||b.start>=end)return [b];
    const tails=[];
    if(b.start<start)tails.push({start:b.start,end:start});
    if(end<b.end)tails.push({start:end,end:b.end});
    return tails;
  });
  side.boxes.push({start,end});
}
