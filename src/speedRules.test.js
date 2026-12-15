import { describe, expect, it } from 'vitest'
import { calculateEffectiveSpeed, clampSpeedEvs, getWeatherSpeedMultiplier } from './speedRules'

describe('speed rules', () => {
  it('caps the compact speed control at the canonical 252 EV equivalent', () => {
    expect(clampSpeedEvs(-1)).toBe(0)
    expect(clampSpeedEvs(40)).toBe(32)
  })

  it('combines battle modifiers deterministically', () => {
    const participant = {
      choiceScarf: true,
      selectedAbility: 'Swift Swim',
      speed: 100,
      speedEvs: 0,
      speedNature: false,
      speedNatureNegative: false,
      speedStage: 0,
      team: 'blue',
    }

    expect(calculateEffectiveSpeed(participant, { blue: true }, 'rain')).toBe(720)
    expect(getWeatherSpeedMultiplier('Sand Rush', 'rain')).toBe(1)
  })
})
