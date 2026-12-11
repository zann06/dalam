import { Mesh } from 'three'
import { describe, expect, it } from 'vitest'
import { models } from '@/data/models'
import { createPrototypeModel } from './PrototypeModelFactory'
import { ComponentRegistry } from '../registry/ComponentRegistry'
import { disposeModel } from '../loader/model'

describe('prototype catalog', () => {
  for (const model of models.filter(({ assetUrl }) => !assetUrl)) {
    it(`maps and batches every ${model.id} component`, () => {
      const group = createPrototypeModel(model)
      const registry = new ComponentRegistry(group, model)
      let meshes = 0
      group.traverse((node) => {
        if (node instanceof Mesh) {
          meshes++
          expect(registry.owner(node)).toBeTruthy()
        }
      })
      expect(registry.roots).toHaveLength(model.components.length)
      expect(meshes).toBeLessThan(55)
      expect(model.assetCredits[0].status).toBe('prototype')
      disposeModel(group)
    })
  }
})
