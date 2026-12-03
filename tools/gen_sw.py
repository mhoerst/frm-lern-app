#!/usr/bin/env python3
"""Erzeugt public/sw.js mit Precache-Liste und inhaltsbasierter Cache-Version."""
import hashlib, json, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
PUB = ROOT / 'public'
files = sorted(p for p in PUB.rglob('*') if p.is_file() and p.name not in ('sw.js',) and not p.name.startswith('.') and p.name != 'LICENSE')
h = hashlib.sha256()
for p in files:
    h.update(str(p.relative_to(PUB)).encode()); h.update(p.read_bytes())
version = h.hexdigest()[:12]
assets = ['./'] + ['./' + str(p.relative_to(PUB)) for p in files]
sw = f"""// Automatisch erzeugt (tools/gen_sw.py) – Offline-Cache der FRM-Lern-App
const CACHE = 'frm-lern-app-{version}';
const ASSETS = {json.dumps(assets, indent=2)};

self.addEventListener('install', (event) => {{
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
}});

self.addEventListener('activate', (event) => {{
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('frm-lern-app-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
}});

self.addEventListener('fetch', (event) => {{
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === 'navigate') {{
    event.respondWith(caches.match('./index.html').then((r) => r || fetch(req)));
    return;
  }}
  event.respondWith(
    caches.match(req, {{ ignoreSearch: true }}).then((hit) => hit || fetch(req).then((res) => {{
      if (res.ok) {{ const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }}
      return res;
    }}))
  );
}});
"""
(PUB / 'sw.js').write_text(sw)
print(f'sw.js: {len(assets)} Dateien, Version {version}')
