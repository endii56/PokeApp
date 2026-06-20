import { describe, expect, it } from 'vitest'
import {
  addLimitedItem,
  buildTeamTypeSummary,
  removeItem,
  toggleLimitedItem,
} from './pokemonCollections'

describe('pokemonCollections', () => {
  it('toggles an item and never exceeds six entries', () => {
    expect(toggleLimitedItem(['bulbasaur'], 'bulbasaur')).toEqual([])
    expect(toggleLimitedItem(['a', 'b', 'c', 'd', 'e', 'f'], 'g')).toEqual([
      'a',
      'b',
      'c',
      'd',
      'e',
      'f',
    ])
  })

  it('adds and removes team members without duplicates', () => {
    expect(addLimitedItem(['pikachu'], 'pikachu')).toEqual(['pikachu'])
    expect(removeItem(['pikachu', 'eevee'], 'pikachu')).toEqual(['eevee'])
  })

  it('summarizes team type coverage', () => {
    expect(
      buildTeamTypeSummary([
        { types: ['grass', 'poison'] },
        { types: ['fire'] },
      ]),
    ).toEqual({
      count: 2,
      isFull: false,
      uniqueTypes: ['grass', 'poison', 'fire'],
    })
  })
})
