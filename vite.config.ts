import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const appVersion: string = JSON.parse(readFileSync(path.resolve(__dirname, 'package.json'), 'utf8')).version

// ISO date (yyyy-mm-dd) of the build, in Philippine time
function buildDate(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Manila',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date())
}

// https://vite.dev/config/
export default defineConfig({
  define: {
    __APP_VERSION__: JSON.stringify(appVersion),
    __BUILD_DATE__: JSON.stringify(buildDate()),
  },
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false,
      includeAssets: ['favicon.svg', 'favicon-32.png', 'apple-touch-icon.png', 'emblem-badge.svg'],
      manifest: {
        name: 'Better Naguilian LU',
        short_name: 'Better Naguilian',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        theme_color: '#1b4332',
        background_color: '#fafbf8',
        lang: 'en',
        icons: [
          {
            src: '/pwa-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: ['any', 'maskable'],
          },
          {
            src: '/pwa-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: ['any', 'maskable'],
          },
        ],
      },
      workbox: {
        skipWaiting: true,
        clientsClaim: true,
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webmanifest,woff2}'],
        navigateFallback: '/index.html',
        navigateFallbackAllowlist: [/^\/.*$/],
        // let /docs (the charter PDF) and /_vercel (Web Analytics) load from the network instead of the SPA shell
        navigateFallbackDenylist: [/^\/docs\//, /^\/_vercel\//, /\.pdf$/],
        // keep the last forecast available offline, but never serve it for long
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/api\.open-meteo\.com\/.*/,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'weather-forecast',
              networkTimeoutSeconds: 5,
              expiration: { maxEntries: 4, maxAgeSeconds: 3 * 60 * 60 },
              cacheableResponse: { statuses: [200] },
            },
          },
          // the charter PDF (3 MB) is too big to precache; keep a copy once someone opens it
          {
            urlPattern: ({ url }) => url.pathname.startsWith('/docs/'),
            handler: 'CacheFirst',
            options: {
              cacheName: 'charter-docs',
              expiration: { maxEntries: 4 },
              cacheableResponse: { statuses: [0, 200] },
              rangeRequests: true,
              plugins: [
                {
                  // a ranged miss would come back as a 206, which can't be cached; fetch the
                  // whole PDF instead so later range requests are served from the cache
                  requestWillFetch: async ({ request }) => {
                    if (!request.headers.has('range')) return request
                    const headers = new Headers(request.headers)
                    headers.delete('range')
                    return new Request(request.url, { headers, credentials: request.credentials })
                  },
                },
              ],
            },
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
