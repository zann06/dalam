import type { ModelDefinition, Vector } from '@/data/schema'

export type PlacementResult = 'placed' | 'outside' | 'order' | 'already-placed' | 'unknown'

export function validatePlacement(model: ModelDefinition, placed: ReadonlySet<string>, id: string, position: Vector): PlacementResult {
  const component = model.components.find((part) => part.id === id)
  if (!component) return 'unknown'
  if (placed.has(id)) return 'already-placed'
  const next = model.assembly.order?.find((part) => !placed.has(part))
  if (next && next !== id) return 'order'
  const [x, y, z] = component.assembledPosition
  const distance = Math.hypot(position[0] - x, position[1] - y, position[2] - z)
  return distance <= model.assembly.tolerance ? 'placed' : 'outside'
}
