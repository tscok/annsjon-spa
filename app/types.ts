import { I18nKey } from 'app/i18n/types'

export type Route = { name: string; path: string; children?: Route[] }

export type RouteData = {
  name: I18nKey<'pages'>
  path: string
  children?: RouteData[]
}

export type Locale = 'en' | 'sv'

export type Language = {
  dateLocale: 'en-GB' | 'sv-SE'
  locale: Locale
  name: 'English' | 'Svenska'
}

export type DateRange = { from: string; to?: string }

export type TextSize = 'small' | 'medium'

export type MediaCardType<T extends string> = {
  body: string
  cta?: string
  id: string
  media: MediaType
  name: T
  subtitle?: string
  title: string
  to: string
}

export type MediaType = {
  height?: number
  position?: string
  src: string
}
