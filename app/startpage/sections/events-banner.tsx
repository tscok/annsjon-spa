import EventNoteIcon from '@mui/icons-material/EventNote'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { programme } from 'app/data/events'
import { LocaleLink } from 'app/i18n/locale-link'
import { useDictionary } from 'app/i18n/use-dictionary'
import { PageSection } from 'app/ui/layout/page-section'
import { useFormatDates } from 'app/hooks/use-format-dates'
import { useToday } from 'app/hooks/use-today'
import { getSeason, seasonEvent } from 'app/utils/dates'
import { interpolate } from 'app/utils/interpolate'

export const EventsBanner = () => {
  const t = useDictionary('startpage')
  const season = getSeason(programme, useToday())
  const event = seasonEvent(season)
  const dates = useFormatDates()

  const message = () => {
    if (!event)
      return interpolate(t('season.after'), {
        $1: <strong>{t('season.closed')}</strong>,
      })
    if (season.state !== 'ongoing')
      return (
        <>
          <strong>{t('season.upcoming')}:</strong> {t(event.title)},{' '}
          {dates(event.date)}
        </>
      )
    return (
      <>
        <strong>{t(event.date.to ? 'season.ongoing' : 'season.today')}:</strong>{' '}
        {t(event.title)}
      </>
    )
  }

  const todaysEvent =
    season.state === 'ongoing' && !event?.date.to ? event : undefined

  const pageLink = !event
    ? { label: t('season.apply'), to: '/volunteer/application' }
    : todaysEvent && { label: t(todaysEvent.cta), to: todaysEvent.href }

  const linkSx = { flexShrink: 0, fontWeight: 500, pl: { xs: 4.5, md: 0 } }

  return (
    <PageSection bgColor="light" dense>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={{ xs: 1, md: 3 }}
        sx={{
          alignItems: { md: 'center' },
          justifyContent: 'space-between',
          py: 2,
        }}
      >
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'flex-start' }}>
          <EventNoteIcon sx={{ color: 'primary.main', mt: 0.25 }} />
          <Typography>{message()}</Typography>
        </Stack>
        <Link component={LocaleLink} sx={linkSx} to={pageLink?.to ?? '/events'}>
          {pageLink?.label ?? t('season.programme')}
        </Link>
      </Stack>
    </PageSection>
  )
}
