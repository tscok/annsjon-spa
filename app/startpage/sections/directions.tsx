import DirectionsCarOutlined from '@mui/icons-material/DirectionsCarOutlined'
import TrainOutlined from '@mui/icons-material/TrainOutlined'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { LocaleLink } from 'app/i18n/locale-link'
import { useDictionary } from 'app/i18n/use-dictionary'
import { PageSection } from 'app/ui/layout/page-section'

const ways = [
  {
    Icon: TrainOutlined,
    label: 'directions.train.label',
    text: 'directions.train',
  },
  {
    Icon: DirectionsCarOutlined,
    label: 'directions.car.label',
    text: 'directions.car',
  },
] as const

export const Directions = () => {
  const t = useDictionary('startpage')

  return (
    <PageSection title={t('directions.title')}>
      <Grid container spacing={{ xs: 4, md: 6 }} sx={{ alignItems: 'center' }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography sx={{ color: 'text.secondary' }}>
            {t('directions.body')}
          </Typography>
          <Stack component="ul" spacing={1.5} sx={{ my: 3, p: 0 }}>
            {ways.map(({ Icon, label, text }) => (
              <Stack
                component="li"
                direction="row"
                key={label}
                spacing={1.5}
                sx={{ listStyle: 'none' }}
              >
                <Icon aria-hidden sx={{ color: 'primary.main', mt: 0.25 }} />
                <Typography>
                  <strong>{t(label)}</strong> {t(text)}
                </Typography>
              </Stack>
            ))}
          </Stack>
          <Stack
            direction="row"
            sx={{ columnGap: 3, flexWrap: 'wrap', rowGap: 1 }}
          >
            <Link component={LocaleLink} to="/volunteer/information">
              {t('directions.information')}
            </Link>
            <Link href="https://www.google.se/maps/place/63%C2%B015'30.5%22N+12%C2%B026'51.0%22E/@60.3825553,1.0879701,4.66z/data=!4m2!3m1!1s0x0:0x0">
              {t('directions.map')}
            </Link>
          </Stack>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Box
            alt={t('directions.alt')}
            component="img"
            loading="lazy"
            src="/images/road_mikael-carlsson.jpg"
            sx={{
              aspectRatio: '16 / 9',
              display: 'block',
              objectFit: 'cover',
              width: '100%',
            }}
          />
          <Typography
            component="p"
            sx={{ color: 'text.secondary', mt: 1 }}
            variant="caption"
          >
            {t('credit.photo')}Mikael Carlsson
          </Typography>
        </Grid>
      </Grid>
    </PageSection>
  )
}
