// Executed inside the generated Workbox Service Worker (/sw.js)
// Immediately activates the new worker, purges legacy v1/v2 caches, and claims all tabs.
// IMPORTANT: never delete Workbox's precache ('workbox-precache-v2-...').
// Doing so on activate broke navigation handling and made deep links and
// refreshes fail with ERR_FAILED for returning visitors.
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
                !name.includes('workbox-precache') &&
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

// Device notifications for Live Scores: tapping one opens the scores page.
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || '/live-scores';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ('focus' in client) {
          client.navigate(url).catch(() => {});
          return client.focus();
        }
      }
      return self.clients.openWindow(url);
    })
  );
});
