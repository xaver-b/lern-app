import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import inhalt from './plugins/inhalt';

export default defineConfig({
  base: './',
  plugins: [
    inhalt(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      manifest: {
        name: 'Lern-App', short_name: 'Lern-App', description: 'Lern-App fürs Abitur in Bayern', lang: 'de', start_url: './', scope: './', display: 'standalone',
        background_color: '#f4f6f3', theme_color: '#f4f6f3',
        icons: [{ src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }],
      },
      // Alles vorab speichern, auch den Java-Compiler, damit die App ganz ohne Netz läuft.
      workbox: { globPatterns: ['**/*.{js,css,html,svg,png,woff2,wasm,bin,txt}'], maximumFileSizeToCacheInBytes: 20 * 1024 * 1024, navigateFallback: 'index.html', cleanupOutdatedCaches: true },
    }),
  ],
  build: { chunkSizeWarningLimit: 3000 },
});
