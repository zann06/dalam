import { readFile, writeFile, mkdir } from 'node:fs/promises'

// HuBMAP CCF v1.2, CC BY 4.0. See docs/ASSET_REGISTER.md for the source.
const source = process.argv[2]
if (!source) throw new Error('Usage: node scripts/prepare-heart.mjs <VH_M_Heart.glb>')
const original = await readFile(source)
const jsonLength = original.readUInt32LE(12)
const gltf = JSON.parse(original.toString('utf8', 20, 20 + jsonLength))
if (original.toString('ascii', 0, 4) !== 'glTF' || gltf.nodes[0].name !== 'VH_M_heart') {
  throw new Error('Expected the HuBMAP v1.2 Visible Human male heart')
}

const center = [.018, .474, .034]
const scale = 22
gltf.nodes[0].scale = [scale, scale, scale]
gltf.nodes[0].translation = center.map((value) => -value * scale)

const names = {
  VH_M_mitral_valve: 'mitral_valve',
  VH_M_tricuspid_valve: 'tricuspid_valve',
  VH_M_aortic_valve: 'aortic_valve',
  VH_M_pulmonary_valve: 'pulmonary_valve',
  VH_M_papillary_muscle_of_heart: 'papillary_muscles',
  VH_M_left_cardiac_atrium: 'left_atrium',
  VH_M_right_cardiac_atrium: 'right_atrium',
  VH_M_heart_right_ventricle: 'right_ventricle',
  VH_M_heart_left_ventricle: 'left_ventricle',
  VH_M_interventricular_septum: 'septum',
}
for (const node of gltf.nodes) {
  if (names[node.name]) node.name = 'heart.' + names[node.name]
}

// The source stores vertex paint as four floats. Eight bits per channel are
// sufficient for this paint and reduce the transfer size by about 800 KiB.
const binary = original.subarray(28 + jsonLength)
const colors = gltf.bufferViews.at(-1)
if (colors.byteStride !== 16 || colors.byteOffset + colors.byteLength !== gltf.buffers[0].byteLength) {
  throw new Error('Unexpected source vertex-color layout')
}
const packed = Buffer.alloc(colors.byteLength / 4)
for (let index = 0; index < packed.length; index++) {
  const channel = binary.readFloatLE(colors.byteOffset + index * 4)
  packed[index] = Math.round(Math.min(1, Math.max(0, channel)) * 255)
}
for (const accessor of gltf.accessors.filter((item) => item.bufferView === gltf.bufferViews.length - 1)) {
  accessor.componentType = 5121
  accessor.normalized = true
  if (accessor.byteOffset) accessor.byteOffset /= 4
}
colors.byteStride = 4
colors.byteLength = packed.length
const payload = Buffer.concat([binary.subarray(0, colors.byteOffset), packed])
gltf.buffers[0].byteLength = payload.length
gltf.materials[0].pbrMetallicRoughness.roughnessFactor = .48
gltf.asset.extras = { source: 'HuBMAP CCF v1.2 / NIH 3DPX-021000', license: 'CC BY 4.0', adaptation: 'Centered, uniformly scaled, named and color-packed for DALAM' }

const encoded = Buffer.from(JSON.stringify(gltf))
const json = Buffer.alloc(Math.ceil(encoded.length / 4) * 4, 32)
encoded.copy(json)
const header = Buffer.alloc(20)
header.write('glTF')
header.writeUInt32LE(2, 4)
header.writeUInt32LE(header.length + json.length + 8 + payload.length, 8)
header.writeUInt32LE(json.length, 12)
header.write('JSON', 16)
const binHeader = Buffer.alloc(8)
binHeader.writeUInt32LE(payload.length)
binHeader.writeUInt32LE(0x004e4942, 4)

const destination = new URL('../public/models/heart.glb', import.meta.url)
await mkdir(new URL('.', destination), { recursive: true })
await writeFile(destination, Buffer.concat([header, json, binHeader, payload]))
console.log(`Heart GLB · ${Math.round((header.length + json.length + 8 + payload.length) / 1024)} KiB`)
