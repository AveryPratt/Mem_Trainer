/* Service worker for installability only: no caching, so every visit gets the latest deployed app. */
self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', () => { /* let the browser handle requests normally */ });
