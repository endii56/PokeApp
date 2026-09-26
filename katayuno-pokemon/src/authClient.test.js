import { afterEach, describe, expect, it, vi } from 'vitest'
import { authClient } from './authClient'

afterEach(() => vi.unstubAllGlobals())

describe('authClient', () => {
  it('treats an unauthorized session lookup as anonymous', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({ user: null }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    })))

    await expect(authClient.getSession()).resolves.toEqual({ user: null })
  })

  it('sends credentials through same-origin cookies and returns friendly server errors', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ message: 'Datos incorrectos.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    }))
    vi.stubGlobal('fetch', fetchMock)

    await expect(authClient.login({ email: 'ash@example.com', password: 'wrong' }))
      .rejects.toThrow('Datos incorrectos.')
    expect(fetchMock).toHaveBeenCalledWith('/api/auth/login', expect.objectContaining({
      credentials: 'include',
      method: 'POST',
    }))
  })
})
