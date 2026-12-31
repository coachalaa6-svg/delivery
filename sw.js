// بيحفظ التطبيق على الموبايل علشان يفتح من غير نت
const C='route-v3';
const FILES=['./','index.html','team.js','https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl.js','https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl.css','https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;800&display=swap'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(FILES.map(f=>c.add(f)))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 const own=u.origin===location.origin,lib=/jsdelivr|fonts\.(googleapis|gstatic)/.test(u.host);if(!own&&!lib)return;
 const net=()=>(own?fetch(r.url,{cache:'no-cache'}):fetch(r)).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x});
 e.respondWith(own?net().catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('index.html'))):caches.match(r).then(x=>x||net()))});
