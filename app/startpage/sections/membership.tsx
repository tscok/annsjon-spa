import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import { alpha } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import { LocaleLink } from 'app/i18n/locale-link'
import { useDictionary } from 'app/i18n/use-dictionary'
import { BackgroundImage } from 'app/ui/image/background-image'
import { SwishButton } from 'app/ui/misc/swish-button'
import { serif } from 'app/ui/theme/fonts'

export const Membership = () => {
  const t = useDictionary('startpage')
  const tSite = useDictionary('site')

  return (
    <Grid container sx={{ bgcolor: 'info.main', color: 'common.white' }}>
      <Grid
        size={{ xs: 12, md: 6 }}
        sx={{ display: 'flex', minHeight: { xs: 220, md: 460 } }}
      >
        <BackgroundImage
          creditProps={{
            content: `${t('credit.photo')}Steve Dahlfors`,
            placement: 'left',
          }}
          position="40% 50%"
          src="/images/blahake_steve-dahlfors.jpg"
        />
      </Grid>
      <Grid
        size={{ xs: 12, md: 6 }}
        sx={{ alignItems: 'center', display: 'flex' }}
      >
        <Box
          sx={{
            maxWidth: 560,
            pl: { xs: 3, md: 7 },
            pr: { xs: 3, md: 6 },
            py: { xs: 5, md: 8 },
          }}
        >
          <Typography sx={{ fontSize: { lg: '2.25rem' }, mb: 2 }} variant="h2">
            {t('membership.title')}
          </Typography>
          <Typography sx={{ mb: 4, opacity: 0.92 }}>
            {t('membership.body')}
          </Typography>
          <Stack
            direction="row"
            spacing={2.5}
            sx={{
              alignItems: { md: 'flex-start', lg: 'center' },
              bgcolor: (theme) => alpha(theme.palette.common.white, 0.08),
              borderRadius: 2,
              mb: 3,
              px: 2.5,
              py: 2,
            }}
            useFlexGap
          >
            <Box
              alt={tSite('swish.alt')}
              component="img"
              src="/images/swish-qr-open.png"
              sx={{
                aspectRatio: '1',
                bgcolor: 'common.white',
                borderRadius: 2,
                display: { xs: 'none', md: 'block' },
                flexShrink: 0,
                width: 112,
              }}
            />
            <Box>
              <Typography
                sx={{ fontFamily: serif, fontSize: '2rem', lineHeight: 1 }}
              >
                {t('membership.fee')}{' '}
                <Box
                  component="span"
                  sx={{ fontSize: '1.125rem', opacity: 0.75 }}
                >
                  {t('membership.per-year')}
                </Box>
              </Typography>
              <Typography sx={{ fontWeight: 700, mt: 1.25 }}>
                {t('membership.swish')}
              </Typography>
              <Typography
                sx={{ fontSize: '0.9375rem', mt: 0.5, opacity: 0.85 }}
              >
                {t('membership.message')}
              </Typography>
            </Box>
          </Stack>
          <Stack
            direction="row"
            spacing={1.5}
            sx={{ flexWrap: 'wrap' }}
            useFlexGap
          >
            <SwishButton />
            <Button
              component={LocaleLink}
              endIcon={<ArrowForwardIcon />}
              sx={{
                '&:hover': {
                  bgcolor: (theme) => alpha(theme.palette.common.white, 0.08),
                  borderColor: 'common.white',
                },
                borderColor: (theme) => alpha(theme.palette.common.white, 0.6),
                color: 'common.white',
                fontWeight: 600,
              }}
              to="/about/membership"
              variant="outlined"
            >
              {t('membership.cta')}
            </Button>
          </Stack>
        </Box>
      </Grid>
    </Grid>
  )
}
