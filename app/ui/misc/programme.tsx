import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { programme } from 'app/data/events'
import { useFormatDates } from 'app/hooks/use-format-dates'
import { useDictionary } from 'app/i18n/use-dictionary'
import { A } from 'app/ui/text/a'
import { P } from 'app/ui/text/p'
import { serif } from 'app/ui/theme/fonts'

export const Programme = () => {
  const t = useDictionary('startpage')
  const formatDates = useFormatDates()

  return programme.map((event) => (
    // The date is shown above the heading but follows it in the DOM: screen
    // reader users who jump from heading to heading would otherwise skip it.
    <Box
      component="section"
      key={event.title}
      sx={{ display: 'flex', flexDirection: 'column', mt: 4 }}
    >
      <Typography component="h2" variant="h2" sx={{ mb: '0.75rem', mt: 0.5 }}>
        {t(event.title)}
      </Typography>
      <Typography
        sx={{
          color: 'primary.main',
          order: -1,
          fontFamily: serif,
          fontSize: '1.375rem',
          fontWeight: 500,
          lineHeight: 1.3,
        }}
      >
        {formatDates(event.date)}
      </Typography>
      <P>
        {t(event.text)} <A href={event.href}>{t(event.cta)}</A>
      </P>
    </Box>
  ))
}
