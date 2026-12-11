'use client'

import { useSyncExternalStore } from 'react'
import { createProgressStore, emptyCollection, emptyProgress } from '@/lib/progress'

export const progress = createProgressStore(() => window.localStorage)
const serverSnapshot = () => emptyCollection

export function useProgress(id: string) {
  const models = useSyncExternalStore(progress.subscribe, progress.snapshot, serverSnapshot)
  return models[id] ?? emptyProgress
}
