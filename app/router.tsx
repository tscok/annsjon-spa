import { matchRoutes, Outlet, RouteObject } from 'react-router'
import { I18nProvider, LanguageProvider } from './i18n'
import { ErrorBoundary } from './ui/layout/error-boundary'
import { SiteLayout } from './ui/layout/site-layout'

const LanguageRoot = () => (
  <LanguageProvider>
    <I18nProvider>
      <Outlet />
    </I18nProvider>
  </LanguageProvider>
)

// '/en?' is an optional segment: one route tree serves both '/about' and
// '/en/about'.
const siteRoutes: RouteObject = {
  path: '/en?',
  errorElement: <ErrorBoundary />,
  element: <SiteLayout />,
  children: [
    {
      index: true,
      lazy: async () => {
        const { StartPage } = await import('./startpage/startpage')
        return { Component: StartPage }
      },
    },
    {
      lazy: async () => {
        const { PageLayout } = await import('./ui/layout/page-layout')
        return { Component: PageLayout }
      },
      children: [
        {
          lazy: async () => {
            const { Providers } = await import('./volunteer-form/providers')
            return { Component: Providers }
          },
          children: [
            {
              path: 'volunteer/application',
              lazy: async () => {
                const { Form } = await import('./volunteer-form/form')
                return { Component: Form }
              },
            },
            {
              path: 'volunteer/application/sent',
              lazy: async () => {
                const { FormSent } = await import('./volunteer-form/form-sent')
                return { Component: FormSent }
              },
            },
          ],
        },
        {
          path: '*',
          lazy: async () => {
            const { Page } = await import('./pages/page')
            return { Component: Page }
          },
        },
      ],
    },
  ],
}

export const routes: RouteObject[] = [
  {
    element: <LanguageRoot />,
    // The first page load waits for lazy route chunks. Without a fallback,
    // React Router logs a warning on every load.
    HydrateFallback: () => null,
    children: [siteRoutes],
  },
]

// Hydration has to render the pre-rendered page at once, so the lazy routes
// it needs are loaded before the router is created.
export async function loadLazyRoutes(pathname: string) {
  const matches = matchRoutes(routes, pathname) ?? []
  await Promise.all(
    matches.map(async ({ route }) => {
      if (typeof route.lazy !== 'function') return
      Object.assign(route, await route.lazy(), { lazy: undefined })
    }),
  )
}
