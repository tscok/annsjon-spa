import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'
import mdx from '@mdx-js/rollup'
import remarkGfm from 'remark-gfm'
import path from 'path'

export default defineConfig({
  resolve: {
    alias: {
      app: path.resolve(import.meta.dirname, 'app'),
    },
  },
  // @mui/icons-material 5 subpath imports are CommonJS; drop with MUI 7.
  legacy: {
    inconsistentCjsInterop: true,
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
