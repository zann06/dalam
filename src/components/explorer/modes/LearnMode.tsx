'use client'

import { useTranslation } from '@/components/layout/Locale'
import { useEffect } from 'react'
import { progress, useProgress } from '@/hooks/useProgress'
import type { ModeProps } from './types'

const circulation = [
  [0, 'Body → right atrium'],
  [3, 'Right ventricle → lungs'],
  [6, 'Lungs → left atrium'],
  [9, 'Left ventricle → body'],
] as const

export function LearnMode({ model, engine, ready }: ModeProps) {
  const t = useTranslation()
  const { learnIndex } = useProgress(model.id)
  const index = Math.min(learnIndex, model.learningSteps.length - 1)
  const step = model.learningSteps[index]
  const go = (next: number) => progress.update(model.id, (current) => ({ ...current, learnIndex: next }))

  useEffect(() => {
    if (!ready) return
    engine.current?.setViewStateForMode()
    engine.current?.setSelected(step.componentIds[0])
    engine.current?.setExplosion(step.explode ?? .5, true)
    if (model.id === 'heart') engine.current?.frameMode('interior')
    else engine.current?.setCamera(step.camera?.position, step.camera?.target)
  }, [engine, model.id, ready, step])

  return (
    <section aria-label={t('Guided lesson')}>
      <p className="eyebrow">{t('STEP {current} / {total}', { current: index + 1, total: model.learningSteps.length })}</p>
      <div aria-live="polite"><h2>{t(step.title)}</h2><p>{t(step.body)}</p></div>
      <ul className="lesson-parts">
        {model.components.filter(({ id }) => step.componentIds.includes(id)).map((part) => <li key={part.id}>{t(part.name)}</li>)}
      </ul>
      <div className="mode-actions">
        <button className="button" type="button" disabled={index === 0} onClick={() => go(index - 1)}>{t('Previous')}</button>
        {index < model.learningSteps.length - 1
          ? <button className="button primary" type="button" onClick={() => go(index + 1)}>{t('Next')}</button>
          : <button className="button" type="button" onClick={() => go(0)}>{t('Restart lesson')}</button>}
      </div>
      {model.id === 'heart' && <details className="flow-guide">
        <summary>{t('Follow the blood flow')}</summary>
        <ol aria-label={t('Jump to a stage')}>
          {circulation.map(([start, label], position) => {
            const end = circulation[position + 1]?.[0] ?? model.learningSteps.length
            return <li key={start}><button type="button" onClick={() => go(start)}
              aria-current={index >= start && index < end ? 'step' : undefined}>{t(label)}</button></li>
          })}
        </ol>
      </details>}
    </section>
  )
}
