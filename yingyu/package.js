// vlesson 1.0.0 • local, read only. No paths from a lesson are ever opened.
const MB=1024*1024, LIMIT=512*MB;
function check(ok,msg='课包结构不完整，请重新导出。'){if(!ok)throw new Error(msg)}
function verifyLesson(m){
  check(m.format==='video-language' && m.version==='1.0.0','需要映语 1.0.0 课包。');
  const {languages,sourceLanguage:src,cues,chapters,lexicon,durationMs,wordAudioMs,wave}=m;
  const validId=v=>typeof v==='string'&&/^[a-z0-9][a-z0-9._-]{0,95}$/i.test(v);
  const words=s=>typeof s==='string'&&s.trim().length;
  const span=(t,start,end)=>Array.isArray(t)&&t.length===2&&t.every(Number.isSafeInteger)&&t[0]>=start&&t[0]<t[1]&&t[1]<=end;
  check(validId(m.id)&&Number.isSafeInteger(m.revision)&&m.revision>0&&words(m.title));
  check(Number.isSafeInteger(durationMs)&&durationMs>0&&durationMs<=21600000&&Number.isSafeInteger(wordAudioMs)&&wordAudioMs>0);
  check(Array.isArray(wave)&&wave.length>=16&&wave.length<=10000&&wave.every(a=>Number.isInteger(a)&&a>=0&&a<=100));
  check(Array.isArray(languages)&&languages.length>=2&&languages.length<=16&&languages.every(l=>words(l.name)&&validId(l.code)));
  const codes=new Set(languages.map(l=>l.code));
  check(codes.size===languages.length&&codes.delete(src));
  check(Array.isArray(cues)&&cues.length&&cues.length<=20000&&Array.isArray(chapters)&&chapters.length&&chapters.length<=80);
  const ids=new Map();
  cues.forEach((c,i)=>{
    check(validId(c.id)&&!ids.has(c.id)&&words(c.text[src])&&Array.isArray(c.words)&&c.words.length);
    ids.set(c.id,i);
    for(const k of ['original','guide']){
      check(span(c[k],i?cues[i-1][k][1]:0,durationMs),'第 '+(i+1)+' 句的音轨时间有误。');
      for(const w of c.words)check(span(w[k],...c[k]));
    }
    let p=0;
    for(const w of c.words){
      const q=c.text[src].indexOf(w.text,p), a=lexicon[w.ref];
      check(words(w.text)&&q>=p&&Object.hasOwn(lexicon,w.ref)&&words(a.lemma)&&words(a.gloss)&&span(a.sound,0,wordAudioMs));
      p=q+w.text.length;
    }
    for(const lang of codes){
      const parts=c.links[lang];
      check(Array.isArray(parts)&&parts.length&&parts.every(p=>words(p.text)&&Number.isInteger(p.word)&&c.words[p.word])&&parts.map(p=>p.text).join('')===c.text[lang]);
    }
  });
  let last=-1;
  chapters.forEach((h,i)=>{
    const n=ids.get(h.first);
    check(words(h.title)&&n>last&&(i||n===0),'章节起点有误。');
    h.index=last=n;
  });
}

// Replace unselected tracks with equal-size free boxes. mdat bytes and chunk offsets stay intact.
function tracksOf(bytes){
  const bad='无法读取双音轨，请重新导出 H.264 + 双 AAC 课包。';
  const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.length);
  const type=at=>String.fromCharCode(...bytes.subarray(at,at+4));
  function boxes({start=0,end=bytes.length}={},name){
    const out=[];
    for(let p=start;p<end;){
      check(p+8<=end,bad);
      let size=view.getUint32(p), h=8;
      if(size===1){size=Number(view.getBigUint64(p+8));h=16}
      else if(size===0)size=end-p;
      check(size>=h&&p+size<=end,bad);
      if(type(p+4)===name)out.push({at:p,start:p+h,end:p+size});
      p+=size;
    }
    return out;
  }
  function single(b,k){let list=boxes(b,k);check(list.length===1,bad);return list[0]}
  const moov=single(undefined,'moov');
  check(!boxes(moov,'mvex').length,'网页端暂不支持分片视频。');
  const tracks=boxes(moov,'trak').map(t=>{
    const hd=single(single(t,'mdia'),'hdlr'), head=single(t,'tkhd');
    check(hd.start+12<=hd.end&&head.start+4<=head.end,bad);
    return {type:type(hd.start+8),name:t.at+4-moov.at,flag:head.start+3-moov.at};
  });
  const audio=tracks.filter(t=>t.type==='soun');
  check(audio.length===2&&tracks.filter(t=>t.type==='vide').length===1,bad);
  const prefix=new Blob([bytes.subarray(0,moov.at)]), suffix=new Blob([bytes.subarray(moov.end)]);
  return function stream(mode,listen){
    const part=bytes.slice(moov.at,moov.end);
    for(const t of tracks){
      if(t===audio[mode==='original'?0:1]||(!listen&&t.type==='vide'))part[t.flag]|=1;
      else part.set([102,114,101,101],t.name);
    }
    return new Blob([prefix,part,suffix],{type:listen?'audio/mp4':'video/mp4'});
  };
}
async function unpack(file){
  check(file.size<=LIMIT,'网页端支持 512 MiB 以内的课包。大文件请用桌面版。');
  const sizes=new Map([['manifest.json',16],['media.mp4',512],['words.m4a',128],['poster.jpg',16],['chapters.jpg',32]]);
  const seen=new Set();
  let total=0, files;
  try{
    files=fflate.unzipSync(new Uint8Array(await file.arrayBuffer()),{filter:f=>{
      total+=f.originalSize;
      check(sizes.has(f.name)&&!seen.has(f.name)&&f.originalSize>0&&f.originalSize<=sizes.get(f.name)*MB&&total<=LIMIT&&[0,8].includes(f.compression));
      seen.add(f.name);
      return true;
    }});
  }catch{throw new Error('文件格式、解压大小或内容不符。请选择完整的 .vlesson 课包（展开后 ≤ 512 MiB）。')}
  check(seen.size===5);
  const m=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(files['manifest.json']));
  verifyLesson(m);
  indexGrammar(m);
  for(const k of sizes.keys()){
    if(k==='manifest.json')continue;
    const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',files[k]));
    check(digest.map&&Array.from(digest,n=>n.toString(16).padStart(2,'0')).join('')===m.sha256[k],k+' 校验失败，请重新获取完整课包。');
  }
  const stream=tracksOf(files['media.mp4']);
  const urls=new Map();
  function get(k,build){
    if(!urls.has(k))urls.set(k,URL.createObjectURL(build()));
    return urls.get(k);
  }
  return {m,
    image:k=>get(k,()=>new Blob([files[k+'.jpg']],{type:'image/jpeg'})),
    words:get('words',()=>new Blob([files['words.m4a']],{type:'audio/mp4'})),
    media:(track,pure)=>get(track+pure,()=>stream(track,pure)),
    dispose(){urls.forEach(u=>URL.revokeObjectURL(u));urls.clear()}};
}

// A course stays in this browser. IndexedDB accepts File/Blob without base64 conversion.
function shelf(action,id,payload){
  return new Promise((resolve,reject)=>{
    const open=indexedDB.open('yingyu.classes',1);
    open.onupgradeneeded=()=>open.result.createObjectStore('file');
    open.onerror=()=>reject(open.error);
    open.onsuccess=()=>{
      const db=open.result, tx=db.transaction('file',payload||action==='delete'?'readwrite':'readonly');
      const table=tx.objectStore('file');
      const req=action==='keys'?table.getAllKeys():action==='delete'?table.delete(id):payload?table.put(payload,id):table.get(id);
      tx.oncomplete=()=>{db.close();resolve(req.result)};
      tx.onabort=()=>{db.close();reject(tx.error)};
    };
  });
}

// Each occurrence belongs to one unit, which can extend over several caption cues.
function indexGrammar(m){
  const embedded=Object.hasOwn(m,'grammar');
  const rows=embedded?m.grammar:grammarLessons.find(x=>x.id===m.id&&x.revision===m.revision&&x.media===m.sha256?.['media.mp4'])?.grammar;
  for(const c of m.cues)delete c.syntax;
  if(!embedded&&!rows)return;
  const text=(s,max)=>typeof s==='string'&&s.trim().length>0&&s.length<=max;
  const seq=(xs,max)=>Array.isArray(xs)&&xs.length&&xs.length<=max;
  let first=0;
  function must(ok){check(ok,'第 '+(first+1)+' 条字幕的语法与原词不匹配。')}
  try{
    must(seq(rows,m.cues.length));
    const contextual=rows.some(g=>g&&Object.hasOwn(g,'context'));
    let passage=null;
    for(const unit of rows){
      must(text(unit?.kind,64)&&text(unit.summary,180)&&seq(unit.cues,64)&&seq(unit.parts,128)&&seq(unit.words,512));
      if(contextual){
        const ctx=unit.context;
        must(text(ctx?.role,24)&&text(ctx.note,180));
        if(Object.hasOwn(ctx,'lead')){
          must(text(ctx.lead,64));passage=[];
        }
        must(passage&&passage.length<64);
        passage.push({first,last:first+unit.cues.length-1,role:ctx.role,note:ctx.note,lead:ctx.lead});
      }
      const at=[], positions=[],starts=[];
      for(const [k,id] of unit.cues.entries()){
        const c=m.cues[first+k];
        must(c&&c.id===id);
        starts.push(at.length);
        const raw=c.text[m.sourceLanguage];
        let p=0;
        for(const [n,w] of c.words.entries()){
          const a=unit.words[at.length];
          must(a&&a.text===w.text&&text(a.pos,52)&&text(a.role,52)&&text(a.why,180)&&
            ['gloss','lemma'].every(t=>!Object.hasOwn(a,t)||text(a[t],80)));
          const index=raw.indexOf(w.text,p);
          must(index>=p);
          positions.push(index);p=index+w.text.length;
          at.push({cue:first+k,n,word:w});
        }
        const end=at.length;
        for(let j=starts[k];j<end;j++){
          at[j].label=raw.slice(j===starts[k]?0:positions[j],j+1<end?positions[j+1]:raw.length);
          if(j+1===end&&k+1<unit.cues.length)at[j].label+=' ';
        }
      }
      must(at.length===unit.words.length);
      let offset=0;
      const parts=unit.parts.map(part=>{
        must(text(part?.role,36)&&text(part.note,180)&&Number.isInteger(part.size)&&part.size>=1&&part.size<=at.length-offset);
        const start=offset;offset+=part.size;
        return {...part,start,end:offset,label:at.slice(start,offset).map(v=>v.label).join('').trim()};
      });
      must(offset===at.length);
      for(const [k,start] of starts.entries())m.cues[first+k].syntax={unit,at,parts,start,first,passage};
      first+=unit.cues.length;
    }
    must(first===m.cues.length);
  }catch(error){
    // A different edit of the same legacy video must never inherit unrelated tags.
    for(const c of m.cues)delete c.syntax;
    if(embedded)throw error;
  }
}
