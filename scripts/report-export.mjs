import { readFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'
import { gzipSync } from 'node:zlib'

async function list(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const files = await Promise.all(entries.map((entry) => {
    const path = join(dir, entry.name)
    return entry.isDirectory() ? list(path) : [path]
  }))
  return files.flat()
}

async function total(files) {
  const content = await Promise.all(files.map((file) => readFile(file)))
  return {
    count: files.length,
    raw: content.reduce((sum, bytes) => sum + bytes.length, 0),
    gzip: content.reduce((sum, bytes) => sum + gzipSync(bytes).length, 0),
  }
}

function print(label, bytes) {
  console.log(`${label.padEnd(27)} ${String(bytes.count).padStart(4)} files   ${(bytes.raw / 1024).toFixed(1).padStart(8)} KiB raw   ${(bytes.gzip / 1024).toFixed(1).padStart(7)} KiB gzip`)
}

for (const [label, route] of [['Homepage initial JS', 'index.html'], ['Watch explorer initial JS', 'explore/watch/index.html']]) {
  const html = await readFile(join('out', route), 'utf8')
  const scripts = [...html.matchAll(/<script[^>]+src="[^"]*?(\/_next\/static\/[^"]+\.js)"/g)]
  const files = [...new Set(scripts.map((match) => join('out', match[1].slice(1))))]
  print(label, await total(files))
}
const chunks = (await list('out/_next/static')).filter((file) => file.endsWith('.js'))
print('All emitted JS', await total(chunks))
