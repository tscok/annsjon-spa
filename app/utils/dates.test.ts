import { afterEach, describe, expect, test, vi } from 'vitest'
import {
  formatDate,
  formatDateRange,
  getSeason,
  isHistory,
  isOngoing,
  seasonEvent,
} from './dates'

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

describe('the season', () => {
  const snipe = {
    name: 'snipe',
    date: { from: '2026-05-21', to: '2026-05-24' },
  }
  const survey = {
    name: 'survey',
    date: { from: '2026-06-01', to: '2026-06-15' },
  }
  const openHouse = { name: 'openHouse', date: { from: '2026-06-06' } }
  const ringing = {
    name: 'ringing',
    date: { from: '2026-06-30', to: '2026-09-15' },
  }
  const season = () => getSeason([openHouse, survey, ringing, snipe])

  test('before, during, between and after the events', () => {
    vi.useFakeTimers()
    at('2026-04-01T12:00:00+02:00')
    expect(season()).toEqual({ state: 'before', first: snipe })
    at('2026-05-22T12:00:00+02:00')
    expect(season()).toEqual({ state: 'ongoing', current: snipe })
    at('2026-05-27T12:00:00+02:00')
    expect(season()).toEqual({ state: 'between', next: survey })
    at('2026-06-20T12:00:00+02:00')
    expect(season()).toEqual({ state: 'between', next: ringing })
    at('2026-10-01T12:00:00+02:00')
    expect(season()).toEqual({ state: 'after', last: ringing })
  })

  test('a single-day event is announced three days ahead', () => {
    vi.useFakeTimers()
    at('2026-06-02T12:00:00+02:00')
    expect(season()).toEqual({ state: 'ongoing', current: survey })
    at('2026-06-03T00:00:00+02:00')
    expect(season()).toEqual({ state: 'soon', next: openHouse })
    at('2026-06-05T23:59:00+02:00')
    expect(season()).toEqual({ state: 'soon', next: openHouse })
  })

  test('of two ongoing events, the one that ends first is shown', () => {
    vi.useFakeTimers()
    at('2026-06-06T12:00:00+02:00')
    expect(season()).toEqual({ state: 'ongoing', current: openHouse })
    at('2026-06-07T12:00:00+02:00')
    expect(season()).toEqual({ state: 'ongoing', current: survey })
  })

  test('the event in focus', () => {
    vi.useFakeTimers()
    at('2026-04-01T12:00:00+02:00')
    expect(seasonEvent(season())).toBe(snipe)
    at('2026-06-04T12:00:00+02:00')
    expect(seasonEvent(season())).toBe(openHouse)
    at('2026-06-10T12:00:00+02:00')
    expect(seasonEvent(season())).toBe(survey)
    at('2026-10-01T12:00:00+02:00')
    expect(seasonEvent(season())).toBeUndefined()
  })
})

describe('formatting', () => {
  const dayMonth = { day: 'numeric', month: 'long' } as const

  test('a day keeps its date in any time zone', () => {
    expect(formatDate('2026-06-06', 'sv-SE', dayMonth)).toBe('6 juni')
    expect(formatDate('2026-06-06', 'en-GB', { month: 'long' })).toBe('June')
  })

  test('ranges use plain spaces', () => {
    expect(formatDateRange(range, 'en-GB', dayMonth)).toBe('1 – 15 June')
    expect(formatDateRange(range, 'sv-SE', dayMonth)).toBe('1–15 juni')
    expect(formatDateRange(day, 'sv-SE', dayMonth)).toBe('6 juni')
  })
})
