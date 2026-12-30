import { LocaleLink } from 'app/i18n/locale-link'
import ListItemText from '@mui/material/ListItemText'
import MenuList from '@mui/material/MenuList'
import MenuItem from '@mui/material/MenuItem'
import Box from '@mui/material/Box'
import { Route } from 'app/types'
import { Breadcrumbs } from './breadcrumbs'

// site-header height + page-container paddingTop
export const sideNavTop = 64 + 48

export const SideNav = ({
  pathname,
  route,
}: {
  pathname: string
  route: Route
}) => {
  return (
    <>
      <Box sx={{ display: { xs: 'block', md: 'none' } }}>
        <Breadcrumbs pathname={pathname} route={route} />
      </Box>
      <MenuList
        sx={{
          borderRight: '1px solid',
          borderColor: 'divider',
          display: { xs: 'none', md: 'block' },
          position: 'sticky',
          top: `${sideNavTop}px`,
        }}
      >
        <MenuItem
          component={LocaleLink}
          to={route.path}
          sx={{ whiteSpace: 'normal' }}
        >
          <ListItemText
            primary={route.name}
            slotProps={{ primary: { sx: { fontWeight: 700 } } }}
          />
        </MenuItem>
        {route.children?.map((child) => (
          <div key={child.path}>
            <MenuItem
              component={LocaleLink}
              selected={
                pathname === child.path ||
                (pathname.startsWith(child.path) && !child.children)
              }
              sx={{ whiteSpace: 'normal' }}
              to={child.path}
            >
              <ListItemText primary={child.name} />
            </MenuItem>
            {pathname.startsWith(child.path) && child.children && (
              <MenuList dense disablePadding>
                {child.children?.map(({ name, path }) => (
                  <MenuItem
                    key={path}
                    component={LocaleLink}
                    selected={pathname === path}
                    to={path}
                    sx={{ pl: 4, whiteSpace: 'normal' }}
                  >
                    <ListItemText primary={name} />
                  </MenuItem>
                ))}
              </MenuList>
            )}
          </div>
        ))}
      </MenuList>
    </>
  )
}
