import { Mesh, type BufferGeometry, type Group, type Material } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export function packPrototypePart(group: Group) {
  group.updateMatrixWorld(true)
  const originals = new Set<BufferGeometry>()
  const batches = new Map<Material, BufferGeometry[]>()
  group.traverse((node) => {
    if (!(node instanceof Mesh) || Array.isArray(node.material)) return
    originals.add(node.geometry)
    const batch = batches.get(node.material) ?? []
    batch.push(node.geometry.clone().applyMatrix4(node.matrixWorld))
    batches.set(node.material, batch)
  })

  group.clear()
  for (const [material, batchesForMaterial] of batches) {
    const mixedIndexing = batchesForMaterial.some(({ index }) => index === null)
    const geometries = mixedIndexing ? batchesForMaterial.map((geometry) => geometry.index ? geometry.toNonIndexed() : geometry) : batchesForMaterial
    const result = geometries.length === 1 ? geometries[0] : mergeGeometries(geometries)
    if (!result) {
      for (const geometry of geometries) group.add(new Mesh(geometry, material))
    } else {
      group.add(new Mesh(result, material))
    }
    for (const geometry of new Set([...batchesForMaterial, ...geometries])) {
      if (result && geometry !== result || !result && !geometries.includes(geometry)) geometry.dispose()
    }
  }
  for (const geometry of originals) geometry.dispose()
}
