import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import Link, { LinkProps } from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { ReactNode } from 'react'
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

const NoWrap = ({ children }: { children: ReactNode }) => (
  <Box component="span" sx={{ whiteSpace: 'nowrap' }}>
    {children}
  </Box>
)

type FooterColumn = {
  title: string
  links: { label: string; to?: string; href?: string }[]
}

export const SiteFooter = () => {
  const { language } = useLanguage()
  const t = useDictionary('site')
  const tPages = useDictionary('pages')

  const columns: FooterColumn[] = [
    {
      title: t('footer.research'),
      links: [
        { label: tPages('projects'), to: '/projects' },
        { label: tPages('reports'), to: '/reports' },
        { label: tPages('iba'), to: '/iba' },
      ],
    },
    {
      title: t('footer.visit'),
      links: [
        { label: tPages('volunteer'), to: '/volunteer' },
        { label: tPages('guide'), to: '/guide' },
        {
          label: tPages('volunteer.information'),
          to: '/volunteer/information',
        },
      ],
    },
    {
      title: t('footer.association'),
      links: [
        { label: t('footer.about'), to: '/about' },
        { label: tPages('contact'), to: '/contact' },
        { label: 'Facebook', href: 'https://www.facebook.com/Annsjon' },
      ],
    },
  ]

  const updated = new Intl.DateTimeFormat(language.dateLocale, {
    dateStyle: 'medium',
    timeZone: 'UTC',
  }).format(new Date(__BUILD_DAY__))

  return (
    <PageSection bgColor="dark">
      <Box sx={{ color: 'rgba(255, 255, 255, 0.85)', pt: 2 }}>
        <Grid container spacing={4} sx={{ alignItems: 'start' }}>
          {columns.map(({ title, links }) => (
            <Grid
              component="nav"
              aria-label={title}
              key={title}
              size={{ xs: 12, sm: 4, md: 3 }}
            >
              <Typography
                sx={{ color: 'common.white', fontWeight: 700, mb: 1 }}
              >
                {title}
              </Typography>
              <Stack spacing={0.5} sx={{ alignItems: 'start' }}>
                {links.map(({ label, to, href }) => (
                  <FooterLink href={href} key={label} to={to}>
                    {label}
                  </FooterLink>
                ))}
              </Stack>
            </Grid>
          ))}
          <Grid
            size={{ xs: 12, md: 3 }}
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
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          sx={{
            borderColor: 'rgba(255, 255, 255, 0.2)',
            borderTop: 1,
            gap: 1,
            justifyContent: 'space-between',
            mt: 4,
            pt: 2,
          }}
        >
          <Typography variant="body2">
            {t('title')} · <NoWrap>Handöl 563, 830 15 Duved</NoWrap>
          </Typography>
          <Typography variant="body2">
            <FooterLink to="/cookies">Cookies</FooterLink>
            {' · '}
            <NoWrap>
              {interpolate(t('webmaster'), {
                $1: (
                  <FooterLink href="mailto:webmaster@annsjon.org">
                    webmaster@annsjon.org
                  </FooterLink>
                ),
              })}
            </NoWrap>
            {' · '}
            <NoWrap>{t('footer.updated').replace('$1', updated)}</NoWrap>
          </Typography>
        </Stack>
      </Box>
    </PageSection>
  )
}
