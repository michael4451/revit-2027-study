/* Change VERSION whenever any file changes, so that installed copies update. */
const VERSION = '6';
const PREFIX = 'revit2027-study-', CACHE = PREFIX + VERSION;
const FILES = ['./', 'index.html', 'style.css', 'manifest.webmanifest', 'js/lessons-1.js', 'js/lessons-2.js', 'js/reference.js', 'js/tree.js', 'js/figures.js', 'js/dialogs.js', 'js/checks.js', 'js/practice-data.js', 'js/practice.js', 'js/app.js', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
/* Other sites on the same github.io address share this storage, so delete only our own old caches. */
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'update') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => (await c.match(r, { ignoreSearch: true })) || (r.mode === 'navigate' && await c.match('index.html')) || fetch(r)));
});
