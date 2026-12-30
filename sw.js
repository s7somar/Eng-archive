const C='eng-archive-v2';
const SDK=['app','auth','firestore'].map(n=>'https://www.gstatic.com/firebasejs/13.4.0/firebase-'+n+'.js');
const FONT='https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{
  await c.addAll(['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png']);
  await Promise.allSettled([...SDK,FONT].map(u=>c.add(u)));
}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  const mine=u.origin===location.origin,lib=/(^|\.)(gstatic\.com|fonts\.googleapis\.com)$/.test(u.hostname);
  if(e.request.method!=='GET'||!(mine||lib))return;
  const net=()=>fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}return r});
  e.respondWith(mine?net().catch(()=>caches.match(e.request,{ignoreSearch:true})):caches.match(e.request).then(h=>h||net()));
});
