const CACHE = 'rt-v2.9';
const FILES = ['./', './index.html', './manifest.json', './icon.png', './press-banca.png', './fichas-1.png', './fichas-2.png', './fichas-3.png', './fichas-4.png', './fichas-5.png', './fichas-6.png', './fichas-fuerza.png', './fichas-pista.png', './ficha-esprint.png'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(event.request).catch(async () => {
    const cache = await caches.open(CACHE);
    return cache.match(event.request);
  }));
});
