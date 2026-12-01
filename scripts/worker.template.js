const scope = self.registration.scope;
const prefix = 'concrete-beam:' + scope + ':';
const cacheName = prefix + '__VERSION__';
const files = /* FILES */ [];
const urls = files.map((file) => new URL(file, scope).href);
const shell = new URL('index.html', scope).href;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(
    urls.map((url) => new Request(url, {cache: 'reload'}))
  )));
});
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== cacheName) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;
  const target = request.mode === 'navigate' ? shell : request.url;
  if (!urls.includes(target)) return;
  event.respondWith(caches.open(cacheName).then(async (cache) =>
    (await cache.match(target)) || fetch(request)
  ));
});
