import { describe, expect, it } from 'vitest'
import { comparePokemon, simulateBattle } from './pokemonBattle'

describe('pokemonBattle', () => {
  it('compares base stats one by one', () => {
    expect(comparePokemon(pokemon('bulbasaur', [45, 49]), pokemon('charmander', [39, 52]))).toEqual([
      { difference: 6, left: 45, name: 'HP', right: 39 },
      { difference: -3, left: 49, name: 'Ataque', right: 52 },
    ])
  })

  it('simulates a deterministic battle winner', () => {
    expect(simulateBattle(pokemon('venusaur', [80, 82]), pokemon('bulbasaur', [45, 49]))).toMatchObject({
      summary: 'venusaur gana por potencia estimada.',
      winner: 'venusaur',
    })
  })
})

function pokemon(name, values) {
  return {
    displayName: name,
    name,
    stats: [
      { name: 'HP', value: values[0] },
      { name: 'Ataque', value: values[1] },
    ],
  }
}
