import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import MuiDivider from '@mui/material/Divider'
import Button from '@mui/material/Button'
import Toolbar from '@mui/material/Toolbar'
import useScrollTrigger from '@mui/material/useScrollTrigger'
import { useLanguage } from 'app/i18n/use-language'
import { useDictionary } from 'app/i18n/use-dictionary'
import { useRoutes } from 'app/hooks/use-routes'
import { LocaleLink } from 'app/i18n/locale-link'
import { MobileNav } from '../navigation/mobile-nav'
import { TabletNav } from '../navigation/tablet-nav'
import { SiteTitle } from './site-title'

export const SiteHeader = () => {
  const t = useDictionary('site')
  const tPages = useDictionary('pages')
  const { changeLanguage, nextLanguage, pathname } = useLanguage()
  const routes = useRoutes()
  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 0 })

  const mainRoutes = routes.filter(
    (route) => !['/', '/iba', '/reports'].includes(route.path),
  )

  return (
    <AppBar
      elevation={0}
      position="sticky"
      sx={{
        backgroundColor: 'background.paper',
        boxShadow: trigger ? '0px 2px 14px -2px rgba(0,0,0,0.1)' : 'none',
      }}
    >
      <Container disableGutters maxWidth="lg">
        <Toolbar>
          <SiteTitle>{t('title')}</SiteTitle>
          <Box sx={{ flexGrow: 1 }} />
          <Box sx={{ display: { xs: 'block', md: 'none' } }}>
            <MobileNav
              nextLanguage={nextLanguage}
              onChangeLanguage={changeLanguage}
              pathname={pathname}
              routes={routes}
            />
          </Box>
          <Box
            sx={{ alignSelf: 'stretch', display: { xs: 'none', md: 'flex' } }}
          >
            <TabletNav pathname={pathname} routes={mainRoutes} />
          </Box>
          <Box
            sx={{
              alignItems: 'center',
              display: { xs: 'none', sm: 'flex' },
              gap: 1,
              ml: 2,
            }}
          >
            <Button
              lang={nextLanguage.locale}
              onClick={changeLanguage}
              size="small"
              variant="outlined"
            >
              {nextLanguage.name}
            </Button>
            <Button
              color="secondary"
              component={LocaleLink}
              disableElevation
              size="small"
              to="/about/support"
              variant="contained"
            >
              {tPages('about.support')}
            </Button>
          </Box>
        </Toolbar>
      </Container>
      <MuiDivider sx={{ mt: '-1px' }} />
    </AppBar>
  )
}
