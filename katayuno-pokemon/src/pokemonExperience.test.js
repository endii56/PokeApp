import { describe, expect, it } from 'vitest'
import {
  buildRegionPokemonIdentifiers,
  buildTriviaQuestion,
  checkTriviaAnswer,
  getDailyPokemon,
  REGIONS,
} from './pokemonExperience'

const pokemon = [
  { id: 1, name: 'bulbasaur', types: ['grass'] },
  { id: 4, name: 'charmander', types: ['fire'] },
  { id: 7, name: 'squirtle', types: ['water'] },
]

describe('pokemonExperience', () => {
  it('keeps the Pokemon of the day stable during the same UTC day', () => {
    const morning = getDailyPokemon(pokemon, new Date('2026-06-20T08:00:00Z'))
    const evening = getDailyPokemon(pokemon, new Date('2026-06-20T21:00:00Z'))

    expect(morning).toBe(evening)
  })

  it('builds a deterministic fire-type trivia question', () => {
    const question = buildTriviaQuestion(pokemon)

    expect(question.answer).toBe('charmander')
    expect(checkTriviaAnswer(question, 'charmander')).toBe(true)
    expect(checkTriviaAnswer(question, 'squirtle')).toBe(false)
  })

  it('marks every existing region as available', () => {
    expect(REGIONS.map((region) => region.id)).toEqual([
      'kanto',
      'johto',
      'hoenn',
      'sinnoh',
      'unova',
      'kalos',
      'alola',
      'galar',
      'hisui',
      'paldea',
    ])
    expect(REGIONS.every((region) => region.status === 'available')).toBe(true)
  })

  it('places mega evolutions immediately after their base Pokemon', () => {
    const kantoIdentifiers = buildRegionPokemonIdentifiers('kanto')

    expect(kantoIdentifiers.slice(6, 9)).toEqual([6, 'charizard-mega-x', 'charizard-mega-y'])
  })

  it('keeps regional forms in the region where they appeared', () => {
    expect(buildRegionPokemonIdentifiers('alola')).toContain('vulpix-alola')
    expect(buildRegionPokemonIdentifiers('kanto')).not.toContain('vulpix-alola')
    expect(buildRegionPokemonIdentifiers('galar')).toContain('ponyta-galar')
    expect(buildRegionPokemonIdentifiers('hisui')).toContain('growlithe-hisui')
    expect(buildRegionPokemonIdentifiers('paldea')).toContain('wooper-paldea')
  })
})
