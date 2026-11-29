import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

export const root = join(import.meta.dirname, '..')
export const appDir = join(root, 'app')
export const pagesDir = join(appDir, 'pages', 'mdx')
export const publicDir = join(root, 'public')
export const distDir = join(root, 'dist')
export const locales = ['sv', 'en']

// Explicit routes like '/volunteer/application', plus '/'. The '*' catch-all
// is skipped: it serves the MDX pages, which are looked up on disk.
export function appRoutes() {
  const source = readFileSync(join(appDir, 'router.tsx'), 'utf8')
  const paths = [...source.matchAll(/\bpath: '([^'*]+)'/g)].map(
    ([, path]) => `/${path}`
  )
  return new Set(['/', ...paths])
}

export const isMdxPage = (path) =>
  locales.every((locale) => existsSync(join(pagesDir, `${path}-${locale}.mdx`)))

// Paths of MDX pages that exist in every locale, e.g. '/projects/ringing'.
export function mdxPages() {
  return readdirSync(pagesDir, { recursive: true })
    .map((file) => file.match(/^(.*)-sv\.mdx$/)?.[1])
    .filter(Boolean)
    .map((name) => `/${name.split('\\').join('/')}`)
    .filter(isMdxPage)
}

export const localizePath = (path, locale) =>
  locale === 'sv' ? path : path === '/' ? '/en' : `/en${path}`
