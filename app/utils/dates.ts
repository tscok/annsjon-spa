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
