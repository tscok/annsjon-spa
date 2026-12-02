import { PropsWithChildren } from 'react'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import DateIcon from '@mui/icons-material/TodaySharp'
import MonthIcon from '@mui/icons-material/CalendarMonthSharp'
import { DateRange } from 'app/types'
import { useLanguage } from 'app/i18n/use-language'

const Icon = ({ endDate }: { endDate?: string }) =>
  endDate ? (
    <MonthIcon sx={{ fontSize: 22, color: 'text.secondary' }} />
  ) : (
    <DateIcon sx={{ fontSize: 22, color: 'text.secondary' }} />
  )

const Span = ({ children }: PropsWithChildren) => (
  <Typography
    component="span"
    variant="caption"
    sx={{ color: 'text.secondary' }}
  >
    {children}
  </Typography>
)

type DatesProps = DateRange & { withIcon?: boolean }

export const CalendarDates = ({ from, to, withIcon = false }: DatesProps) => {
  const { language } = useLanguage()

  const format = (dateStr: string) => {
    try {
      // A date-only string is parsed as midnight UTC. Without timeZone, a
      // visitor west of UTC would see the day before.
      return new Intl.DateTimeFormat(language.locale, {
        dateStyle: 'medium',
        timeZone: 'UTC',
      }).format(new Date(dateStr))
    } catch {
      return dateStr
    }
  }

  return (
    <Stack component="span" direction="row" spacing={0.5}>
      {withIcon && <Icon endDate={to} />}
      <Span>{format(from)}</Span>
      {to && (
        <>
          <Span>{`\u2013`}</Span>
          <Span>{format(to)}</Span>
        </>
      )}
    </Stack>
  )
}

export { DateIcon, MonthIcon }
