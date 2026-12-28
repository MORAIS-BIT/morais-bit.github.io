// Guarda o aplicativo no aparelho para abrir sem internet. A página busca versão nova quando há internet.
const C='fala-tuim-3d-2',BASE=['./','voz.js','crianca-maria.js','icone.png'],RESTO=['crianca-davi.js','crianca-nina.js','crianca-leo.js','crianca-maria-meio.js','crianca-davi-meio.js','crianca-nina-meio.js','crianca-leo-meio.js'];
// Já na primeira visita guarda o necessário para abrir sem internet; o resto vem depois, um por vez.
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)))});
self.addEventListener('message',e=>{if(e.data==='resto')e.waitUntil((async()=>{const c=await caches.open(C);for(const f of RESTO)if(!await c.match(f))await c.add(f).catch(()=>{})})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('fala-tuim-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.includes('/fala-tuim/'))return;
 const guarda=r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r};
 if(e.request.mode==='navigate')e.respondWith(Promise.race([fetch(e.request).then(guarda),new Promise((_,n)=>setTimeout(n,3500))]).catch(()=>caches.match(e.request).then(r=>r||fetch(e.request))));
 else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(guarda)))});
