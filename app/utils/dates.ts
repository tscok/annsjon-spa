import { DateRange } from 'app/types'

// sv-SE formats as YYYY-MM-DD, which compares as text with the event dates.
// Stockholm time, because that's where the events happen.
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
