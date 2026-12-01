import { createBrowserRouter, Outlet, RouteObject } from 'react-router'
import { RouterProvider } from 'react-router/dom'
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
            const { Providers } = await import('./pages/volunteer/providers')
            return { Component: Providers }
          },
          children: [
            {
              path: 'volunteer/application',
              lazy: async () => {
                const { Form } = await import('./pages/volunteer/form')
                return { Component: Form }
              },
            },
            {
              path: 'volunteer/application/sent',
              lazy: async () => {
                const { FormSent } = await import('./pages/volunteer/form-sent')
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

const config = createBrowserRouter([
  {
    element: <LanguageRoot />,
    // The first page load waits for lazy route chunks. Without a fallback,
    // React Router logs a warning on every load.
    HydrateFallback: () => null,
    children: [siteRoutes],
  },
])

export const Router = () => <RouterProvider router={config} />
