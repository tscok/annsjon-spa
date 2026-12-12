import DirectionsCarOutlined from '@mui/icons-material/DirectionsCarOutlined'
import TrainOutlined from '@mui/icons-material/TrainOutlined'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import { alpha } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import { LocaleLink } from 'app/i18n/locale-link'
import { useDictionary } from 'app/i18n/use-dictionary'
import { BackgroundImage } from 'app/ui/image/background-image'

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
    <BackgroundImage
      creditProps={{
        content: `${t('credit.photo')}Mikael Carlsson`,
        placement: 'right',
      }}
      position="50% 60%"
      src="/images/road_mikael-carlsson.jpg"
    >
      <Container
        maxWidth="lg"
        sx={{
          display: 'flex',
          justifyContent: 'end',
          px: { xs: 2, sm: 3 },
          py: { xs: 6, md: 10 },
        }}
      >
        <Box
          sx={(theme) => ({
            backgroundColor: alpha(theme.palette.primary.main, 0.85),
            color: 'common.white',
            maxWidth: { md: '50%' },
            p: { xs: 3, md: 4 },
          })}
        >
          <Typography component="h2" sx={{ mb: 3 }} variant="h2">
            {t('directions.title')}
          </Typography>
          <Stack component="ul" spacing={1.5} sx={{ m: 0, p: 0 }}>
            {ways.map(({ Icon, label, text }) => (
              <Stack
                component="li"
                direction="row"
                key={label}
                spacing={1.5}
                sx={{ listStyle: 'none' }}
              >
                <Icon aria-hidden sx={{ mt: 0.25 }} />
                <Typography>
                  <strong>{t(label)}</strong> {t(text)}
                </Typography>
              </Stack>
            ))}
          </Stack>
          <Stack
            direction="row"
            sx={{ columnGap: 3, flexWrap: 'wrap', mt: 3, rowGap: 1 }}
          >
            <Link
              color="inherit"
              component={LocaleLink}
              to="/volunteer/information"
            >
              {t('directions.information')}
            </Link>
            <Link
              color="inherit"
              href="https://www.google.se/maps/place/63%C2%B015'30.5%22N+12%C2%B026'51.0%22E/@60.3825553,1.0879701,4.66z/data=!4m2!3m1!1s0x0:0x0"
            >
              {t('directions.map')}
            </Link>
          </Stack>
        </Box>
      </Container>
    </BackgroundImage>
  )
}
