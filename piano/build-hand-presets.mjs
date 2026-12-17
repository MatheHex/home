// Run: node --experimental-default-type=module piano/build-hand-presets.mjs
import {gunzipSync} from 'node:zlib';
import {readFile,writeFile} from 'node:fs/promises';
import {createPairer,encodePlan} from './pairing-v2.js';
const base=new URL('./',import.meta.url);
const catalog=JSON.parse(JSON.parse((await readFile(new URL('scoreData0.js',base),'utf8')).trim().replace(/^export default /,'').replace(/;$/,'')));
function physicalKeyNotes(score) {
  const groups=new Map();
  for(const note of score.notes){const key=note.startTick+':'+note.pitch;let group=groups.get(key);if(!group){group=[];groups.set(key,group);}group.push(note);}
  return [...groups.values()].map(group=>{
    let longest=group[0];
    for(const note of group)if(note.durationTick>longest.durationTick||(note.durationTick===longest.durationTick&&note.id.localeCompare(longest.id)<0))longest=note;
    const hands=[...new Set(group.map(n=>n.hand))].sort();
    return {...longest,hand:hands.length===1?hands[0]:'unknown',reviewStatus:group.some(n=>n.reviewStatus==='unreviewed')?'unreviewed':longest.reviewStatus,
      sourceNoteIds:group.map(n=>n.id).sort(),sourceEventCount:group.length,sourceHands:hands};
  }).sort((a,b)=>a.startTick-b.startTick||a.pitch-b.pitch||a.id.localeCompare(b.id));
}

const compile=createPairer(),fast=createPairer(),result={};
let total=0,unpaired=0;
for(const {id,payload} of catalog){
 const data=JSON.parse(gunzipSync(Buffer.from(payload,'base64')).toString('utf8'));
 const score={ticksPerQuarter:data.ticksPerQuarter,notes:physicalKeyNotes(data)};
 const plan=compile(score),code=encodePlan(score,plan),test=fast(score,[],code);
 if(test.stats.solved||JSON.stringify(test.tracks)!==JSON.stringify(plan.tracks)||JSON.stringify(test.unmatched)!==JSON.stringify(plan.unmatched))throw Error('Preset mismatch '+id);
 total+=score.notes.length;unpaired+=plan.unmatched.length;
 result[id]=code;
}
console.log({scores:catalog.length,total,unpaired});
await writeFile(new URL('hand-presets-v2.js',base),'export default '+JSON.stringify(result)+';\n');
