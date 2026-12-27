const cache='yingyu-shell-1';
const files=['./','index.html','mark.svg','express.svg','express.vlesson','studio.css','fflate.js','package.js','studio.js'];
const urls=new Set(files.map(v=>new URL(v,self.registration.scope).href));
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
  const u=new URL(e.request.url);u.search='';u.hash='';
  if(urls.has(u.href))e.respondWith(caches.open(cache).then(c=>c.match(u.href)).then(r=>r||fetch(e.request)));
});
