/* Offline-Grundgerüst: App-Hülle aus dem Cache, Rest aus dem Netz */
const C = 'rh-app-v18', CORE = ['./', 'index.html', 'app.css', 'app.js', 'neu.css', 'spotted.js', 'wischen.js', 'nacht.js', 'fotos.js', 'konto.js', 'crew.js', 'post.js', 'leiste.js', 'zurueck.js', '../daten/rh-cms.js', '../daten/rh-alben.js', 'manifest.webmanifest', '../assets/fonts/archivo.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); if (r.ok && new URL(e.request.url).origin === location.origin) caches.open(C).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request))); });
