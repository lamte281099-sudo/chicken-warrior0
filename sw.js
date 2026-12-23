const C='cw12-v1';
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon.png','icon192.png'])).then(()=>skipWaiting()));
self.onfetch=e=>e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request)));
