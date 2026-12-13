// Executed inside the generated Workbox Service Worker (/sw.js)
// Immediately activates the new worker, purges legacy v1/v2 caches, and claims all tabs.
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      try {
        const cacheNames = await caches.keys();
        await Promise.all(
          cacheNames
            .filter(
              (name) =>
                !name.includes('fidetv-pwa-v3') &&
                !name.endsWith('-v3')
            )
            .map((name) => caches.delete(name))
        );
      } catch {
        // Ignore cache cleanup errors
      }
      await self.clients.claim();
    })()
  );
});
