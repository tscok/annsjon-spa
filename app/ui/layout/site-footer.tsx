import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import Link, { LinkProps } from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { ReactNode } from 'react'
import logotype from 'app/assets/faf_logo.svg'
import { LocaleLink } from 'app/i18n/locale-link'
import { useDictionary } from 'app/i18n/use-dictionary'
import { useLanguage } from 'app/i18n/use-language'
import { formatDate } from 'app/utils/dates'
import { Image } from '../image/image'
import { PageSection } from './page-section'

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

const street = 'Handöl 563'
const postcode = '830 15 Duved'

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
        {
          label: tPages('about.membership'),
          to: '/about/membership',
        },
        { label: tPages('about.support'), to: '/about/support' },
      ],
    },
  ]

  const updated = formatDate(__BUILD_DAY__, language.dateLocale, {
    dateStyle: 'medium',
  })

  return (
    <PageSection bgColor="sand">
      <Box sx={{ color: 'text.secondary', pt: 2 }}>
        <Grid container spacing={4} sx={{ alignItems: 'start' }}>
          <Grid
            size={{ xs: 12, sm: 3 }}
            sx={{ display: { xs: 'none', sm: 'block' } }}
          >
            <Typography
              component="h2"
              sx={{ color: 'text.primary', fontWeight: 700, mb: 1 }}
            >
              {t('title')}
            </Typography>
            <Stack
              component="address"
              spacing={0.5}
              sx={{ fontStyle: 'normal' }}
            >
              <span>{street}</span>
              <span>{postcode}</span>
            </Stack>
          </Grid>
          <Grid
            aria-label={t('footer.nav')}
            component="nav"
            size={{ xs: 12, sm: 9, md: 6 }}
          >
            <Grid container spacing={4}>
              {columns.map(({ title, links }) => (
                <Grid key={title} size={{ xs: 12, sm: 4 }}>
                  <Typography
                    component="h2"
                    sx={{ color: 'text.primary', fontWeight: 700, mb: 1 }}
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
            </Grid>
          </Grid>
          <Grid
            size={{ xs: 12, md: 3 }}
            sx={{
              alignItems: { xs: 'center', md: 'end' },
              display: 'flex',
              flexDirection: 'column',
              gap: 1,
            }}
          >
            <Avatar
              sx={{
                backgroundColor: 'transparent',
                height: { xs: 150, sm: 80, md: 150 },
                opacity: 0.2,
                width: { xs: 150, sm: 80, md: 150 },
              }}
            >
              <Image alt="FÅF logotype" src={logotype} />
            </Avatar>
            <Box
              component="address"
              sx={{
                display: { sm: 'none' },
                fontStyle: 'normal',
                textAlign: 'center',
              }}
            >
              <Box
                component="span"
                sx={{
                  color: 'text.primary',
                  display: 'block',
                  fontWeight: 700,
                }}
              >
                {t('title')}
              </Box>
              {street}, {postcode}
            </Box>
          </Grid>
        </Grid>
        <Stack
          direction="row"
          sx={{
            borderTop: 1,
            borderTopColor: 'sand.dark',
            flexWrap: 'wrap',
            gap: 1,
            justifyContent: 'space-between',
            mt: 4,
            pt: 2,
          }}
        >
          <Typography variant="body2">
            <FooterLink to="/cookies">{t('footer.cookies')}</FooterLink>
          </Typography>
          <Typography variant="body2">
            <NoWrap>{t('footer.updated').replace('$1', updated)}</NoWrap>
          </Typography>
        </Stack>
      </Box>
    </PageSection>
  )
}
