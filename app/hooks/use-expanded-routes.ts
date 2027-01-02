import { useCallback, useState } from 'react'
import { routes } from 'app/data/menu'
import { Route } from 'app/types'
import { isWithin } from 'app/utils/get-breadcrumbs'

type ExpandedRoutes = Record<string, boolean>
type ToggleExpanded = (route: Route) => void

const expandedFor = (pathname: string): ExpandedRoutes =>
  Object.fromEntries(
    routes
      .filter((route) => route.children)
      .map((route) => [route.path, isWithin(pathname, route.path)]),
  )

export function useExpandedRoutes(
  pathname: string,
): [ExpandedRoutes, ToggleExpanded] {
  const [expanded, setExpanded] = useState(() => expandedFor(pathname))
  const [prevPathname, setPrevPathname] = useState(pathname)

  if (pathname !== prevPathname) {
    setPrevPathname(pathname)
    setExpanded(expandedFor(pathname))
  }

  const toggleExpanded = useCallback<ToggleExpanded>((route: Route) => {
    setExpanded((prev) => ({ ...prev, [route.path]: !prev[route.path] }))
  }, [])

  return [expanded, toggleExpanded]
}
