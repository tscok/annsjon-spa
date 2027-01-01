import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import CheckIcon from '@mui/icons-material/Check'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { LocaleLink } from 'app/i18n/locale-link'
import { useDictionary } from 'app/i18n/use-dictionary'
import { Figure } from 'app/ui/image/figure'
import { PageSection } from 'app/ui/layout/page-section'

const points = [
  'volunteer.experience',
  'volunteer.travel',
  'volunteer.lodging',
] as const

export const Volunteer = () => {
  const t = useDictionary('startpage')

  return (
    <PageSection title={t('volunteer.title')}>
      <Grid container spacing={{ xs: 4, md: 6 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography>{t('volunteer.body')}</Typography>
          <Stack component="ul" spacing={1.25} sx={{ my: 3, p: 0 }}>
            {points.map((point) => (
              <Stack
                component="li"
                direction="row"
                key={point}
                spacing={1.25}
                sx={{ listStyle: 'none' }}
              >
                <CheckIcon
                  aria-hidden
                  sx={{ color: 'primary.main', mt: 0.25 }}
                />
                <Typography>{t(point)}</Typography>
              </Stack>
            ))}
          </Stack>
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: 'center', flexWrap: 'wrap' }}
            useFlexGap
          >
            <Button
              component={LocaleLink}
              disableElevation
              to="/volunteer/application"
              variant="contained"
            >
              {t('volunteer.apply')}
            </Button>
            <Button
              component={LocaleLink}
              endIcon={<ArrowForwardIcon />}
              sx={{ fontWeight: 600 }}
              to="/volunteer"
            >
              {t('volunteer.more')}
            </Button>
          </Stack>
        </Grid>
        <Grid
          size={{ xs: 12, md: 6 }}
          sx={{ display: { xs: 'none', md: 'block' } }}
        >
          <Figure
            caption={`${t('credit.photo')}Steve Dahlfors`}
            disableMargin
            overlayCaption="left"
          >
            <Box
              alt={t('volunteer.alt')}
              component="img"
              loading="lazy"
              src="/images/annsjon2_steve-dahlfors.jpg"
              sx={{
                aspectRatio: '16 / 9',
                display: 'block',
                objectFit: 'cover',
                width: '100%',
              }}
            />
          </Figure>
        </Grid>
      </Grid>
    </PageSection>
  )
}
