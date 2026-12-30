const NAMA='kuis-krama-1',ISI=['./','index.html','manifest.webmanifest','ikon-192.png','ikon-512.png','ikon-maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAMA).then(c=>c.addAll(ISI)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('kuis-krama-')&&n!=NAMA).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Utamakan versi terbaru dari internet, pakai simpanan saat luring
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const s=r.clone();e.waitUntil(caches.open(NAMA).then(c=>c.put(e.request,s)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
