'use client'

import { Minus, Plus, RotateCcw } from 'lucide-react'
import type { RefObject } from 'react'
import type { ViewerEngine } from '@/engine/viewer/ViewerEngine'
import type { ViewState } from '@/engine/visibility/viewState'

type Props = {
  engine: RefObject<ViewerEngine | null>
  slider: RefObject<HTMLInputElement | null>
  output: RefObject<HTMLOutputElement | null>
  ready: boolean
  selected: string | null
  view: ViewState
  show: () => void
  isolate: () => void
  toggle: (flag: 'xray' | 'labels') => void
  reset: () => void
}

export function ViewerToolbar({ engine, slider, output, ready, selected, view, show, isolate, toggle, reset }: Props) {
  const hidden = selected ? view.hidden.has(selected) : false
  return (
    <div className="viewer-toolbar" role="group" aria-label="Model controls">
      <div className="explosion-controls">
        <label htmlFor="explode">Explode</label>
        <input ref={slider} id="explode" type="range" min="0" max="100" defaultValue="0" disabled={!ready}
          onInput={(event) => engine.current?.setExplosion(Number(event.currentTarget.value) / 100)} />
        <output ref={output} htmlFor="explode" aria-live="off">0%</output>
      </div>
      <button type="button" className="button" disabled={!ready} onClick={() => engine.current?.setExplosion(1, true)}>Explode</button>
      <button type="button" className="button" disabled={!ready} onClick={() => engine.current?.setExplosion(0, true)}>Assemble</button>
      <button type="button" className="button" disabled={!ready || !selected} onClick={show}>{hidden ? 'Show selected' : 'Hide selected'}</button>
      <button type="button" className="button" disabled={!ready || (!selected && !view.isolated)} aria-pressed={Boolean(view.isolated)} onClick={isolate}>Isolate</button>
      <button type="button" className="button" disabled={!ready} aria-pressed={view.xray} onClick={() => toggle('xray')}>X-Ray</button>
      <button type="button" className="button" disabled={!ready} aria-pressed={view.labels} onClick={() => toggle('labels')}>Labels</button>
      <button type="button" className="button icon-button" aria-label="Zoom in" disabled={!ready} onClick={() => engine.current?.act('zoom-in')}><Plus size={17} /></button>
      <button type="button" className="button icon-button" aria-label="Zoom out" disabled={!ready} onClick={() => engine.current?.act('zoom-out')}><Minus size={17} /></button>
      <button type="button" className="button icon-button" aria-label="Reset camera" disabled={!ready} onClick={() => engine.current?.setCamera()}><RotateCcw size={17} /></button>
      <button type="button" className="button" disabled={!ready} onClick={reset}>Reset model</button>
    </div>
  )
}
