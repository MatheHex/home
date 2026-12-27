import assert from 'node:assert/strict';
import {createOnsetGuides} from './onset-guides.js';
import {physicalKeyNotes,createTimelineAxis,tickY,keyboardGeometry,noteHorizontalBounds} from './score.js';
class Element {
  constructor(tag){this.tag=tag;this.attributes={};this.children=[];this.style={}}
  setAttribute(k,v){this.attributes[k]=String(v)}
  append(...children){for(const c of children){c.parentNode=this;this.children.push(c)}}
  before(child){this.beforeNode=child}
  remove(){this.parentNode.children.splice(this.parentNode.children.indexOf(this),1);this.parentNode=null}
}
global.document={createElement:tag=>new Element(tag),createElementNS:(_,tag)=>new Element(tag)};
const container=new Element('div'),guide=createOnsetGuides(container);
assert.equal(guide.layer,container.beforeNode);
const tempo=(startTick,bpm)=>({startTick,beatUnit:4,beatDots:0,beatsPerMinute:{numerator:bpm,denominator:1}});
const axis=createTimelineAxis({music:{tempoMap:[tempo(0,76),tempo(980,123)]}});
const y=(tick)=>tickY(axis.tickToPosition(tick),0,68,500);
const notes=physicalKeyNotes({notes:[
  [800,'left',29],[800,'left',36],[800,'left',48],[910,'right',70],[950,'unknown',77],
  [1234,'left',60],[1234,'right',60],[1234,'unknown',60],[1235,'right',71],
].map(([startTick,hand,pitch],index)=>({id:String(index),startTick,durationTick:1000,hand,pitch}))});
assert.equal(notes.length,7);
const draw=(left,right,min=0,project=y,width=25)=>{
  const keys=keyboardGeometry(21,108,width).keys;
  guide.begin(left,right,min);
  for(const n of notes)guide.add(n,noteHorizontalBounds(keys.find(k=>k.pitch===n.pitch),width));
  guide.paint(project);
  return Object.fromEntries(guide.layer.children.map(el=>[el.attributes['data-onset'],el]));
};
assert.deepEqual(draw(),{});
const first=draw(true,false);
assert.deepEqual(Object.keys(first),['800','1234']);
const tracks=node=>node.children[0].children;
const line=g=>g.children[0].attributes,tip=g=>g.children[1].attributes.d;
assert.equal(tracks(first[800]).length,1);
assert.equal(line(tracks(first[800])[0]).x2,'100%');
assert.equal(tip(tracks(first[800])[0]).split('M').length-1,3);
const row=first[1234];
const initial=tip(tracks(row)[0]);
const second=draw(true,true);
assert.equal(second[1234],row);
assert.equal(tracks(row).length,2);
assert.equal(parseFloat(row.style.top)+2,y(1234));
assert.notEqual(second[1235].style.top,second[1234].style.top);
assert.deepEqual(Object.keys(second),['800','910','1234','1235']);
assert.notEqual(line(tracks(row)[0])['stroke-dasharray'],line(tracks(row)[1])['stroke-dasharray']);
assert.notEqual(tip(tracks(row)[0]),initial);
const third=draw(false,true,980,t=>y(t)-2345,40);
assert.deepEqual(Object.keys(third),['1234','1235']);
assert.equal(tracks(third[1234]).length,1);
assert.equal(parseFloat(row.style.top)+2,y(1234)-2345);
const fourth=draw(true,false,0,y,40);
assert.notEqual(tip(tracks(fourth[1234])[0]),initial);
assert.equal(tracks(fourth[1234]).length,1);
assert.deepEqual(draw(false,false),{});
assert.equal(guide.layer.children.length,0);
console.log('PASS — off/left/right/both, chord + unison, unknown omitted, tempo axis, close onsets, zoom, stale removal');
