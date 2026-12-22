const V='hofglut-1';
const KERN=['./','index.html','assets/css/fonts.css?v=1','assets/css/hofglut.css?v=1','assets/js/hofglut.js?v=1','assets/img/weide-m.webp','assets/img/icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(KERN)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin||r.headers.has('range'))return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).catch(()=>caches.match('index.html')));return}
 e.respondWith(caches.match(r).then(h=>h||fetch(r).then(a=>{if(a.ok&&/\.(webp|woff2|png|css|js)/.test(r.url)){const k=a.clone();caches.open(V).then(c=>c.put(r,k))}return a})))});
