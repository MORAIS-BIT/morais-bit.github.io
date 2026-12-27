const V='gm-empresa-14',A=['./','index.html','campo.css','campo.js','rotas.js','pedras.js','manifest.json','icone.png','lib/leaflet.css','lib/leaflet.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('gm-empresa-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
/* internet primeiro; se demorar mais de 2,5 s, ou o servidor der erro, abre o que esta guardado e atualiza por tras */
let lenta=0;
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;let ja=false;const rede=fetch(e.request,{cache:'no-cache'}).then(r=>{ja=true;lenta=0;if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(k=>k.put(e.request,c)).catch(()=>{}))}return r}),guardado=()=>caches.open(V).then(k=>k.match(e.request,{ignoreSearch:true}));
 e.waitUntil(rede.then(()=>{},()=>{}));
 e.respondWith(Promise.race([rede.then(r=>r.ok?r:Promise.reject(r)),new Promise((_,n)=>setTimeout(()=>{if(!ja)lenta=Date.now();n()},Date.now()-lenta<30000?0:2500))]).catch(()=>guardado().then(r=>r||rede)))});
