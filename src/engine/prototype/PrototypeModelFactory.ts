import { Group } from 'three'
import type { ModelDefinition } from '@/data/schema'
import { watchParts } from './watch'
import { smartphoneParts } from './smartphone'
import { heartParts } from './heart'
import { flowerParts } from './flower'
import { packPrototypePart } from './pack'

const catalog: Record<string, Record<string, (group: Group) => void>> = {
  watch: watchParts, smartphone: smartphoneParts, heart: heartParts, flower: flowerParts,
}

export function createPrototypeModel(model: ModelDefinition) {
  const scene = new Group()
  const builders = catalog[model.id]
  for (const part of model.components) {
    const node = new Group()
    const build = builders?.[part.id]
    if (!build || part.meshNames.length !== 1) throw new Error(`${model.id}: no prototype geometry for "${part.id}"`)
    node.name = part.meshNames[0]
    build(node)
    packPrototypePart(node)
    node.position.set(...part.assembledPosition)
    if (part.assembledRotation) node.quaternion.set(...part.assembledRotation)
    scene.add(node)
  }
  return scene
}
