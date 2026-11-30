// Writes dist/sitemap.xml after the Vite build: every public page (see
// publicPages in site.mjs) in both locales, each pointing to its
// other-language version through hreflang links.
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { distDir, locales, localizePath, publicPages } from './site.mjs'

const origin = 'https://annsjon.org'

const paths = publicPages()

const url = (path, locale) => origin + localizePath(path, locale)

const alternates = (path) =>
  [
    ...locales.map((locale) => [locale, url(path, locale)]),
    ['x-default', url(path, 'sv')],
  ]
    .map(
      ([hreflang, href]) =>
        `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}"/>`,
    )
    .join('\n')

const entries = paths.flatMap((path) =>
  locales.map(
    (locale) =>
      `  <url>\n    <loc>${url(path, locale)}</loc>\n${alternates(path)}\n  </url>`,
  ),
)

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`

writeFileSync(join(distDir, 'sitemap.xml'), xml)
console.log(`Sitemap written: ${paths.length} pages, ${entries.length} URLs.`)
