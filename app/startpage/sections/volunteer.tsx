import CheckIcon from '@mui/icons-material/Check'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { LocaleLink } from 'app/i18n/locale-link'
import { useDictionary } from 'app/i18n/use-dictionary'
import { PageSection } from 'app/ui/layout/page-section'

const points = [
  'volunteer.lodging',
  'volunteer.travel',
  'volunteer.fieldwork',
] as const

export const Volunteer = () => {
  const t = useDictionary('startpage')
  const tPages = useDictionary('pages')

  return (
    <PageSection title={t('volunteer.title')}>
      <Grid container spacing={{ xs: 4, md: 6 }} sx={{ alignItems: 'center' }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography sx={{ color: 'text.secondary' }}>
            {t('volunteer.body')}
          </Typography>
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
          >
            <Button
              component={LocaleLink}
              disableElevation
              to="/volunteer/application"
              variant="contained"
            >
              {t('volunteer.apply')}
            </Button>
            <Link component={LocaleLink} to="/volunteer/information">
              {tPages('volunteer.information')}
            </Link>
          </Stack>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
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
          <Typography
            component="p"
            sx={{ color: 'text.secondary', mt: 1 }}
            variant="caption"
          >
            {t('credit.photo')}Steve Dahlfors
          </Typography>
        </Grid>
      </Grid>
    </PageSection>
  )
}
