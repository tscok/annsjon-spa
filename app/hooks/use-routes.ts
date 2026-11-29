import { routes } from 'app/data/routes'
import { useDictionary } from 'app/i18n/use-dictionary'
import { Route, RouteData } from 'app/types'

export const useRoutes = (): Route[] => {
  const t = useDictionary('pages')

  const translate = (route: RouteData): Route => ({
    name: t(route.name),
    path: route.path,
    children: route.children?.map(translate),
  })

  return routes.map(translate)
}
