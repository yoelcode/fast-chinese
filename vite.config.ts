import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import pkg from './package.json' with { type: 'json' };

// `base: './'` keeps every asset path relative, so the same build works on a
// web host, inside a Capacitor shell (App Store / Play Store) and from a subfolder.
export default defineConfig({
  base: './',
  define: { __APP_VERSION__: JSON.stringify(pkg.version), __BUILT_AT__: JSON.stringify(new Date().toISOString()) },
  plugins: [
    react(),
    VitePWA({
      // A new version waits until the learner accepts it: see src/engine/update.ts.
      registerType: 'prompt',
      injectRegister: null,
      includeAssets: ['icons/*.png', 'icons/*.svg', 'hanzi/*.json'],
      manifest: {
        name: 'Fast Chinese',
        short_name: 'Fast Chinese',
        description: 'Aprende chino rápido · Learn Chinese fast',
        lang: 'es',
        display: 'standalone',
        orientation: 'portrait',
        start_url: './',
        scope: './',
        background_color: '#f7f4ee',
        theme_color: '#f7f4ee',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        clientsClaim: true,
        cleanupOutdatedCaches: true,
        globPatterns: ['**/*.{js,css,html,svg,png,json,woff2}'],
        // About 1,950 voice clips: too many to install up front. Each one is kept
        // the first time it is heard (or preloaded by a session) and works offline after.
        runtimeCaching: [
          {
            urlPattern: /\/audio\/[0-9a-f]+\.mp3/,
            handler: 'CacheFirst',
            options: { cacheName: 'voice', expiration: { maxEntries: 2500 }, cacheableResponse: { statuses: [200] }, rangeRequests: true },
          },
        ],
      },
    }),
  ],
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
});
