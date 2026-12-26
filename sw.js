// Offline support. Bump VERSION with every release: phones pick up the new files on the next launch.
const VERSION = 'yaz-v2.0.1';
const ASSETS = ['./', 'index.html', 'styles.css', 'library.js', 'app.js', 'montserrat.woff', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
const CORE = 6; // the first six must be there, the rest are nice to have

self.addEventListener('install', (e) => {
  const get = (c, a) => c.add(new Request(a, { cache: 'reload' }));
  e.waitUntil(caches.open(VERSION)
    .then((c) => Promise.all([...ASSETS.slice(0, CORE).map((a) => get(c, a)), ...ASSETS.slice(CORE).map((a) => get(c, a).catch(() => {}))]))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  // Only clear this app's old caches: other apps on the same github.io address have their own
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('yaz-') && k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then((c) => c.match(e.request, { ignoreSearch: true })).then((hit) => hit || fetch(e.request)));
});
