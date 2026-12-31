import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Typography from '@mui/material/Typography'
import { programme, seasonYear } from 'app/data/events'
import { useFormatDates } from 'app/hooks/use-format-dates'
import { useToday } from 'app/hooks/use-today'
import { LocaleLink } from 'app/i18n/locale-link'
import { useDictionary } from 'app/i18n/use-dictionary'
import { useLanguage } from 'app/i18n/use-language'
import { DateRange } from 'app/types'
import { H2 } from 'app/ui/text/heading'
import { serif } from 'app/ui/theme/fonts'
import { isOngoing } from 'app/utils/dates'

const dayMs = 24 * 60 * 60 * 1000

export const Programme = () => {
  const t = useDictionary('startpage')
  const { language } = useLanguage()
  const formatDates = useFormatDates()
  const today = useToday()

  const weekday = new Intl.DateTimeFormat(language.dateLocale, {
    timeZone: 'UTC',
    weekday: 'long',
  })
  const detail = ({ from, to }: DateRange) =>
    to
      ? t('season.days').replace(
          '$1',
          String((Date.parse(to) - Date.parse(from)) / dayMs + 1),
        )
      : weekday.format(new Date(from))

  return (
    <>
      <H2>{t('season.title').replace('$1', seasonYear)}</H2>
      <Card component="ol" sx={{ listStyle: 'none', m: 0, p: 0 }}>
        {programme.map((event) => {
          const ongoing = isOngoing(event.date, today)
          return (
            <Box
              component="li"
              key={event.title}
              sx={{
                borderTop: 1,
                borderColor: 'divider',
                boxShadow: (theme) =>
                  ongoing
                    ? `inset 4px 0 0 ${theme.palette.primary.main}`
                    : 'none',
                columnGap: 3,
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: '150px 1fr' },
                px: 3,
                py: 2.5,
                rowGap: 0.75,
                '&:first-of-type': { borderTop: 0 },
              }}
            >
              <div>
                <Typography
                  sx={{
                    color: 'primary.main',
                    fontFamily: serif,
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    lineHeight: 1.25,
                  }}
                >
                  {formatDates(event.date)}
                </Typography>
                <Typography
                  variant="body2"
                  sx={
                    ongoing
                      ? { color: 'primary.main', fontWeight: 700 }
                      : { color: 'text.secondary' }
                  }
                >
                  {ongoing ? t('season.ongoing') : detail(event.date)}
                </Typography>
              </div>
              <div>
                <Typography component="h3" variant="h5">
                  {t(event.title)}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: 'text.secondary', mb: 1, mt: 0.5 }}
                >
                  {t(event.text)}
                </Typography>
                <Button
                  component={LocaleLink}
                  endIcon={<ArrowForwardIcon />}
                  sx={{ ml: -1 }}
                  to={event.href}
                >
                  {t(event.cta)}
                </Button>
              </div>
            </Box>
          )
        })}
      </Card>
    </>
  )
}
