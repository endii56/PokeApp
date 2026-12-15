import { describe, expect, it } from 'vitest'
import {
  calculateDefensiveEffectiveness,
  calculateOffensiveEffectiveness,
  getTypesForGeneration,
  POKEMON_TYPES,
} from './pokemonTypes'

describe('calculateDefensiveEffectiveness', () => {
  it('groups all attacking types by multiplier for a single type', () => {
    const effectiveness = calculateDefensiveEffectiveness(['fire'], 'gen-6-plus')

    expect(effectiveness[2]).toEqual(['water', 'ground', 'rock'])
    expect(effectiveness[0.5]).toEqual(['fire', 'grass', 'ice', 'bug', 'steel', 'fairy'])
    expect(effectiveness[1]).toContain('electric')
    expect(effectiveness[4]).toEqual([])
    expect(effectiveness[0.25]).toEqual([])
    expect(effectiveness[0]).toEqual([])
  })

  it('combines the multipliers for two selected defensive types', () => {
    const effectiveness = calculateDefensiveEffectiveness(['grass', 'steel'], 'gen-6-plus')

    expect(effectiveness[4]).toEqual(['fire'])
    expect(effectiveness[2]).toEqual(['fighting'])
    expect(effectiveness[0.25]).toEqual(['grass'])
    expect(effectiveness[0]).toEqual(['poison'])
  })

  it('keeps every known type in exactly one multiplier bucket', () => {
    const effectiveness = calculateDefensiveEffectiveness(['water', 'flying'], 'gen-6-plus')
    const groupedTypes = Object.values(effectiveness).flat()

    expect(groupedTypes).toHaveLength(POKEMON_TYPES.length)
    expect(new Set(groupedTypes).size).toBe(POKEMON_TYPES.length)
  })

  it('uses the Generation II to V steel resistances before Fairy existed', () => {
    const effectiveness = calculateDefensiveEffectiveness(['steel'], 'gen-2-to-5')

    expect(effectiveness[0.5]).toEqual(expect.arrayContaining(['ghost', 'dark']))
    expect(effectiveness[2]).toEqual(expect.not.arrayContaining(['fire', 'ghost', 'dark']))
    expect(Object.values(effectiveness).flat()).not.toContain('fairy')
  })

  it('uses the Generation VI onward chart with Fairy and neutral Ghost and Dark against Steel', () => {
    const effectiveness = calculateDefensiveEffectiveness(['steel'], 'gen-6-plus')

    expect(effectiveness[1]).toEqual(expect.arrayContaining(['ghost', 'dark']))
    expect(effectiveness[0.5]).toEqual(expect.not.arrayContaining(['ghost', 'dark']))
    expect(Object.values(effectiveness).flat()).toContain('fairy')
  })

  it('limits available types to the selected generation', () => {
    expect(getTypesForGeneration('gen-1').map((type) => type.id)).not.toContain('dark')
    expect(getTypesForGeneration('gen-2-to-5').map((type) => type.id)).toContain('steel')
    expect(getTypesForGeneration('gen-2-to-5').map((type) => type.id)).not.toContain('fairy')
    expect(getTypesForGeneration('gen-6-plus').map((type) => type.id)).toContain('fairy')
  })
})

describe('calculateOffensiveEffectiveness', () => {
  it('groups defending target types by attack multiplier for one attacking type', () => {
    const effectiveness = calculateOffensiveEffectiveness(['fighting'], 'gen-6-plus')

    expect(effectiveness[2]).toEqual(['normal', 'ice', 'rock', 'dark', 'steel'])
    expect(effectiveness[0.5]).toEqual(['poison', 'flying', 'psychic', 'bug', 'fairy'])
    expect(effectiveness[0]).toEqual(['ghost'])
  })

  it('uses the best coverage for two attacking types instead of multiplying them', () => {
    const effectiveness = calculateOffensiveEffectiveness(['fighting', 'bug'], 'gen-6-plus')

    expect(effectiveness[2]).toContain('dark')
    expect(effectiveness[4]).not.toContain('dark')
  })
})
