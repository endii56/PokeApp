import { describe, expect, it, vi } from 'vitest'
import { readStoredList, writeStoredValue } from './storage'

describe('safe storage', () => {
  it('falls back when stored JSON has the wrong shape', () => {
    const storage = { getItem: vi.fn(() => '{"not":"a list"}') }

    expect(readStoredList('team', storage)).toEqual([])
  })

  it('does not crash when storage rejects a write', () => {
    const storage = { setItem: vi.fn(() => { throw new Error('quota') }) }

    expect(writeStoredValue('theme', 'dark', storage)).toBe(false)
  })
})
