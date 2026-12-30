import { Outlet } from 'react-router'
import Box from '@mui/material/Box'
import { useLanguage } from 'app/i18n/use-language'
import { useRoutes } from 'app/hooks/use-routes'
import { SideNav, sideNavTop } from '../navigation/side-nav'
import { SwishCard } from '../misc/swish-card'
import { PageContainer } from './page-container'

export const PageLayout = () => {
  const { pathname } = useLanguage()
  const [rootpath] = pathname.split('/').filter(Boolean)

  const route = useRoutes().find((route) => route.path === `/${rootpath}`)

  return (
    <PageContainer>
      <Box component="aside">
        {route?.children && <SideNav pathname={pathname} route={route} />}
      </Box>
      <Box component="article">
        <Outlet />
      </Box>
      <Box component="aside" sx={{ display: { xs: 'none', lg: 'block' } }}>
        {pathname.startsWith('/about/') && (
          <Box sx={{ position: 'sticky', top: `${sideNavTop}px` }}>
            <SwishCard />
          </Box>
        )}
      </Box>
    </PageContainer>
  )
}
