import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import { alpha } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import { programme, seasonYear } from 'app/data/events'
import { useFormatDates } from 'app/hooks/use-format-dates'
import { useToday } from 'app/hooks/use-today'
import { LocaleLink } from 'app/i18n/locale-link'
import { useDictionary } from 'app/i18n/use-dictionary'
import { useLanguage } from 'app/i18n/use-language'
import { PageSection } from 'app/ui/layout/page-section'
import { serif } from 'app/ui/theme/fonts'
import { isHistory, isOngoing } from 'app/utils/dates'

type Link = { label: string; to: string }

const caps = {
  fontWeight: 700,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
} as const

const Featured = ({
  cta,
  date,
  ongoing,
  status,
  text,
  title,
}: {
  cta: Link
  date?: string
  ongoing?: boolean
  status?: string
  text: string
  title: string
}) => (
  <Box
    sx={{
      bgcolor: 'info.main',
      borderRadius: 1,
      color: 'common.white',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      p: { xs: 3, md: 3.5 },
    }}
  >
    {status && (
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        <Box
          aria-hidden
          sx={{
            bgcolor: ongoing ? 'amber.main' : 'transparent',
            border: 2,
            borderColor: 'amber.main',
            borderRadius: '50%',
            height: 9,
            width: 9,
          }}
        />
        <Typography variant="caption" sx={{ ...caps, color: 'amber.main' }}>
          {status}
        </Typography>
      </Stack>
    )}
    {date && (
      <Typography
        sx={{
          fontFamily: serif,
          fontSize: { xs: '1.75rem', md: '2rem' },
          fontWeight: 500,
          lineHeight: 1.2,
        }}
      >
        {date}
      </Typography>
    )}
    <Typography component="h3" variant="h5" sx={{ mb: 0.75, mt: 1.5 }}>
      {title}
    </Typography>
    <Typography sx={{ opacity: 0.92 }}>{text}</Typography>
    <Button
      component={LocaleLink}
      disableElevation
      to={cta.to}
      variant="contained"
      sx={{
        alignSelf: 'flex-start',
        bgcolor: 'common.white',
        color: 'info.main',
        fontWeight: 600,
        mt: 2.5,
        '&:hover': {
          bgcolor: (theme) => alpha(theme.palette.common.white, 0.85),
        },
      }}
    >
      {cta.label}
    </Button>
  </Box>
)

const CardLink = ({ label, to }: Link) => (
  <Button
    component={LocaleLink}
    endIcon={<ArrowForwardIcon />}
    sx={{ alignSelf: 'flex-start', fontWeight: 600, ml: -1 }}
    to={to}
  >
    {label}
  </Button>
)

export const Events = () => {
  const t = useDictionary('startpage')
  const { language } = useLanguage()
  const formatDates = useFormatDates()
  const today = useToday()

  const coming = programme.filter((event) => !isHistory(event.date, today))
  const [featured, next] = coming

  const status = () => {
    if (isOngoing(featured.date, today))
      return featured.date.to ? t('season.now') : t('season.today')
    return coming.length === programme.length
      ? t('season.first')
      : t('season.next')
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
    .replace('$1', String(programme.length))
    .replace('$2', month.format(new Date(programme[0].date.from)))
    .replace('$3', month.format(new Date(lastDay)))

  return (
    <PageSection
      bgColor="light"
      id="program"
      title={t('season.title').replace('$1', seasonYear)}
    >
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 5 }}>
          {featured ? (
            <Featured
              cta={{ label: t(featured.cta), to: featured.href }}
              date={formatDates(featured.date)}
              ongoing={isOngoing(featured.date, today)}
              status={status()}
              text={t(featured.text)}
              title={t(featured.title)}
            />
          ) : (
            <Featured
              cta={{ label: t('season.apply'), to: '/volunteer/application' }}
              text={t('season.welcome')}
              title={t('season.closed')}
            />
          )}
        </Grid>
        {next && (
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Card
              sx={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                p: { xs: 3, md: 3.5 },
              }}
            >
              <Typography
                variant="caption"
                sx={{ ...caps, color: 'text.secondary', fontWeight: 400 }}
              >
                {t('season.then')}
              </Typography>
              <Typography
                sx={{
                  color: 'primary.main',
                  fontFamily: serif,
                  fontSize: '1.375rem',
                  fontWeight: 500,
                  lineHeight: 1.3,
                }}
              >
                {formatDates(next.date)}
              </Typography>
              <Typography
                component="h3"
                variant="h5"
                sx={{ mb: 0.75, mt: 1.5 }}
              >
                {t(next.title)}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {t(next.text)}
              </Typography>
              <Box sx={{ mt: 'auto', pt: 2 }}>
                <CardLink label={t(next.cta)} to={next.href} />
              </Box>
            </Card>
          </Grid>
        )}
        <Grid size={{ xs: 12, sm: next ? 6 : 12, md: next ? 3 : 7 }}>
          <Box
            sx={{
              alignItems: 'flex-start',
              border: (theme) =>
                `2px dashed ${alpha(theme.palette.primary.main, 0.3)}`,
              borderRadius: 1,
              display: 'flex',
              flexDirection: 'column',
              height: '100%',
              justifyContent: 'center',
              p: { xs: 3, md: 3.5 },
            }}
          >
            <Typography
              component="h3"
              sx={{ fontFamily: serif, fontSize: '1.375rem', fontWeight: 500 }}
            >
              {t('season.all')}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: 'text.secondary', mb: 1.5, mt: 0.5 }}
            >
              {summary}
            </Typography>
            <CardLink label={t('season.all.link')} to="/events" />
          </Box>
        </Grid>
      </Grid>
    </PageSection>
  )
}
