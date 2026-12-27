// Guarda o app no celular para abrir mesmo com internet ruim (o cérebro ainda precisa de internet).
const V='vitaos-c1', MAOS='alfred-maos-1', ARQ=['./','index.html','ponte.js','sala.js','bola-alfred.webp','bola-ultron.webp','bola-atlas.webp','bola-hares.webp','encode.woff2','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(ARQ.map(a=>new Request(a,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==MAOS).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||e.request.method!=='GET')return;
  if(u.pathname.includes('/mp/')){   // leitor de mãos (uns 14 MB): baixa só na primeira vez que a câmera é usada
    e.respondWith(caches.open(MAOS).then(c=>c.match(u.pathname).then(r=>r||fetch(u.pathname).then(n=>{if(n.ok)c.put(u.pathname,n.clone());return n}))));return}
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();if(r.ok)caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
