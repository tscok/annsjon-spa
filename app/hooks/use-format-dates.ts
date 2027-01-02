import { useLanguage } from 'app/i18n/use-language'
import { DateRange } from 'app/types'
import { formatDateRange } from 'app/utils/dates'

export const useFormatDates = ({ year = false } = {}) => {
  const { language } = useLanguage()
  return (range: DateRange) =>
    formatDateRange(range, language.dateLocale, {
      day: 'numeric',
      month: 'long',
      year: year ? 'numeric' : undefined,
    })
}
