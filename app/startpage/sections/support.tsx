import { PropsWithChildren, ReactNode } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import { LocaleLink } from 'app/i18n/locale-link'
import { useDictionary } from 'app/i18n/use-dictionary'

const payments = [
  ['Swish', '123 563 11 22'],
  ['Plusgiro', '85 45 51-9'],
] as const

const SupportCard = ({
  action,
  title,
  children,
}: PropsWithChildren<{ action: ReactNode; title: string }>) => (
  <Box
    sx={{
      bgcolor: 'background.paper',
      borderRadius: 2,
      color: 'text.primary',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      p: { xs: 3, md: 3.5 },
    }}
  >
    <Typography component="h3" sx={{ mb: 1.5 }} variant="h5">
      {title}
    </Typography>
    <Box sx={{ color: 'text.secondary', flexGrow: 1, mb: 3 }}>{children}</Box>
    {action}
  </Box>
)

export const Support = () => {
  const t = useDictionary('startpage')

  return (
    <Box sx={{ bgcolor: 'info.main', color: 'common.white' }}>
      <Container
        disableGutters
        maxWidth="lg"
        sx={{ px: 3, py: { xs: 5, md: 8 } }}
      >
        <Grid container spacing={{ xs: 4, md: 6 }}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Typography
              sx={{ fontSize: { md: '2.25rem' }, mb: 3 }}
              variant="h2"
            >
              {t('support.title')}
            </Typography>
            <Typography sx={{ opacity: 0.92 }}>{t('support.body')}</Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <SupportCard
                  action={
                    <Button
                      color="secondary"
                      component={LocaleLink}
                      disableElevation
                      fullWidth
                      size="large"
                      sx={{ fontWeight: 600 }}
                      to="/about/membership"
                      variant="contained"
                    >
                      {t('support.member.cta')}
                    </Button>
                  }
                  title={t('support.member.title')}
                >
                  <Typography>{t('support.member.body')}</Typography>
                </SupportCard>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <SupportCard
                  action={
                    <Link
                      href="mailto:lars.falkdalen@annsjon.org"
                      sx={{ alignSelf: 'start', fontWeight: 600 }}
                    >
                      {t('support.gift.contact')}
                    </Link>
                  }
                  title={t('support.gift.title')}
                >
                  {payments.map(([label, number]) => (
                    <Typography key={label}>
                      {label}: {number}
                    </Typography>
                  ))}
                  <Typography>{t('support.gift.note')}</Typography>
                </SupportCard>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}
