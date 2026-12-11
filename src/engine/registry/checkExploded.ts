import { Box3, Frustum, Matrix4, type PerspectiveCamera } from 'three'
import type { ModelDefinition } from '@/data/schema'
import type { ComponentRegistry } from './ComponentRegistry'

export function checkExploded(registry: ComponentRegistry, model: ModelDefinition, camera: PerspectiveCamera) {
  camera.updateMatrixWorld()
  const matrix = new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
  const frustum = new Frustum().setFromProjectionMatrix(matrix)
  const issues: string[] = []
  registry.setExplosion(1)
  try {
    const parts = model.components.map(({ id }) => ({ id, box: new Box3().setFromObject(registry.get(id)!) }))
    for (const [index, part] of parts.entries()) {
      if (!frustum.intersectsBox(part.box)) issues.push(`${part.id} outside the opening camera frame`)
      for (const other of parts.slice(index + 1)) {
        if (part.box.intersectsBox(other.box)) issues.push(`${part.id} and ${other.id} have overlapping bounds`)
      }
    }
  } finally {
    registry.setExplosion(0)
  }
  if (issues.length) console.warn(`[DALAM] ${model.id} exploded geometry\n${issues.join('\n')}`)
}
