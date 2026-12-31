import { PropsWithChildren } from 'react'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import DateIcon from '@mui/icons-material/TodaySharp'
import MonthIcon from '@mui/icons-material/CalendarMonthSharp'
import { DateRange } from 'app/types'
import { useLanguage } from 'app/i18n/use-language'

const Icon = ({ endDate }: { endDate?: string }) => {
  const sx = { color: 'text.secondary', fontSize: 26 }
  return endDate ? <MonthIcon sx={sx} /> : <DateIcon sx={sx} />
}

const Span = ({ children }: PropsWithChildren) => (
  <Typography component="span" sx={{ color: 'text.primary', fontWeight: 600 }}>
    {children}
  </Typography>
)

type DatesProps = DateRange & { withIcon?: boolean }

export const CalendarDates = ({ from, to, withIcon = false }: DatesProps) => {
  const { language } = useLanguage()

  const format = (dateStr: string) => {
    try {
      return new Intl.DateTimeFormat(language.dateLocale, {
        dateStyle: 'medium',
        timeZone: 'UTC',
      }).format(new Date(dateStr))
    } catch {
      return dateStr
    }
  }

  return (
    <Stack
      component="span"
      direction="row"
      spacing={1}
      sx={{ alignItems: 'center' }}
    >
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
