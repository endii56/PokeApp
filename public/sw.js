import {
  getOfflineFallback,
  getRequestKind,
  isOwnedCache,
  trimCache,
  RUNTIME_CACHE,
  SHELL_CACHE,
} from './sw-strategies.js'

const SHELL_ASSETS = ['/', '/index.html', '/manifest.webmanifest', '/favicon.svg']

self.addEventListener('install', (event) => {
  self.skipWaiting()
  event.waitUntil(caches.open(SHELL_CACHE).then((cache) => cache.addAll(SHELL_ASSETS)))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => isOwnedCache(key) && ![SHELL_CACHE, RUNTIME_CACHE].includes(key))
          .map((key) => caches.delete(key)),
      ))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return

  const kind = getRequestKind(event.request)
  if (kind === 'private-api') {
    event.respondWith(fetch(event.request))
    return
  }
  event.respondWith(networkFirst(event.request, kind))
})

async function networkFirst(request, kind) {
  try {
    const response = await fetch(request)
    if (response.ok) {
      const cache = await caches.open(kind === 'navigation' ? SHELL_CACHE : RUNTIME_CACHE)
      await cache.put(request, response.clone())
      if (kind !== 'navigation') await trimCache(cache)
    }
    return response
  } catch (error) {
    const cachedResponse = await caches.match(request)
    if (cachedResponse) return cachedResponse

    const fallback = getOfflineFallback(kind)
    if (fallback) return caches.match(fallback)
    throw error
  }
}
