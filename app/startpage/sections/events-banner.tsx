import EventNoteIcon from '@mui/icons-material/EventNote'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { programme, seasonYear } from 'app/data/events'
import { LocaleLink } from 'app/i18n/locale-link'
import { useDictionary } from 'app/i18n/use-dictionary'
import { useLanguage } from 'app/i18n/use-language'
import { PageSection } from 'app/ui/layout/page-section'
import { useToday } from 'app/hooks/use-today'
import { getSeason } from 'app/utils/dates'
import { interpolate } from 'app/utils/interpolate'

export const EventsBanner = () => {
  const t = useDictionary('startpage')
  const { language } = useLanguage()
  const season = getSeason(programme, useToday())

  const day = (iso: string) =>
    new Intl.DateTimeFormat(language.dateLocale, {
      day: 'numeric',
      month: 'long',
      timeZone: 'UTC',
    }).format(new Date(iso))

  const strong = (key: Parameters<typeof t>[0]) => <strong>{t(key)}</strong>

  const message = () => {
    switch (season.state) {
      case 'before':
        return interpolate(t('season.before'), {
          $1: seasonYear,
          $2: day(season.first.date.from),
        })
      case 'ongoing':
        return season.current.date.to
          ? interpolate(t('season.ongoing'), {
              $1: strong(season.current.title),
              $2: day(season.current.date.to),
            })
          : interpolate(t('season.today'), { $1: strong(season.current.title) })
      case 'between':
        return interpolate(t('season.between'), {
          $1: strong(season.next.title),
          $2: day(season.next.date.from),
        })
      case 'after':
        return interpolate(t('season.after'), {
          $1: strong('season.closed'),
          $2: String(Number(seasonYear) + 1),
        })
    }
  }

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
        {season.state === 'after' ? (
          <Link
            component={LocaleLink}
            sx={{ flexShrink: 0, fontWeight: 500, pl: { xs: 4.5, md: 0 } }}
            to="/volunteer/application"
          >
            {t('season.apply')}
          </Link>
        ) : (
          <Link
            href="#program"
            sx={{ flexShrink: 0, fontWeight: 500, pl: { xs: 4.5, md: 0 } }}
          >
            {t('season.programme')}
          </Link>
        )}
      </Stack>
    </PageSection>
  )
}
