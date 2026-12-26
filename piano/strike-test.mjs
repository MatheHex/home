// node piano/strike-test.mjs
import assert from 'node:assert/strict';
import {createStrikeCursor} from './controls.js';
import {physicalKeyNotes} from './score.js';

const event=(startTick,pitch,durationTick=24,hand='right')=>({
  id:[startTick,pitch,durationTick,hand].join('/'),startTick,pitch,durationTick,hand
});
const notes=physicalKeyNotes({notes:[
  event(0,37,1500,'left'),event(0,56),event(240,72),event(480,81),event(720,77),
  event(960,37),event(960,37,48,'left'),event(1140,56),event(1180,56),event(1440,108)
]});
const cursor=createStrikeCursor();
function hits(t,oldest=0){
  return cursor.read(t,()=>oldest).filter(Boolean).map(n=>n.pitch+':'+n.startTick);
}
assert.equal(notes.length,9);
assert.deepEqual(hits(700),[]);
cursor.begin(notes,0);
assert.deepEqual(hits(0),['37:0','56:0']);
assert.deepEqual(hits(0),[]);
assert.deepEqual(hits(719),['72:240','81:480']);
assert.deepEqual(hits(720),['77:720']);
assert.deepEqual(hits(959),[]);
assert.deepEqual(hits(1009),['37:960']);
assert.deepEqual(hits(1010),[]);
assert.deepEqual(hits(1205),['56:1180']);
assert.deepEqual(hits(1440),['108:1440']);
cursor.clear();
assert.deepEqual(hits(1600),[]);
cursor.begin(notes,721);
assert.deepEqual(hits(950),[]);
assert.deepEqual(hits(960),['37:960']);
cursor.begin(notes,960);
assert.deepEqual(hits(960),['37:960']);
cursor.begin(notes,960.05);
assert.deepEqual(hits(1020),[]);
cursor.begin(notes,0);
assert.deepEqual(hits(745,520),['37:0','77:720']);
assert.deepEqual(hits(450),[]);
assert.deepEqual(hits(745),[]);
cursor.begin(notes,1205);
assert.deepEqual(hits(1440),['108:1440']);
cursor.begin([],0);
assert.deepEqual(hits(1440),[]);
console.log('PASS 21 strike cursor checks, 9 physical events');
