import { z } from 'zod'

export const progressKey = 'dalam:progress:v1'
const nonnegative = z.number().int().nonnegative()
const progressSchema = z.object({
  learnIndex: nonnegative.default(0),
  placedIds: z.array(z.string()).default([]),
  bestScore: nonnegative.default(0),
})
const collection = z.record(z.string().regex(/^[a-z0-9][a-z0-9-]*$/), progressSchema)
type Collection = z.output<typeof collection>
export type ModelProgress = z.output<typeof progressSchema>
type StorageAccess = () => Pick<Storage, 'getItem' | 'setItem'> | undefined
export const emptyProgress: ModelProgress = { learnIndex: 0, placedIds: [], bestScore: 0 }
export const emptyCollection: Collection = {}

export function parseProgress(raw: string | null): Collection {
  if (!raw) return {}
  try {
    const result = collection.safeParse(JSON.parse(raw))
    if (result.success) return result.data
  } catch {}
  return {}
}

export function createProgressStore(storage: StorageAccess) {
  let current: Collection | undefined
  const listeners = new Set<() => void>()
  const snapshot = () => {
    if (!current) {
      try { current = parseProgress(storage()?.getItem(progressKey) ?? null) } catch { current = {} }
    }
    return current
  }
  return {
    snapshot,
    subscribe(listener: () => void) {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    },
    update(id: string, next: (progress: ModelProgress) => ModelProgress) {
      const previous = snapshot()
      current = { ...previous, [id]: progressSchema.parse(next(previous[id] ?? emptyProgress)) }
      try { storage()?.setItem(progressKey, JSON.stringify(current)) } catch {}
      for (const listener of listeners) listener()
    },
  }
}
