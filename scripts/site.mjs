import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

export const root = join(import.meta.dirname, '..')
export const appDir = join(root, 'app')
export const pagesDir = join(appDir, 'pages')
export const publicDir = join(root, 'public')
export const distDir = join(root, 'dist')
export const locales = ['sv', 'en']

// Lists every file of a build, see manifest.mjs and upload-list.mjs.
export const manifestFile = 'deploy-manifest.json'

// The annual reports (13–25 MB each) are uploaded to the server by hand and
// kept out of git (.gitignore), so a build may lack them. They stay out of the
// manifest: upload-list would otherwise ask to upload them, or, when a build
// lacks them, call the ones on the server unused.
export const isServerOnly = (file) =>
  /^download\/reports\/annual-report-\d{4}\.pdf$/.test(file)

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

// '/volunteer' is either pages/volunteer-<locale>.mdx or
// pages/volunteer/index-<locale>.mdx. '/volunteer/index' is not a page.
const mdxFile = (path, locale) =>
  [`${path}-${locale}.mdx`, `${path}/index-${locale}.mdx`]
    .map((file) => join(pagesDir, file))
    .find(existsSync)

export const isMdxPage = (path) =>
  !path.endsWith('/index') && locales.every((locale) => mdxFile(path, locale))

// Paths of MDX pages that exist in every locale, e.g. '/projects/ringing'.
export function mdxPages() {
  return readdirSync(pagesDir, { recursive: true })
    .map((file) => file.match(/^(.*)-sv\.mdx$/)?.[1])
    .filter(Boolean)
    .map((name) => `/${name.split('\\').join('/')}`.replace(/\/index$/, ''))
    .filter(isMdxPage)
}

export const localizePath = (path, locale) =>
  locale === 'sv' ? path : path === '/' ? '/en' : `/en${path}`

// Kept out of search: the not-found page, the form confirmation and the Great
// Snipe year reports, which are kept only for old links.
const unlisted = [
  /^\/not-found$/,
  /^\/volunteer\/application\/sent$/,
  /^\/projects\/great-snipe\/\d{4}$/,
]

// Pages written to HTML at build time: every page except the not-found page,
// which unknown paths get from 404.html, and the form confirmation, which
// only makes sense after sending the form.
export function prerenderedPages() {
  return [...new Set([...appRoutes(), ...mdxPages()])]
    .filter(
      (path) => !['/not-found', '/volunteer/application/sent'].includes(path),
    )
    .sort()
}

// Every page a visitor can land on: the sitemap lists these and the smoke
// test visits them.
export function publicPages() {
  return [...new Set([...appRoutes(), ...mdxPages()])]
    .filter((path) => !unlisted.some((pattern) => pattern.test(path)))
    .sort()
}
