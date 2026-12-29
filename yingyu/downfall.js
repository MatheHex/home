'use strict';
// Public lessons are fetched on demand and kept apart from user imports.
(()=>{
  const path='downfall-r3.vlesson', size=23619380;
  const sha='c6d14ab9809edfc135b241e1c350d00f3b45b7b8ab1a50946dd775e909e7299e';
  let request=null, offline=false;
  const store=window.caches?caches.open('yingyu-public-lessons-v1').catch(()=>null):Promise.resolve(null);
  function update(){
    if(request)return;
    $('movieState').textContent=offline?'✓　已缓存':'23.6 MB';
    try{
      const saved=JSON.parse(localStorage.getItem('yingyu.progress.de.downfall.order'));
      $('openMovie').textContent=saved?.cue?'继续学习　▶':'进入课程　▶';
    }catch{}
  }
  async function valid(blob){
    if(!blob||blob.size!==size)return false;
    const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',await blob.arrayBuffer()));
    return Array.from(digest,n=>n.toString(16).padStart(2,'0')).join('')===sha;
  }
  async function load(signal){
    const cache=await store;
    const cached=await cache?.match(path).catch(()=>null);
    if(cached){
      const blob=await cached.blob().catch(()=>null);
      if(await valid(blob)){offline=true;return blob}
      offline=false;
      await cache.delete(path).catch(()=>{});
    }
    $('movieState').textContent='正在连接…';
    const response=await fetch(path,{signal,cache:'no-store'});
    if(!response.ok)throw Error('download');
    let blob;
    if(response.body){
      const reader=response.body.getReader(), parts=[];
      let count=0;
      while(true){
        const {value,done}=await reader.read();
        if(done)break;
        count+=value.length;
        if(count>size){await reader.cancel();throw Error('corrupt')}
        parts.push(value);
        $('amount').value=count;
        $('movieState').textContent='下载 '+Math.floor(100*count/size)+'%';
      }
      blob=new Blob(parts,{type:'application/octet-stream'});
    }else blob=await response.blob();
    $('movieState').textContent='校验中…';
    if(!await valid(blob))throw Error('corrupt');
    if(!signal.aborted&&cache){
      try{await cache.put(path,new Response(blob));offline=true}catch{offline=false}
    }
    return blob;
  }
  function pending(yes){
    for(const id of ['sample','drop','saved'])$(id).inert=yes;
    $('movieActions').hidden=yes;$('movieProgress').hidden=!yes;
    $('amount').removeAttribute('value');
    if(yes)$('movieState').textContent='正在打开…';
  }
  // Only the public course handles anchors. Imported lessons never create or consume them.
  let publicPack=null;
  function visit(){
    if(!m||pack!==publicPack||opening||pure||dlg.open)return;
    const match=/^#(de\d{3})(?:\/(passage|(?:part-)?[1-9]\d{0,2}))?$/.exec(location.hash);
    if(!match)return;
    const target=m.cues.findIndex(c=>c.id===match[1]);
    if(target<0)return;
    jump(target);micro.inspect(match[2]);
  }
  addEventListener('hashchange',visit);
  async function start(chapter=null){
    if(request||busy||m)return;
    request=new AbortController();
    const signal=request.signal;
    pending(true);
    try{
      const blob=await load(signal);
      if(signal.aborted||busy||m)return;
      $('cancelMovie').disabled=true;
      await read(blob,false,chapter);
      if(!m)return;
      if(!offline)say('浏览器未能缓存这节课，下次打开仍需联网。');
      const url=new URL(location.href);
      url.searchParams.set('course','downfall');
      if(chapter)url.searchParams.set('chapter',chapter);else url.searchParams.delete('chapter');
      history.replaceState(null,'',url);
      publicPack=pack;
      if(opening)film.addEventListener('loadedmetadata',visit,{once:true});else visit();
    }catch(e){
      if(!signal.aborted)say(e.message==='corrupt'?'电影课包不完整，请重新打开。':'未能加载电影课，请检查网络后重试。',5000);
    }finally{
      request=null;
      $('cancelMovie').disabled=false;
      pending(false);
      update();
    }
  }
  on('openMovie',()=>start());
  on('order',()=>start('order'));
  on('cancelMovie',()=>request?.abort());
  document.addEventListener('drop',e=>{
    if(request){e.preventDefault();e.stopImmediatePropagation();$('drop').classList.remove('over')}
  },true);
  new MutationObserver(()=>{if(!$('library').hidden)publicPack=null;update()}).observe($('library'),{attributes:true,attributeFilter:['hidden']});
  const params=new URLSearchParams(location.search);
  if(params.get('course')==='downfall'){
    start(params.get('chapter')==='order'?'order':null);
  }else{
    store.then(c=>c?.match(path)).then(r=>{if(!request){offline=!!r;update()}}).catch(update);
  }
})();
