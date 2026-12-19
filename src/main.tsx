import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.tsx';
import './index.css';

// One-time cleanup of the old localStorage channel cache (replaced by IndexedDB).
try {
  localStorage.removeItem('fidetv_channels_cache_v3');
  localStorage.removeItem('fidetv_channels_time_v3');
  localStorage.removeItem('fidetv_channels_cache_v4');
  localStorage.removeItem('fidetv_channels_time_v4');
} catch {
  // Ignore storage restrictions
}

// Drop stale runtime caches from previous PWA versions, but NEVER delete
// Workbox's precache ('workbox-precache-v2-...'): deleting it on every load
// broke the service worker's navigation fallback and made deep links and
// refreshes fail with ERR_FAILED for returning visitors.
if (typeof window !== 'undefined' && 'caches' in window) {
  caches
    .keys()
    .then((keys) =>
      Promise.all(
        keys
          .filter(
            (key) =>
              !key.includes('workbox-precache') &&
              !key.includes('fidetv-pwa-v3') &&
              !key.endsWith('-v3')
          )
          .map((key) => caches.delete(key))
      )
    )
    .catch(() => {});
}

if (typeof window !== 'undefined' && 'serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;
      try {
        if (sessionStorage.getItem('fidetv_sw_reloaded_v4') === '1') return;
        sessionStorage.setItem('fidetv_sw_reloaded_v4', '1');
      } catch {
        // Ignore sessionStorage restrictions
      }
      refreshing = true;
      window.location.reload();
    });

    navigator.serviceWorker
      .register('/sw.js', { scope: '/', updateViaCache: 'none' })
      .then((registration) => {
        if (registration.waiting) {
          registration.waiting.postMessage({ type: 'SKIP_WAITING' });
        }
        registration.addEventListener('updatefound', () => {
          const installing = registration.installing;
          if (!installing) return;
          installing.addEventListener('statechange', () => {
            if (installing.state === 'installed' && navigator.serviceWorker.controller) {
              installing.postMessage({ type: 'SKIP_WAITING' });
            }
          });
        });
        registration.update().catch(() => {});
      })
      .catch(() => {});
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>,
);
