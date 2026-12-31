import { PropsWithChildren } from 'react'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import DateIcon from '@mui/icons-material/TodaySharp'
import MonthIcon from '@mui/icons-material/CalendarMonthSharp'
import { DateRange, TextSize } from 'app/types'
import { useLanguage } from 'app/i18n/use-language'

const Icon = ({ endDate, size }: { endDate?: string; size: TextSize }) => {
  const sx = { color: 'text.secondary', fontSize: size === 'medium' ? 26 : 22 }
  return endDate ? <MonthIcon sx={sx} /> : <DateIcon sx={sx} />
}

const Span = ({ children, size }: PropsWithChildren<{ size: TextSize }>) => (
  <Typography
    component="span"
    variant={size === 'medium' ? 'body1' : 'caption'}
    sx={
      size === 'medium'
        ? { color: 'text.primary', fontWeight: 600 }
        : { color: 'text.secondary' }
    }
  >
    {children}
  </Typography>
)

type DatesProps = DateRange & { size?: TextSize; withIcon?: boolean }

export const CalendarDates = ({
  from,
  size = 'small',
  to,
  withIcon = false,
}: DatesProps) => {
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
      spacing={size === 'medium' ? 1 : 0.5}
      sx={{ alignItems: 'center' }}
    >
      {withIcon && <Icon endDate={to} size={size} />}
      <Span size={size}>{format(from)}</Span>
      {to && (
        <>
          <Span size={size}>{`\u2013`}</Span>
          <Span size={size}>{format(to)}</Span>
        </>
      )}
    </Stack>
  )
}
