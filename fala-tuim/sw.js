// Guarda o aplicativo no aparelho para abrir sem internet. A página busca versão nova quando há internet.
const C='fala-tuim-3d-1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('fala-tuim-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.includes('/fala-tuim/'))return;
 const guarda=r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r};
 if(e.request.mode==='navigate')e.respondWith(Promise.race([fetch(e.request).then(guarda),new Promise((_,n)=>setTimeout(n,3500))]).catch(()=>caches.match(e.request).then(r=>r||fetch(e.request))));
 else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(guarda)))});
