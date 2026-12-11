'use client'

import { useEffect } from 'react'
import { progress, useProgress } from '@/hooks/useProgress'
import type { ModeProps } from './types'

export function LearnMode({ model, engine, ready }: ModeProps) {
  const { learnIndex } = useProgress(model.id)
  const index = Math.min(learnIndex, model.learningSteps.length - 1)
  const step = model.learningSteps[index]
  const go = (next: number) => progress.update(model.id, (current) => ({ ...current, learnIndex: next }))

  useEffect(() => {
    if (!ready) return
    engine.current?.setViewStateForMode()
    engine.current?.setSelected(step.componentIds[0])
    engine.current?.setExplosion(step.explode ?? .5, true)
    engine.current?.setCamera(step.camera?.position, step.camera?.target)
  }, [engine, ready, step])

  return (
    <section aria-label="Guided lesson">
      <p className="eyebrow">STEP {index + 1} / {model.learningSteps.length}</p>
      <div aria-live="polite"><h2>{step.title}</h2><p>{step.body}</p></div>
      <ul className="lesson-parts">
        {model.components.filter(({ id }) => step.componentIds.includes(id)).map((part) => <li key={part.id}>{part.name}</li>)}
      </ul>
      <div className="mode-actions">
        <button className="button" type="button" disabled={index === 0} onClick={() => go(index - 1)}>Previous</button>
        {index < model.learningSteps.length - 1
          ? <button className="button primary" type="button" onClick={() => go(index + 1)}>Next</button>
          : <button className="button" type="button" onClick={() => go(0)}>Restart lesson</button>}
      </div>
    </section>
  )
}
