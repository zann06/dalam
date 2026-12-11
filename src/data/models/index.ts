import { watch } from './watch'
import { smartphone } from './smartphone'
import { heart } from './heart'
import { flower } from './flower'
import type { ModelDefinition } from '../schema'

export const models: readonly ModelDefinition[] = [watch, smartphone, heart, flower]

export function getModel(slug: string) {
  return models.find((model) => model.id === slug)
}

export function modelParams() {
  return models.map(({ id }) => ({ slug: id }))
}
