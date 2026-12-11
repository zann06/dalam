import { Color, Mesh, MeshStandardMaterial, type Material } from 'three'
import type { ComponentRegistry } from '../registry/ComponentRegistry'
import type { ModelDefinition } from '@/data/schema'

const copper = new Color('#D58A5B')

export class ComponentMaterials {
  private readonly entries: { id: string; mesh: Mesh; original: Material | Material[]; highlighted: Material | Material[] }[] = []

  constructor(registry: ComponentRegistry, model: ModelDefinition) {
    for (const { id } of model.components) {
      registry.get(id)?.traverse((node) => {
        if (!(node instanceof Mesh)) return
        const original = node.material
        const highlight = (material: Material) => {
          const result = material.clone()
          if (result instanceof MeshStandardMaterial) {
            result.emissive.copy(copper)
            result.emissiveIntensity = 0.46
          }
          return result
        }
        const highlighted = Array.isArray(original) ? original.map(highlight) : highlight(original)
        this.entries.push({ id, mesh: node, original, highlighted })
      })
    }
  }

  apply(selected: string | null, hovered: string | null) {
    for (const entry of this.entries) {
      entry.mesh.material = (entry.id === selected || entry.id === hovered) ? entry.highlighted : entry.original
    }
  }

  dispose() {
    for (const entry of this.entries) {
      entry.mesh.material = entry.original
      for (const material of Array.isArray(entry.highlighted) ? entry.highlighted : [entry.highlighted]) material.dispose()
    }
  }
}
