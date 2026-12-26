const TPQ = 960;
/** Source-time roll coordinates, expressed in equivalent ticks at the first
 * tempo. Equal sounding seconds have equal height even across written rests
 * and tempo changes. Playback rate is deliberately absent: 2x moves the same
 * layout twice as fast. Scores without a source tempo keep their tick axis.
 * Inputs are validated score data; extrapolation supports viewport queries.
 */
function createTimelineAxis(score) {
  const source=score.music?.tempoMap??[];
  const identity=value=>value;
  if(!source.length)return {tickToPosition:identity,positionToTick:identity};
  const quarterBpm=entry=>entry.beatsPerMinute.numerator/entry.beatsPerMinute.denominator*
    4/entry.beatUnit*(2-2**-entry.beatDots);
  const referenceBpm=quarterBpm(source[0]);
  const segments=source.map(entry=>({tick:entry.startTick,slope:referenceBpm/quarterBpm(entry),position:0}));
  for(let i=1;i<segments.length;i++){
    const previous=segments[i-1];
    segments[i].position=previous.position+(segments[i].tick-previous.tick)*previous.slope;
  }
  const segmentAt=(value,key)=>{
    let low=0,high=segments.length;
    while(low<high){const mid=(low+high)>>>1;if(segments[mid][key]<=value)low=mid+1;else high=mid;}
    return segments[Math.max(0,low-1)];
  };
  return {
    tickToPosition(value){const s=segmentAt(value,'tick');return s.position+(value-s.tick)*s.slope;},
    positionToTick(value){const s=segmentAt(value,'position');return s.tick+(value-s.position)/s.slope;},
  };
}
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
const noteName = pitch => ['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'][pitch % 12] + (Math.floor(pitch / 12) - 1);
const isBlack = pitch => [1,3,6,8,10].includes(pitch % 12);
function activeNotes(score, tick) { return score.notes.filter(n => n.startTick <= tick && tick < n.startTick + n.durationTick); }
function onsetTicks(score) { return [...new Set(score.notes.map(n => n.startTick))]; }
// Validated scores order notes by startTick, so their unique onset list is
// already sorted. Strict upper/lower bounds avoid rescanning a whole score
// for each press of the previous/next attack controls.
function nextOnset(onsets,tick,total) {
  let low=0,high=onsets.length;
  while(low<high){const mid=low+Math.floor((high-low)/2);if(onsets[mid]>tick)high=mid;else low=mid+1;}
  return onsets[low]??total;
}
function previousOnset(onsets,tick) {
  let low=0,high=onsets.length;
  while(low<high){const mid=low+Math.floor((high-low)/2);if(onsets[mid]<tick)low=mid+1;else high=mid;}
  return onsets[low-1]??0;
}
function measureAt(score,tick) { return score.measures.find(m=>m.startTick<=tick && tick<m.startTick+m.durationTick) ?? score.measures.at(-1); }
function keyboardGeometry(low,high,whiteWidth=44) {
  while (isBlack(low)) low--; while (isBlack(high)) high++;
  low=clamp(low,21,108); high=clamp(high,21,108);
  const keys=[]; let count=0;
  for(let pitch=low;pitch<=high;pitch++) {
    const black=isBlack(pitch); const width=whiteWidth*(black?0.62:1);
    const x=black?count*whiteWidth-width/2:count*whiteWidth;
    keys.push({pitch,black,x,width,center:x+width/2}); if(!black)count++;
  }
  // Keyboard, roll background and note bodies share these physical rectangles.
  // Black notes intentionally overlap the shoulders of adjacent white notes,
  // just as black keys overlap white keys. Keep unison lanes in a centered band
  // that remains exposed even when both neighboring black notes are sounding.
  for(const [i,key] of keys.entries()) {
    key.noteWidth=key.width*0.9;
    let half=key.noteWidth/2;
    if(!key.black)for(const neighbor of [keys[i-1],keys[i+1]])if(neighbor?.black){
      const clearance=Math.abs(neighbor.center-key.center)-neighbor.width*0.9/2;
      half=Math.min(half,clearance-Math.min(0.5,whiteWidth*0.01));
    }
    key.voiceWidth=half*2;
  }
  return {keys,width:count*whiteWidth,whiteCount:count,whiteWidth,low,high};
}
function scoreRange(score) {
  if(!score.notes.length)return [48,72];
  let low=108,high=21; for(const n of score.notes){low=Math.min(low,n.pitch);high=Math.max(high,n.pitch);}
  low=clamp(low-2,21,108); high=clamp(high+2,21,108);
  if(high-low<18){const center=(high+low)/2;low=clamp(Math.floor(center-9),21,90);high=clamp(low+18,21,108);}
  while(isBlack(low))low--;while(isBlack(high))high++;return [low,high];
}
const tickY=(eventTick,currentTick,quarterHeight,viewportHeight)=>viewportHeight-(eventTick-currentTick)*quarterHeight/TPQ;
function voiceLanes(score) {
  const perPitch=new Map();
  for(const n of score.notes){if(!perPitch.has(n.pitch))perPitch.set(n.pitch,new Set());perPitch.get(n.pitch).add(n.voiceId);}
  return new Map([...perPitch].map(([pitch,voices])=>[pitch,[...voices].sort()]));
}
/** Display one physical key attack for equal tick+pitch, without changing source events.
 * Later attacks always remain separate, even while the earlier notation continues.
 */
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
/** Stable lanes only for notes whose half-open intervals actually overlap.
 * Distinct voices heard at different times never reserve permanent empty lanes.
 */
function eventLanes(score) {
  const byPitch=new Map(), result=new Map();
  for(const note of score.notes){if(!byPitch.has(note.pitch))byPitch.set(note.pitch,[]);byPitch.get(note.pitch).push(note);}
  const finish=group=>{
    if(group.length===1){result.set(group[0].id,{index:0,count:1});return;}
    const active=[],free=[],assigned=[];let laneCount=0;
    const byEnd=(a,b)=>a.end-b.end||a.index-b.index,byIndex=(a,b)=>a-b;
    for(const note of group){
      // All released lanes are available at a half-open endpoint. Choosing
      // their lowest index preserves the original deterministic coloring,
      // without scanning every occupied lane for dense same-pitch overlaps.
      while(active.length&&active[0].end<=note.startTick)heapPush(free,heapPop(active,byEnd).index,byIndex);
      const index=free.length?heapPop(free,byIndex):laneCount++;
      heapPush(active,{end:note.startTick+note.durationTick,index},byEnd);
      assigned.push([note.id,index]);
    }
    for(const [id,index] of assigned)result.set(id,{index,count:laneCount});
  };
  for(const notes of byPitch.values()){
    notes.sort((a,b)=>a.startTick-b.startTick||b.durationTick-a.durationTick||a.id.localeCompare(b.id));
    let group=[],end=-1;
    for(const note of notes){
      if(group.length&&note.startTick>=end){finish(group);group=[];end=-1;}
      group.push(note);end=Math.max(end,note.startTick+note.durationTick);
    }
    if(group.length)finish(group);
  }
  return result;
}

function heapPush(heap,value,compare) {
  let index=heap.length;heap.push(value);
  while(index){const parent=(index-1)>>>1;if(compare(heap[parent],value)<=0)break;heap[index]=heap[parent];index=parent;}
  heap[index]=value;
}
function heapPop(heap,compare) {
  const first=heap[0],last=heap.pop();
  if(heap.length){let index=0;while(true){const left=index*2+1;if(left>=heap.length)break;const right=left+1,child=right<heap.length&&compare(heap[right],heap[left])<0?right:left;if(compare(last,heap[child])<=0)break;heap[index]=heap[child];index=child;}heap[index]=last;}
  return first;
}
/** Ordinary notes occupy 90% of their own physical key, centered exactly.
 * True simultaneous unisons use distinct stable lanes in the exposed center
 * band, so foreground black notes cannot hide an outside white-note voice.
 */
function noteHorizontalBounds(key,whiteWidth,lane={index:0,count:1}) {
  const totalWidth=lane.count>1?key.voiceWidth:key.noteWidth, cellWidth=totalWidth/lane.count;
  const gap=lane.count>1?Math.min(0.6,cellWidth*0.1):0;
  const width=cellWidth-gap;
  const left=key.center-totalWidth/2+lane.index*cellWidth+gap/2;
  return {left,width,center:left+width/2};
}
async function scoreFingerprint(score) {
  const stable=v=>Array.isArray(v)?v.map(stable):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,stable(v[k])])):v;
  const bytes=new TextEncoder().encode(JSON.stringify(stable(score)));
  // Some local-file/restricted contexts do not expose WebCrypto. Keep the exact
  // SHA-256 identity without making local practice depend on a secure-context API.
  let digest;
  try{digest=await globalThis.crypto.subtle.digest('SHA-256',bytes);}catch{digest=sha256Bytes(bytes);}
  return [...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,'0')).join('');
}

// SHA-256, FIPS 180-4. Used only for local content IDs, never authentication.
function sha256Bytes(bytes) {
  const k=new Uint32Array([0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2]);
  const h=new Uint32Array([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19]);
  const padded=new Uint8Array(Math.ceil((bytes.length+9)/64)*64);padded.set(bytes);padded[bytes.length]=0x80;
  const view=new DataView(padded.buffer),bits=bytes.length*8;view.setUint32(padded.length-8,Math.floor(bits/0x100000000));view.setUint32(padded.length-4,bits>>>0);
  const words=new Uint32Array(64),rotr=(v,n)=>(v>>>n)|(v<<(32-n));
  for(let block=0;block<padded.length;block+=64){
    for(let i=0;i<16;i++)words[i]=view.getUint32(block+i*4);
    for(let i=16;i<64;i++){const a=words[i-15],b=words[i-2],s0=rotr(a,7)^rotr(a,18)^(a>>>3),s1=rotr(b,17)^rotr(b,19)^(b>>>10);words[i]=(words[i-16]+s0+words[i-7]+s1)>>>0;}
    let [a,b,c,d,e,f,g,z]=h;
    for(let i=0;i<64;i++){const s1=rotr(e,6)^rotr(e,11)^rotr(e,25),ch=(e&f)^(~e&g),t1=(z+s1+ch+k[i]+words[i])>>>0,s0=rotr(a,2)^rotr(a,13)^rotr(a,22),maj=(a&b)^(a&c)^(b&c),t2=(s0+maj)>>>0;z=g;g=f;f=e;e=(d+t1)>>>0;d=c;c=b;b=a;a=(t1+t2)>>>0;}
    for(const [i,v]of [a,b,c,d,e,f,g,z].entries())h[i]=(h[i]+v)>>>0;
  }
  const out=new Uint8Array(32),result=new DataView(out.buffer);for(let i=0;i<8;i++)result.setUint32(i*4,h[i]);return out;
}

/** Immutable balanced interval index. Queries preserve original item order and
 * never miss a long earlier interval. Inclusive ends serve visible geometry;
 * at(tick) uses the score's start <= tick < end sounding/highlight convention. */
function createIntervalIndex(items, getStart=n=>n.startTick, getEnd=n=>n.startTick+n.durationTick) {
  const records=items.map((item,order)=>{const start=getStart(item),end=getEnd(item);if(!Number.isFinite(start)||!Number.isFinite(end)||end<start)throw new RangeError('Invalid interval.');return {item,order,start,end};}).sort((a,b)=>a.start-b.start||a.order-b.order);
  const build=(lo,hi)=>{if(lo>=hi)return null;const mid=(lo+hi)>>>1,record=records[mid],left=build(lo,mid),right=build(mid+1,hi);return {record,left,right,minStart:records[lo].start,maxEnd:Math.max(record.end,left?.maxEnd??-Infinity,right?.maxEnd??-Infinity)};};
  const root=build(0,records.length);let visits=0,queries=0,lastVisits=0;
  const query=(low,high,inclusiveEnd=true)=>{const found=[];lastVisits=0;queries++;const walk=node=>{if(!node)return;lastVisits++;if(node.minStart>high||(inclusiveEnd?node.maxEnd<low:node.maxEnd<=low))return;const r=node.record;if(r.start<=high&&(inclusiveEnd?r.end>=low:r.end>low))found.push(r);walk(node.left);if(r.start<=high)walk(node.right);};walk(root);visits+=lastVisits;found.sort((a,b)=>a.order-b.order);return found.map(r=>r.item);};
  return {query,at:tick=>query(tick,tick,false),getStats:()=>({size:records.length,queries,visits,lastVisits})};
}

/**
 * Piano Roll 1.0.0, 1.1.0 and 1.2.0 validation, following their official contracts.
 * No score-recognition or musical-accuracy claim is made by these checks.
 *
 * Import safeguards: at most 16 Mi UTF-16 code units, 64 container levels and
 * 1,000,000 JSON values. Integers must be exactly representable in JavaScript
 * (the protocol's actual numeric bounds are much smaller). Validation reports
 * at most 100 errors plus a truncation notice. These are implementation safety
 * limits, not additions to the file-format schema. Use parseAndValidate for
 * imported text: JavaScript values alone cannot distinguish 1 from 1.0 or 1e0.
 */
const VALIDATION_LIMITS = Object.freeze({
  maxTextLength: 16 * 1024 * 1024,
  maxDepth: 64,
  maxNodes: 1_000_000,
  maxErrors: 100,
});

const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
const objectLike = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const printable = value => {
  const text = JSON.stringify(value);
  return text === undefined ? String(value) : text.length > 160 ? text.slice(0, 157) + '…' : text;
};

/** Parse actual JSON, rejecting duplicate decoded keys and non-integer tokens. */
function parseStrictJSON(text) {
  if (typeof text !== 'string') throw new Error('PARSE input must be text');
  if (text.length > VALIDATION_LIMITS.maxTextLength) throw new Error('PARSE file exceeds the 16 Mi-character safety limit');
  if (text.charCodeAt(0) === 0xfeff) throw new Error('PARSE UTF-8 BOM is forbidden');
  let position = 0;
  let nodes = 0;
  const fail = message => { throw new Error(`PARSE ${message} at character ${position + 1}`); };
  const whitespace = () => {
    while (position < text.length && ' \t\r\n'.includes(text[position])) position++;
  };
  function string() {
    const start = position++;
    while (position < text.length) {
      const code = text.charCodeAt(position);
      if (code === 34) {
        position++;
        try { return JSON.parse(text.slice(start, position)); }
        catch { fail('invalid string or escape'); }
      }
      if (code < 32) fail('unescaped control character in string');
      if (code === 92) {
        position++;
        const escape = text[position];
        if (escape === 'u') {
          if (!/^[0-9a-fA-F]{4}$/.test(text.slice(position + 1, position + 5))) fail('invalid Unicode escape');
          position += 5;
        } else if (escape !== undefined && '"\\/bfnrt'.includes(escape)) position++;
        else fail('invalid string escape');
      } else position++;
    }
    fail('unterminated string');
  }
  function value(depth) {
    if (++nodes > VALIDATION_LIMITS.maxNodes) fail('JSON value count exceeds safety limit');
    whitespace();
    const first = text[position];
    if (first === '"') return string();
    if (first === '{' || first === '[') {
      if (depth >= VALIDATION_LIMITS.maxDepth) fail('JSON nesting exceeds 64-level safety limit');
      const isObject = first === '{';
      const close = isObject ? '}' : ']';
      const result = isObject ? {} : [];
      const keys = isObject ? new Set() : null;
      position++;
      whitespace();
      if (text[position] === close) { position++; return result; }
      while (true) {
        whitespace();
        if (isObject) {
          if (text[position] !== '"') fail('object key must be a quoted string');
          const key = string();
          if (keys.has(key)) fail(`duplicate JSON key ${printable(key)}`);
          keys.add(key);
          whitespace();
          if (text[position++] !== ':') fail('expected colon after object key');
          // Define an own data property: __proto__ must never mutate a prototype.
          Object.defineProperty(result, key, { value: value(depth + 1), enumerable: true, writable: true, configurable: true });
        } else result.push(value(depth + 1));
        whitespace();
        if (text[position] === close) { position++; return result; }
        if (text[position++] !== ',') fail(`expected comma or ${close}`);
      }
    }
    for (const [token, result] of [['true', true], ['false', false], ['null', null]]) {
      if (text.startsWith(token, position)) { position += token.length; return result; }
    }
    if (first === '-' || (first >= '0' && first <= '9')) {
      const start = position;
      if (text[position] === '-') position++;
      if (text[position] === '0') position++;
      else {
        if (!(text[position] >= '1' && text[position] <= '9')) fail('invalid integer');
        while (text[position] >= '0' && text[position] <= '9') position++;
      }
      if (text[position] === '.' || text[position] === 'e' || text[position] === 'E') fail('decimal/exponent numbers are forbidden; use integer JSON literals');
      const result = Number(text.slice(start, position));
      if (!Number.isSafeInteger(result)) fail('integer exceeds exact JavaScript integer safety limit');
      return result;
    }
    fail(position >= text.length ? 'unexpected end of JSON' : 'invalid JSON value');
  }
  const result = value(0);
  whitespace();
  if (position !== text.length) fail('unexpected content after JSON value');
  return result;
}

function equalJSON(a, b) {
  if (a === b) return true;
  if (a === null || b === null || typeof a !== typeof b || typeof a !== 'object') return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const aKeys = Object.keys(a), bKeys = Object.keys(b);
  return aKeys.length === bKeys.length && aKeys.every(key => own(b, key) && equalJSON(a[key], b[key]));
}

const SUPPORTED_KEYWORDS = new Set([
  '$schema', '$defs', '$ref', 'title', 'description', 'type', 'const', 'enum',
  'properties', 'additionalProperties', 'required', 'items', 'minItems',
  'minLength', 'maxLength', 'pattern', 'minimum', 'maximum',
]);
const TYPES = new Set(['null', 'boolean', 'object', 'array', 'number', 'integer', 'string']);

function resolveRef(root, ref) {
  if (typeof ref !== 'string' || !ref.startsWith('#/')) throw new Error('only local JSON-pointer $refs are supported');
  let target = root;
  for (const part of ref.slice(2).split('/')) {
    if (/~(?:[^01]|$)/.test(part)) throw new Error(`invalid JSON pointer ${ref}`);
    const key = part.replace(/~1/g, '/').replace(/~0/g, '~');
    if (!objectLike(target) || !own(target, key)) throw new Error(`unresolved $ref ${ref}`);
    target = target[key];
  }
  if (typeof target !== 'boolean' && !objectLike(target)) throw new Error(`$ref ${ref} does not target a schema`);
  return target;
}

/** Fail closed if a changed schema requires any unsupported validation keyword. */
function checkSchema(root) {
  let nodes = 0;
  const visiting = new WeakSet();
  function walk(schema, depth) {
    if (++nodes > 10000 || depth > VALIDATION_LIMITS.maxDepth) throw new Error('schema exceeds safety limits');
    if (typeof schema === 'boolean') return;
    if (!objectLike(schema)) throw new Error('schema must be an object or boolean');
    if (visiting.has(schema)) throw new Error('cyclic schema object');
    visiting.add(schema);
    for (const key of Object.keys(schema)) if (!SUPPORTED_KEYWORDS.has(key)) throw new Error(`unsupported schema keyword ${key}`);
    if (own(schema, '$schema') && schema.$schema !== 'https://json-schema.org/draft/2020-12/schema') throw new Error('unsupported schema dialect');
    for (const key of ['title', 'description']) if (own(schema, key) && typeof schema[key] !== 'string') throw new Error(`${key} must be a string`);
    if (own(schema, '$ref')) resolveRef(root, schema.$ref);
    if (own(schema, 'type')) {
      const types = Array.isArray(schema.type) ? schema.type : [schema.type];
      if (!types.length || new Set(types).size !== types.length || types.some(type => !TYPES.has(type))) throw new Error('invalid schema type');
    }
    for (const key of ['minItems', 'minLength', 'maxLength']) {
      if (own(schema, key) && (!Number.isSafeInteger(schema[key]) || schema[key] < 0)) throw new Error(`${key} must be a nonnegative integer`);
    }
    for (const key of ['minimum', 'maximum']) if (own(schema, key) && (typeof schema[key] !== 'number' || !Number.isFinite(schema[key]))) throw new Error(`${key} must be a number`);
    if (own(schema, 'pattern')) {
      if (typeof schema.pattern !== 'string') throw new Error('pattern must be a string');
      new RegExp(schema.pattern, 'u');
    }
    if (own(schema, 'enum') && (!Array.isArray(schema.enum) || !schema.enum.length || schema.enum.some((item, index) => schema.enum.slice(0, index).some(previous => equalJSON(item, previous))))) throw new Error('enum must contain unique values');
    if (own(schema, 'required') && (!Array.isArray(schema.required) || schema.required.some(key => typeof key !== 'string') || new Set(schema.required).size !== schema.required.length)) throw new Error('required must contain unique strings');
    for (const key of ['properties', '$defs']) {
      if (!own(schema, key)) continue;
      if (!objectLike(schema[key])) throw new Error(`${key} must be an object`);
      for (const child of Object.values(schema[key])) walk(child, depth + 1);
    }
    for (const key of ['items', 'additionalProperties']) if (own(schema, key)) walk(schema[key], depth + 1);
    visiting.delete(schema);
  }
  walk(root, 0);
}

function typeMatches(value, type) {
  if (type === 'null') return value === null;
  if (type === 'object') return objectLike(value);
  if (type === 'array') return Array.isArray(value);
  if (type === 'integer') return typeof value === 'number' && Number.isInteger(value);
  if (type === 'number') return typeof value === 'number' && Number.isFinite(value);
  return typeof value === type;
}

/** Validate schema and semantics. Drafts are accepted when internally consistent. */
function validate(data, schema) {
  const errors = [];
  let truncated = false;
  const add = message => {
    if (errors.length < VALIDATION_LIMITS.maxErrors) errors.push(message);
    else truncated = true;
  };
  const finish = () => truncated ? [...errors, 'VALIDATION further errors omitted after the 100-error safety limit'] : errors;
  const seen = new WeakSet();
  let nodes = 0;
  let stringUnits = 0;
  // Protect the public object API as well as the imported-text API.
  function checkJSON(value, path, depth) {
    if (++nodes > VALIDATION_LIMITS.maxNodes) throw new Error('JSON value count exceeds safety limit');
    if (typeof value === 'string') {
      stringUnits += value.length;
      if (stringUnits > VALIDATION_LIMITS.maxTextLength) throw new Error('JSON string content exceeds the 16 Mi-character safety limit');
      return;
    }
    if (value === null || typeof value === 'boolean') return;
    if (typeof value === 'number') {
      if (!Number.isSafeInteger(value)) add(`SCHEMA ${path}: finite, exactly representable integer required`);
      return;
    }
    if (typeof value !== 'object') { add(`SCHEMA ${path}: value is not JSON`); return; }
    if (depth >= VALIDATION_LIMITS.maxDepth) throw new Error('JSON nesting exceeds 64-level safety limit');
    if (seen.has(value)) throw new Error('cyclic JSON data');
    const prototype = Object.getPrototypeOf(value);
    if (!Array.isArray(value) && prototype !== Object.prototype && prototype !== null) { add(`SCHEMA ${path}: plain JSON object required`); return; }
    if (Object.getOwnPropertySymbols(value).length) { add(`SCHEMA ${path}: symbol keys are not JSON`); return; }
    const valueKeys = Object.keys(value);
    if (Array.isArray(value) && (value.length > VALIDATION_LIMITS.maxNodes || valueKeys.length !== value.length || valueKeys.some((key, index) => key !== String(index)))) {
      add(`SCHEMA ${path}: sparse arrays, additional array properties, or oversized arrays are not JSON`); return;
    }
    seen.add(value);
    for (const key of valueKeys) {
      const descriptor = Object.getOwnPropertyDescriptor(value, key);
      if (!own(descriptor, 'value')) { add(`SCHEMA ${path}/${key}: accessor properties are not JSON`); continue; }
      checkJSON(descriptor.value, `${path === '/' ? '' : path}/${key}`, depth + 1);
    }
    seen.delete(value);
  }
  try { checkJSON(data, '/', 0); }
  catch (error) { add(`SCHEMA /: ${error.message}`); }
  if (errors.length) return finish();
  try { checkSchema(schema); }
  catch (error) { add(`SCHEMA /: invalid or unsupported validation schema: ${error.message}`); return finish(); }

  function visit(value, rule, path, depth) {
    if (depth > 128) { add(`SCHEMA ${path}: schema reference depth exceeds safety limit`); return; }
    if (rule === true) return;
    if (rule === false) { add(`SCHEMA ${path}: value is forbidden by schema`); return; }
    if (own(rule, '$ref')) visit(value, resolveRef(schema, rule.$ref), path, depth + 1);
    if (own(rule, 'type')) {
      const types = Array.isArray(rule.type) ? rule.type : [rule.type];
      if (!types.some(type => typeMatches(value, type))) { add(`SCHEMA ${path}: expected ${types.join(' or ')}`); return; }
    }
    if (own(rule, 'const') && !equalJSON(value, rule.const)) add(`SCHEMA ${path}: must equal ${printable(rule.const)}`);
    if (own(rule, 'enum') && !rule.enum.some(candidate => equalJSON(value, candidate))) add(`SCHEMA ${path}: must be one of ${printable(rule.enum)}`);
    if (typeof value === 'number') {
      if (own(rule, 'minimum') && value < rule.minimum) add(`SCHEMA ${path}: must be at least ${rule.minimum}`);
      if (own(rule, 'maximum') && value > rule.maximum) add(`SCHEMA ${path}: must be at most ${rule.maximum}`);
    }
    if (typeof value === 'string') {
      const length = Array.from(value).length;
      if (own(rule, 'minLength') && length < rule.minLength) add(`SCHEMA ${path}: must contain at least ${rule.minLength} characters`);
      if (own(rule, 'maxLength') && length > rule.maxLength) add(`SCHEMA ${path}: must contain at most ${rule.maxLength} characters`);
      if (own(rule, 'pattern') && !new RegExp(rule.pattern, 'u').test(value)) add(`SCHEMA ${path}: does not match ${rule.pattern}`);
    }
    if (Array.isArray(value)) {
      if (own(rule, 'minItems') && value.length < rule.minItems) add(`SCHEMA ${path}: must contain at least ${rule.minItems} items`);
      if (own(rule, 'items')) value.forEach((item, index) => visit(item, rule.items, `${path === '/' ? '' : path}/${index}`, depth + 1));
    } else if (objectLike(value)) {
      for (const key of rule.required || []) if (!own(value, key)) add(`SCHEMA ${path}: missing required property ${printable(key)}`);
      const properties = rule.properties || {};
      for (const key of Object.keys(value)) {
        const childPath = `${path === '/' ? '' : path}/${key}`;
        if (own(properties, key)) visit(value[key], properties[key], childPath, depth + 1);
        else if (own(rule, 'additionalProperties')) visit(value[key], rule.additionalProperties, childPath, depth + 1);
      }
    }
  }
  visit(data, schema, '/', 0);
  if (errors.length) return finish();

  // Semantic parity with contract/validate.py. This API expects the supplied
  // Piano Roll schema, rather than an arbitrary application schema.
  const check = (ok, message) => { if (!ok) add(`SEMANTIC ${message}`); };
  const keys = ['sourceMeasures', 'voices', 'measures', 'notes', 'pedal', 'issues'];
  if (!objectLike(data) || keys.some(key => !Array.isArray(data[key])) || !objectLike(data.source) || !objectLike(data.coverage) || !objectLike(data.review)) {
    add('SCHEMA /: the Piano Roll contract schema is required'); return finish();
  }
  const ids = keys.flatMap(key => data[key].map(item => item.id));
  check(ids.length === new Set(ids).size, 'all object IDs must be globally unique');
  const sources = new Map(data.sourceMeasures.map(item => [item.id, item]));
  const measures = new Map(data.measures.map(item => [item.id, item]));
  const voices = new Set(data.voices.map(item => item.id));
  const noteIds = new Set(data.notes.map(item => item.id));
  for (const sm of sources.values()) check(sm.page <= data.source.pageCount, `${sm.id}: source page outside pageCount`);
  const occurrences = new Map();
  let cursor = 0;
  for (let index = 0; index < data.measures.length; index++) {
    const m = data.measures[index], mid = m.id, smid = m.sourceMeasureId;
    check(sources.has(smid), `${mid}: missing source measure`);
    occurrences.set(smid, (occurrences.get(smid) || 0) + 1);
    check(m.occurrence === occurrences.get(smid), `${mid}: incorrect occurrence number`);
    check(m.startTick === cursor, `${mid}: measures must be contiguous from tick 0`);
    const nominal = Math.floor(m.timeSignature.numerator * 3840 / m.timeSignature.denominator);
    if (m.kind === 'full') check(m.durationTick === nominal, `${mid}: full measure duration differs from meter`);
    else {
      check(m.durationTick < nominal, `${mid}: partial measure must be shorter than nominal meter`);
      const extendedMeasures = data.version === '1.1.0' || data.version === '1.2.0';
      const allowedPartial = extendedMeasures && m.kind === 'partial';
      check((m.kind === 'pickup' && index === 0) || (m.kind === 'finalPartial' && index === data.measures.length - 1) || allowedPartial,
        `${mid}: pickup only first, finalPartial only last${extendedMeasures ? '; partial may occur anywhere' : ''}`);
    }
    cursor = m.startTick + m.durationTick;
    check(cursor <= 2147483647, `${mid}: endTick out of range`);
  }
  check(cursor === data.totalTicks, 'totalTicks must equal final measure end, including trailing rests');
  check(occurrences.size === sources.size && [...occurrences.keys()].every(id => sources.has(id)), 'every declared source measure must occur in the expanded path');
  // IDs are restricted to ASCII; relational string comparison matches Python,
  // unlike localeCompare, whose collation varies between browsers and locales.
  const cmp = (a, b) => a < b ? -1 : a > b ? 1 : 0;
  const noteOrder = (a, b) => cmp(a.startTick, b.startTick) || cmp(a.pitch, b.pitch) || cmp(a.voiceId, b.voiceId) || cmp(a.id, b.id);
  const ordered = (items, compare) => items.every((item, i) => i === 0 || compare(items[i - 1], item) <= 0);
  check(ordered(data.notes, noteOrder), 'notes must be sorted by startTick,pitch,voiceId,id');
  const groups = new Map();
  for (const n of data.notes) {
    const nid = n.id, end = n.startTick + n.durationTick;
    check(end <= data.totalTicks, `${nid}: note past score end`);
    check(voices.has(n.voiceId), `${nid}: unknown voiceId`);
    let partCursor = n.startTick;
    for (const seg of n.sourceSegments) {
      if (!measures.has(seg.measureId)) { check(false, `${nid}: unknown segment measureId`); continue; }
      const m = measures.get(seg.measureId);
      check(seg.offsetTick < m.durationTick, `${nid}: segment start must be within measure`);
      check(seg.offsetTick + seg.durationTick <= m.durationTick, `${nid}: segment exceeds measure`);
      check(m.startTick + seg.offsetTick === partCursor, `${nid}: source segments must be contiguous`);
      partCursor = m.startTick + seg.offsetTick + seg.durationTick;
    }
    check(partCursor === end, `${nid}: source segment sum differs from note duration`);
    const groupKey = `${n.voiceId}/${n.pitch}`;
    if (!groups.has(groupKey)) groups.set(groupKey, []);
    groups.get(groupKey).push(n);
  }
  for (const [key, notes] of groups) {
    let previousEnd = -1;
    for (const n of notes.sort(noteOrder)) {
      check(n.startTick >= previousEnd, `${n.id}: same voice/pitch overlap (${key})`);
      previousEnd = Math.max(previousEnd, n.startTick + n.durationTick);
    }
  }
  check(ordered(data.pedal, (a, b) => cmp(a.startTick, b.startTick) || cmp(a.id, b.id)), 'pedal must be ordered');
  let pedalEnd = -1;
  for (const p of data.pedal) {
    check(p.startTick >= pedalEnd, `${p.id}: pedal intervals overlap`);
    pedalEnd = p.startTick + p.durationTick;
    check(pedalEnd <= data.totalTicks, `${p.id}: pedal past score end`);
    for (const ref of p.sourceRefs) check(sources.has(ref.sourceMeasureId), `${p.id}: unknown source reference`);
  }
  // v1.2 adds metadata only. Never change legacy-version semantics.
  if (data.version === '1.2.0' && data.music) {
    const bySource = new Map();
    for (const m of data.measures) {
      if (!bySource.has(m.sourceMeasureId)) bySource.set(m.sourceMeasureId, new Map());
      bySource.get(m.sourceMeasureId).set(m.startTick, m.durationTick);
    }
    for (const mapName of ['tempoMap', 'keyMap']) {
      const entries = data.music[mapName] || [];
      if (mapName === 'tempoMap' && entries.length) check(entries[0].startTick === 0, 'music.tempoMap: first entry must start at tick 0');
      let previous = -1;
      for (const [index, entry] of entries.entries()) {
        const label = `music.${mapName}[${index}]`;
        check(entry.startTick > previous, `${label}: entries must be strictly ordered by startTick`);
        previous = entry.startTick;
        check(entry.startTick < data.totalTicks, `${label}: startTick must be before score end`);
        const evidence = entry.evidence;
        check(sources.has(evidence.sourceMeasureId), `${label}: unknown evidence sourceMeasureId`);
        // An end-of-measure direction can cite the preceding measure at its
        // endpoint. It must still coincide with a real expanded occurrence.
        const duration = bySource.get(evidence.sourceMeasureId)?.get(entry.startTick - evidence.offsetTick);
        const matches = duration !== undefined && evidence.offsetTick <= duration;
        check(matches, `${label}: evidence offset must match an expanded source-measure occurrence`);
        if (mapName === 'tempoMap') {
          // BigInt keeps rational bounds exact even at schema integer limits.
          // quarter BPM = BPM * (4 / beatUnit) * (2 - 2^-beatDots).
          const dotDenominator = 2n ** BigInt(entry.beatDots);
          const quarterNumerator = BigInt(entry.beatsPerMinute.numerator) * 4n * (2n * dotDenominator - 1n);
          const quarterDenominator = BigInt(entry.beatsPerMinute.denominator) * BigInt(entry.beatUnit) * dotDenominator;
          check(quarterNumerator >= quarterDenominator && quarterNumerator <= 1000n * quarterDenominator,
            `${label}: quarter-note BPM must be between 1 and 1000 inclusive`);
        }
      }
    }
  }
  const coverage = data.coverage.pedal;
  check(Boolean(data.pedal.length) === (coverage === 'transcribed'), 'pedal coverage must agree with encoded pedal intervals');
  for (const issue of data.issues) {
    for (const ref of issue.sourceRefs) check(sources.has(ref.sourceMeasureId), `${issue.id}: unknown source reference`);
    check(issue.noteIds.every(id => noteIds.has(id)), `${issue.id}: unknown note reference`);
  }
  if (coverage === 'notAssessed') check(data.issues.some(issue => issue.code === 'pedalNotAssessed'), 'notAssessed pedal needs an explicit issue');
  if (data.notes.some(n => n.hand === 'unknown')) check(data.issues.some(issue => issue.code === 'handUncertain'), 'unknown hand needs an explicit issue');
  if (data.coverage.pitchRhythm === 'partial') check(data.issues.some(issue => issue.severity === 'blocking'), 'partial transcription needs a blocking issue');
  if (data.review.state === 'ready') {
    check(data.coverage.pitchRhythm === 'complete', 'ready requires complete pitch/rhythm coverage');
    check(data.review.scoreCheck !== 'unreviewed', 'ready requires a declared score check');
    check(!data.issues.some(issue => issue.severity === 'blocking'), 'ready cannot contain blocking issues');
    check([...data.notes, ...data.pedal].every(event => event.reviewStatus !== 'unreviewed'), 'ready requires review on each note and pedal event');
  }
  return finish();
}

/** Return validated data, or throw an Error with an .errors string array. */
function parseAndValidate(text, schema) {
  let data;
  try { data = parseStrictJSON(text); }
  catch (error) { error.errors = [error.message]; throw error; }
  const errors = validate(data, schema);
  if (errors.length) {
    const error = new Error(errors.join('\n'));
    error.errors = errors;
    throw error;
  }
  return data;
}

/** Select an explicitly supported contract before validating imported text.
 * The registry is trusted application configuration, never a prototype lookup.
 */
function parseScoreDocument(text, schemas) {
  const data = parseStrictJSON(text);
  const version = data?.version;
  if (typeof version !== 'string' || !['1.0.0', '1.1.0', '1.2.0'].includes(version) ||
      !objectLike(schemas) || !own(schemas, version)) {
    throw new Error('不支持文件版本 ' + String(version) + '；仅支持 1.0.0、1.1.0 和 1.2.0。');
  }
  const schema = schemas[version];
  if (!objectLike(schema) || schema.properties?.version?.const !== version) {
    throw new Error('曲谱文件规范与版本不一致，请重新打开应用。');
  }
  const errors = validate(data, schema);
  if (errors.length) {
    const error = new Error(errors.join('\n'));
    error.errors = errors;
    throw error;
  }
  return data;
}

/** Browser-local score copies. No network, credentials, disk scan, or service worker.
 * A completed readwrite transaction is the ONLY persistent-save success signal.
 * Unavailable/blocked/quota-limited storage falls back to clearly labelled memory.
 */
function createLocalScoreLibrary(options={}) {
  const memory=new Map();
  const timeoutMs=options.timeoutMs??4000;
  let dbPromise;
  const warning='曲谱未能保存到本机，仅本次打开可用；下次请重新导入。可能是隐私模式、存储限制或空间不足。';
  const copy=value=>JSON.parse(JSON.stringify(value));
  function open(){
    if(dbPromise)return dbPromise;
    dbPromise=new Promise((resolve,reject)=>{
      let request,settled=false;
      const finish=(err,db)=>{if(settled){db?.close();return;}settled=true;clearTimeout(timer);if(err)reject(err);else resolve(db);};
      const timer=setTimeout(()=>finish(Error('Storage open timed out')),timeoutMs);
      try{
        const factory=Object.hasOwn(options,'indexedDB')?options.indexedDB:globalThis.indexedDB;
        if(!factory)throw Error('IndexedDB unavailable');
        request=factory.open('pianoroll-local-library',1);
        request.onupgradeneeded=()=>{const db=request.result;for(const name of ['scores','catalog'])if(!db.objectStoreNames.contains(name))db.createObjectStore(name,{keyPath:'id'});};
        request.onsuccess=()=>{const db=request.result;db.onversionchange=()=>{db.close();dbPromise=null;};db.onclose=()=>{dbPromise=null;};finish(null,db);};
        request.onerror=()=>finish(request.error||Error('Storage open failed'));
        request.onblocked=()=>finish(Error('Storage upgrade blocked'));
      }catch(e){finish(e);}
    }).catch(e=>{dbPromise=null;throw e;});
    return dbPromise;
  }
  async function transaction(stores,mode,run){
    const db=await open();
    return new Promise((resolve,reject)=>{
      let tx,result,settled=false;
      const finish=(err)=>{if(settled)return;settled=true;clearTimeout(timer);err?reject(err):resolve(result);};
      const timer=setTimeout(()=>{try{tx?.abort();}catch{}finish(Error('Storage transaction timed out'));},timeoutMs);
      try{
        tx=db.transaction(stores,mode);
        tx.oncomplete=()=>finish();
        tx.onabort=()=>finish(tx.error||Error('Storage transaction aborted'));
        tx.onerror=()=>{}; // Default IndexedDB error handling aborts the transaction.
        run(tx,value=>{result=value;});
      }catch(e){try{tx?.abort();}catch{}finish(e);}
    });
  }
  const validMeta=e=>e&&typeof e.id==='string'&&/^[a-f0-9]{64}$/.test(e.id)&&typeof e.title==='string'&&typeof e.fileName==='string'&&Number.isFinite(e.updatedAt);
  const metadata=r=>({id:r.id,title:r.data.title,fileName:r.fileName,review:r.data.review.state,scoreCheck:r.data.review.scoreCheck,notes:r.data.notes.length,updatedAt:r.updatedAt,persisted:r.persisted});
  return {
    async save({id,data,fileName}){
      if(typeof id!=='string'||!/^[a-f0-9]{64}$/.test(id))throw Error('Invalid score fingerprint');
      const record={id,data:copy(data),fileName:String(fileName||data.title+'.pianoroll.json'),updatedAt:Date.now(),persisted:false};
      // Complete copying and metadata projection before publishing a session
      // record. An invalid input must not poison later list/load operations.
      const entry=metadata(record);
      if(!validMeta(entry))throw Error('Invalid score metadata');
      // Keep a usable in-session copy even when private mode or quota blocks storage.
      memory.set(id,record);
      try{
        await transaction(['scores','catalog'],'readwrite',tx=>{
          tx.objectStore('scores').put({...record,persisted:true});
          tx.objectStore('catalog').put({...entry,persisted:true});
        });
        record.persisted=true;
        entry.persisted=true;
        if(memory.get(id)===record)memory.delete(id);
        return {saved:true,entry,warning:''};
      }catch{return {saved:false,entry,warning};}
    },
    async list(){
      let entries=[],problem='';
      try{entries=await transaction(['catalog'],'readonly',(tx,set)=>{const r=tx.objectStore('catalog').getAll();r.onsuccess=()=>set(r.result);});}
      catch{problem='暂时无法读取本机曲库；已存文件可能仍在。可继续导入练习，未能保存的副本仅本次可用。请保留原文件。';}
      const merged=new Map((Array.isArray(entries)?entries:[]).filter(validMeta).map(e=>[e.id,{...e,persisted:true}]));
      for(const r of memory.values())merged.set(r.id,metadata(r));
      return {entries:[...merged.values()].sort((a,b)=>b.updatedAt-a.updatedAt||a.title.localeCompare(b.title)),warning:problem};
    },
    async load(id){
      if(memory.has(id))return copy(memory.get(id));
      const record=await transaction(['scores'],'readonly',(tx,set)=>{const r=tx.objectStore('scores').get(id);r.onsuccess=()=>set(r.result);});
      if(!record||record.id!==id||!record.data)throw Error('本机没有这份曲谱副本，请重新导入原文件。');
      return record;
    }
  };
}

export {TPQ,createTimelineAxis,clamp,noteName,onsetTicks,nextOnset,previousOnset,keyboardGeometry,scoreRange,tickY,physicalKeyNotes,eventLanes,noteHorizontalBounds,scoreFingerprint,createIntervalIndex,own,parseScoreDocument,createLocalScoreLibrary};
