import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import {
  createStaticHandler,
  createStaticRouter,
  StaticRouterProvider,
} from 'react-router'
import createCache from '@emotion/cache'
import { CacheProvider } from '@emotion/react'
import createEmotionServer from '@emotion/server/create-instance'
import { ThemeProvider } from './ui/theme/theme-provider'
import { routes } from './router'

// Used by scripts/build.mjs to write each page to HTML. The browser picks the
// styles up from the same 'css' key, so they aren't inserted twice.
export async function render(path: string) {
  const { preloadPage } = await import('./pages/page')
  await preloadPage(path)
  const handler = createStaticHandler(routes)
  const context = await handler.query(new Request(`https://annsjon.org${path}`))
  if (context instanceof Response) {
    throw new Error(`${path} redirects to ${context.headers.get('Location')}`)
  }
  const router = createStaticRouter(handler.dataRoutes, context)
  const cache = createCache({ key: 'css' })
  const emotion = createEmotionServer(cache)

  const { prelude } = await prerender(
    <StrictMode>
      <CacheProvider value={cache}>
        <ThemeProvider>
          <StaticRouterProvider
            context={context}
            hydrate={false}
            router={router}
          />
        </ThemeProvider>
      </CacheProvider>
    </StrictMode>,
    // Without this, React moves large parts out of line to stream the start
    // of the page sooner, behind a script that crawlers may not run.
    { progressiveChunkSize: Infinity },
  )
  const html = await new Response(prelude).text()
  const styles = emotion.constructStyleTagsFromChunks(
    emotion.extractCriticalToChunks(html),
  )
  return { html, styles }
}
