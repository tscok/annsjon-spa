import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { programme, seasonYear } from 'app/data/events'
import { LocaleLink } from 'app/i18n/locale-link'
import { useDictionary } from 'app/i18n/use-dictionary'
import { PageSection } from 'app/ui/layout/page-section'
import { CalendarDates } from 'app/ui/misc/calendar-dates'
import { isHistory, isOngoing } from 'app/utils/dates'

export const Events = () => {
  const t = useDictionary('startpage')

  return (
    <PageSection
      id="program"
      title={t('season.title').replace('$1', seasonYear)}
    >
      <Box
        component="ul"
        sx={{
          display: 'grid',
          gap: { xs: 2, sm: 3 },
          gridTemplateColumns: {
            xs: '1fr',
            sm: '1fr 1fr',
            lg: 'repeat(4, 1fr)',
          },
          listStyle: 'none',
          m: 0,
          p: 0,
        }}
      >
        {programme.map((event) => {
          const ongoing = isOngoing(event.date)
          return (
            <Stack
              component="li"
              key={event.title}
              spacing={1}
              sx={{
                backgroundColor: 'background.paper',
                border: '1px solid',
                borderColor: ongoing ? 'primary.main' : 'divider',
                borderRadius: 1,
                opacity: isHistory(event.date) ? 0.6 : 1,
                p: 2.5,
              }}
            >
              <CalendarDates {...event.date} withIcon />
              <Typography component="h3" variant="h5">
                {t(event.title)}
              </Typography>
              <Typography variant="body2" sx={{ flexGrow: 1 }}>
                {t(event.text)}
              </Typography>
              <Link component={LocaleLink} to={event.href} variant="body2">
                {t(event.cta)}
              </Link>
            </Stack>
          )
        })}
      </Box>
    </PageSection>
  )
}
