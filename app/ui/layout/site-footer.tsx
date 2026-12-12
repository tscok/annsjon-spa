import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import Link, { LinkProps } from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import logotype from 'app/assets/faf_logo_white.svg'
import { LocaleLink } from 'app/i18n/locale-link'
import { useDictionary } from 'app/i18n/use-dictionary'
import { useLanguage } from 'app/i18n/use-language'
import { Image } from '../image/image'
import { PageSection } from './page-section'
import { interpolate } from 'app/utils/interpolate'

const FooterLink = (props: LinkProps & { to?: string }) => (
  <Link
    {...props}
    {...(props.to && { component: LocaleLink })}
    color="inherit"
    underline="hover"
  />
)

const ColumnTitle = ({ children }: { children: string }) => (
  <Typography sx={{ color: 'common.white', fontWeight: 700, mb: 1 }}>
    {children}
  </Typography>
)

export const SiteFooter = () => {
  const { language } = useLanguage()
  const t = useDictionary('site')
  const tPages = useDictionary('pages')

  const more = [
    { label: tPages('iba'), to: '/iba' },
    { label: tPages('reports'), to: '/reports' },
    { label: tPages('volunteer.information'), to: '/volunteer/information' },
    { label: 'Cookies', to: '/cookies' },
  ]

  const updated = new Intl.DateTimeFormat(language.dateLocale, {
    dateStyle: 'medium',
    timeZone: 'UTC',
  }).format(new Date(__BUILD_DAY__))

  return (
    <PageSection bgColor="dark">
      <Box sx={{ color: 'rgba(255, 255, 255, 0.85)', pt: 2 }}>
        <Grid container spacing={4} sx={{ alignItems: 'start' }}>
          <Grid size={{ xs: 12, sm: 4 }}>
            <Typography
              sx={{ color: 'common.white', mb: 1 }}
              variant="h3"
              component="p"
            >
              {t('title')}
            </Typography>
            <Typography>
              Handöl 563
              <br />
              830 15 Duved
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 4, md: 3 }}>
            <ColumnTitle>{t('footer.contact')}</ColumnTitle>
            <Stack spacing={0.5} sx={{ alignItems: 'start' }}>
              <FooterLink href="mailto:info@annsjon.org">
                info@annsjon.org
              </FooterLink>
              <FooterLink href="https://www.facebook.com/Annsjon">
                Facebook
              </FooterLink>
            </Stack>
          </Grid>
          <Grid component="nav" size={{ xs: 12, sm: 4, md: 3 }}>
            <ColumnTitle>{t('footer.more')}</ColumnTitle>
            <Stack spacing={0.5} sx={{ alignItems: 'start' }}>
              {more.map(({ label, to }) => (
                <FooterLink key={to} to={to}>
                  {label}
                </FooterLink>
              ))}
            </Stack>
          </Grid>
          <Grid
            size={{ xs: 12, md: 2 }}
            sx={{
              display: { xs: 'flex', sm: 'none', md: 'flex' },
              justifyContent: { xs: 'center', md: 'end' },
            }}
          >
            <Avatar
              sx={{
                backgroundColor: 'transparent',
                opacity: 0.25,
                width: 150,
                height: 150,
              }}
            >
              <Image alt="FÅF logotype" src={logotype} />
            </Avatar>
          </Grid>
        </Grid>
        <Typography
          sx={{
            borderColor: 'rgba(255, 255, 255, 0.2)',
            borderTop: 1,
            mt: 4,
            pt: 2,
          }}
          variant="body2"
        >
          {t('footer.updated').replace('$1', updated)}
          {' · '}
          {interpolate(t('webmaster'), {
            $1: (
              <FooterLink href="mailto:webmaster@annsjon.org">
                webmaster@annsjon.org
              </FooterLink>
            ),
          })}
        </Typography>
      </Box>
    </PageSection>
  )
}
