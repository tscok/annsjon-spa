import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { programme } from 'app/data/events'
import { useDictionary } from 'app/i18n/use-dictionary'
import { CalendarDates } from 'app/ui/misc/calendar-dates'
import { A } from 'app/ui/text/a'
import { P } from 'app/ui/text/p'

export const Programme = () => {
  const t = useDictionary('startpage')

  return programme.map((event) => (
    // The date is shown above the heading but follows it in the DOM: screen
    // reader users who jump from heading to heading would otherwise skip it.
    <Box
      component="section"
      key={event.title}
      sx={{ display: 'flex', flexDirection: 'column', mt: 4 }}
    >
      <Typography component="h2" variant="h2" sx={{ mb: '0.75rem' }}>
        {t(event.title)}
      </Typography>
      <Box sx={{ order: -1 }}>
        <CalendarDates {...event.date} />
      </Box>
      <P>
        {t(event.text)} <A href={event.href}>{t(event.cta)}</A>
      </P>
    </Box>
  ))
}
