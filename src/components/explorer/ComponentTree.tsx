'use client'

import { ChevronDown, Layers3 } from 'lucide-react'
import { useState } from 'react'
import type { ModelDefinition } from '@/data/schema'
import type { ViewState } from '@/engine/visibility/viewState'

type Props = {
  model: ModelDefinition
  view: ViewState
  query: string
  selected: string | null
  select: (id: string) => void
  toggleLayer: (id: string) => void
}

export function ComponentTree({ model, view, query, selected, select, toggleLayer }: Props) {
  const [open, setOpen] = useState(false)
  const [focused, setFocused] = useState<string>()
  const matches = model.components.filter((part) => part.name.toLowerCase().includes(query.trim().toLowerCase()))
  const tabStop = matches.find(({ id }) => id === focused)?.id ?? matches.find(({ id }) => id === selected)?.id ?? matches[0]?.id
  return (
    <section className="parts-panel viewer-panel" aria-labelledby="parts-heading" data-open={open}>
      <h2 id="parts-heading">Components</h2>
      <button type="button" className="button mobile-parts-toggle" aria-expanded={open}
        aria-controls="components-content" onClick={() => setOpen(!open)}>{open ? 'Close components' : 'Browse components'} <ChevronDown size={16} /></button>
      <div className="parts-content" id="components-content">
        <div className="layer-list" role="group" aria-label="Layers">
          <h3><Layers3 size={15} /> Layers</h3>
          {model.layers.toSorted((a, b) => a.order - b.order).map((layer) =>
            <button key={layer.id} type="button" aria-pressed={view.layers.has(layer.id)} onClick={() => toggleLayer(layer.id)}>{layer.name}</button>
          )}
        </div>
        {matches.length ? <ul className="part-list" role="tree" aria-label="Model components" onKeyDown={(event) => {
          if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return
          const nodes = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="treeitem"]'))
          const index = nodes.indexOf(document.activeElement as HTMLButtonElement)
          if (index < 0) return
          event.preventDefault()
          const next = event.key === 'Home' ? 0 : event.key === 'End' ? nodes.length - 1
            : Math.max(0, Math.min(nodes.length - 1, index + (event.key === 'ArrowDown' ? 1 : -1)))
          nodes[next]?.focus()
        }}>
          {matches.map((part) => {
            const hidden = !part.visible || !view.layers.has(part.layerId) || view.hidden.has(part.id) || (view.isolated && view.isolated !== part.id)
            return <li role="none" key={part.id}><button type="button" role="treeitem" aria-selected={selected === part.id}
              tabIndex={tabStop === part.id ? 0 : -1} onFocus={() => setFocused(part.id)} onClick={() => select(part.id)}>
              {part.name}{hidden && <span className="part-hidden"> Hidden</span>}
            </button></li>
          })}
        </ul> : <p>No components match your search.</p>}
      </div>
    </section>
  )
}
