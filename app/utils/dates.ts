import { DateRange } from 'app/types'

// today as YYYY-MM-DD
const today = () =>
  new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Stockholm' }).format(
    new Date(),
  )

export function isHistory(date: DateRange) {
  return today() > (date.to ?? date.from)
}

export function isOngoing(date: DateRange) {
  return today() >= date.from && !isHistory(date)
}

export type Season<T> =
  | { state: 'before'; first: T }
  | { state: 'ongoing'; current: T }
  | { state: 'between'; next: T }
  | { state: 'after'; last: T }

const endOf = (date: DateRange) => date.to ?? date.from

export function getSeason<T extends { date: DateRange }>(
  items: T[],
): Season<T> {
  const byStart = [...items].sort((a, b) =>
    a.date.from.localeCompare(b.date.from),
  )
  const ongoing = byStart
    .filter((item) => isOngoing(item.date))
    .sort((a, b) => endOf(a.date).localeCompare(endOf(b.date)))
  const upcoming = byStart.filter(
    (item) => !isOngoing(item.date) && !isHistory(item.date),
  )

  if (ongoing.length) return { state: 'ongoing', current: ongoing[0] }
  if (upcoming.length === byStart.length)
    return { state: 'before', first: byStart[0] }
  if (upcoming.length) return { state: 'between', next: upcoming[0] }
  const byEnd = [...items].sort((a, b) =>
    endOf(a.date).localeCompare(endOf(b.date)),
  )
  return { state: 'after', last: byEnd[byEnd.length - 1] }
}
