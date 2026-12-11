import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { ThemeProvider } from './ui/theme/theme-provider'
import { loadLazyRoutes, routes } from './router'

const container = document.getElementById('root') as HTMLElement

const app = () => (
  <StrictMode>
    <ThemeProvider>
      <RouterProvider router={createBrowserRouter(routes)} />
    </ThemeProvider>
  </StrictMode>
)

// Only hydrate HTML that was pre-rendered for this URL: a server or preview
// fallback can serve another page's HTML for an unknown path.
if (container.dataset.path === window.location.pathname) {
  const { pathname } = window.location
  await Promise.all([
    loadLazyRoutes(pathname),
    import('./pages/page').then(({ preloadPage }) => preloadPage(pathname)),
  ])
  hydrateRoot(container, app())
} else {
  // The description in the HTML is for clients that don't run JavaScript.
  // React adds each page's own description next to it instead of replacing it.
  document.querySelector('meta[name="description"]')?.remove()
  createRoot(container).render(app())
}
