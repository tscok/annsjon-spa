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
        let { StartPage } = await import('./startpage/startpage')
        return { Component: StartPage }
      },
    },
    {
      lazy: async () => {
        let { PageLayout } = await import('./ui/layout/page-layout')
        return { Component: PageLayout }
      },
      children: [
        {
          lazy: async () => {
            let { Providers } = await import('./pages/volunteer/providers')
            return { Component: Providers }
          },
          children: [
            {
              path: 'volunteer/application',
              lazy: async () => {
                let { Form } = await import('./pages/volunteer/form')
                return { Component: Form }
              },
            },
            {
              path: 'volunteer/application/sent',
              lazy: async () => {
                let { FormSent } = await import('./pages/volunteer/form-sent')
                return { Component: FormSent }
              },
            },
          ],
        },
        {
          path: '*',
          lazy: async () => {
            let { Page } = await import('./pages/page')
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
    children: [siteRoutes],
  },
])

export const Router = () => <RouterProvider router={config} />
