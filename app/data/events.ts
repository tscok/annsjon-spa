import { Dictionary } from 'app/i18n/types'
import { DateRange } from 'app/types'

type StartpageKey = keyof Dictionary['startpage']

type EventData = {
  cta: StartpageKey
  date: DateRange
  href: string
  text: StartpageKey
  title: StartpageKey
}

export const events = {
  greatSnipe: {
    cta: 'event.great-snipe.cta',
    date: { from: '2027-05-20', to: '2027-05-23' },
    href: '/projects/great-snipe',
    text: 'event.great-snipe.text',
    title: 'event.great-snipe',
  },
  mireSurvey: {
    cta: 'event.survey.cta',
    date: { from: '2027-06-06', to: '2027-06-15' },
    href: '/projects/surveys',
    text: 'event.mire-survey.text',
    title: 'event.mire-survey',
  },
  mountainSurvey: {
    cta: 'event.survey.cta',
    date: { from: '2027-06-16', to: '2027-06-30' },
    href: '/projects/surveys',
    text: 'event.mountain-survey.text',
    title: 'event.mountain-survey',
  },
  openHouse: {
    cta: 'event.open-house.cta',
    date: { from: '2027-06-05' },
    href: '/events/open-house',
    text: 'event.open-house.text',
    title: 'event.open-house',
  },
  ringing: {
    cta: 'event.ringing.cta',
    date: { from: '2027-06-30', to: '2027-09-15' },
    href: '/projects/ringing',
    text: 'event.ringing.text',
    title: 'event.ringing',
  },
  seasonEnd: {
    cta: 'event.season-end.cta',
    date: { from: '2027-09-18', to: '2027-09-19' },
    href: '/events/season-end',
    text: 'event.season-end.text',
    title: 'event.season-end',
  },
} satisfies Record<string, EventData>

export const programme: EventData[] = Object.values(events).sort((a, b) =>
  a.date.from.localeCompare(b.date.from),
)

export const seasonYear = programme[0].date.from.slice(0, 4)
