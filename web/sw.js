/* Terraform Control (web) - keeps a copy of the editor so it works offline. A newer version is always fetched first when there is a
   connection. Copyright (C) 2026 Jon Solberg. GPL v3 or later, see LICENSE. */
const CACHE = 'terraform-control';   // jonsolberg.github.io is shared by all the editors, so each has its own name
const FILES = ['./', 'manifest.webmanifest', 'img/icon-192.png', 'img/icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const r = await fetch(e.request, { cache: 'no-cache', signal: AbortSignal.timeout(5000) });
      if (r.ok) await cache.put(e.request, r.clone());
      return r;
    } catch (x) { return await cache.match(e.request, { ignoreSearch: true }) || Response.error(); }
  })());
});
