import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'
import mdx from '@mdx-js/rollup'
import remarkGfm from 'remark-gfm'
import { existsSync } from 'fs'
import path from 'path'
import { today } from './app/utils/dates.ts'

// Libraries that every page loads go in their own chunks, so a content or
// code change doesn't make returning visitors download them again. Only
// modules reachable from the entry through static imports qualify: grouping
// a whole package would also load its form-only parts on every page.
const entry = path.resolve(import.meta.dirname, 'app/main.tsx')
const reactPackages =
  /node_modules[\\/](react|react-dom|react-router|scheduler)[\\/]/
let eager

const collectEager = (ctx) => {
  const seen = new Set()
  const visit = (id) => {
    if (seen.has(id)) return
    seen.add(id)
    ctx.getModuleInfo(id)?.importedIds.forEach(visit)
  }
  visit(entry)
  return seen
}

const vendorChunk = (id, ctx) => {
  eager ??= collectEager(ctx)
  if (!eager.has(id) || !id.includes('node_modules')) return null
  return reactPackages.test(id) ? 'react' : 'vendor'
}

// Pre-rendered pages show the season as of this day, and hydration renders
// the same day (app/hooks/use-today.ts). scripts/build.mjs runs the browser
// and pre-render builds in one process and loads this config for each, so
// keeping the first day in BUILD_DAY makes them agree even across midnight.
process.env.BUILD_DAY ??= today()
const buildDay = process.env.BUILD_DAY

// vite preview serves the pre-rendered pages the way public/.htaccess does:
// /projects/ringing is dist/html/projects/ringing.html.
const preRenderedPages = {
  name: 'pre-rendered-pages',
  configurePreviewServer(server) {
    const outDir = path.resolve(server.config.root, server.config.build.outDir)
    server.middlewares.use((req, _res, next) => {
      const [pathname, query] = req.url.split('?')
      const file = `html${pathname}.html`
      if (existsSync(path.join(outDir, file))) {
        req.url = `/${file}${query === undefined ? '' : `?${query}`}`
      }
      next()
    })
  },
}

export default defineConfig({
  define: {
    __BUILD_DAY__: JSON.stringify(buildDay),
  },
  // The pre-render build runs in Node: bundle the dependencies too, so MUI's
  // and the MDX files' imports resolve the same way as in the browser build.
  ssr: {
    noExternal: true,
  },
  resolve: {
    alias: {
      app: path.resolve(import.meta.dirname, 'app'),
    },
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: { groups: [{ name: vendorChunk }] },
      },
    },
  },
  test: {
    include: ['app/**/*.test.ts'],
  },
  plugins: [
    preRenderedPages,
    {
      enforce: 'pre',
      ...mdx({ remarkPlugins: [remarkGfm] }),
    },
    react(),
    svgr({
      include: '**/*.svg?react',
      exclude: '',
    }),
  ],
})
