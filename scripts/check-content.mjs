// Fails the build when content is broken: an MDX page missing its other
// locale, or an internal path that doesn't resolve. It matches patterns in the
// source, so paths built at runtime (template strings) aren't checked.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'

const root = join(import.meta.dirname, '..')
const appDir = join(root, 'app')
const pagesDir = join(appDir, 'pages', 'mdx')
const publicDir = join(root, 'public')
const locales = ['sv', 'en']

const errors = []
const rel = (file) => relative(root, file)

const sourceFiles = readdirSync(appDir, { recursive: true })
  .filter((file) => /\.(mdx|tsx?)$/.test(file))
  .map((file) => join(appDir, file))

for (const file of sourceFiles.filter((file) => file.endsWith('.mdx'))) {
  const match = file.match(/^(.*)-(sv|en)\.mdx$/)
  if (!match) continue
  const [, base, locale] = match
  for (const other of locales.filter((l) => l !== locale)) {
    if (!existsSync(`${base}-${other}.mdx`)) {
      errors.push(`${rel(file)}: missing ${other} version ${rel(`${base}-${other}.mdx`)}`)
    }
  }
}

// Explicit routes like 'volunteer/application'. The '*' catch-all is skipped:
// it serves MDX pages, which isPage checks on disk.
const routerSource = readFileSync(join(appDir, 'router.tsx'), 'utf8')
const appRoutes = new Set(
  [...routerSource.matchAll(/\bpath: '([^'*]+)'/g)].map(([, path]) => `/${path}`)
)
appRoutes.add('/')

const isPage = (path) =>
  appRoutes.has(path) ||
  locales.every((locale) => existsSync(join(pagesDir, `${path}-${locale}.mdx`)))

// Absolute paths in JSX attributes and TS objects (`href="/x"`, `to: '/x'`)
// and in Markdown links (`[text](/x)`).
const linkPatterns = [
  /\b(?:src|href|to|path)\s*[=:]\s*['"](\/[^'"]*)['"]/g,
  /\]\((\/[^)\s]*)/g,
]

for (const file of sourceFiles) {
  // The router's own `path` values are route definitions, not links.
  if (file === join(appDir, 'router.tsx')) continue
  const lines = readFileSync(file, 'utf8').split('\n')
  lines.forEach((line, index) => {
    for (const pattern of linkPatterns) {
      for (const [, link] of line.matchAll(pattern)) {
        const path = link.replace(/[?#].*$/, '').replace(/(.)\/$/, '$1')
        const where = `${rel(file)}:${index + 1}`
        if (path === '/en' || path.startsWith('/en/')) {
          errors.push(`${where}: ${link} has a locale prefix; links stay locale-free`)
        } else if (/\.[a-z0-9]+$/i.test(path)) {
          // A file extension means a static asset, not a page.
          if (!existsSync(join(publicDir, decodeURIComponent(path)))) {
            errors.push(`${where}: ${link} is not a file in public/`)
          }
        } else if (!isPage(path)) {
          errors.push(`${where}: ${link} is not a page or route`)
        }
      }
    }
  })
}

if (errors.length) {
  console.error(`Content check failed (${errors.length}):\n`)
  for (const error of errors) console.error(`  ${error}`)
  process.exit(1)
}

console.log('Content check passed.')
