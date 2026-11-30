import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'

export const root = join(import.meta.dirname, '..')
export const appDir = join(root, 'app')
export const pagesDir = join(appDir, 'pages', 'mdx')
export const publicDir = join(root, 'public')
export const distDir = join(root, 'dist')
export const locales = ['sv', 'en']

// Explicit routes like '/volunteer/application', plus '/'. Skipped: the '*'
// catch-all, which serves the MDX pages looked up on disk, and the absolute
// '/en?' locale route.
export function appRoutes() {
  const source = readFileSync(join(appDir, 'router.tsx'), 'utf8')
  const paths = [...source.matchAll(/\bpath: '([^'/*?][^'*?]*)'/g)].map(
    ([, path]) => `/${path}`,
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

// MDX files imported by other MDX files are snippets, not pages, even though
// the catch-all route can still render them by URL.
export function mdxSnippets() {
  const snippets = new Set()
  for (const file of readdirSync(pagesDir, { recursive: true })) {
    if (!file.endsWith('.mdx')) continue
    const source = readFileSync(join(pagesDir, file), 'utf8')
    for (const [, target] of source.matchAll(
      /^import .+ from '(\.[^']+)-(?:sv|en)\.mdx'/gm,
    )) {
      const path = join(dirname(join(pagesDir, file)), target)
      snippets.add(`/${relative(pagesDir, path).split('\\').join('/')}`)
    }
  }
  return snippets
}

// Kept out of search: the not-found page, the form confirmation and the Great
// Snipe year reports, which are kept only for old links.
const unlisted = [
  /^\/not-found$/,
  /^\/volunteer\/application\/sent$/,
  /^\/projects\/great-snipe\/\d{4}$/,
]

// Every page a visitor can land on: the sitemap lists these and the smoke
// test visits them.
export function publicPages() {
  const snippets = mdxSnippets()
  return [...new Set([...appRoutes(), ...mdxPages()])]
    .filter((path) => !snippets.has(path))
    .filter((path) => !unlisted.some((pattern) => pattern.test(path)))
    .sort()
}
