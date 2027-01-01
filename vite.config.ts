import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig, loadEnv } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [
      react(), 
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        injectRegister: null,
        includeAssets: ['icon.svg', 'icon-192.svg', 'icon-512.svg', 'icon-maskable.svg', 'ads.txt', 'sw-cleanup.js'],
        workbox: {
          cacheId: 'fidetv-pwa-v3',
          skipWaiting: true,
          clientsClaim: true,
          importScripts: ['/sw-cleanup.js'],
          maximumFileSizeToCacheInBytes: 15 * 1024 * 1024, // 15MB
          // Heavy file-tool libraries load only when a tool is used, not on every visit.
          globIgnores: ['**/heic2any-*.js', '**/xlsx-*.js', '**/pptxgen*.js', '**/pdf-*.js', '**/pdf.worker*.mjs', '**/jszip*.js', '**/marked*.js', '**/fxp-*.js', '**/js-yaml-*.js'],
          cleanupOutdatedCaches: true,
          navigateFallback: '/index.html',
          navigateFallbackDenylist: [/^\/ads\.txt$/, /^\/manifest\.webmanifest$/, /^\/sw\.js$/, /^\/feed$/, /^\/rss\.xml$/, /^\/sitemap\.xml$/, /^\/sitemap-news\.xml$/, /^\/sitemap-pages\.xml$/, /^\/robots\.txt$/, /^\/api\//, /^\/data\//, /\.json$/, /^\//],
          runtimeCaching: [
            {
              urlPattern: /^https?:\/\/[^/]+\/data\//i,
              handler: 'NetworkOnly',
            },
            {
              urlPattern: /^https?:\/\/[^/]+\/api\//i,
              handler: 'NetworkOnly',
            },
            {
              urlPattern: /^https?:\/\/[^/]+\/(?:sw(?:-cleanup)?|workbox-[^/]+)\.js$/i,
              handler: 'NetworkOnly',
            },
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-stylesheets-v3',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365, // 1 year
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-webfonts-v3',
                expiration: {
                  maxEntries: 20,
                  maxAgeSeconds: 60 * 60 * 24 * 365, // 1 year
                },
              },
            },
            {
              urlPattern: /^https:\/\/images\.unsplash\.com\/.*/i,
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: 'unsplash-images-v3',
                expiration: {
                  maxEntries: 50,
                  maxAgeSeconds: 60 * 60 * 24 * 30, // 30 days
                },
              },
            },
            {
              urlPattern: /^https:\/\/cdn\.jsdelivr\.net\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'external-scripts-v3',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 30, // 30 days
                },
              },
            },
            {
              urlPattern: /\.(?:js|css)$/,
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: 'static-resources-v3',
              },
            },
            {
              urlPattern: /\.(?:png|jpg|jpeg|svg|gif|ico|webp)$/,
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: 'image-assets-v3',
                expiration: {
                  maxEntries: 100,
                  maxAgeSeconds: 60 * 60 * 24 * 30, // 30 days
                },
              },
            },
          ],
        },
        manifest: {
          name: 'FideTV Media', id: '/', lang: 'en', categories: ['entertainment', 'news'], orientation: 'portrait-primary',
          short_name: 'FideTV',
          description: 'A full digital media platform featuring live streaming, media agency services, and an interactive community hub.',
          theme_color: '#0B0E13', start_url: '/?source=pwa', scope: '/', shortcuts: [{ name: 'Live TV', url: '/live', icons: [{ src: 'icon-192.svg', sizes: '192x192', type: 'image/svg+xml' }] }, { name: 'News', url: '/news', icons: [{ src: 'icon-192.svg', sizes: '192x192', type: 'image/svg+xml' }] }],
          background_color: '#0B0E13',
          display: 'standalone',
          icons: [
            {
              src: 'icon-192.svg',
              sizes: '192x192',
              type: 'image/svg+xml'
            },
            {
              src: 'icon-512.svg',
              sizes: '512x512',
              type: 'image/svg+xml'
            },
            {
              src: 'icon-maskable.svg',
              sizes: '512x512',
              type: 'image/svg+xml',
              purpose: 'any maskable'
            }
          ]
        },
        devOptions: {
          enabled: false,
          type: 'module'
        }
      })
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      emptyOutDir: true,
      sourcemap: false,
      minify: true,
      rollupOptions: {
        output: {
          manualChunks: {
            'vendor-react': ['react', 'react-dom', 'react-router-dom'],
            'vendor-ui': ['lucide-react', 'motion'],
            'vendor-charts': ['recharts'],
            'vendor-streaming': ['hls.js', 'react-player'],
            'vendor-utils': ['axios', 'date-fns', 'clsx', 'tailwind-merge'],
          }
        }
      }
    },
    server: {
      hmr: false,
    },

  };
});
