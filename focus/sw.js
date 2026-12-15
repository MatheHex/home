const scope=self.registration.scope;
const prefix='focus-v2-'+scope+'-';
const cacheId=prefix+'4fad5b42133edc9b';
const entries={"manifest.webmanifest": "a1a9ced45328c839e22b60f5ed1700d6cecbfdc0cc01e9b11081ed058a1d9d67", "icons/app-192.png": "4ed4e2101f55570e5ef6a1a8c8c7e62de11cf52a238eecd43af50a56688093fd", "icons/app-512.png": "9114996be072cc83567c0d525146f4183d2e4a1144c82bfc591dd610eedff394", "icons/apple-touch-icon.png": "4db6512f5d5fd552c83d863967f9deb3e0abe6bbfb93a8935f21fcaf74bf8ff3", "": "dbe884275ec5ad34a06061c408d4bcfcc8998e9986ea6754e8550597eadd774d"};
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const files=await Promise.all(Object.entries(entries).map(async ([path,hash])=>{
    const url=new URL(path,scope).href;
    const r=await fetch(url,{cache:'reload'});
    if(!r.ok)throw Error('asset unavailable');
    const buf=await crypto.subtle.digest('SHA-256',await r.clone().arrayBuffer());
    const hex=Array.from(new Uint8Array(buf),v=>v.toString(16).padStart(2,'0')).join('');
    if(hash!==hex)throw Error('version mismatch');
    return [url,r];
  }));
  const cache=await caches.open(cacheId);
  await Promise.all(files.map(([url,r])=>cache.put(url,r)));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const k of await caches.keys()){
    if(k.startsWith(prefix)&&k!==cacheId)await caches.delete(k);
  }
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||!req.url.startsWith(scope))return;
  const path=new URL(req.url).pathname.slice(new URL(scope).pathname.length);
  const key=path==='index.html'?'':path;
  if(!Object.hasOwn(entries,key))return;
  event.respondWith((async()=>{
    try{
      const r=await fetch(req);
      if(r.ok)return r;
    }catch{}
    return (await (await caches.open(cacheId)).match(scope+key))||Response.error();
  })());
});
