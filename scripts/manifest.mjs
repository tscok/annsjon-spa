// Writes dist/deploy-manifest.json, the last step of `npm run prod`: every
// file in dist/ with a hash of its content. It is deployed with the site, so
// scripts/upload-list.mjs can compare a new build with what is live.
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { distDir, isServerOnly, manifestFile } from './site.mjs'

const files = readdirSync(distDir, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => join(entry.parentPath, entry.name).slice(distDir.length + 1))
  .map((file) => file.split('\\').join('/'))
  .filter((file) => file !== manifestFile && !isServerOnly(file))
  // Finder writes .DS_Store into folders opened on macOS, dist/ included, and
  // Vite copies any in public/. They aren't part of the site.
  .filter((file) => file.split('/').at(-1) !== '.DS_Store')
  .sort()

const hash = (file) =>
  createHash('sha256')
    .update(readFileSync(join(distDir, file)))
    .digest('hex')
    .slice(0, 16)

const manifest = Object.fromEntries(files.map((file) => [file, hash(file)]))

writeFileSync(join(distDir, manifestFile), JSON.stringify(manifest, null, 2))
console.log(`Deploy manifest written: ${files.length} files.`)
