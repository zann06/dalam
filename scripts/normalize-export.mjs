import { readdir, rename } from 'node:fs/promises'
import { join } from 'node:path'

// Next.js #85374: Windows emits nested RSC segments whose URLs use dots.
async function flattenSegments(route, folder, prefix) {
  let count = 0
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    const source = join(folder, entry.name)
    const name = `${prefix}.${entry.name}`
    if (entry.isDirectory()) count += await flattenSegments(route, source, name)
    else if (entry.isFile() && entry.name.endsWith('.txt')) {
      await rename(source, join(route, name))
      count += 1
    }
  }
  return count
}

async function visit(route) {
  let count = 0
  for (const entry of await readdir(route, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === '_next') continue
    const directory = join(route, entry.name)
    count += entry.name === '__next' || entry.name.startsWith('__next.')
      ? await flattenSegments(route, directory, entry.name)
      : await visit(directory)
  }
  return count
}

if (process.platform === 'win32') {
  const count = await visit('out')
  if (count) console.log(`Normalized ${count} static RSC segment paths for Windows.`)
}
