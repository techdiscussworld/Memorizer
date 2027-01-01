const C="hifz-906f9b38",F=["./", "index.html", "lateef.woff2", "manifest.json", "icon-180.png", "icon-192.png", "icon-512.png", "audio/khutbah.mp3"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^(hifz|khutbah|sharh94)-/.test(x)&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!="GET")return;e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreVary:true})).then(h=>h||fetch(e.request)))});
