// TESAURON 1.4 Beta 1. Cambiare RELEASE insieme ai suffissi ?v= nell'HTML.
const RELEASE = '1.4.0-beta.1';
const PREFIX = 'tesauron:' + self.registration.scope + ':static-';
const CACHE = PREFIX + RELEASE;
const absolute = path => new URL(path, self.registration.scope).href;
const shell = ['./','./index.html','./styles.css','./app.js','./training.webp','./tutorials.js','./manifest.webmanifest','./icon.svg','./worker.min.js','./tesseract.min.js','./ita.traineddata.gz','./tesseract-core-lstm.wasm.js'];
const resources = new Map();
for (const path of shell) {
  const name = absolute(path);
  const target = absolute(path === './' ? './index.html' : path) + '?v=' + RELEASE;
  resources.set(name, target);
  resources.set(name + '?v=' + RELEASE, target);
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // Una sola versione per pagina, script, grafica e icone.
    const files = [...new Set(resources.values())];
    await cache.addAll(files.map(url => new Request(url, {cache:'reload'})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k=>k.startsWith(PREFIX) && k!==CACHE).map(k=>caches.delete(k)));
    // Non rimuovere le cache di altre applicazioni, né toccare localStorage.
    const legacy = 'iron-log-static-v1';
    if (keys.includes(legacy)) {
      const cache = await caches.open(legacy);
      await Promise.all(shell.map(path=>cache.delete(absolute(path))));
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  // Un link con parametri deve poter riaprire l'app anche senza rete.
  if (request.mode === 'navigate') url.search = '';
  const key = resources.get(url.href);
  if (!key) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return (await cache.match(key)) || fetch(request);
  })());
});
