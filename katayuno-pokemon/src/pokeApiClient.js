import { buildRegionPokemonIdentifiers } from './pokemonExperience'

const POKEAPI_BASE_URL = 'https://pokeapi.co/api/v2'

export const pokeApi = {
  fetchEvolutionChain: fetchPokemonEvolutionChain,
  fetchKantoPokemon,
  fetchPokemonByRegion,
  fetchPokemonDetail,
}

export async function fetchKantoPokemon(fetchImpl = fetch) {
  return fetchPokemonByRegion('kanto', fetchImpl)
}

export async function fetchPokemonByRegion(regionId, fetchImpl = fetch) {
  const identifiers = buildRegionPokemonIdentifiers(regionId)
  const details = await Promise.all(
    identifiers.map((identifier, index) =>
      fetchImpl(`${POKEAPI_BASE_URL}/pokemon/${identifier}`).then((detailResponse) => {
        if (!detailResponse.ok) {
          throw new Error('No se pudo cargar un Pokémon')
        }

        return detailResponse.json().then((pokemon) => ({ index, pokemon }))
      }),
    ),
  )

  return details
    .sort((left, right) => left.index - right.index)
    .map(({ pokemon }) => normalizePokemonSummary(pokemon))
}

export async function fetchPokemonDetail(identifier, fetchImpl = fetch) {
  const response = await fetchImpl(`${POKEAPI_BASE_URL}/pokemon/${identifier}`)

  if (!response.ok) {
    throw new Error('No se pudo cargar este Pokémon')
  }

  return normalizePokemonDetail(await response.json())
}

export async function fetchPokemonEvolutionChain(identifier, fetchImpl = fetch) {
  const speciesResponse = await fetchImpl(`${POKEAPI_BASE_URL}/pokemon-species/${identifier}`)

  if (!speciesResponse.ok) {
    throw new Error('No se pudo cargar la especie')
  }

  const species = await speciesResponse.json()
  const chainResponse = await fetchImpl(species.evolution_chain.url)

  if (!chainResponse.ok) {
    throw new Error('No se pudo cargar la evolución')
  }

  const chain = await chainResponse.json()

  return normalizeEvolutionChain(chain.chain)
}

export function normalizePokemonSummary(apiPokemon) {
  const canonicalId = getCanonicalPokemonId(apiPokemon)
  const variantKind = getVariantKind(apiPokemon.name)

  return {
    canonicalId,
    id: apiPokemon.id,
    name: apiPokemon.name,
    displayName: formatPokemonName(apiPokemon.name),
    number: formatPokemonNumber(canonicalId),
    variantKind,
    image:
      apiPokemon.sprites?.other?.['official-artwork']?.front_default ??
      apiPokemon.sprites?.front_default,
    types: apiPokemon.types
      .slice()
      .sort((a, b) => a.slot - b.slot)
      .map((entry) => entry.type.name),
  }
}

export function normalizePokemonDetail(apiPokemon) {
  return {
    ...normalizePokemonSummary(apiPokemon),
    height: apiPokemon.height,
    weight: apiPokemon.weight,
    backSprite: apiPokemon.sprites?.back_default,
    abilities: apiPokemon.abilities.map((entry) => formatPokemonName(entry.ability.name)),
    moves: apiPokemon.moves.slice(0, 12).map((entry) => formatPokemonName(entry.move.name)),
    stats: apiPokemon.stats.map((entry) => ({
      name: formatStatName(entry.stat.name),
      value: entry.base_stat,
    })),
  }
}

export function filterPokemon(pokemon, { query = '', selectedTypes = [] } = {}) {
  const normalizedQuery = normalizeSearch(query)

  return pokemon.filter((entry) => {
    const matchesQuery =
      normalizedQuery.length === 0 ||
      normalizeSearch(entry.displayName).includes(normalizedQuery) ||
      normalizeSearch(entry.name).includes(normalizedQuery) ||
      (entry.number ?? '').includes(normalizedQuery)
    const matchesTypes =
      selectedTypes.length === 0 ||
      selectedTypes.every((typeId) => entry.types.includes(typeId))

    return matchesQuery && matchesTypes
  })
}

export function normalizeEvolutionChain(chainNode) {
  const names = []

  function visit(node) {
    names.push(formatPokemonName(node.species.name))
    node.evolves_to.forEach(visit)
  }

  visit(chainNode)

  return names
}

export function formatPokemonNumber(id) {
  return `#${id.toString().padStart(3, '0')}`
}

export function formatPokemonName(name) {
  return name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

function formatStatName(name) {
  const statLabels = {
    hp: 'HP',
    attack: 'Ataque',
    defense: 'Defensa',
    'special-attack': 'At. especial',
    'special-defense': 'Def. especial',
    speed: 'Velocidad',
  }

  return statLabels[name] ?? formatPokemonName(name)
}

function getCanonicalPokemonId(apiPokemon) {
  const speciesId = apiPokemon.species?.url?.match(/\/pokemon-species\/(\d+)\//)?.[1]

  return Number(speciesId ?? apiPokemon.id)
}

function getVariantKind(name) {
  if (name.includes('-mega')) return 'mega'
  if (name.includes('-alola') || name.includes('-galar') || name.includes('-hisui') || name.includes('-paldea')) {
    return 'regional'
  }
  if (name.includes('-primal')) return 'primal'

  return 'standard'
}

function normalizeSearch(value) {
  return value
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}
