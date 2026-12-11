import { Mesh, Texture, type BufferGeometry, type Group, type Material, type Object3D } from 'three'
import type { ModelDefinition } from '@/data/schema'
import { createPrototypeModel } from '../prototype/PrototypeModelFactory'

export async function loadModel(model: ModelDefinition, basePath: string, onProgress: (percent: number | null) => void) {
  if (!model.assetUrl) return createPrototypeModel(model)
  const [{ GLTFLoader }, { MeshoptDecoder }] = await Promise.all([
    import('three/addons/loaders/GLTFLoader.js'), import('three/addons/libs/meshopt_decoder.module.js'),
  ])
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
  const { scene } = await loader.loadAsync(basePath + model.assetUrl, (event) => {
    onProgress(event.lengthComputable && event.total > 0 ? Math.round(event.loaded / event.total * 100) : null)
  })
  return scene as Group
}

export function disposeModel(scene: Object3D) {
  const geometries = new Set<BufferGeometry>()
  const materials = new Set<Material>()
  const textures = new Set<Texture>()
  scene.traverse((node) => {
    if (!(node instanceof Mesh)) return
    geometries.add(node.geometry)
    for (const material of Array.isArray(node.material) ? node.material : [node.material]) materials.add(material)
  })
  for (const material of materials) {
    for (const property of Object.values(material)) if (property instanceof Texture) textures.add(property)
    material.dispose()
  }
  for (const texture of textures) {
    texture.dispose()
    if (typeof ImageBitmap !== 'undefined' && texture.image instanceof ImageBitmap) texture.image.close()
  }
  for (const geometry of geometries) geometry.dispose()
}
