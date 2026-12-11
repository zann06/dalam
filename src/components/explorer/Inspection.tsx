'use client'

import { useTranslation } from '@/components/layout/Locale'
import { useRef, useState, type ReactNode } from 'react'
import { GripHorizontal } from 'lucide-react'
import type { ModelComponent } from '@/data/schema'

const heights = ['collapsed', 'half', 'full'] as const

export function Inspection({ part, children }: { part?: ModelComponent; children?: ReactNode }) {
  const t = useTranslation()
  const [snap, setSnap] = useState<typeof heights[number]>('collapsed')
  const start = useRef(0)
  return (
    <section className="info-panel viewer-panel" aria-label={t('Inspection panel')} data-snap={snap}>
      <div className="sheet-controls" role="group" aria-label={t('Panel height')}>
        <div className="sheet-handle" aria-hidden="true" onPointerDown={(event) => {
          start.current = event.clientY
          event.currentTarget.setPointerCapture(event.pointerId)
        }} onPointerUp={(event) => {
          const delta = event.clientY - start.current
          if (Math.abs(delta) >= 25) {
            const next = Math.max(0, Math.min(2, heights.indexOf(snap) + (delta < 0 ? 1 : -1)))
            setSnap(heights[next])
          }
        }}><GripHorizontal size={19} /></div>
        {heights.map((height) => <button type="button" className="button" key={height} aria-pressed={snap === height}
          onClick={() => setSnap(height)}>{t(height === 'collapsed' ? 'Compact' : height === 'half' ? 'Half' : 'Full')}</button>)}
      </div>
      {children ?? <>
        <p className="eyebrow">{t('COMPONENT INSPECTION')}</p>
        <div aria-live="polite">
          <h2>{t(part?.name ?? 'Inspect a component')}</h2>
          <div className="sheet-detail">
            <p>{t(part?.description ?? 'Choose a part in the viewport or component list.')}</p>
            {part && <><h3>{t('Function')}</h3><p>{t(part.function)}</p></>}
          </div>
        </div>
      </>}
    </section>
  )
}
