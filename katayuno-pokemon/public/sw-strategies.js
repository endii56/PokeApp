export const CACHE_PREFIX = 'pokeapp-'
export const SHELL_CACHE = `${CACHE_PREFIX}shell-v3`
export const RUNTIME_CACHE = `${CACHE_PREFIX}runtime-v3`

export function getRequestKind(request) {
  if (request.mode === 'navigate') return 'navigation'

  const url = new URL(request.url)
  if (url.pathname.startsWith('/api/auth/')) return 'private-api'
  if (url.hostname === 'pokeapi.co') return 'api'
  return 'asset'
}

export function getOfflineFallback(kind) {
  return kind === 'navigation' ? '/index.html' : null
}

export function isOwnedCache(cacheName) {
  return cacheName.startsWith(CACHE_PREFIX)
}
