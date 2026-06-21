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

  it('builds deterministic rotating trivia questions', () => {
    const firstQuestion = buildTriviaQuestion(pokemon, 0)
    const nextQuestion = buildTriviaQuestion(pokemon, 1)

    expect(firstQuestion.answer).toBe('bulbasaur')
    expect(firstQuestion.options).toContain('bulbasaur')
    expect(checkTriviaAnswer(firstQuestion, 'bulbasaur')).toBe(true)
    expect(checkTriviaAnswer(firstQuestion, 'squirtle')).toBe(false)
    expect(nextQuestion.prompt).not.toBe(firstQuestion.prompt)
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
    const unovaIdentifiers = buildRegionPokemonIdentifiers('unova')

    expect(kantoIdentifiers.slice(6, 9)).toEqual([6, 'charizard-mega-x', 'charizard-mega-y'])
    expect(unovaIdentifiers.slice(
      unovaIdentifiers.indexOf(530),
      unovaIdentifiers.indexOf(530) + 2,
    )).toEqual([530, 'excadrill-mega'])
  })

  it('places alternate forms immediately after their base Pokemon', () => {
    const sinnohIdentifiers = buildRegionPokemonIdentifiers('sinnoh')
    const hoennIdentifiers = buildRegionPokemonIdentifiers('hoenn')
    const galarIdentifiers = buildRegionPokemonIdentifiers('galar')

    expect(sinnohIdentifiers.slice(
      sinnohIdentifiers.indexOf(479),
      sinnohIdentifiers.indexOf(479) + 6,
    )).toEqual([479, 'rotom-heat', 'rotom-wash', 'rotom-frost', 'rotom-fan', 'rotom-mow'])
    expect(hoennIdentifiers.slice(
      hoennIdentifiers.indexOf(386),
      hoennIdentifiers.indexOf(386) + 4,
    )).toEqual([386, 'deoxys-attack', 'deoxys-defense', 'deoxys-speed'])
    expect(galarIdentifiers).toContain('toxtricity-low-key')
  })

  it('keeps regional forms in the region where they appeared', () => {
    expect(buildRegionPokemonIdentifiers('alola')).toContain('vulpix-alola')
    expect(buildRegionPokemonIdentifiers('kanto')).not.toContain('vulpix-alola')
    expect(buildRegionPokemonIdentifiers('galar')).toContain('ponyta-galar')
    expect(buildRegionPokemonIdentifiers('hisui')).toContain('growlithe-hisui')
    expect(buildRegionPokemonIdentifiers('paldea')).toContain('wooper-paldea')
  })
})
