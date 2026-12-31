// Cache isolata per percorso, anche con più progetti sullo stesso dominio.
const PREFIX = 'tesauron:' + self.registration.scope + ':static-';
const CACHE = PREFIX + 'v2';
const FILES = ['./', './index.html', './styles.css', './app.js', './manifest.webmanifest', './icon.svg'];
const urls = new Set(FILES.map(file => new URL(file, self.registration.scope).href));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES.map(path => new Request(path, {cache: 'reload'})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter(key => key.startsWith(PREFIX) && key !== CACHE);
    await Promise.all(old.map(key => caches.delete(key)));
    // La vecchia cache non era separata per progetto: elimina solo i nostri URL.
    const legacy = 'iron-log-static-v1';
    if (await caches.has(legacy)) {
      const cache = await caches.open(legacy);
      await Promise.all([...urls].map(url => cache.delete(url)));
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !urls.has(request.url)) return;
  event.respondWith((async () => {
    const cached = await (await caches.open(CACHE)).match(request);
    return cached || fetch(request);
  })());
});
