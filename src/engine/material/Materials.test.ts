import { Mesh, type MeshPhysicalMaterial } from 'three'
import { expect, it } from 'vitest'
import { watch } from '@/data/models/watch'
import { ComponentRegistry } from '../registry/ComponentRegistry'
import { createPrototypeModel } from '../prototype/PrototypeModelFactory'
import { disposeModel } from '../loader/model'
import { ComponentMaterials } from './Materials'

it('makes selected crystal solid in X-Ray and restores the exact original material', () => {
  const group = createPrototypeModel(watch)
  const registry = new ComponentRegistry(group, watch)
  const node = registry.get('crystal')?.getObjectByProperty('isMesh', true) as Mesh
  const original = node.material as MeshPhysicalMaterial
  const materials = new ComponentMaterials(registry, watch)
  materials.apply(null, null, true)
  expect(node.material).toMatchObject({ opacity: .16, transparent: true, depthWrite: false })
  materials.apply('crystal', null, true)
  expect(node.material).toMatchObject({ opacity: 1, transparent: false, depthWrite: true })
  materials.apply(null, null, false)
  expect(node.material).toBe(original)
  expect(original).toMatchObject({ opacity: .23, transparent: true, depthWrite: false })
  materials.dispose()
  disposeModel(group)
})
