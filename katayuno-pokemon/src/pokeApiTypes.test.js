import { describe, expect, it } from 'vitest'
import { buildTypeDataFromPokeApi } from './pokeApiTypes'

describe('buildTypeDataFromPokeApi', () => {
  it('normalizes PokeAPI type responses into local type metadata and defensive charts', () => {
    const data = buildTypeDataFromPokeApi([
      typeResponse({
        name: 'grass',
        nameEs: 'Planta',
        generation: 'generation-i',
        spriteId: 12,
        doubleFrom: ['fire'],
        halfFrom: ['water'],
        noFrom: [],
      }),
      typeResponse({
        name: 'fire',
        nameEs: 'Fuego',
        generation: 'generation-i',
        spriteId: 10,
        doubleFrom: ['water'],
        halfFrom: ['grass'],
        noFrom: [],
      }),
    ])

    expect(data.types[0]).toMatchObject({
      id: 'grass',
      name: 'Planta',
      introducedIn: 1,
      nameIcon: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/scarlet-violet/12.png',
      symbolIcon: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/scarlet-violet/small/12.png',
    })
    expect(data.modernDefenseChart.grass).toEqual({ fire: 2, water: 0.5 })
    expect(data.modernDefenseChart.fire).toEqual({ water: 2, grass: 0.5 })
  })
})

function typeResponse({ doubleFrom, generation, halfFrom, name, nameEs, noFrom, spriteId }) {
  return {
    name,
    generation: { name: generation },
    names: [
      { name: nameEs, language: { name: 'es' } },
      { name, language: { name: 'en' } },
    ],
    damage_relations: {
      no_damage_from: noFrom.map((typeName) => ({ name: typeName })),
      half_damage_from: halfFrom.map((typeName) => ({ name: typeName })),
      double_damage_from: doubleFrom.map((typeName) => ({ name: typeName })),
    },
    sprites: {
      'generation-ix': {
        'scarlet-violet': {
          name_icon: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/scarlet-violet/${spriteId}.png`,
          symbol_icon: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/scarlet-violet/small/${spriteId}.png`,
        },
      },
    },
  }
}
