import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardActions from '@mui/material/CardActions'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import { programme, seasonYear } from 'app/data/events'
import { LocaleLink } from 'app/i18n/locale-link'
import { useDictionary } from 'app/i18n/use-dictionary'
import { PageSection } from 'app/ui/layout/page-section'
import { CalendarDates } from 'app/ui/misc/calendar-dates'
import { useToday } from 'app/hooks/use-today'
import { isOngoing } from 'app/utils/dates'

const columnSize = (index: number, columns: number) => {
  const rest = programme.length % columns
  return index >= programme.length - rest ? 12 / rest : 12 / columns
}

export const Events = () => {
  const t = useDictionary('startpage')
  const today = useToday()

  return (
    <PageSection
      bgColor="light"
      id="program"
      title={t('season.title').replace('$1', seasonYear)}
    >
      <Grid container spacing={3}>
        {programme.map((event, index) => (
          <Grid
            key={event.title}
            size={{
              xs: 12,
              sm: columnSize(index, 2),
              md: columnSize(index, 3),
            }}
          >
            <Card
              sx={{
                border: isOngoing(event.date, today) ? 2 : 0,
                borderColor: 'primary.main',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
              }}
            >
              <CardContent sx={{ flexGrow: 1 }}>
                <CalendarDates {...event.date} withIcon />
                <Typography component="h3" variant="h5" sx={{ my: 1 }}>
                  {t(event.title)}
                </Typography>
                <Typography variant="body2">{t(event.text)}</Typography>
              </CardContent>
              <CardActions sx={{ px: 1, pb: 1, pt: 0 }}>
                <Button component={LocaleLink} to={event.href}>
                  {t(event.cta)}
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </PageSection>
  )
}
