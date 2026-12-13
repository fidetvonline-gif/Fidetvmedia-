// FideTV PWA service worker (manual, no build plugin)
// Network-first for pages so news and live TV stay fresh; cache is only a fallback.
const CACHE = 'fidetv-pwa-v1';
const CORE = ['/', '/manifest.webmanifest', '/icon.svg', '/icon-192.svg', '/icon-512.svg', '/icon-maskable.svg'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

function offlinePage() {
  return new Response(
    '<!doctype html><html lang="en"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>FideTV - You are offline</title></head>' +
    '<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#0B0E13;color:#fff;font-family:system-ui,sans-serif;text-align:center;padding:24px">' +
    '<main><h1 style="color:#F5C518">FideTV</h1>' +
    '<p>You are offline right now. Check your connection and try again - live TV and news will be back as soon as you reconnect.</p>' +
    '<p><a href="/" style="color:#F5C518">Try again</a></p></main></body></html>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  );
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  // Never cache streams, APIs, analytics or ads.
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put('/', copy));
          return response;
        })
        .catch(() => caches.match('/').then((cached) => cached || offlinePage()))
    );
    return;
  }

  // Static assets: stale-while-revalidate.
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
