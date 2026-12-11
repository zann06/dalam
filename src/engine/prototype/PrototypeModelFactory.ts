import { Group } from 'three'
import type { ModelDefinition } from '@/data/schema'
import { watchParts } from './watch'

export function createPrototypeModel(model: ModelDefinition) {
  const scene = new Group()
  const builders = model.id === 'watch' ? watchParts : undefined
  for (const part of model.components) {
    const node = new Group()
    const build = builders?.[part.id]
    if (!build || part.meshNames.length !== 1) throw new Error(`${model.id}: no prototype geometry for "${part.id}"`)
    node.name = part.meshNames[0]
    node.position.set(...part.assembledPosition)
    if (part.assembledRotation) node.quaternion.set(...part.assembledRotation)
    build(node)
    scene.add(node)
  }
  return scene
}
