import type { RefObject } from 'react'
import type { ModelDefinition } from '@/data/schema'
import type { ViewerEngine } from '@/engine/viewer/ViewerEngine'

export type ModeProps = { model: ModelDefinition; engine: RefObject<ViewerEngine | null>; ready: boolean }
