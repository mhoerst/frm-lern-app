// Automatisch erzeugt (tools/gen_sw.py) – Offline-Cache der FRM-Lern-App
const CACHE = 'frm-lern-app-75436c8d3ac6';
const ASSETS = [
  "./",
  "./css/app.css",
  "./icons/icon-maskable.svg",
  "./icons/icon.svg",
  "./index.html",
  "./js/app.js",
  "./js/curriculum.js",
  "./js/data/content.js",
  "./js/data/formulas.js",
  "./js/data/mocks.js",
  "./js/data/mocks_extra.js",
  "./js/data/part2.js",
  "./js/formulas.js",
  "./js/learning.js",
  "./js/mock.js",
  "./js/plan.js",
  "./js/readiness.js",
  "./js/richtext.js",
  "./js/srs.js",
  "./js/stats.js",
  "./js/store.js",
  "./manifest.webmanifest",
  "./vendor/katex/katex.min.css",
  "./vendor/katex/katex.min.js"
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('frm-lern-app-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    event.respondWith(caches.match('./index.html').then((r) => r || fetch(req)));
    return;
  }
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }))
  );
});
