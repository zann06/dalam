'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, Search } from 'lucide-react'
import type { ModelDefinition } from '@/data/schema'
import type { ViewerEngine } from '@/engine/viewer/ViewerEngine'
import { RouteLink } from '@/components/layout/RouteMotion'
import { Viewport } from './Viewport'
import type { ViewerStatus } from './ViewerSurface'
import { initialView } from '@/engine/visibility/viewState'
import { ComponentTree } from './ComponentTree'
import { Inspection } from './Inspection'
import { ViewerToolbar } from './ViewerToolbar'

function toggleItem(items: ReadonlySet<string>, id: string) {
  const next = new Set(items)
  if (!next.delete(id)) next.add(id)
  return next
}

export function Explorer({ model }: { model: ModelDefinition }) {
  const engine = useRef<ViewerEngine>(null)
  const slider = useRef<HTMLInputElement>(null)
  const output = useRef<HTMLOutputElement>(null)
  const [status, setStatus] = useState<ViewerStatus>('loading')
  const [progress, setProgress] = useState<number | null>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [view, setView] = useState(() => initialView(model))
  const info = model.components.find((part) => part.id === selected)
  const ready = status === 'ready'

  const showExplosion = useCallback((amount: number) => {
    const value = String(Math.round(amount * 100))
    if (slider.current) {
      slider.current.value = value
      slider.current.setAttribute('aria-valuetext', value + '%')
    }
    if (output.current) output.current.value = value + '%'
  }, [])

  const select = useCallback((id: string | null) => {
    engine.current?.setSelected(id)
    setSelected(id)
  }, [])

  useEffect(() => {
    if (ready) {
      engine.current?.setViewState(view)
      engine.current?.setSelected(selected)
    }
  }, [ready, selected, view])

  const toggle = (flag: 'xray' | 'labels') => setView((current) => ({ ...current, [flag]: !current[flag] }))
  const toggleLayer = (layer: string) => setView((current) => ({ ...current, layers: toggleItem(current.layers, layer) }))
  const show = () => {
    if (selected) setView((current) => ({ ...current, hidden: toggleItem(current.hidden, selected) }))
  }
  const isolate = () => setView((current) => {
    if (!info || current.isolated) return { ...current, isolated: null }
    const hidden = new Set(current.hidden)
    hidden.delete(info.id)
    return { ...current, isolated: info.id, hidden, layers: new Set([...current.layers, info.layerId]) }
  })
  const reset = () => {
    setView(initialView(model))
    select(null)
    setQuery('')
    engine.current?.setExplosion(0, true)
    engine.current?.setCamera()
  }

  return (
    <main id="main" className="site-container explorer" onKeyDown={(event) => {
      if (event.key === 'Escape') {
        select(null)
        setView((current) => ({ ...current, isolated: null }))
      }
      if (!ready || event.target instanceof HTMLInputElement || event.metaKey || event.ctrlKey || event.altKey) return
      const shortcut = event.key.toLowerCase()
      if (shortcut === 'r') reset()
      if (shortcut === 'x') toggle('xray')
      if (shortcut === 'l') toggle('labels')
    }}>
      <div className="explorer-heading">
        <RouteLink href={`/universe/${model.category}/${model.id}/`} className="back-link"><ArrowLeft size={16} /> Object details</RouteLink>
        <h1>{model.title}</h1>
        <p className="eyebrow">EXPLORE</p>
        <label className="parts-search"><Search size={17} /><input type="search" value={query} onChange={(event) => setQuery(event.currentTarget.value)} placeholder="Search components" aria-label="Search components" /></label>
      </div>
      <div className="explorer-grid">
        <ComponentTree {...{ model, view, query, selected, select, toggleLayer }} />
        <section className="explorer-stage" aria-label="Model and controls">
          <Viewport {...{ model, engine, status, progress }} onStatus={setStatus} onProgress={setProgress} onSelect={select} onExplosion={showExplosion} />
          <ViewerToolbar {...{ engine, slider, output, ready, selected, view, show, isolate, toggle, reset }} />
        </section>
        <Inspection part={info} />
      </div>
    </main>
  )
}
