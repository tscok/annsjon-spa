import { Dictionary } from 'app/i18n/types'
import { DateRange } from 'app/types'

type EventData = {
  date: DateRange
  href: string
  title: keyof Dictionary['startpage']
}

export const events = {
  openHouse: {
    date: { from: '2026-06-06' },
    title: 'event.open-house',
    href: '/events/open-house',
  },
  survey: {
    date: { from: '2026-06-01', to: '2026-06-15' },
    title: 'event.survey',
    href: '/projects/surveys',
  },
  ringing: {
    date: { from: '2026-06-30', to: '2026-09-15' },
    title: 'event.ringing',
    href: '/projects/ringing',
  },
  seasonEnd: {
    date: { from: '2024-09-01', to: '2024-09-07' },
    title: 'event.season-end',
    href: '/events/season-end',
  },
} satisfies Record<string, EventData>
