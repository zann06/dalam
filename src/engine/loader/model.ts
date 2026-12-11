import type { Group } from 'three'
import type { ModelDefinition } from '@/data/schema'
import { createPrototypeModel } from '../prototype/PrototypeModelFactory'
export { disposeModel } from './disposeModel'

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
