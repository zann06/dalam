'use client'

import { useTranslation } from '@/components/layout/Locale'
import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Vector } from '@/data/schema'
import { validatePlacement, type PlacementResult } from '@/engine/assembly/validatePlacement'
import { progress, useProgress } from '@/hooks/useProgress'
import type { ModeProps } from './types'

const feedback: Record<PlacementResult, string> = {
  placed: 'Correct. The component snapped into place.',
  outside: 'The component is outside its target. Try moving it onto the outlined position.',
  order: 'This component goes in later. Use Hint to find the next part.',
  'already-placed': 'This component is already in place.',
  unknown: 'This component is unavailable.',
}

export function AssemblyMode({ model, engine, ready }: ModeProps) {
  const t = useTranslation()
  const { placedIds } = useProgress(model.id)
  const placed = useMemo(() => new Set(placedIds.filter((id) => model.components.some((part) => part.id === id))), [model, placedIds])
  const [selected, setSelected] = useState<string>()
  const [result, setResult] = useState<PlacementResult>()
  const [hint, setHint] = useState(false)
  const part = model.components.find(({ id }) => id === selected)
  const next = model.components.find(({ id }) => id === model.assembly.order?.find((target) => !placed.has(target)))
  const done = placed.size === model.components.length

  const attempt = useCallback((id: string, position: Vector) => {
    const answer = validatePlacement(model, placed, id, position)
    setResult(answer)
    if (answer === 'placed') {
      progress.update(model.id, (current) => ({ ...current, placedIds: [...new Set([...current.placedIds, id])] }))
      setSelected(undefined)
      setHint(false)
    }
  }, [model, placed])

  useEffect(() => {
    const viewer = engine.current
    if (!viewer || !ready) return
    viewer.setViewStateForMode()
    viewer.frameMode('assembly')
    viewer.setExplosion(1, true)
    return () => { viewer.clearAssembly() }
  }, [engine, ready])

  useEffect(() => {
    if (ready) engine.current?.configureAssembly(placed, part?.id, attempt)
  }, [attempt, engine, part, placed, ready])

  const reset = () => {
    progress.update(model.id, (current) => ({ ...current, placedIds: [] }))
    setSelected(undefined)
    setResult(undefined)
    setHint(false)
  }

  return (
    <section aria-label={t('Assembly exercise')}>
      <p className="eyebrow">{t('{count} / {total} PLACED', { count: placed.size, total: model.components.length })}</p>
      <h2>{t('Build the object')}</h2>
      {!ready ? <p>{t('Assembly is available when the 3D viewport is ready.')}</p> : <>
        <p>{t(done ? 'Assembly complete.' : 'Choose a part, then drag or tap it onto the copper outline. Place at target is the keyboard alternative.')}</p>
        {!done && <div className="assembly-tray" role="group" aria-label={t('Component tray')}>
          {model.components.filter(({ id }) => !placed.has(id)).map(({ id, name }) =>
            <button className="button" type="button" key={id} aria-pressed={id === selected}
              onClick={() => { setSelected(id === selected ? undefined : id); setResult(undefined); setHint(false) }}>{t(name)}</button>)}
        </div>}
        <div className="mode-actions">
          {part && <button className="button primary" type="button" onClick={() => attempt(part.id, part.assembledPosition)}>{t('Place at target')}</button>}
          {!done && <button className="button" type="button" onClick={() => setHint(!hint)} aria-pressed={hint}>{t('Hint')}</button>}
          {result && result !== 'placed' && <button className="button" type="button" onClick={() => setResult(undefined)}>{t('Retry placement')}</button>}
          <button className="button" type="button" onClick={reset}>{t('Reset assembly')}</button>
        </div>
        {hint && <p role="status">{next ? t('Place {part} next.', { part: t(next.name) }) : part ? t('Match {part} to the copper target in the center stack.', { part: t(part.name) }) : t('Select a part to show its target.')}</p>}
        {result && <p className="mode-feedback" role="status">{t(feedback[result])}</p>}
      </>}
    </section>
  )
}
