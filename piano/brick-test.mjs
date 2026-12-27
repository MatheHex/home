import assert from 'node:assert/strict';
import {performance} from 'node:perf_hooks';
import {source,analyze as tracks,lock,empty,validateEdits,at} from './brick-data.js';
import {practiceRecord} from './practice-backup.js';
const {analyze} = globalThis.BrickPatterns;
const ppq = 480, bar = 4*ppq;
const make = (t,p,d=.75) => ({start:t*ppq,pitch:p,end:(t+d)*ppq});
const line = (offset,pitches,step=1,transpose=0) =>
  pitches.flatMap((keys,i) => [keys].flat().map(p => make(offset+i*step,p+transpose,step*.75)));
const tally = stages => stages.map(s => [s.start/ppq,s.end/ppq,s.shift,s.count,s.ordinal]);
const boxes = (...pairs) => pairs.map(([a,b]) => ({start:a*ppq,end:b*ppq}));
function run(items,beats,overrides={}) {
  const notes = items.flat(), snapshot = notes.slice();
  const bars = Array.from({length:Math.ceil(beats/4)},(_,i)=>i*bar);
  const result = analyze({notes,bars,end:beats*ppq,ppq,hand:'L',...overrides});
  assert.deepEqual(notes,snapshot);
  let tick = 0;
  const original = new Set(notes);
  const groups = new Map();
  for (const s of result) {
    assert.equal(s.start,tick);
    assert.ok(s.end > s.start);
    for (const note of s.notes) {
      assert.ok(original.delete(note));
      assert.ok(note.start>=s.start && note.start<s.end);
    }
    const g = groups.get(s.group)||[];
    g.push(s);
    assert.equal(s.ordinal,g.length);
    assert.equal(s.shift,(s.notes[0]?.pitch||0)-(g[0].notes[0]?.pitch||0));
    groups.set(s.group,g);
    tick=s.end;
  }
  assert.equal(tick,beats*ppq);
  assert.equal(original.size,0);
  for (const g of groups.values()) for (const s of g) assert.equal(g.length,s.count);
  for (const c of overrides.cuts||[]) if(c>0 && c<tick) assert.ok(result.some(s=>s.start===c));
  return result;
}

assert.deepEqual(analyze({end:0}),[]);
assert.deepEqual(tally(run([],10)), [[0,4,0,1,1],[4,8,0,1,1],[8,10,0,1,1]]);
const a = [64,68,72,67], b = [[62,67],58,[65,70],71];
const ab = (start,transpose=0) => [...line(start,a,1,transpose),...line(start+4,b,1,transpose)];
assert.deepEqual(tally(run([...ab(0),...ab(8,2)].reverse(),16)),[[0,8,0,2,1],[8,16,2,2,2]]);
assert.deepEqual(tally(run([ab(0),ab(8,-2),ab(16),ab(24,5)],32)),
  [[0,8,0,4,1],[8,16,-2,4,2],[16,24,0,4,3],[24,32,5,4,4]]);
assert.deepEqual(tally(run([line(0,a),line(4,a),line(8,a,1,-5)],12)),
  [[0,4,0,3,1],[4,8,0,3,2],[8,12,-5,3,3]]);
assert.deepEqual(tally(run([line(0,a),line(8,a,1,3)],12)),
  [[0,4,0,2,1],[4,8,0,1,1],[8,12,3,2,2]]);
const short = [...line(0,a,.5),...line(2,a,.5,3)];
assert.deepEqual(tally(run(short,4)), [[0,2,0,2,1],[2,4,3,2,2]]);
assert.equal(run(line(0,[48,50,52,54,56,58,60,62],.5),4).length,1);
assert.deepEqual(tally(run([0,1,2,3].map(t=>line(t,[62,58],.5)),4)),
  [[0,1,0,4,1],[1,2,0,4,2],[2,3,0,4,3],[3,4,0,4,4]]);
const custom = [make(0,44,4),line(1,a,.5),line(5.5,a,.5,-5),line(9,a,.5),make(11.25,44)];
const boxed = run(custom,12,{boxes:boxes([5.5,7.5])});
assert.deepEqual(tally(boxed.filter(s=>s.count===3)), [[1,3,0,3,1],[5.5,7.5,-5,3,2],[9,11,0,3,3]]);
assert.equal(boxed[0].notes[0].end,4*ppq);
const divided = run(custom,12,{boxes:boxes([1,3]),cuts:[6*ppq,6*ppq]});
assert.ok(divided.some(s=>s.start===ppq && s.end===3*ppq));
assert.ok(!divided.some(s=>s.start===5.5*ppq && s.end===7.5*ppq));
const crossed = run([...ab(0),...ab(8)],16,{cuts:[bar,3*bar]});
assert.equal(crossed.length,4);
assert.deepEqual(tally(run([ab(0),ab(8)],16,{boxes:boxes([0,8]),cuts:[bar]})),
  [[0,4,0,2,1],[4,8,0,2,1],[8,12,0,2,2],[12,16,0,2,2]]);
const overwritten = run(short,4,{boxes:boxes([0,2],[1,4])});
assert.ok(overwritten.some(s=>s.start===ppq && s.end===4*ppq));
assert.equal(run(short,4,{boxes:boxes([0,4])}).length,1);
const silentBox = run([],8,{boxes:boxes([2,6])});
assert.deepEqual(tally(silentBox),[[0,2,0,1,1],[2,6,0,1,1],[6,8,0,1,1]]);
const rests = [line(.5,[60,67],.5),line(4.5,[61,68],.5)];
assert.deepEqual(tally(run(rests,8,{boxes:boxes([0,2])})).filter(x=>x[3]>1),
  [[0,2,0,2,1],[4,6,1,2,2]]);
assert.deepEqual(tally(run([make(1,45),make(5,47)],8,{boxes:boxes([.5,1.5])})).filter(x=>x[3]>1),
  [[.5,1.5,0,2,1],[4.5,5.5,2,2,2]]);
const different = [...line(0,a),...line(4,a,1,3)];
different[6].end -= ppq/3;
assert.ok(run(different,8).every(s=>s.count===1));
const explicit = run([ab(0),ab(8,1)],16,{boxes:boxes([0,8])});
assert.notEqual(explicit[0].group,run([ab(0),ab(8,1)],16,{hand:'R'})[0].group);
assert.equal(explicit[0].group,run([ab(0,5),ab(8)],16)[0].group);

let seed = 5517;
const random = n => (seed = (Math.imul(seed,1664525)+1013904223) >>> 0) % n;
for (let trial=0; trial<400; trial++) {
  const beats=1+random(256);
  const notes=Array.from({length:random(3*beats)},()=>make(random(beats*4)/4,41+random(52),.25+random(8)/4));
  const cuts=Array.from({length:random(9)},()=>random(beats*2)*ppq/2);
  const selections=Array.from({length:random(6)},()=>boxes([random(beats*2)/2,random(beats*2)/2])[0]);
  run(notes,beats,{cuts,boxes:selections});
}
const large = Array.from({length:24000},(_,i)=>make(i*.5,a[i%4]+(i%21),.375));
const largeBars=Array.from({length:3000},(_,i)=>i*bar);
const time=performance.now();
const test=analyze({notes:large,bars:largeBars,end:3000*bar,ppq,hand:'R'});
assert.equal(test.reduce((n,s)=>n+s.notes.length,0),large.length);
console.log('Pattern tests passed, including 400 seeded partitions. 24k notes:',Math.round(performance.now()-time),'ms');

// Integration: a two-bar right hand against a one-bar left hand. A new
// right-hand selection must not move any left-hand boundary.
const notes=['left','right'].flatMap(hand=>{
  const ns=hand==='left'?[0,4,8,12].flatMap(t=>line(t,[41,43,45,48])):[...ab(0),...ab(8,3)];
  return ns.map(n=>({hand,startTick:n.start,durationTick:n.end-n.start,pitch:n.pitch}));
});
const total=4*bar;
const measures=Array.from({length:4},(_,i)=>({startTick:i*bar,timeSignature:{denominator:4}}));
const data=source({totalTicks:total,measures,ticksPerQuarter:ppq,notes});
const edits=empty(),orig=tracks(data,edits);
assert.equal(orig.right.length,2);
assert.equal(orig.left.length,4);
assert.equal(at(orig.right,bar*2-1),0);
assert.equal(at(orig.right,bar*2),1);
assert.equal(at(orig.right,total),1);
lock(edits,'right',0,2*bar);
lock(edits,'right',ppq,3*ppq);
const changed=tracks(data,edits);
assert.deepEqual(tally(orig.left),tally(changed.left));
assert.ok(changed.right.some(b=>b.start===ppq&&b.end===3*ppq));
assert.throws(()=>validateEdits({...edits,right:{boxes:[{start:-1,end:5}],cuts:[]}},total));
const state={id:'test',total};
const record={id:'test',type:'manmantan.practice.v1',progress:{
  tick:0,xScale:1,yScale:60,rangeMode:'score',scrollLeft:0,rate:1,bpm:80,sectionMarkers:[],
  checkpoint:{enabled:false,tick:0,handleX:.5},bricks:edits}};
assert.deepEqual(practiceRecord(JSON.parse(JSON.stringify(record)),state).bricks,edits);
assert.throws(()=>practiceRecord(record,{...state,id:'wrong-score'}));
delete record.progress.bricks;
assert.equal(practiceRecord(record,state).bricks,undefined);
console.log('Independent hands, exact boundaries and backup compatibility passed.');

// Combining neighbours is an in-memory operation, independent of saved cuts.
import {chain,addNeighbor,restoreChain,holdControl} from './brick-join.js';
{
  const [a,b,c,d]=orig.left;
  const before=tally(orig.left), snapshot=JSON.stringify(edits);
  assert.equal(addNeighbor(a,c),null);
  assert.equal(addNeighbor(a,orig.right[1]),null);
  assert.equal(addNeighbor(a,a),null);
  const two=addNeighbor(b,c), three=addNeighbor(two,a);
  assert.deepEqual(three.parts,[a,b,c]);
  assert.deepEqual(three.order,[b,c,a]);
  assert.deepEqual([three.start,three.end,three.hand],[0,bar*3,'left']);
  assert.deepEqual(three.notes,[...a.notes,...b.notes,...c.notes]);
  assert.equal(addNeighbor(three,b),null);
  assert.deepEqual(addNeighbor(three,d).parts,orig.left);
  assert.deepEqual(chain(three.order.slice(0,-1)),two);
  assert.equal(chain([b]),b);
  const starts=three.order.map(b=>b.start);
  assert.deepEqual(restoreChain(orig.left,0,bar*3,starts),three);
  assert.equal(restoreChain(orig.left,0,bar*4,starts),null);
  assert.equal(restoreChain(orig.right,0,bar*3,starts),null);
  assert.deepEqual(tally(orig.left),before);
  assert.equal(JSON.stringify(edits),snapshot);
}
{
  let timer=null,count=0;
  const hold=holdControl(()=>count++);
  const e={clientX:1,clientY:1,pointerId:5,isPrimary:true,button:0};
  const el={scrollLeft:0,scrollTop:0,isConnected:true};
  const begin=()=>hold.begin(e,el,orig.left[1]);
  const st=globalThis.setTimeout,ct=globalThis.clearTimeout;
  try {
    globalThis.setTimeout=(fn,delay)=>{assert.equal(delay,430);return timer=fn};
    globalThis.clearTimeout=(id)=>{if(timer===id)timer=null};
    begin();hold.move({...e,clientY:6});timer();assert.equal(count,1);
    begin();hold.move({...e,clientY:10});assert.equal(timer,null);
    begin();el.scrollTop=20;timer();assert.equal(count,1);
    begin();hold.cancel();assert.equal(timer,null);
    begin();hold.begin({...e,isPrimary:false},el,orig.left[1]);assert.equal(timer,null);
    begin();el.isConnected=false;timer();assert.equal(count,1);
  }finally{globalThis.setTimeout=st;globalThis.clearTimeout=ct}
}
console.log('Temporary joins, restore, undo and hold cancellation passed.');
