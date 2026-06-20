import { describe, expect, it } from 'vitest'
import {
  filterPokemon,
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

  it('normalizes detail-only fields', () => {
    expect(normalizePokemonDetail(rawPokemon())).toMatchObject({
      height: 7,
      weight: 69,
      backSprite: 'back.png',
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
})

function rawPokemon() {
  return {
    id: 1,
    name: 'bulbasaur',
    species: { url: 'https://pokeapi.co/api/v2/pokemon-species/1/' },
    height: 7,
    weight: 69,
    sprites: {
      back_default: 'back.png',
      front_default: 'front.png',
      other: {
        'official-artwork': {
          front_default: 'official.png',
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
