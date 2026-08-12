const CACHE_NAME = 'pakatkarya-pwa-v3'
const ASSETS_TO_CACHE = [
  '/',
  '/?source=pwa',
  '/manifest.json',
  '/favicon.svg',
  '/favicon.png',
  '/favicon.ico',
  '/logo.png',
  '/offline.html'
]

// Install Event - Cache essential app shell & offline fallback page
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE)
    })
  )
  self.skipWaiting()
})

// Activate Event - Purge old caches and claim clients immediately
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache)
          }
        })
      )
    })
  )
  self.clients.claim()
})

// Fetch Event - Stale-while-revalidate for assets, Network-first for pages with offline fallback
self.addEventListener('fetch', (event) => {
  // Ignore non-GET, non-http/https, and API endpoints
  if (event.request.method !== 'GET' || !event.request.url.startsWith('http') || event.request.url.includes('/api/')) return

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const fetchPromise = fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseToCache = networkResponse.clone()
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseToCache)
            })
          }
          return networkResponse
        })
        .catch(() => {
          // If offline and request is HTML navigation, show offline fallback page
          if (event.request.mode === 'navigate') {
            return caches.match('/offline.html')
          }
          return cachedResponse
        })

      return cachedResponse || fetchPromise
    })
  )
})

// Listen for update message from main application
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting()
  }
})
