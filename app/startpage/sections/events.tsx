import Grid from '@mui/material/Grid'
import { programme, seasonYear } from 'app/data/events'
import { useFormatDates } from 'app/hooks/use-format-dates'
import { useToday } from 'app/hooks/use-today'
import { useDictionary } from 'app/i18n/use-dictionary'
import { useLanguage } from 'app/i18n/use-language'
import { PageSection } from 'app/ui/layout/page-section'
import { getSeason, isHistory, seasonEvent } from 'app/utils/dates'
import { EventCard } from 'app/startpage/sections/event-card'

export const Events = () => {
  const t = useDictionary('startpage')
  const { language } = useLanguage()
  const formatDates = useFormatDates()
  const today = useToday()

  const season = getSeason(programme, today)
  const featured = seasonEvent(season)
  const ongoing = season.state === 'ongoing'
  const next = programme.find(
    (event) => event !== featured && !isHistory(event.date, today),
  )

  const status = () => {
    if (!ongoing) return t('season.upcoming')
    return featured?.date.to ? t('season.ongoing') : t('season.today')
  }

  const month = new Intl.DateTimeFormat(language.dateLocale, {
    month: 'long',
    timeZone: 'UTC',
  })
  const lastDay = programme
    .map((event) => event.date.to ?? event.date.from)
    .sort()
    .reverse()[0]
  const summary = t('season.all.text')
    .replace('$1', month.format(new Date(programme[0].date.from)))
    .replace('$2', month.format(new Date(lastDay)))

  const withDate = Boolean(featured)

  return (
    <PageSection
      bgColor="light"
      id="program"
      title={t('season.title').replace('$1', seasonYear)}
    >
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 5 }}>
          {featured ? (
            <EventCard
              action={{ label: t(featured.cta), to: featured.href }}
              date={formatDates(featured.date)}
              status={{
                label: status(),
                ongoing,
              }}
              text={t(featured.text)}
              title={t(featured.title)}
              variant="featured"
              withDate={withDate}
            />
          ) : (
            <EventCard
              action={{
                label: t('season.apply'),
                to: '/volunteer/application',
              }}
              text={t('season.welcome')}
              title={t('season.closed.title')}
              variant="featured"
              withDate={withDate}
            />
          )}
        </Grid>
        {next && (
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <EventCard
              action={{ label: t(next.cta), to: next.href }}
              date={formatDates(next.date)}
              text={t(next.text)}
              title={t(next.title)}
              variant="outlined"
              withDate={withDate}
            />
          </Grid>
        )}
        <Grid size={{ xs: 12, sm: next ? 6 : 12, md: next ? 3 : 7 }}>
          <EventCard
            action={{ label: t('season.programme'), to: '/events' }}
            text={summary}
            title={t('season.all')}
            variant="link"
            withDate={withDate}
          />
        </Grid>
      </Grid>
    </PageSection>
  )
}
