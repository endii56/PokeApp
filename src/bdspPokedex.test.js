import { describe, expect, it } from 'vitest'
import { BDSP_CATALOG, filterDexEntries, flattenEvolutionChain, getDexEntries } from './bdspPokedex'

describe('BDSP Pokedex data', () => {
  it('contains the complete National and ordered Sinnoh dexes', () => {
    expect(BDSP_CATALOG).toHaveLength(493)
    expect(BDSP_CATALOG.map((entry) => entry.id)).toEqual(Array.from({ length: 493 }, (_, index) => index + 1))
    const regional = getDexEntries('regional')
    expect(regional).toHaveLength(151)
    expect(regional[0]).toMatchObject({ name: 'Turtwig', regionalNumber: 1 })
    expect(regional[150]).toMatchObject({ name: 'Manaphy', regionalNumber: 151 })
  })

  it('filters progress, search and edition exclusives', () => {
    const entries = BDSP_CATALOG.slice(9, 16)
    expect(filterDexEntries(entries, { captured: new Set([10]), filter: 'captured', query: '', version: 'brilliant-diamond' }).map((p) => p.id)).toEqual([10])
    expect(filterDexEntries(entries, { captured: new Set(), filter: 'all', query: 'butterfree', version: 'brilliant-diamond' })).toHaveLength(1)
    expect(filterDexEntries(entries, { captured: new Set(), filter: 'exclusive', query: '', version: 'brilliant-diamond' }).length).toBeGreaterThan(0)
  })

  it('normalizes evolution requirements with BDSP-compatible fallbacks', () => {
    const chain = { species: { name: 'shinx', url: 'https://pokeapi.co/api/v2/pokemon-species/403/' }, evolution_details: [], evolves_to: [{
      species: { name: 'luxio', url: 'https://pokeapi.co/api/v2/pokemon-species/404/' }, evolves_to: [], evolution_details: [{ min_level: 15, trigger: { name: 'level-up' }, version_group: { name: 'diamond-pearl' } }],
    }] }
    expect(flattenEvolutionChain(chain)).toEqual([
      { condition: '', from: null, name: 'shinx' },
      { condition: 'Nivel 15', from: 'shinx', name: 'luxio' },
    ])
  })

  it('keeps special BDSP conditions and excludes later-generation evolutions', () => {
    const detail = { held_item: { name: 'razor-claw' }, time_of_day: 'night', trigger: { name: 'level-up' }, version_group: { name: 'diamond-pearl' } }
    const chain = { species: { name: 'sneasel', url: 'https://pokeapi.co/api/v2/pokemon-species/215/' }, evolution_details: [], evolves_to: [
      { species: { name: 'weavile', url: 'https://pokeapi.co/api/v2/pokemon-species/461/' }, evolution_details: [detail], evolves_to: [] },
      { species: { name: 'sneasler', url: 'https://pokeapi.co/api/v2/pokemon-species/903/' }, evolution_details: [{ ...detail, version_group: { name: 'legends-arceus' } }], evolves_to: [] },
    ] }
    expect(flattenEvolutionChain(chain)).toEqual([
      { condition: '', from: null, name: 'sneasel' },
      { condition: 'Con Garra Afilada equipada de noche', from: 'sneasel', name: 'weavile' },
    ])
  })
})
