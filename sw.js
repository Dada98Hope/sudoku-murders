// Caches the whole game on the first visit so it opens with no connection.
// The two values below are filled in by scripts/build.js.
const VERSION = 'baa169871e86';
const ASSETS = ["./","index.html","sudoku.html","murder.html","manifest.webmanifest","css/murder.css","css/style.css","css/sudoku.css","js/core.js","js/i18n.js","js/install.js","js/lang-cs.js","js/looks.js","js/murder-cs.js","js/murder-data.js","js/murder-engine.js","js/murder-fresh.js","js/murder-more.js","js/murder-people.js","js/murder-places.js","js/murder-stories.js","js/murder-text.js","js/murder-ui.js","js/news.js","js/portraits.js","js/sudoku-engine.js","js/sudoku-ui.js","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/icon.svg"];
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
