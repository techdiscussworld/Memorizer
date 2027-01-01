const C="khutbah-19c2e440",F=["./", "index.html", "lateef.woff2", "manifest.json", "icon-180.png", "icon-192.png", "icon-512.png", "audio.mp3"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("khutbah-")&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!="GET")return;e.respondWith(caches.match(e.request).then(h=>h||fetch(e.request)))});
