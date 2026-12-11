import { describe, expect, it } from 'vitest'
import { watch } from '@/data/models/watch'
import { validatePlacement } from './validatePlacement'

describe('assembly validation', () => {
  const first = watch.components[0]
  const [x, y, z] = first.assembledPosition

  it('accepts an authored target and rejects a point outside the snap radius', () => {
    expect(validatePlacement(watch, new Set(), first.id, [x, y + .08, z])).toBe('placed')
    expect(validatePlacement(watch, new Set(), first.id, [x, y + .10, z])).toBe('outside')
    expect(validatePlacement(watch, new Set([first.id]), first.id, [x, y, z])).toBe('already-placed')
    expect(validatePlacement(watch, new Set(), 'missing', [x, y, z])).toBe('unknown')
  })

  it('enforces an optional authored placement order', () => {
    const ordered = { ...watch, assembly: { ...watch.assembly, order: watch.components.map(({ id }) => id) } }
    const second = ordered.components[1]
    expect(validatePlacement(ordered, new Set(), second.id, second.assembledPosition)).toBe('order')
    expect(validatePlacement(ordered, new Set([first.id]), second.id, second.assembledPosition)).toBe('placed')
  })
})
