// Full Marks 3.2.0: cache only the local application, not third-party content or live rooms.
const CACHE='full-marks-app-v3.2.0';
const FILES=["./", "./index.html", "./manifest.webmanifest", "./assets/peerjs.js", "./assets/qrcode.js", "./assets/core.js", "./assets/live-sources.js", "./assets/engine-v2.js", "./assets/ui-v2.js", "./assets/show-sources.js", "./assets/countries.js", "./assets/known.js", "./assets/extras.js", "./assets/family.js", "./assets/setup.js", "./assets/game-show.js", "./assets/show.css", "./assets/bootstrap.js", "./assets/icon-192.png", "./assets/icon-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('full-marks-app-')&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 const isApp=FILES.some(f=>new URL(f,self.registration.scope).pathname===url.pathname);
 if(!isApp&&req.mode!=='navigate')return;
 event.respondWith(fetch(req).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(req,copy))}return r}).catch(async()=>{const cached=await caches.match(req,{ignoreSearch:true});if(cached)return cached;if(req.mode==='navigate')return caches.match(new URL('./index.html',self.registration.scope).href);return new Response('Offline resource unavailable',{status:503})}));
});
