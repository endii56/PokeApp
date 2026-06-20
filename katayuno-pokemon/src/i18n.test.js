import { describe, expect, it } from 'vitest'
import { translate } from './i18n'

describe('i18n', () => {
  it('translates supported keys and falls back to Spanish', () => {
    expect(translate('en', 'appTitle')).toBe('Kanto Pokedex')
    expect(translate('fr', 'appTitle')).toBe('Pokedex de Kanto')
    expect(translate('en', 'unknown.key')).toBe('unknown.key')
  })
})
