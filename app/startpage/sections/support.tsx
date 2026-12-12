import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { ReactNode } from 'react'
import { LocaleLink } from 'app/i18n/locale-link'
import { useDictionary } from 'app/i18n/use-dictionary'
import { PageSection } from 'app/ui/layout/page-section'
import { interpolate } from 'app/utils/interpolate'

const plusgiro = '85 45 51-9'
const swish = '123 563 11 22'

const NoWrap = ({ children }: { children: ReactNode }) => (
  <Box component="strong" sx={{ whiteSpace: 'nowrap' }}>
    {children}
  </Box>
)

const Rows = ({ rows }: { rows: [string, string][] }) => (
  <Box component="dl" sx={{ my: 2 }}>
    {rows.map(([label, value]) => (
      <Stack
        direction="row"
        key={label}
        sx={{
          borderBottom: 1,
          borderColor: 'divider',
          gap: 2,
          justifyContent: 'space-between',
          py: 1,
        }}
      >
        <Typography component="dt">{label}</Typography>
        <Typography
          component="dd"
          sx={{ fontWeight: 700, m: 0, whiteSpace: 'nowrap' }}
        >
          {value}
        </Typography>
      </Stack>
    ))}
  </Box>
)

const SupportCard = ({
  children,
  title,
}: {
  children: ReactNode
  title: string
}) => (
  <Card elevation={0} square sx={{ height: '100%' }}>
    <CardContent sx={{ p: 3 }}>
      <Typography component="h3" variant="h5">
        {title}
      </Typography>
      {children}
    </CardContent>
  </Card>
)

export const Support = () => {
  const t = useDictionary('startpage')

  return (
    <PageSection bgColor="dark" title={t('support.title')}>
      <Grid container spacing={{ xs: 4, md: 6 }}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Typography sx={{ color: 'rgba(255, 255, 255, 0.85)' }}>
            {t('support.body')}
          </Typography>
          <Stack spacing={1} sx={{ alignItems: 'start', mt: 3 }}>
            <Link color="inherit" component={LocaleLink} to="/about">
              {t('support.about')}
            </Link>
            <Typography>
              {interpolate(t('support.questions'), {
                $1: (
                  <Link color="inherit" href="mailto:info@annsjon.org">
                    info@annsjon.org
                  </Link>
                ),
              })}
            </Typography>
          </Stack>
          <Box
            component="figure"
            sx={{ display: { xs: 'none', md: 'block' }, mx: 0, mt: 4, mb: 0 }}
          >
            <Box
              alt={t('support.qr.alt').replace('$1', swish)}
              component="img"
              height={160}
              loading="lazy"
              src="/images/swish-qr.png"
              sx={{ backgroundColor: 'common.white', display: 'block', p: 1 }}
              width={160}
            />
            <Typography component="figcaption" sx={{ mt: 1 }} variant="caption">
              {t('support.qr.caption')}
            </Typography>
          </Box>
        </Grid>
        <Grid size={{ xs: 12, md: 8 }}>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <SupportCard title={t('support.fee.title')}>
                <Rows
                  rows={[
                    [
                      t('support.fee.person'),
                      t('support.fee.yearly').replace('$1', '150 kr'),
                    ],
                    [
                      t('support.fee.organisation'),
                      t('support.fee.yearly').replace('$1', '500 kr'),
                    ],
                  ]}
                />
                <Typography>
                  {interpolate(t('support.payment'), {
                    $1: <NoWrap>{plusgiro}</NoWrap>,
                    $2: <NoWrap>{swish}</NoWrap>,
                  })}
                </Typography>
              </SupportCard>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <SupportCard title={t('support.gift.title')}>
                <Rows
                  rows={[
                    ['Swish', swish],
                    ['Plusgiro', plusgiro],
                  ]}
                />
                <Typography>{t('support.gift.body')}</Typography>
              </SupportCard>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </PageSection>
  )
}
