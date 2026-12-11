import { describe, expect, it } from 'vitest'
import { watch } from './models/watch'
import { ModelSchema } from './schema'

describe('model content schema', () => {
  it('validates the Watch catalog record and its authored references', () => {
    expect(ModelSchema.safeParse(watch).success).toBe(true)
    expect(watch.components).toHaveLength(10)
    expect(watch.challenges).toHaveLength(8)
  })

  it('reports broken layer and challenge references with their model and part', () => {
    const invalid = structuredClone(watch)
    invalid.components[0].layerId = 'missing-layer'
    invalid.challenges[0].correctOptionId = 'missing-option'
    const result = ModelSchema.safeParse(invalid)
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.map((issue) => issue.message)).toEqual(expect.arrayContaining([
        'watch: case-back refers to unknown layer missing-layer',
        'watch: identify-barrel has no correct option',
      ]))
    }
  })

  it('rejects duplicate mesh ownership', () => {
    const invalid = structuredClone(watch)
    invalid.components[1].meshNames = invalid.components[0].meshNames
    expect(ModelSchema.safeParse(invalid).success).toBe(false)
  })
})
