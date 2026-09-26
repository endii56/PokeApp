import { describe, expect, it } from 'vitest'
import {
  fetchPokemonByRegion,
  filterPokemon,
  mapWithConcurrency,
  normalizeEvolutionChain,
  normalizePokemonDetail,
  normalizePokemonSummary,
} from './pokeApiClient'

describe('pokeApiClient adapters', () => {
  it('normalizes Pokemon summaries from PokeAPI detail responses', () => {
    expect(normalizePokemonSummary(rawPokemon())).toMatchObject({
      canonicalId: 1,
      id: 1,
      name: 'bulbasaur',
      displayName: 'Bulbasaur',
      number: '#001',
      image: 'official.png',
      types: ['grass', 'poison'],
      variantKind: 'standard',
    })
  })

  it('keeps variant Pokemon grouped under their canonical species number', () => {
    expect(normalizePokemonSummary(rawMegaPokemon())).toMatchObject({
      canonicalId: 6,
      id: 10034,
      name: 'charizard-mega-x',
      number: '#006',
      variantKind: 'mega',
    })
  })

  it('synthesizes new mega evolutions when PokeAPI does not expose them yet', async () => {
    const fetchImpl = async (url) => {
      if (url.endsWith('/pokemon/excadrill-mega')) {
        return { ok: false }
      }

      if (url.endsWith('/pokemon/530')) {
        return { ok: true, json: async () => rawPokemon({ id: 530, name: 'excadrill', speciesId: 530 }) }
      }

      return { ok: true, json: async () => rawPokemon() }
    }

    const unovaPokemon = await fetchPokemonByRegion('unova', fetchImpl)

    expect(unovaPokemon).toContainEqual(expect.objectContaining({
      canonicalId: 530,
      name: 'excadrill-mega',
      number: '#530',
      variantKind: 'mega',
    }))
  })

  it('gives synthetic alternate forms unique ids', async () => {
    const fetchImpl = async (url) => {
      if (url.endsWith('/pokemon/unown-b') || url.endsWith('/pokemon/unown-c')) {
        return { ok: false }
      }

      if (url.endsWith('/pokemon/201')) {
        return { ok: true, json: async () => rawPokemon({ id: 201, name: 'unown', speciesId: 201 }) }
      }

      return { ok: true, json: async () => rawPokemon() }
    }

    const johtoPokemon = await fetchPokemonByRegion('johto', fetchImpl)
    const unownForms = johtoPokemon.filter((pokemon) => pokemon.name.startsWith('unown'))
    const ids = unownForms.map((pokemon) => pokemon.id)

    expect(unownForms).toEqual(expect.arrayContaining([
      expect.objectContaining({ canonicalId: 201, name: 'unown-b' }),
      expect.objectContaining({ canonicalId: 201, name: 'unown-c' }),
    ]))
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('normalizes detail-only fields', () => {
    expect(normalizePokemonDetail(rawPokemon())).toMatchObject({
      height: 7,
      weight: 69,
      backSprite: 'back.png',
      shinySprite: 'official-shiny.png',
      abilities: ['Overgrow'],
      moves: ['Tackle'],
      stats: [{ name: 'HP', value: 45 }],
    })
  })

  it('filters Pokemon by normalized search and selected types', () => {
    const results = filterPokemon(
      [
        { name: 'charizard', displayName: 'Charizard', types: ['fire', 'flying'] },
        { name: 'squirtle', displayName: 'Squirtle', types: ['water'] },
      ],
      { query: 'CHAR', selectedTypes: ['fire'] },
    )

    expect(results.map((pokemon) => pokemon.name)).toEqual(['charizard'])
  })

  it('normalizes evolution chains into readable names', () => {
    expect(normalizeEvolutionChain(rawEvolutionChain())).toEqual([
      'Bulbasaur',
      'Ivysaur',
      'Venusaur',
    ])
  })

  it('limits concurrent PokeAPI work', async () => {
    let active = 0
    let maximumActive = 0

    const results = await mapWithConcurrency([1, 2, 3, 4, 5], 2, async (value) => {
      active += 1
      maximumActive = Math.max(maximumActive, active)
      await Promise.resolve()
      active -= 1
      return value * 2
    })

    expect(results).toEqual([2, 4, 6, 8, 10])
    expect(maximumActive).toBeLessThanOrEqual(2)
  })
})

function rawPokemon({ id = 1, name = 'bulbasaur', speciesId = id } = {}) {
  return {
    id,
    name,
    species: { url: `https://pokeapi.co/api/v2/pokemon-species/${speciesId}/` },
    height: 7,
    weight: 69,
    sprites: {
      back_default: 'back.png',
      front_default: 'front.png',
      other: {
        'official-artwork': {
          front_default: 'official.png',
          front_shiny: 'official-shiny.png',
        },
      },
    },
    types: [
      { slot: 1, type: { name: 'grass' } },
      { slot: 2, type: { name: 'poison' } },
    ],
    abilities: [{ ability: { name: 'overgrow' } }],
    moves: [{ move: { name: 'tackle' } }],
    stats: [{ base_stat: 45, stat: { name: 'hp' } }],
  }
}

function rawMegaPokemon() {
  return {
    ...rawPokemon(),
    id: 10034,
    name: 'charizard-mega-x',
    species: { url: 'https://pokeapi.co/api/v2/pokemon-species/6/' },
  }
}

function rawEvolutionChain() {
  return {
    species: { name: 'bulbasaur' },
    evolves_to: [
      {
        species: { name: 'ivysaur' },
        evolves_to: [
          {
            species: { name: 'venusaur' },
            evolves_to: [],
          },
        ],
      },
    ],
  }
}
