'use client'

import { useTranslation } from '@/components/layout/Locale'
import { useEffect, useState } from 'react'
import { progress, useProgress } from '@/hooks/useProgress'
import type { ModeProps } from './types'

function shuffle<T>(items: readonly T[]) {
  const options = [...items]
  for (let index = options.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1))
    const choice = options[index]
    options[index] = options[other]
    options[other] = choice
  }
  return options
}

export function ChallengeMode({ model, engine, ready }: ModeProps) {
  const t = useTranslation()
  const [deck, setDeck] = useState<typeof model.challenges>()
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState<string>()
  const [score, setScore] = useState(0)
  const { bestScore } = useProgress(model.id)
  const question = deck?.[index]
  const target = model.components.find(({ id }) => id === question?.targetComponentId)
  const total = model.challenges.length

  const start = () => {
    setDeck(model.challenges.map((item) => ({ ...item, options: shuffle(item.options) })))
    setIndex(0)
    setAnswer(undefined)
    setScore(0)
  }

  useEffect(() => {
    if (!ready) return
    engine.current?.setViewStateForMode()
    engine.current?.setSelected(question?.targetComponentId ?? null)
    engine.current?.setExplosion(question?.targetComponentId ? .9 : .42, true)
    engine.current?.frameMode('challenge')
  }, [engine, question, ready])

  const choose = (option: string) => {
    if (!question || answer) return
    setAnswer(option)
    if (option === question.correctOptionId) setScore((current) => current + 1)
  }
  const next = () => {
    if (index + 1 === total) progress.update(model.id, (current) => ({ ...current, bestScore: Math.max(current.bestScore, score) }))
    setIndex((current) => current + 1)
    setAnswer(undefined)
  }

  return (
    <section aria-label={t('Object challenge')}>
      <p className="eyebrow">{t('BEST SCORE {score} / {total}', { score: bestScore, total })}</p>
      <h2>{question ? t('Question {current} / {total}', { current: index + 1, total }) : t(deck ? 'Challenge complete' : 'Test your knowledge')}</h2>
      {!question ? <>
        <p>{deck ? t('You scored {score} out of {total}.', { score, total }) : t('Answer {total} questions about the object and its components.', { total })}</p>
        <button className="button primary mode-start" type="button" onClick={start}>{t(deck ? 'Retry challenge' : 'Start challenge')}</button>
      </> : <>
        <p>{t(target && !ready ? 'Which component performs this function?' : question.prompt)}</p>
        {target && <p className={ready ? 'sr-only' : 'mode-feedback'}>{t(target.function)}</p>}
        <div className="challenge-options" role="group" aria-label={t('Answer choices')}>
          {question.options.map((option) =>
            <button className="button" type="button" key={option.id} aria-pressed={answer === option.id} disabled={Boolean(answer)}
              onClick={() => choose(option.id)}>{t(option.label)}</button>)}
        </div>
        {answer && <>
          <p className="mode-feedback" role="status">{t(answer === question.correctOptionId ? 'Correct. ' : 'Incorrect. ')}{t(question.explanation)}</p>
          <button className="button primary mode-start" type="button" onClick={next}>{t(index + 1 === total ? 'See score' : 'Next question')}</button>
        </>}
      </>}
    </section>
  )
}
