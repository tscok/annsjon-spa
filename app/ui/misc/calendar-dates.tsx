import Typography from '@mui/material/Typography'
import { useFormatDates } from 'app/hooks/use-format-dates'
import { DateRange } from 'app/types'
import { serif } from 'app/ui/theme/fonts'

export const CalendarDates = ({
  withYear = false,
  ...date
}: DateRange & { withYear?: boolean }) => {
  const formatDates = useFormatDates({ year: withYear })

  return (
    <Typography
      sx={{
        color: 'primary.main',
        fontFamily: serif,
        fontSize: '1.375rem',
        fontWeight: 500,
        lineHeight: 1.3,
        mb: '0.5rem',
      }}
    >
      {formatDates(date)}
    </Typography>
  )
}
