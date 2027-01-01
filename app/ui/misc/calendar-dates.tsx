import DateIcon from '@mui/icons-material/TodaySharp'
import MonthIcon from '@mui/icons-material/CalendarMonthSharp'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useFormatDates } from 'app/hooks/use-format-dates'
import { DateRange } from 'app/types'
import { serif } from 'app/ui/theme/fonts'

export const CalendarDates = ({
  withYear = false,
  ...date
}: DateRange & { withYear?: boolean }) => {
  const formatDates = useFormatDates({ year: withYear })
  const Icon = date.to ? MonthIcon : DateIcon

  return (
    <Stack
      direction="row"
      spacing={1}
      sx={{ alignItems: 'center', color: 'primary.main', mb: '0.5rem' }}
    >
      <Icon sx={{ fontSize: 22 }} />
      <Typography
        sx={{
          fontFamily: serif,
          fontSize: '1.25rem',
          fontWeight: 500,
          lineHeight: 1.3,
        }}
      >
        {formatDates(date)}
      </Typography>
    </Stack>
  )
}
