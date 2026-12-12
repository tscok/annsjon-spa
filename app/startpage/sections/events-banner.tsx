import { ReactNode } from 'react'
import EventNoteIcon from '@mui/icons-material/EventNote'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { programme, seasonYear } from 'app/data/events'
import { LocaleLink } from 'app/i18n/locale-link'
import { useDictionary } from 'app/i18n/use-dictionary'
import { useLanguage } from 'app/i18n/use-language'
import { PageSection } from 'app/ui/layout/page-section'
import { DateRange } from 'app/types'
import { useToday } from 'app/hooks/use-today'
import { getSeason } from 'app/utils/dates'
import { interpolate } from 'app/utils/interpolate'

export const EventsBanner = () => {
  const t = useDictionary('startpage')
  const { language } = useLanguage()
  const season = getSeason(programme, useToday())

  const dates = ({ from, to }: DateRange) => {
    const format = new Intl.DateTimeFormat(language.dateLocale, {
      day: 'numeric',
      month: 'long',
      timeZone: 'UTC',
    })
    return to
      ? format.formatRange(new Date(from), new Date(to))
      : format.format(new Date(from))
  }

  type Key = Parameters<typeof t>[0]
  const strong = (key: Key) => <strong>{t(key)}</strong>

  const labelled = (label: Key, text: ReactNode) => (
    <>
      <strong>{t(label)}:</strong> {text}
    </>
  )

  const message = () => {
    switch (season.state) {
      case 'before':
        return labelled(
          'season.upcoming',
          interpolate(t('season.start'), {
            $1: seasonYear,
            $2: dates({ from: season.first.date.from }),
          }),
        )
      case 'soon':
      case 'between':
        return labelled(
          'season.upcoming',
          `${t(season.next.title)}, ${dates(season.next.date)}`,
        )
      case 'ongoing': {
        const { title, date } = season.current
        return date.to
          ? labelled(
              'season.ongoing',
              <>
                {t(title)}{' '}
                {interpolate(t('season.until'), {
                  $1: dates({ from: date.to }),
                })}
              </>,
            )
          : labelled('season.today', t(title))
      }
      case 'after':
        return interpolate(t('season.after'), { $1: strong('season.closed') })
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
