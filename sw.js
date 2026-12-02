const CACHE_NAME = 'nkxc-pwa-v2';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './assets/icons/icon.svg',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/fonts/be-vietnam-pro-400-latin.woff2',
  './assets/fonts/be-vietnam-pro-400-latin-ext.woff2',
  './assets/fonts/be-vietnam-pro-500-latin.woff2',
  './assets/fonts/be-vietnam-pro-500-latin-ext.woff2',
  './assets/fonts/be-vietnam-pro-600-latin.woff2',
  './assets/fonts/be-vietnam-pro-600-latin-ext.woff2',
  './assets/fonts/be-vietnam-pro-700-latin.woff2',
  './assets/fonts/be-vietnam-pro-700-latin-ext.woff2',
  './assets/fonts/be-vietnam-pro-800-latin.woff2',
  './assets/fonts/be-vietnam-pro-800-latin-ext.woff2',
  './assets/fonts/jetbrains-mono-latin.woff2',
  './assets/fonts/jetbrains-mono-latin-ext.woff2'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
