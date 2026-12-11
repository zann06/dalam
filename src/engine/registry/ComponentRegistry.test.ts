import { Mesh, Vector3 } from 'three'
import { describe, expect, it } from 'vitest'
import { watch } from '@/data/models/watch'
import { createPrototypeModel } from '../prototype/PrototypeModelFactory'
import { disposeModel } from '../loader/model'
import { ComponentRegistry } from './ComponentRegistry'

describe('component registry', () => {
  it('maps every prototype mesh to the declared owner and preserves assembled placement', () => {
    const group = createPrototypeModel(watch)
    const first = group.children[0].children[0]
    const position = first.getWorldPosition(new Vector3())
    const registry = new ComponentRegistry(group, watch)
    expect(registry.roots).toHaveLength(watch.components.length)
    expect(first.getWorldPosition(new Vector3()).distanceTo(position)).toBeLessThan(1e-8)
    registry.roots.forEach((root, index) => {
      root.traverse((node) => {
        if (node instanceof Mesh) expect(registry.owner(node)).toBe(watch.components[index].id)
      })
    })
    registry.setExplosion(1)
    expect(registry.get('case-back')?.position.toArray()).toEqual(watch.components[0].explodedPosition)
    registry.setExplosion(0)
    expect(registry.get('case-back')?.position.toArray()).toEqual(watch.components[0].assembledPosition)
    disposeModel(group)
  })

  it('reports the missing semantic name and owner', () => {
    const group = createPrototypeModel(watch)
    group.children[0].name = 'wrong'
    expect(() => new ComponentRegistry(group, watch)).toThrow('watch: component "case-back" is missing scene node "watch.case_back"')
    disposeModel(group)
  })
})
