import { useLanguage } from 'app/i18n/use-language'
import { DateRange } from 'app/types'

export const useFormatDates = () => {
  const { language } = useLanguage()
  const format = new Intl.DateTimeFormat(language.dateLocale, {
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  })
  // Node's ICU puts thin spaces around the dash in English ranges, browsers
  // plain ones, so pre-rendered text would fail to hydrate.
  return ({ from, to }: DateRange) =>
    (to
      ? format.formatRange(new Date(from), new Date(to))
      : format.format(new Date(from))
    ).replace(/\s/g, ' ')
}
