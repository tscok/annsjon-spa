import type { DateRange } from 'app/types'

const stockholmDay = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Stockholm',
})

// today in Stockholm as YYYY-MM-DD
export const today = () => stockholmDay.format(new Date())

// Dates are YYYY-MM-DD, which Date parses as UTC midnight, so they are
// formatted in UTC to stay on the same day. Node's ICU puts thin spaces around
// the dash in English ranges, browsers plain ones, so pre-rendered text would
// fail to hydrate without the replace.
const displayFormat = (locale: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(locale, { ...options, timeZone: 'UTC' })

const plainSpaces = (text: string) => text.replace(/\s/g, ' ')

export const formatDate = (
  iso: string,
  locale: string,
  options: Intl.DateTimeFormatOptions,
) => plainSpaces(displayFormat(locale, options).format(new Date(iso)))

export const formatDateRange = (
  { from, to }: DateRange,
  locale: string,
  options: Intl.DateTimeFormatOptions,
) => {
  const format = displayFormat(locale, options)
  return plainSpaces(
    to
      ? format.formatRange(new Date(from), new Date(to))
      : format.format(new Date(from)),
  )
}

export function isHistory(date: DateRange, now = today()) {
  return now > (date.to ?? date.from)
}

export function isOngoing(date: DateRange, now = today()) {
  return now >= date.from && !isHistory(date, now)
}

export type Season<T> =
  | { state: 'before'; first: T }
  | { state: 'soon'; next: T }
  | { state: 'ongoing'; current: T }
  | { state: 'between'; next: T }
  | { state: 'after'; last: T }

const endOf = (date: DateRange) => date.to ?? date.from

// A single-day event is announced this many days ahead, even while a longer
// event is under way, so that visitors can plan to come.
const soonDays = 3

const daysUntil = (iso: string, now: string) =>
  (Date.parse(iso) - Date.parse(now)) / (24 * 60 * 60 * 1000)

export function getSeason<T extends { date: DateRange }>(
  items: T[],
  now = today(),
): Season<T> {
  const byStart = [...items].sort((a, b) =>
    a.date.from.localeCompare(b.date.from),
  )
  const ongoing = byStart
    .filter((item) => isOngoing(item.date, now))
    .sort((a, b) => endOf(a.date).localeCompare(endOf(b.date)))
  const upcoming = byStart.filter(
    (item) => !isOngoing(item.date, now) && !isHistory(item.date, now),
  )

  const soon = upcoming.find(
    (item) => !item.date.to && daysUntil(item.date.from, now) <= soonDays,
  )

  if (ongoing.length && !ongoing[0].date.to)
    return { state: 'ongoing', current: ongoing[0] }
  if (soon) return { state: 'soon', next: soon }
  if (ongoing.length) return { state: 'ongoing', current: ongoing[0] }
  if (upcoming.length === byStart.length)
    return { state: 'before', first: byStart[0] }
  if (upcoming.length) return { state: 'between', next: upcoming[0] }
  const byEnd = [...items].sort((a, b) =>
    endOf(a.date).localeCompare(endOf(b.date)),
  )
  return { state: 'after', last: byEnd[byEnd.length - 1] }
}

export function seasonEvent<T>(season: Season<T>) {
  switch (season.state) {
    case 'before':
      return season.first
    case 'soon':
    case 'between':
      return season.next
    case 'ongoing':
      return season.current
    case 'after':
      return undefined
  }
}
