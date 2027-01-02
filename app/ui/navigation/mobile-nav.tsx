import { Fragment, useRef, useState } from 'react'
import { LocaleLink } from 'app/i18n/locale-link'
import Box from '@mui/material/Box'
import Collapse from '@mui/material/Collapse'
import Divider from '@mui/material/Divider'
import Drawer from '@mui/material/Drawer'
import ExpandLess from '@mui/icons-material/ExpandLess'
import ExpandMore from '@mui/icons-material/ExpandMore'
import IconButton from '@mui/material/IconButton'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import MenuIcon from '@mui/icons-material/Menu'
import { Language, Route } from 'app/types'
import { useExpandedRoutes } from 'app/hooks/use-expanded-routes'

export const MobileNav = ({
  nextLanguage,
  onChangeLanguage,
  pathname,
  routes,
}: {
  nextLanguage: Language
  onChangeLanguage: () => void
  pathname: string
  routes: Route[]
}) => {
  const [expanded, toggleExpanded] = useExpandedRoutes(pathname)
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  return (
    <>
      <IconButton
        aria-label="open navigation menu"
        ref={menuButton}
        onClick={() => setOpen(true)}
      >
        <MenuIcon />
      </IconButton>
      {/* MUI restores focus before it removes aria-hidden from #root, which the browser blocks */}
      <Drawer
        anchor="right"
        disableRestoreFocus
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{
          transition: { onExited: () => menuButton.current?.focus() },
        }}
      >
        <Box sx={{ width: 300 }}>
          <List component="nav">
            {routes.map((route) => (
              <Fragment key={route.path}>
                <ListItem
                  disablePadding
                  secondaryAction={
                    route.children && (
                      <IconButton onClick={() => toggleExpanded(route)}>
                        {expanded[route.path] ? <ExpandLess /> : <ExpandMore />}
                      </IconButton>
                    )
                  }
                >
                  <ListItemButton
                    component={LocaleLink}
                    onClick={() => setOpen(false)}
                    selected={route.path !== '/' && pathname === route.path}
                    to={route.path}
                  >
                    <ListItemText
                      primary={route.name}
                      slotProps={{ primary: { sx: { fontWeight: 500 } } }}
                    />
                  </ListItemButton>
                </ListItem>
                {route.children && (
                  <Collapse
                    in={expanded[route.path]}
                    timeout="auto"
                    unmountOnExit
                  >
                    <List component="div" disablePadding>
                      {route.children.map((child) => (
                        <ListItemButton
                          key={child.path}
                          component={LocaleLink}
                          onClick={() => setOpen(false)}
                          selected={pathname === child.path}
                          sx={{ pl: 4 }}
                          to={child.path}
                        >
                          <ListItemText primary={child.name} />
                        </ListItemButton>
                      ))}
                    </List>
                  </Collapse>
                )}
              </Fragment>
            ))}
          </List>
          <Divider />
          <List component="div">
            <ListItem disablePadding>
              <ListItemButton
                aria-labelledby="mobile-nav-change-language"
                lang={nextLanguage.locale}
                onClick={onChangeLanguage}
              >
                <ListItemText
                  id="mobile-nav-change-language"
                  primary={nextLanguage.name}
                  slotProps={{ primary: { sx: { fontWeight: 500 } } }}
                />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </>
  )
}
