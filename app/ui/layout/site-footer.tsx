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
import { useRoutes } from 'app/hooks/use-routes'
import { Divider } from '../misc/divider'
import { Image } from '../image/image'
import { A } from '../text/a'
import { PageSection } from './page-section'
import { FooterButton } from '../misc/footer-button'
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
  const { nextLanguage, changeLanguage } = useLanguage()
  const t = useDictionary('site')
  const routes = useRoutes()

  return (
    <PageSection bgColor="dark">
      <Box sx={{ color: 'rgba(255, 255, 255, 0.85)', pt: 2 }}>
        <Grid container spacing={4} sx={{ alignItems: 'start' }}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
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
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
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
          <Grid component="nav" size={{ xs: 12, sm: 6, md: 4 }}>
            <ColumnTitle>{t('footer.pages')}</ColumnTitle>
            <Box
              sx={{
                columnGap: 4,
                display: 'grid',
                gridAutoFlow: 'column',
                gridTemplateColumns: 'repeat(2, max-content)',
                gridTemplateRows: `repeat(${Math.ceil(routes.length / 2)}, auto)`,
                justifyItems: 'start',
                rowGap: 0.5,
              }}
            >
              {routes.map((route) => (
                <FooterLink key={route.path} to={route.path}>
                  {route.name}
                </FooterLink>
              ))}
            </Box>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 6, md: 2 }}
            sx={{
              display: 'flex',
              justifyContent: { xs: 'center', sm: 'end' },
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
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          sx={{
            alignItems: { sm: 'center' },
            borderColor: 'rgba(255, 255, 255, 0.2)',
            borderTop: 1,
            gap: 1,
            justifyContent: 'space-between',
            mt: 4,
            pt: 2,
          }}
        >
          <Stack direction="row" sx={{ alignItems: 'center', ml: -1 }}>
            <FooterButton
              aria-label="change language"
              onClick={changeLanguage}
              size="small"
            >
              {nextLanguage.name}
            </FooterButton>
            <Divider light vertical />
            <FooterButton aria-label="about cookies" size="small" to="/cookies">
              Cookies
            </FooterButton>
          </Stack>
          <Typography variant="caption" sx={{ color: 'common.white' }}>
            {interpolate(t('webmaster'), {
              $1: (
                <A
                  color="inherit"
                  href="https://www.linkedin.com/in/mr-mike/"
                  underline="hover"
                >
                  Mikael Carlsson
                </A>
              ),
            })}
          </Typography>
        </Stack>
      </Box>
    </PageSection>
  )
}
