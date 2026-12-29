const CACHE_NAME = 'absen-kemenag-llg-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Network-first so Firebase & Apps Script data stays live
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});