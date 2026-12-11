import { mkdir, writeFile, readFile, copyFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { openSync } from 'fontkit'
import sharp from 'sharp'

const require = createRequire(import.meta.url)
const resolve = (name) => require.resolve(name)
const fontFiles = {
  'space.woff2': resolve('@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2'),
  'inter.woff2': resolve('@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'),
  'mono.woff2': resolve('@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2'),
}
await Promise.all(['public/brand', 'public/images', 'src/styles/fonts', 'src/components/brand'].map((dir) => mkdir(dir, { recursive: true })))
for (const [output, input] of Object.entries(fontFiles)) await copyFile(input, 'src/styles/fonts/' + output)
for (const [name, directory] of Object.entries({ space: '@fontsource-variable/space-grotesk', inter: '@fontsource-variable/inter', mono: '@fontsource/ibm-plex-mono' })) {
  await copyFile(new URL('LICENSE', 'file:///' + resolve(directory + '/package.json').replaceAll('\\', '/')), 'src/styles/fonts/' + name + '-OFL.txt')
}

const font = openSync(new URL('./space-grotesk.ttf', import.meta.url)).getVariation({ wght: 700 })
function outline(label) {
  let cursor = 24
  const glyphs = [...label].map((letter) => font.glyphForCodePoint(letter.codePointAt(0)))
  const ink = Math.max(...glyphs.map((glyph) => glyph.bbox.maxY))
  const path = glyphs.map((glyph) => {
    const part = glyph.path.translate(cursor, 0).scale(1, -1).translate(0, ink + 24).toSVG()
    cursor += glyph.advanceWidth + 125
    return part
  }).join(' ')
  return { path, width: cursor - 125 + 53, height: ink + 49, slice: Math.round(ink * 0.55) }
}

const wordmark = outline('DALAM')
const mark = outline('D')
await writeFile('src/components/brand/outlines.json', JSON.stringify({ wordmark, mark }, null, 2) + '\n')

function svgBody({ path, width, height, slice }, color = '#E9E7E1', copper = true) {
  return `<defs><clipPath id="top"><rect width="${width}" height="${slice - 12}"/></clipPath><clipPath id="bottom"><rect width="${width}" y="${slice + 12}" height="${height}"/></clipPath></defs>
  <g fill="${color}"><g clip-path="url(#top)"><path transform="translate(19 0)" d="${path}"/></g><path clip-path="url(#bottom)" d="${path}"/></g>
  ${copper ? `<path d="M32 ${slice}H${width - 32}" stroke="#D58A5B" stroke-width="8"/>` : ''}`
}
for (const [name, art] of Object.entries({ wordmark, mark })) {
  await writeFile(`public/brand/dalam-${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${art.width} ${art.height}">${svgBody(art)}</svg>\n`)
}
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180"><rect width="180" height="180" rx="33" fill="#101216"/><svg x="34" y="32" width="112" height="116" viewBox="0 0 ${mark.width} ${mark.height}">${svgBody(mark)}</svg></svg>`
await writeFile('public/icon.svg', icon)
const iconPng = (size) => sharp(Buffer.from(icon), { density: 192 }).resize(size, size).png().toBuffer()
await writeFile('public/apple-touch-icon.png', await iconPng(180))
const sizes = [16, 32, 48]
const images = await Promise.all(sizes.map(iconPng))
const directory = Buffer.alloc(6 + 16 * sizes.length)
directory.writeUInt16LE(1, 2)
directory.writeUInt16LE(sizes.length, 4)
let offset = directory.length
for (const [index, size] of sizes.entries()) {
  const start = 6 + index * 16
  directory[start] = size
  directory[start + 1] = size
  directory.writeUInt16LE(1, start + 4)
  directory.writeUInt16LE(32, start + 6)
  directory.writeUInt32LE(images[index].length, start + 8)
  directory.writeUInt32LE(offset, start + 12)
  offset += images[index].length
}
await writeFile('public/favicon.ico', Buffer.concat([directory, ...images]))

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#101216"/><path d="M0 85H1200M0 545H1200M85 0V630M1115 0V630" stroke="#323334"/>
  <circle cx="870" cy="315" r="165" fill="none" stroke="#D58A5B" stroke-opacity=".25"/><circle cx="870" cy="315" r="210" fill="none" stroke="#E9E7E1" stroke-opacity=".11"/>
  <svg x="125" y="230" width="700" height="140" viewBox="0 0 ${wordmark.width} ${wordmark.height}">${svgBody(wordmark)}</svg>
  <text x="126" y="430" fill="#A8B4A0" font-size="23" font-family="sans-serif" letter-spacing="4">EVERYTHING HAS A STORY INSIDE.</text>
</svg>`
await sharp(Buffer.from(og)).png().toFile('public/og.png')
const cutaway = await readFile(new URL('./watch.svg', import.meta.url))
await sharp(cutaway, { density: 120 }).resize({ width: 1000 }).webp({ quality: 85 }).toFile('public/images/watch-cutaway.webp')
