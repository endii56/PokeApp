import { POKEMON_TYPES } from './pokemonTypes.js'

const POKEAPI_BASE_URL = 'https://pokeapi.co/api/v2'

export async function refreshPokemonTypeData(fetchImpl = fetch) {
  const responses = await Promise.all(
    POKEMON_TYPES.map(async (type) => {
      const response = await fetchImpl(`${POKEAPI_BASE_URL}/type/${type.id}`)

      if (!response.ok) {
        throw new Error(`PokeAPI returned ${response.status} for ${type.id}`)
      }

      return response.json()
    }),
  )

  return buildTypeDataFromPokeApi(responses)
}

export function buildTypeDataFromPokeApi(apiTypes) {
  const types = apiTypes.map((apiType) => {
    const fallback = POKEMON_TYPES.find((type) => type.id === apiType.name)
    const iconSet = apiType.sprites?.['generation-ix']?.['scarlet-violet']

    return {
      ...fallback,
      id: apiType.name,
      name: fallback?.name ?? apiType.name,
      introducedIn: generationNumberFromName(apiType.generation?.name),
      nameIcon: iconSet?.name_icon ?? fallback?.nameIcon,
      symbolIcon: iconSet?.symbol_icon ?? fallback?.symbolIcon,
    }
  })

  return {
    types,
    modernDefenseChart: buildModernDefenseChart(apiTypes),
  }
}

function buildModernDefenseChart(apiTypes) {
  return Object.fromEntries(
    apiTypes.map((defendingType) => [
      defendingType.name,
      {
        ...relationEntries(defendingType.damage_relations.no_damage_from, 0),
        ...relationEntries(defendingType.damage_relations.half_damage_from, 0.5),
        ...relationEntries(defendingType.damage_relations.double_damage_from, 2),
      },
    ]),
  )
}

function relationEntries(relations, multiplier) {
  return Object.fromEntries(relations.map((relation) => [relation.name, multiplier]))
}

function generationNumberFromName(generationName = '') {
  const roman = generationName.replace('generation-', '')
  const generations = {
    i: 1,
    ii: 2,
    iii: 3,
    iv: 4,
    v: 5,
    vi: 6,
    vii: 7,
    viii: 8,
    ix: 9,
  }

  return generations[roman] ?? 1
}
