const evolutionCache = new Map()

export const pokedexClient = {
  async getProgress() {
    return request('/api/pokedex/progress', { allowUnauthorized: true })
  },
  async setCaptured(pokemonId, captured) {
    return request(`/api/pokedex/progress/${pokemonId}`, { body: { captured }, method: 'PUT' })
  },
  async getEvolution(slug) {
    if (evolutionCache.has(slug)) return evolutionCache.get(slug)
    const pending = fetch(`https://pokeapi.co/api/v2/pokemon-species/${slug}`)
      .then(requireOk).then((response) => response.json())
      .then((species) => fetch(species.evolution_chain.url))
      .then(requireOk).then((response) => response.json())
      .then((result) => result.chain)
    evolutionCache.set(slug, pending)
    return pending
  },
}

async function request(path, { allowUnauthorized = false, body, method = 'GET' } = {}) {
  const response = await fetch(path, {
    credentials: 'same-origin', method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  })
  if (allowUnauthorized && response.status === 401) return { captured: null }
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}))
    throw new Error(payload.message || 'No hemos podido guardar el progreso.')
  }
  return response.json()
}

function requireOk(response) {
  if (!response.ok) throw new Error('No se pudo cargar la evolución')
  return response
}
