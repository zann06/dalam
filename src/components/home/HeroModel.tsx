'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { ViewerStatus } from '@/components/explorer/ViewerSurface'

const media = '(min-width: 950px) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
function watchMedia(notify: () => void) {
  const query = matchMedia(media)
  query.addEventListener('change', notify)
  return () => query.removeEventListener('change', notify)
}
const matchesMedia = () => matchMedia(media).matches
const serverMedia = () => false

function Presentation() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [status, setStatus] = useState<ViewerStatus>('loading')

  useEffect(() => {
    let cancelled = false
    let dispose: (() => void) | undefined
    void import('@/engine/hero/WatchStudy').then(({ mountWatchStudy }) => {
      if (!cancelled && canvas.current) dispose = mountWatchStudy(canvas.current, setStatus)
    }).catch(() => { if (!cancelled) setStatus('error') })
    return () => { cancelled = true; dispose?.() }
  }, [])

  return (
    <div className="hero-model" data-status={status} aria-hidden="true">
      <canvas ref={canvas} className="viewer-canvas" />
    </div>
  )
}

export function HeroModel() {
  const supported = useSyncExternalStore(watchMedia, matchesMedia, serverMedia)
  const [scheduled, setScheduled] = useState(false)
  useEffect(() => {
    if (!supported) return
    const timer = window.setTimeout(() => setScheduled(true), 2300)
    return () => { window.clearTimeout(timer) }
  }, [supported])
  return supported && scheduled ? <Presentation /> : null
}
