import { Outlet } from 'react-router-dom'
import Box from '@mui/material/Box'
import { useLanguage } from 'app/i18n/use-language'
import { useRoutes } from 'app/hooks/use-routes'
import { SideNav } from '../navigation/side-nav'
import { PageContainer } from './page-container'

export const PageLayout = () => {
  const { pathname } = useLanguage()
  const [rootpath] = pathname.split('/').filter(Boolean)

  const route = useRoutes().find((route) => route.path === `/${rootpath}`)

  return (
    <PageContainer>
      <Box component="aside" sx={{ maxWidth: { md: 150, lg: 1 } }}>
        {route?.children && <SideNav pathname={pathname} route={route} />}
      </Box>
      <Box component="article">
        <Outlet />
      </Box>
    </PageContainer>
  )
}
