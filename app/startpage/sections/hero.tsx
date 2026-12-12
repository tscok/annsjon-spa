import { LocaleLink } from 'app/i18n/locale-link'
import { useDictionary } from 'app/i18n/use-dictionary'
import { BackgroundImage } from 'app/ui/image/background-image'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

export const Hero = () => {
  const t = useDictionary('startpage')
  const tSite = useDictionary('site')
  return (
    <>
      <title>{`${tSite('title')} · ${t('hero.title')}`}</title>
      <meta name="description" content={t('hero.tagline')} />
      <BackgroundImage
        creditProps={{
          content: `${t('credit.photo')} Mikael Carlsson`,
          placement: 'right',
          variant: 'dark',
        }}
        position={{ xs: '35% 50%', sm: '50% 58%' }}
        src="/images/hero_mikael-carlsson.jpg"
      >
        <Box
          sx={{
            background:
              'linear-gradient(to bottom, rgba(10, 30, 40, 0.55) 0%, rgba(10, 30, 40, 0.3) 45%, rgba(10, 30, 40, 0) 75%)',
            inset: 0,
            position: 'absolute',
          }}
        />
        {/* The text sits in the sky, and the bottom padding keeps the lake below it clear */}
        <Container
          maxWidth="lg"
          sx={{
            color: 'common.white',
            minHeight: { xs: 540, sm: 480 },
            pb: 17.5,
            position: 'relative',
            pt: { xs: 4, sm: 7 },
            px: { xs: 2, sm: 3, lg: 6 },
            textShadow: '0 1px 10px rgba(0, 0, 0, 0.35)',
          }}
        >
          <Typography
            variant="h6"
            component="p"
            sx={{
              fontSize: { xs: '0.8125rem', sm: '1rem' },
              fontWeight: 500,
              mb: 1.25,
            }}
          >
            {t('hero.eyebrow')}
          </Typography>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.125rem', sm: '2.75rem', md: '3.25rem' },
              mb: 1.5,
            }}
          >
            {t('hero.title')}
          </Typography>
          <Typography
            sx={{
              fontSize: { xs: '1.0625rem', sm: '1.25rem' },
              lineHeight: 1.5,
              maxWidth: { xs: '40ch', md: '50ch' },
              mb: { xs: 2.5, sm: 3.5 },
            }}
          >
            {t('hero.tagline')}
          </Typography>
          <Stack
            direction="row"
            sx={{ flexWrap: 'wrap', gap: 1.5, textShadow: 'none' }}
          >
            <Button
              component={LocaleLink}
              disableElevation
              sx={{
                bgcolor: 'common.white',
                color: 'primary.main',
                '&:hover': { bgcolor: 'grey.100' },
              }}
              to="/volunteer"
              variant="contained"
            >
              {t('hero.volunteer')}
            </Button>
            <Button
              component={LocaleLink}
              sx={{
                bgcolor: 'rgba(10, 30, 40, 0.45)',
                borderColor: 'rgba(255, 255, 255, 0.8)',
                color: 'common.white',
                '&:hover': {
                  bgcolor: 'rgba(10, 30, 40, 0.6)',
                  borderColor: 'common.white',
                },
              }}
              to="/guide"
              variant="outlined"
            >
              {t('hero.visit')}
            </Button>
          </Stack>
        </Container>
      </BackgroundImage>
    </>
  )
}
