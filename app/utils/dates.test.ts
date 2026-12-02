import { afterEach, describe, expect, test, vi } from 'vitest'
import { isHistory, isOngoing } from './dates'

const day = { from: '2026-06-06' }
const range = { from: '2026-06-01', to: '2026-06-15' }

const at = (iso: string) => vi.setSystemTime(new Date(iso))

afterEach(() => {
  vi.useRealTimers()
})

describe('a single day', () => {
  test('before, during and after', () => {
    vi.useFakeTimers()
    at('2026-06-05T12:00:00+02:00')
    expect([isOngoing(day), isHistory(day)]).toEqual([false, false])
    at('2026-06-06T12:00:00+02:00')
    expect([isOngoing(day), isHistory(day)]).toEqual([true, false])
    at('2026-06-07T12:00:00+02:00')
    expect([isOngoing(day), isHistory(day)]).toEqual([false, true])
  })
})

describe('a date range', () => {
  test('first and last day count as ongoing', () => {
    vi.useFakeTimers()
    at('2026-06-01T00:00:00+02:00')
    expect(isOngoing(range)).toBe(true)
    at('2026-06-15T23:59:00+02:00')
    expect(isOngoing(range)).toBe(true)
    at('2026-06-16T00:00:00+02:00')
    expect([isOngoing(range), isHistory(range)]).toEqual([false, true])
  })
})

describe('Stockholm time', () => {
  test('the day starts at midnight in Stockholm, not UTC', () => {
    vi.useFakeTimers()
    // 22:30 UTC on 5 June is 00:30 on 6 June in Stockholm.
    at('2026-06-05T22:30:00Z')
    expect(isOngoing(day)).toBe(true)
    // 22:30 UTC on 6 June is already 7 June in Stockholm.
    at('2026-06-06T22:30:00Z')
    expect(isHistory(day)).toBe(true)
  })
})
