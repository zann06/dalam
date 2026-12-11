import { Raycaster, Vector2, type Camera, type Intersection } from 'three'
import type { ModelDefinition } from '@/data/schema'
import type { ComponentRegistry } from '../registry/ComponentRegistry'

export class RaycastSelection {
  private readonly ray = new Raycaster()
  private readonly pointer = new Vector2()
  private readonly hits: Intersection[] = []
  private readonly selectable: Set<string>

  constructor(private readonly registry: ComponentRegistry, model: ModelDefinition) {
    this.selectable = new Set(model.components.filter((part) => part.selectable).map((part) => part.id))
  }

  pick(clientX: number, clientY: number, bounds: DOMRect, camera: Camera) {
    this.pointer.set((clientX - bounds.left) / bounds.width * 2 - 1, -(clientY - bounds.top) / bounds.height * 2 + 1)
    camera.updateMatrixWorld()
    this.ray.setFromCamera(this.pointer, camera)
    this.hits.length = 0
    this.ray.intersectObjects(this.registry.roots, true, this.hits)
    for (const hit of this.hits) {
      const id = this.registry.owner(hit.object)
      if (id && this.selectable.has(id) && this.registry.get(id)?.visible) return id
    }
    return null
  }
}
