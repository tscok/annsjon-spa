// `npm run upload-list`: which files in dist/ to upload. Compares the
// manifest of the local build (scripts/manifest.mjs) with the one on
// annsjon.org, fetched in one request, and lists new and changed files.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { distDir, manifestFile } from './site.mjs'

const origin = 'https://annsjon.org'

const localPath = join(distDir, manifestFile)
if (!existsSync(localPath)) {
  console.error('No dist/deploy-manifest.json: run npm run prod first.')
  process.exit(1)
}
const local = JSON.parse(readFileSync(localPath, 'utf8'))

const response = await fetch(`${origin}/${manifestFile}?t=${Date.now()}`)
if (!response.ok) {
  console.log(
    `${origin}/${manifestFile} answered ${response.status}: the live site has no manifest yet. Upload all of dist/.`,
  )
  process.exit(0)
}
const live = await response.json()

// The manifest only describes the server if it was uploaded last, after
// everything else. The top-level HTML files are the easiest to miss, so they
// are fetched and checked themselves.
for (const file of ['index.html', '404.html']) {
  const page = await fetch(`${origin}/${file}?t=${Date.now()}`)
  const hash = createHash('sha256')
    .update(Buffer.from(await page.arrayBuffer()))
    .digest('hex')
    .slice(0, 16)
  if (page.ok && hash !== live[file]) {
    console.log(`${file} on the server is not the one its manifest lists.`)
    live[file] = hash
  }
}

const changed = Object.keys(local).filter((file) => local[file] !== live[file])
const removed = Object.keys(live).filter((file) => !(file in local))

// A folder whose files all changed is listed as one line.
const collapse = (files) => {
  const lines = []
  const byFolder = Map.groupBy(files, (file) => file.split('/')[0])
  for (const [folder, inFolder] of byFolder) {
    const all = Object.keys(local).filter((f) => f.startsWith(`${folder}/`))
    if (inFolder.length > 1 && inFolder.length === all.length) {
      lines.push(`${folder}/ (all ${all.length} files)`)
    } else {
      lines.push(...inFolder)
    }
  }
  return lines
}

const list = (title, files) => {
  if (!files.length) return
  console.log(`\n${title}`)
  for (const line of collapse(files)) console.log(`  ${line}`)
}

if (!changed.length) {
  console.log('The live site matches dist/: nothing to upload.')
  process.exit(0)
}

const assets = changed.filter((file) => file.startsWith('assets/'))
const rest = changed.filter((file) => !file.startsWith('assets/'))

console.log(`Upload ${changed.length + 1} files from dist/, in this order:`)
// Assets first, so a new page never asks for a script that isn't there yet.
const steps = [
  ['New files in assets/:', assets],
  ['Pages and other files:', rest],
].filter(([, files]) => files.length)
steps.forEach(([title, files], i) => list(`${i + 1}. ${title}`, files))
console.log(`\n${steps.length + 1}. Last: ${manifestFile}`)
list('No longer in dist/ (can be deleted from the server later):', removed)
