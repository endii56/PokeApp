import { describe, expect, it } from 'vitest'
import { createLoginThrottle } from './loginThrottle'

describe('login throttle', () => {
  it('limits normalized accounts and resets after its time window', () => {
    const throttle = createLoginThrottle({ maxAttempts: 2, windowMs: 100 })

    expect(throttle.consume('ASH@example.com', 0)).toBe(true)
    expect(throttle.consume('ash@example.com', 1)).toBe(true)
    expect(throttle.consume('ash@example.com', 2)).toBe(false)
    expect(throttle.consume('ash@example.com', 101)).toBe(true)
  })
})
