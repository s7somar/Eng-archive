const C='eng-archive-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  const mine=u.origin===location.origin,lib=/(^|\.)(gstatic\.com|fonts\.googleapis\.com)$/.test(u.hostname);
  if(e.request.method!=='GET'||!(mine||lib))return;
  const net=()=>fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}return r});
  e.respondWith(mine?net().catch(()=>caches.match(e.request,{ignoreSearch:true})):caches.match(e.request).then(h=>h||net()));
});
