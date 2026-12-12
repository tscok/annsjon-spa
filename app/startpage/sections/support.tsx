import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { LocaleLink } from 'app/i18n/locale-link'
import { useDictionary } from 'app/i18n/use-dictionary'
import { PageSection } from 'app/ui/layout/page-section'
import { interpolate } from 'app/utils/interpolate'

const swish = '123 563 11 22'

export const Support = () => {
  const t = useDictionary('startpage')

  return (
    <PageSection bgColor="dark" title={t('support.title')}>
      <Grid container spacing={{ xs: 4, md: 6 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography sx={{ color: 'rgba(255, 255, 255, 0.85)' }}>
            {t('support.body')}
          </Typography>
          <Button
            component={LocaleLink}
            disableElevation
            sx={{
              bgcolor: 'common.white',
              color: 'primary.main',
              mt: 3,
              '&:hover': { bgcolor: 'grey.100' },
            }}
            to="/about"
            variant="contained"
          >
            {t('support.member')}
          </Button>
          <Typography sx={{ mt: 3 }}>
            {interpolate(t('support.questions'), {
              $1: (
                <Link color="inherit" href="mailto:info@annsjon.org">
                  info@annsjon.org
                </Link>
              ),
            })}
          </Typography>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card elevation={0} square>
            <CardContent sx={{ p: 3 }}>
              <Typography component="h3" variant="h5">
                {t('support.gift.title')}
              </Typography>
              <Stack
                direction="row"
                sx={{ alignItems: 'center', gap: 3, mt: 2 }}
              >
                <Box
                  alt={t('support.qr.alt').replace('$1', swish)}
                  component="img"
                  height={140}
                  loading="lazy"
                  src="/images/swish-qr.png"
                  sx={{ display: { xs: 'none', sm: 'block' }, flexShrink: 0 }}
                  width={140}
                />
                <Box>
                  <Typography>
                    {interpolate(t('support.gift.number'), {
                      $1: (
                        <Box component="strong" sx={{ whiteSpace: 'nowrap' }}>
                          {swish}
                        </Box>
                      ),
                    })}
                  </Typography>
                  <Typography
                    sx={{ display: { xs: 'none', sm: 'block' }, mt: 1.5 }}
                  >
                    {t('support.gift.body')}
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </PageSection>
  )
}
