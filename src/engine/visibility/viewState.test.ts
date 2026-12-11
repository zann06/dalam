import { expect, it } from 'vitest'
import { watch } from '@/data/models/watch'
import { ComponentRegistry } from '../registry/ComponentRegistry'
import { createPrototypeModel } from '../prototype/PrototypeModelFactory'
import { disposeModel } from '../loader/model'
import { initialView, updateVisibility } from './viewState'

it('combines hidden IDs, layers and isolation and restores visibility on reset', () => {
  const group = createPrototypeModel(watch)
  const registry = new ComponentRegistry(group, watch)
  const state = initialView(watch)
  updateVisibility(registry, watch, { ...state, isolated: 'barrel' })
  expect(registry.roots.filter(({ visible }) => visible)).toEqual([registry.get('barrel')])
  updateVisibility(registry, watch, { ...state, layers: new Set(['display']), hidden: new Set(['dial']) })
  expect(registry.roots.filter(({ visible }) => visible)).toEqual([registry.get('hands'), registry.get('crystal')])
  updateVisibility(registry, watch, state)
  expect(registry.roots.every(({ visible }) => visible)).toBe(true)
  disposeModel(group)
})
