const CACHE_NAME = 'didimax-v1';
const ASSETS = [
  '/mobile.html',
  '/index.html',
  '/css/variables.css',
  '/css/components.css',
  '/css/main.css',
  '/css/mobile.css',
  '/js/data.js',
  '/js/theme.js',
  '/js/chart.js',
  '/js/marketWatch.js',
  '/js/app.js',
  '/js/mobile.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
