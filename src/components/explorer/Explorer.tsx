'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, Minus, Plus, RotateCcw, Search } from 'lucide-react'
import type { ModelDefinition } from '@/data/schema'
import type { ViewerEngine } from '@/engine/viewer/ViewerEngine'
import { RouteLink } from '@/components/layout/RouteMotion'
import { Viewport } from './Viewport'
import type { ViewerStatus } from './ViewerSurface'

export function Explorer({ model }: { model: ModelDefinition }) {
  const engine = useRef<ViewerEngine>(null)
  const slider = useRef<HTMLInputElement>(null)
  const output = useRef<HTMLOutputElement>(null)
  const [status, setStatus] = useState<ViewerStatus>('loading')
  const [progress, setProgress] = useState<number | null>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const info = model.components.find((part) => part.id === selected)
  const matches = model.components.filter((part) => part.name.toLowerCase().includes(query.trim().toLowerCase()))
  const ready = status === 'ready'

  const showExplosion = useCallback((amount: number) => {
    const value = String(Math.round(amount * 100))
    if (slider.current) slider.current.value = value
    if (output.current) output.current.value = value + '%'
  }, [])

  const select = useCallback((id: string | null) => {
    engine.current?.setSelected(id)
    setSelected(id)
  }, [])

  useEffect(() => {
    if (ready) engine.current?.setSelected(selected)
  }, [ready, selected])

  return (
    <main id="main" className="site-container explorer" onKeyDown={(event) => {
      if (event.key === 'Escape') select(null)
    }}>
      <div className="explorer-heading">
        <RouteLink href={`/universe/${model.category}/${model.id}/`} className="back-link"><ArrowLeft size={16} /> Object details</RouteLink>
        <h1>{model.title}</h1>
        <p className="eyebrow">EXPLORE</p>
      </div>
      <div className="explorer-grid">
        <section className="parts-panel viewer-panel" aria-labelledby="parts-heading">
          <h2 id="parts-heading">Components</h2>
          <label className="parts-search"><Search size={17} /><input type="search" value={query} onChange={(event) => setQuery(event.currentTarget.value)} placeholder="Search components" aria-label="Search components" /></label>
          {matches.length > 0 ? <ul className="part-list">
            {matches.map((part) => <li key={part.id}><button type="button" aria-pressed={selected === part.id} onClick={() => select(part.id)}>{part.name}</button></li>)}
          </ul> : <p>No components match your search.</p>}
        </section>
        <section className="explorer-stage" aria-label="Model and controls">
          <Viewport {...{ model, engine, status, progress }} onStatus={setStatus} onProgress={setProgress} onSelect={select} onExplosion={showExplosion} />
          <div className="viewer-toolbar" role="group" aria-label="Model controls">
            <label htmlFor="explode">Explode</label>
            <input ref={slider} id="explode" type="range" min="0" max="100" defaultValue="0" disabled={!ready}
              onInput={(event) => engine.current?.setExplosion(Number(event.currentTarget.value) / 100)} />
            <output ref={output} htmlFor="explode">0%</output>
            <button type="button" className="button" disabled={!ready} onClick={() => engine.current?.setExplosion(1, true)}>Explode</button>
            <button type="button" className="button" disabled={!ready} onClick={() => engine.current?.setExplosion(0, true)}>Assemble</button>
            <button type="button" className="button icon-button" aria-label="Zoom in" disabled={!ready} onClick={() => engine.current?.act('zoom-in')}><Plus size={17} /></button>
            <button type="button" className="button icon-button" aria-label="Zoom out" disabled={!ready} onClick={() => engine.current?.act('zoom-out')}><Minus size={17} /></button>
            <button type="button" className="button icon-button" aria-label="Reset camera" disabled={!ready} onClick={() => engine.current?.setCamera()}><RotateCcw size={17} /></button>
          </div>
        </section>
        <section className="info-panel viewer-panel" aria-labelledby="inspection-heading">
          <p className="eyebrow">COMPONENT INSPECTION</p>
          <div aria-live="polite">
            <h2 id="inspection-heading">{info?.name ?? 'Inspect a component'}</h2>
            <p>{info?.description ?? 'Choose a part in the viewport or component list.'}</p>
            {info && <><h3>Function</h3><p>{info.function}</p></>}
          </div>
        </section>
      </div>
    </main>
  )
}
