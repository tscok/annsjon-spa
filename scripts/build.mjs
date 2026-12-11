// Builds the site into dist/ and writes every page to HTML (see
// prerenderedPages in site.mjs), so crawlers, link previews and slow phones
// get the content before any JavaScript runs. The browser then hydrates it.
//
// dist/index.html is the Swedish start page, other pages are html/<path>.html
// (see public/.htaccess), and dist/404.html is the app without content, which
// unknown paths get with a 404 status.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'
import {
  distDir,
  locales,
  localizePath,
  prerenderedPages,
  root,
} from './site.mjs'

const origin = 'https://annsjon.org'
const ssrDir = join(root, 'node_modules/.tmp/ssr')

// One day for both builds, see vite.config.js.
process.env.BUILD_DAY = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Stockholm',
}).format(new Date())

await build()
await build({
  logLevel: 'warn',
  build: {
    ssr: 'app/entry-server.tsx',
    outDir: ssrDir,
    emptyOutDir: true,
    copyPublicDir: false,
  },
})
const { render } = await import(
  pathToFileURL(join(ssrDir, 'entry-server.js')).href
)

const shell = readFileSync(join(distDir, 'index.html'), 'utf8')
writeFileSync(join(distDir, '404.html'), shell)

// React puts a page's <title>, <meta> and preload <link>s first in its output.
const hoisted = /^(?:<title>[^<]*<\/title>|<meta [^>]*\/>|<link [^>]*\/>)+/

const alternates = (path) =>
  [...locales, 'x-default']
    .map((hreflang) => {
      const href = origin + localizePath(path, hreflang === 'en' ? 'en' : 'sv')
      return `<link rel="alternate" hreflang="${hreflang}" href="${href}" />`
    })
    .join('')

const page = (path, locale, { html, styles }) => {
  const head = html.match(hoisted)?.[0] ?? ''
  const body = html.slice(head.length)
  const url = localizePath(path, locale)
  return (
    shell
      .replace('<html', `<html lang="${locale}"`)
      // The page's own title and description replace the shell's.
      .replace(/\s*<title>[^<]*<\/title>/, '')
      .replace(/\s*<meta\s+name="description"[^>]*>/, '')
      .replace('</head>', `${head}${alternates(path)}${styles}</head>`)
      .replace(
        '<div id="root"></div>',
        `<div id="root" data-path="${url}">${body}</div>`,
      )
  )
}

const file = (url) => (url === '/' ? 'index.html' : `html${url}.html`)

const paths = prerenderedPages()
for (const path of paths) {
  for (const locale of locales) {
    const url = localizePath(path, locale)
    const target = join(distDir, file(url))
    mkdirSync(dirname(target), { recursive: true })
    writeFileSync(target, page(path, locale, await render(url)))
  }
}
console.log(`Pre-rendered ${paths.length * locales.length} pages.`)
