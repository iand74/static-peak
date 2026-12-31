const V='static-peak-4baac178',CORE=["./", "three.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "big-shoulders-display-latin-700-normal.woff2", "big-shoulders-display-latin-900-normal.woff2", "saira-condensed-latin-500-normal.woff2", "saira-condensed-latin-700-normal.woff2"],MUSIC=["track1.mp3", "track2.mp3", "track3.mp3", "track4.mp3", "track5.mp3", "track6.mp3"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!=V&&k.startsWith('static-peak-'))await caches.delete(k);await self.clients.claim();
 const c=await caches.open(V);for(const m of MUSIC)if(!await c.match(m))await c.add(m).catch(()=>{})})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 const keep=async res=>{if(res.status==200)(await caches.open(V)).put(r,res.clone());return res};
 if(r.mode=='navigate')e.respondWith(fetch(r).catch(async()=>await caches.match('./',{ignoreSearch:true})||Response.error()));
 else e.respondWith(caches.match(r).then(m=>m||fetch(r).then(async x=>keep(x))))});
