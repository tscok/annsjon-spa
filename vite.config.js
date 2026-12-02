import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'
import mdx from '@mdx-js/rollup'
import remarkGfm from 'remark-gfm'
import path from 'path'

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

export default defineConfig({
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
