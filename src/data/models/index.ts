import { watch } from './watch'
import type { ModelDefinition } from '../schema'

export const models: readonly ModelDefinition[] = [watch]

export function getModel(slug: string) {
  return models.find((model) => model.id === slug)
}

export function modelParams() {
  return models.map(({ id }) => ({ slug: id }))
}
