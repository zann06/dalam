import type { ModelDefinition } from '@/data/schema'
import type { ComponentRegistry } from '../registry/ComponentRegistry'

export type ViewState = {
  hidden: ReadonlySet<string>
  layers: ReadonlySet<string>
  isolated: string | null
  xray: boolean
  labels: boolean
}

export function initialView(model: ModelDefinition): ViewState {
  return {
    hidden: new Set(model.components.filter(({ visible }) => !visible).map(({ id }) => id)),
    layers: new Set(model.layers.map(({ id }) => id)), isolated: null, xray: false, labels: false,
  }
}

export function updateVisibility(registry: ComponentRegistry, model: ModelDefinition, view: ViewState) {
  for (const part of model.components) {
    const root = registry.get(part.id)
    if (root) root.visible = view.layers.has(part.layerId) && !view.hidden.has(part.id)
      && (view.isolated === null || view.isolated === part.id)
  }
}
