'use client'

import { useLocale, useTranslation } from '@/components/layout/Locale'
import { useEffect, useRef, type RefObject } from 'react'
import type { ModelDefinition } from '@/data/schema'
import { disposeModel, loadModel } from '@/engine/loader/model'
import { ViewerEngine, type CameraCommand } from '@/engine/viewer/ViewerEngine'
import { translate } from '@/lib/i18n'

export type ViewerStatus = 'loading' | 'ready' | 'unsupported' | 'lost' | 'error'
export type SurfaceProps = {
  model: ModelDefinition
  engine: RefObject<ViewerEngine | null>
  onStatus: (status: ViewerStatus) => void
  onProgress: (percent: number | null) => void
  onSelect: (id: string | null) => void
  onExplosion: (amount: number) => void
}

const keyboard: Record<string, CameraCommand> = {
  ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down',
  '+': 'zoom-in', '=': 'zoom-in', '-': 'zoom-out',
  a: 'pan-left', d: 'pan-right', w: 'pan-up', s: 'pan-down',
}

export default function ViewerSurface({ model, engine, onStatus, onProgress, onSelect, onExplosion }: SurfaceProps) {
  const t = useTranslation()
  const locale = useLocale()
  const canvas = useRef<HTMLCanvasElement>(null)
  const labels = useRef<HTMLDivElement>(null)
  const labelLocale = useRef(locale)
  useEffect(() => {
    labelLocale.current = locale
    engine.current?.setLabelNames((name) => translate(locale, name))
  }, [engine, locale])

  useEffect(() => {
    const element = canvas.current!
    const context = element.getContext('webgl2', { alpha: false, antialias: true })
    if (!context) {
      onStatus('unsupported')
      return
    }

    let cancelled = false
    let viewer: ViewerEngine | undefined
    onStatus('loading')
    void loadModel(model, process.env.NEXT_PUBLIC_BASE_PATH ?? '', (progress) => {
      if (!cancelled) onProgress(progress)
    }).then((group) => {
      if (cancelled) {
        disposeModel(group)
        return
      }
      try {
        viewer = new ViewerEngine(element, context, labels.current!, group, model, {
          select: onSelect, explosion: onExplosion, context: (lost) => onStatus(lost ? 'lost' : 'ready'),
          fault: () => onStatus('error'),
        })
        engine.current = viewer
        viewer.setLabelNames((name) => translate(labelLocale.current, name))
        onStatus('ready')
      } catch {
        disposeModel(group)
        onStatus('error')
      }
    }, () => { if (!cancelled) onStatus('error') })

    return () => {
      cancelled = true
      viewer?.dispose()
      if (engine.current === viewer) engine.current = null
    }
  }, [model, engine, onStatus, onProgress, onSelect, onExplosion])

  return <><canvas ref={canvas} className="viewer-canvas" tabIndex={0}
    aria-label={t('3D model viewport')} aria-describedby="camera-instructions" onKeyDown={(event) => {
      const command = keyboard[event.key]
      if (!command || !engine.current) return
      event.preventDefault()
      engine.current.act(command)
    }} /><div ref={labels} className="model-labels" aria-hidden="true" /></>
}
