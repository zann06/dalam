import { Color, Mesh, MeshStandardMaterial, type Material } from 'three'
import type { ComponentRegistry } from '../registry/ComponentRegistry'
import type { ModelDefinition } from '@/data/schema'

const copper = new Color('#D58A5B')

export class ComponentMaterials {
  private readonly entries: {
    id: string; mesh: Mesh; original: Material | Material[]; highlighted: Material | Material[];
    ghosted: Material | Material[]; solid: Material | Material[];
  }[] = []

  constructor(registry: ComponentRegistry, model: ModelDefinition) {
    for (const { id } of model.components) {
      registry.get(id)?.traverse((node) => {
        if (!(node instanceof Mesh)) return
        const original = node.material
        const highlight = (material: Material, solid = false) => {
          const result = material.clone()
          if (result instanceof MeshStandardMaterial) {
            result.emissive.copy(copper)
            result.emissiveIntensity = 0.46
          }
          if (solid) {
            result.transparent = false
            result.opacity = 1
            result.depthWrite = true
          }
          return result
        }
        const ghost = (material: Material) => {
          const result = material.clone()
          result.transparent = true
          result.opacity = .16
          result.depthWrite = false
          return result
        }
        const variant = (clone: (material: Material) => Material) => Array.isArray(original) ? original.map(clone) : clone(original)
        this.entries.push({
          id, mesh: node, original,
          highlighted: variant((material) => highlight(material)),
          ghosted: variant(ghost), solid: variant((material) => highlight(material, true)),
        })
      })
    }
  }

  apply(selected: string | null, hovered: string | null, xray: boolean) {
    for (const entry of this.entries) {
      entry.mesh.material = xray ? (entry.id === selected ? entry.solid : entry.ghosted)
        : (entry.id === selected || entry.id === hovered) ? entry.highlighted : entry.original
    }
  }

  dispose() {
    for (const entry of this.entries) {
      entry.mesh.material = entry.original
      for (const variants of [entry.highlighted, entry.ghosted, entry.solid]) {
        for (const material of Array.isArray(variants) ? variants : [variants]) material.dispose()
      }
    }
  }
}
