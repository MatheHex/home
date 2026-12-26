// Keep this scope isolated from the rest of the MatheHex portfolio.
const scope=self.registration.scope;
const prefix='focus-v3|'+scope+'|';
const name=prefix+'b3989298da6cba33';
const assets={"icons/app-192.png": "8aeae1aba89136e2a0ee8d03b08d91308883b3cb25dcbd7d10b3f0199b86baa3", "icons/app-512.png": "c3e03150fab09a27d79936c0d1ca48ebb85be147e57102cf658b4db2c6d9c05d", "icons/apple-touch-icon.png": "56e296f82cc3f8132ecde4ba5edcc31d4897cebb5edade3d3b14a8ffd276e856", "manifest.webmanifest": "4ced0d0881abec1f8625984f79daf2f7f894e9def15f00d68d48464212d6e6a1", "": "5ca3c51cda610bce118e8a91341073551a500d8e82804c1d6160a9169cf60944"};

self.addEventListener('install',event=>event.waitUntil((async()=>{
  const responses=await Promise.all(Object.entries(assets).map(async([path,digest])=>{
    const url=scope+path;
    const response=await fetch(url,{cache:'reload'});
    if(!response.ok||response.redirected)throw Error('Release unavailable');
    const hash=await crypto.subtle.digest('SHA-256',await response.clone().arrayBuffer());
    const hex=Array.from(new Uint8Array(hash),x=>x.toString(16).padStart(2,'0')).join('');
    if(hex!==digest)throw Error('Mixed versions');
    return [url,response];
  }));
  const cache=await caches.open(name);
  await Promise.all(responses.map(([url,response])=>cache.put(url,response)));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const k of await caches.keys()){
    if(k!==name&&(k.startsWith(prefix)||k.startsWith('focus-v2-'+scope+'-')))await caches.delete(k);
  }
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const r=event.request;
  if(r.method!=='GET'||!r.url.startsWith(scope))return;
  const relative=new URL(r.url).pathname.slice(new URL(scope).pathname.length);
  const path=relative==='index.html'?'':relative;
  if(!Object.hasOwn(assets,path))return;
  event.respondWith((async()=>{
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),4000);
    try{
      const response=await fetch(r,{signal:controller.signal});
      if(response.ok)return response;
    }catch{}finally{clearTimeout(timer);}
    const cache=await caches.open(name);
    return (await cache.match(scope+path))||Response.error();
  })());
});
