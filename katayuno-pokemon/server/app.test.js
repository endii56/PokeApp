import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { buildServer } from './app'

const config = {
  appOrigin: 'http://localhost:5173',
  isProduction: false,
  sessionSecret: 'test-secret-with-at-least-forty-three-characters-123',
  sessionTtlDays: 30,
}

describe('authentication API', () => {
  let app
  let repository

  beforeEach(async () => {
    repository = createMemoryRepository()
    app = await buildServer({ config, repository })
  })

  afterEach(async () => {
    await app.close()
  })

  it('registers a user, creates an HttpOnly session and restores it', async () => {
    const registration = await app.inject({
      method: 'POST',
      url: '/api/auth/register',
      headers: { origin: config.appOrigin },
      payload: { email: 'ASH@EXAMPLE.COM', name: 'Ash', password: 'a secure password 123' },
    })

    expect(registration.statusCode).toBe(201)
    expect(registration.json().user).toMatchObject({ email: 'ash@example.com', name: 'Ash' })
    expect(registration.headers['set-cookie']).toContain('HttpOnly')
    expect(registration.headers['set-cookie']).toContain('SameSite=Lax')
    expect(registration.headers['set-cookie']).not.toContain('a secure password')

    const cookie = registration.headers['set-cookie'].split(';')[0]
    const restored = await app.inject({ method: 'GET', url: '/api/auth/me', headers: { cookie } })

    expect(restored.statusCode).toBe(200)
    expect(restored.json().user.email).toBe('ash@example.com')
    expect(restored.headers['cache-control']).toBe('no-store')
  })

  it('exposes a deployment health check', async () => {
    const response = await app.inject({ method: 'GET', url: '/health' })
    expect(response.statusCode).toBe(200)
    expect(response.json()).toEqual({ status: 'ok' })
    expect(response.headers['content-security-policy']).toContain("default-src 'self'")
    expect(response.headers['content-security-policy']).toContain("frame-ancestors 'none'")
  })

  it('logs in with a generic failure and invalidates the session on logout', async () => {
    await app.inject({
      method: 'POST',
      url: '/api/auth/register',
      payload: { email: 'misty@example.com', name: 'Misty', password: 'another secure password' },
    })

    const failure = await app.inject({
      method: 'POST',
      url: '/api/auth/login',
      payload: { email: 'misty@example.com', password: 'wrong' },
    })
    expect(failure.statusCode).toBe(401)
    expect(failure.json().message).toBe('Correo o contraseña incorrectos.')

    const login = await app.inject({
      method: 'POST',
      url: '/api/auth/login',
      payload: { email: 'misty@example.com', password: 'another secure password' },
    })
    const cookie = login.headers['set-cookie'].split(';')[0]
    expect(login.statusCode).toBe(200)

    const logout = await app.inject({ method: 'POST', url: '/api/auth/logout', headers: { cookie } })
    expect(logout.statusCode).toBe(204)

    const restored = await app.inject({ method: 'GET', url: '/api/auth/me', headers: { cookie } })
    expect(restored.statusCode).toBe(401)
  })

  it('rejects weak registration data, duplicate emails and foreign origins', async () => {
    const weak = await app.inject({
      method: 'POST',
      url: '/api/auth/register',
      payload: { email: 'brock@example.com', name: 'Brock', password: 'short' },
    })
    expect(weak.statusCode).toBe(400)

    const payload = { email: 'brock@example.com', name: 'Brock', password: 'rock-solid-password' }
    expect((await app.inject({ method: 'POST', url: '/api/auth/register', payload })).statusCode).toBe(201)
    expect((await app.inject({ method: 'POST', url: '/api/auth/register', payload })).statusCode).toBe(409)

    const foreign = await app.inject({
      method: 'POST',
      url: '/api/auth/login',
      headers: { origin: 'https://attacker.example' },
      payload: { email: payload.email, password: payload.password },
    })
    expect(foreign.statusCode).toBe(403)
  })

  it('stores captured Pokemon only for the authenticated user', async () => {
    const registration = await app.inject({
      method: 'POST', url: '/api/auth/register',
      payload: { email: 'dawn@example.com', name: 'Dawn', password: 'secure-pokedex-password' },
    })
    const cookie = registration.headers['set-cookie'].split(';')[0]

    expect((await app.inject({ method: 'GET', url: '/api/pokedex/progress' })).statusCode).toBe(401)
    expect((await app.inject({
      method: 'PUT', url: '/api/pokedex/progress/405', headers: { cookie }, payload: { captured: true },
    })).json()).toEqual({ captured: true, pokemonId: 405 })
    expect((await app.inject({ method: 'GET', url: '/api/pokedex/progress', headers: { cookie } })).json())
      .toEqual({ captured: [405] })
    await app.inject({
      method: 'PUT', url: '/api/pokedex/progress/405', headers: { cookie }, payload: { captured: false },
    })
    expect((await app.inject({ method: 'GET', url: '/api/pokedex/progress', headers: { cookie } })).json())
      .toEqual({ captured: [] })
  })

  it('rejects invalid Pokedex identifiers and foreign writes', async () => {
    const registration = await app.inject({
      method: 'POST', url: '/api/auth/register',
      payload: { email: 'lucas@example.com', name: 'Lucas', password: 'secure-pokedex-password' },
    })
    const cookie = registration.headers['set-cookie'].split(';')[0]
    expect((await app.inject({
      method: 'PUT', url: '/api/pokedex/progress/494', headers: { cookie }, payload: { captured: true },
    })).statusCode).toBe(400)
    expect((await app.inject({
      method: 'PUT', url: '/api/pokedex/progress/1',
      headers: { cookie, origin: 'https://attacker.example' }, payload: { captured: true },
    })).statusCode).toBe(403)
  })
})

function createMemoryRepository() {
  const users = new Map()
  const sessions = new Map()
  const capturedByUser = new Map()
  let nextId = 1

  return {
    async createUser({ email, name, passwordHash }) {
      if (users.has(email)) throw Object.assign(new Error('duplicate'), { code: '23505' })
      const user = { createdAt: new Date(), email, id: String(nextId++), name, passwordHash }
      users.set(email, user)
      return withoutPassword(user)
    },
    async findCredentialsByEmail(email) {
      return users.get(email) ?? null
    },
    async createSession({ expiresAt, tokenHash, userId }) {
      sessions.set(tokenHash, { expiresAt, userId })
    },
    async findUserBySession(tokenHash) {
      const session = sessions.get(tokenHash)
      if (!session || session.expiresAt <= new Date()) return null
      return withoutPassword([...users.values()].find((user) => user.id === session.userId))
    },
    async deleteSession(tokenHash) {
      sessions.delete(tokenHash)
    },
    async listCapturedPokemon(userId) {
      return [...(capturedByUser.get(userId) ?? new Set())].sort((a, b) => a - b)
    },
    async setPokemonCaptured({ captured, pokemonId, userId }) {
      const entries = capturedByUser.get(userId) ?? new Set()
      if (captured) entries.add(pokemonId)
      else entries.delete(pokemonId)
      capturedByUser.set(userId, entries)
    },
  }
}

function withoutPassword(user) {
  return {
    createdAt: user.createdAt,
    email: user.email,
    id: user.id,
    name: user.name,
  }
}
