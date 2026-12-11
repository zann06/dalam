import { describe, expect, it } from 'vitest'
import { createProgressStore, parseProgress, progressKey } from './progress'

describe('versioned progress', () => {
  it('rejects malformed JSON and incompatible fields and supports older partial v1 records', () => {
    expect(parseProgress('{bad json')).toEqual({})
    expect(parseProgress('{"watch":{"learnIndex":-1}}')).toEqual({})
    expect(parseProgress('{"watch":{"learnIndex":2}}')).toEqual({ watch: { learnIndex: 2, placedIds: [], bestScore: 0 } })
  })

  it('writes progress by object and restores it through a fresh store', () => {
    const values = new Map<string, string>()
    const storage = () => ({
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => { values.set(key, value) },
    })
    const store = createProgressStore(storage)
    store.update('watch', (current) => ({ ...current, learnIndex: 3 }))
    store.update('watch', (current) => ({ ...current, bestScore: 6, placedIds: ['case-back'] }))
    expect(values.get(progressKey)).toContain('case-back')
    expect(createProgressStore(storage).snapshot().watch).toEqual({ learnIndex: 3, bestScore: 6, placedIds: ['case-back'] })
  })

  it('keeps a usable in-memory record when storage access throws', () => {
    const store = createProgressStore(() => { throw new Error('Storage unavailable') })
    expect(store.snapshot()).toEqual({})
    store.update('watch', (current) => ({ ...current, learnIndex: 1 }))
    expect(store.snapshot().watch.learnIndex).toBe(1)
  })
})
