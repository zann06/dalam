import { mkdir, writeFile, readFile, copyFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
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

const wordmark = JSON.parse(await readFile(new URL('../../src/components/brand/outlines.json', import.meta.url), 'utf8'))
const { mark, figure } = wordmark
const ink = '#191919'
const paper = '#f8f8f7'
const viewBox = ({ width, height }) => `0 0 ${width} ${height}`

function svgBody(art, color = ink) {
  const compact = art === mark
  return `<g fill="${color}">${compact ? '' : `
    <path d="${art.left}" fill-rule="evenodd"/><path d="${art.right}" fill-rule="evenodd"/>
    <path d="${art.threshold}" opacity=".08"/>`}
    <path d="${art.leaf}" fill="${compact ? 'none' : paper}" stroke="${color}" stroke-width="${compact ? 4 : 2.5}" stroke-linejoin="round"/>
    <path d="${art.handle}" fill="none" stroke="${color}" stroke-width="${compact ? 3.5 : 2}" stroke-linecap="round"/>
    <path d="${art.hinge}"/>
    <g transform="translate(${compact ? '76 43' : '290 84'})" stroke="${color}" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <path d="${figure.legBack}" stroke-width="3.8"/><path d="${figure.armBack}" stroke-width="3.5"/>
      <path d="${figure.torso}" stroke-width="8"/><circle cy="1" r="5.6" fill="${color}" stroke="none"/>
      <path d="${figure.legFront}" stroke-width="4.3"/><path d="${figure.armFront}" stroke-width="3.5"/>
    </g>
  </g>`
}
for (const [name, art] of Object.entries({ wordmark, mark })) {
  await writeFile(`public/brand/dalam-${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox(art)}">${svgBody(art)}</svg>\n`)
}
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180"><rect width="180" height="180" rx="35" fill="${ink}"/><svg x="27" y="24" width="126" height="132" viewBox="${viewBox(mark)}">${svgBody(mark, paper)}</svg></svg>`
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
  <rect width="1200" height="630" fill="${paper}"/><rect x="42" y="42" width="1116" height="546" rx="18" fill="none" stroke="#d9d9d7" stroke-width="2"/>
  <svg x="250" y="196" width="700" height="181" viewBox="${viewBox(wordmark)}">${svgBody(wordmark)}</svg>
  <text x="600" y="435" text-anchor="middle" fill="#525251" font-size="23" font-family="sans-serif" letter-spacing="2">Everything has a story inside.</text>
</svg>`
await sharp(Buffer.from(og)).png().toFile('public/og.png')
const cutaway = await readFile(new URL('./watch.svg', import.meta.url))
await sharp(cutaway, { density: 120 }).resize({ width: 1000 }).webp({ quality: 85 }).toFile('public/images/watch-cutaway.webp')
