import Card from '@mui/material/Card'
import CardActions from '@mui/material/CardActions'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid'
import Link from '@mui/material/Link'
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
      bgColor="light"
      id="program"
      title={t('season.title').replace('$1', seasonYear)}
    >
      <Grid container spacing={3}>
        {programme.map((event) => (
          <Grid key={event.title} size={{ xs: 12, sm: 6, lg: 3 }}>
            <Card
              variant="outlined"
              sx={{
                borderColor: isOngoing(event.date) ? 'primary.main' : undefined,
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                opacity: isHistory(event.date) ? 0.6 : 1,
              }}
            >
              <CardContent sx={{ flexGrow: 1 }}>
                <CalendarDates {...event.date} withIcon />
                <Typography component="h3" variant="h5" sx={{ my: 1 }}>
                  {t(event.title)}
                </Typography>
                <Typography variant="body2">{t(event.text)}</Typography>
              </CardContent>
              <CardActions sx={{ px: 2, pb: 2, pt: 0 }}>
                <Link component={LocaleLink} to={event.href} variant="body2">
                  {t(event.cta)}
                </Link>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </PageSection>
  )
}
