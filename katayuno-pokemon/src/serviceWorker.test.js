import { describe, expect, it } from 'vitest'
import { getOfflineFallback, getRequestKind, isOwnedCache } from '../public/sw-strategies'

describe('service worker strategies', () => {
  it('only falls back to the app shell for page navigation', () => {
    expect(getOfflineFallback('navigation')).toBe('/index.html')
    expect(getOfflineFallback('api')).toBeNull()
    expect(getOfflineFallback('asset')).toBeNull()
  })

  it('distinguishes PokeAPI requests from navigation and assets', () => {
    expect(getRequestKind(new Request('https://example.test/api/auth/me'))).toBe('private-api')
    expect(getRequestKind(new Request('https://example.test/api/pokedex/progress'))).toBe('private-api')
    expect(getRequestKind(new Request('https://pokeapi.co/api/v2/pokemon/1'))).toBe('api')
    expect(getRequestKind(new Request('https://example.test/image.png'))).toBe('asset')
    expect(getRequestKind({ mode: 'navigate', url: 'https://example.test/search' })).toBe('navigation')
  })

  it('does not claim caches belonging to another application', () => {
    expect(isOwnedCache('pokeapp-shell-v2')).toBe(true)
    expect(isOwnedCache('another-app')).toBe(false)
  })
})
