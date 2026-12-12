import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { LocaleLink } from 'app/i18n/locale-link'
import { useDictionary } from 'app/i18n/use-dictionary'
import { PageSection } from 'app/ui/layout/page-section'

const fees = [
  { label: 'support.fee.person', amount: '150 kr' },
  { label: 'support.fee.organisation', amount: '500 kr' },
] as const

export const Support = () => {
  const t = useDictionary('startpage')

  return (
    <PageSection bgColor="light" title={t('support.title')}>
      <Grid container spacing={{ xs: 4, md: 6 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography sx={{ color: 'text.secondary' }}>
            {t('support.body')}
          </Typography>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card variant="outlined">
            <CardContent sx={{ p: 3 }}>
              <Typography component="h3" variant="h5">
                {t('support.fee.title')}
              </Typography>
              <Stack component="dl" spacing={0.5} sx={{ my: 2 }}>
                {fees.map(({ label, amount }) => (
                  <Stack
                    direction="row"
                    key={label}
                    sx={{
                      borderBottom: 1,
                      borderColor: 'divider',
                      justifyContent: 'space-between',
                      py: 1,
                    }}
                  >
                    <Typography component="dt">{t(label)}</Typography>
                    <Typography component="dd" sx={{ fontWeight: 700, m: 0 }}>
                      {amount}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
              <Typography sx={{ mb: 2 }}>
                {t('support.payment')}{' '}
                <Box component="strong" sx={{ whiteSpace: 'nowrap' }}>
                  85 45 51-9
                </Box>
              </Typography>
              <Link component={LocaleLink} to="/about">
                {t('support.about')}
              </Link>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </PageSection>
  )
}
