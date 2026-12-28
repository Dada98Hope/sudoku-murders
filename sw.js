// Caches the whole game on the first visit so it opens with no connection.
// The two values below are filled in by scripts/build.js.
const VERSION = '__VERSION__';
const ASSETS = ['__ASSETS__'];
const CACHE = `sudoku-murders-${VERSION}`;

/** Download whatever is missing. Another game on the same address may have cleared our copy. */
async function restore() {
  const cache = await caches.open(CACHE);
  const have = new Set((await cache.keys()).map((r) => r.url));
  const missing = ASSETS.filter((a) => !have.has(new URL(a, location.href).href));
  if (missing.length) await cache.addAll(missing.map((url) => new Request(url, { cache: 'reload' })));
}

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    await restore();
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('sudoku-murders-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (e.request.mode === 'navigate') e.waitUntil(restore().catch(() => {})); // offline: nothing to do
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return (await cache.match(e.request, { ignoreSearch: true })) || fetch(e.request);
  })());
});
