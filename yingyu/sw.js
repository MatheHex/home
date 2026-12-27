const cache='yingyu-shell-2';
const files=['./','index.html','mark.svg','express.svg','express.vlesson','downfall.jpg','studio.css?v=2','fflate.js','package.js','studio.js?v=2','downfall.js'];
const urls=new Map(files.map(v=>{const url=new URL(v,self.registration.scope);return [url.pathname,url.href]}));
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(cache);
  await c.addAll(files.map(v=>new Request(v,{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('yingyu-shell-')&&k!==cache)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url),key=urls.get(u.pathname);
  if(u.origin===self.location.origin&&key)e.respondWith(caches.open(cache).then(c=>c.match(key)).then(r=>r||fetch(e.request)));
});
