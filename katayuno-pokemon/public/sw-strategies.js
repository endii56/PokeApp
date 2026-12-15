export const CACHE_PREFIX = 'pokeapp-'
export const SHELL_CACHE = `${CACHE_PREFIX}shell-v3`
export const RUNTIME_CACHE = `${CACHE_PREFIX}runtime-v3`
export const MAX_RUNTIME_CACHE_ENTRIES = 120

export function getRequestKind(request) {
  if (request.mode === 'navigate') return 'navigation'

  const url = new URL(request.url)
  if (url.hostname === 'pokeapi.co') return 'api'
  if (url.pathname.startsWith('/api/')) return 'private-api'
  return 'asset'
}

export function getOfflineFallback(kind) {
  return kind === 'navigation' ? '/index.html' : null
}

export function isOwnedCache(cacheName) {
  return cacheName.startsWith(CACHE_PREFIX)
}

export async function trimCache(cache, maxEntries = MAX_RUNTIME_CACHE_ENTRIES) {
  const requests = await cache.keys()
  const staleRequests = requests.slice(0, Math.max(0, requests.length - maxEntries))
  await Promise.all(staleRequests.map((request) => cache.delete(request)))
}
