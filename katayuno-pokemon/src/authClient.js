export const authClient = {
  getSession: () => request('/api/auth/me', { allowUnauthorized: true }),
  login: (credentials) => request('/api/auth/login', { body: credentials, method: 'POST' }),
  logout: () => request('/api/auth/logout', { method: 'POST' }),
  register: (account) => request('/api/auth/register', { body: account, method: 'POST' }),
}

async function request(path, { allowUnauthorized = false, body, method = 'GET' } = {}) {
  const response = await fetch(path, {
    body: body ? JSON.stringify(body) : undefined,
    credentials: 'include',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    method,
  })

  if (allowUnauthorized && response.status === 401) return { user: null }
  if (response.status === 204) return null

  const result = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(result.message ?? 'No hemos podido completar la operación.')
  return result
}
