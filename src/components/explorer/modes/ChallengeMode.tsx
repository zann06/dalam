'use client'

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
    <section aria-label="Object challenge">
      <p className="eyebrow">BEST SCORE {bestScore} / {total}</p>
      <h2>{question ? `Question ${index + 1} / ${total}` : deck ? 'Challenge complete' : 'Test your knowledge'}</h2>
      {!question ? <>
        <p>{deck ? `You scored ${score} out of ${total}.` : `Answer ${total} questions about the object and its components.`}</p>
        <button className="button primary mode-start" type="button" onClick={start}>{deck ? 'Retry challenge' : 'Start challenge'}</button>
      </> : <>
        <p>{target && !ready ? 'Which component performs this function?' : question.prompt}</p>
        {target && <p className={ready ? 'sr-only' : 'mode-feedback'}>{target.function}</p>}
        <div className="challenge-options" role="group" aria-label="Answer choices">
          {question.options.map((option) =>
            <button className="button" type="button" key={option.id} aria-pressed={answer === option.id} disabled={Boolean(answer)}
              onClick={() => choose(option.id)}>{option.label}</button>)}
        </div>
        {answer && <>
          <p className="mode-feedback" role="status">{answer === question.correctOptionId ? 'Correct. ' : 'Incorrect. '}{question.explanation}</p>
          <button className="button primary mode-start" type="button" onClick={next}>{index + 1 === total ? 'See score' : 'Next question'}</button>
        </>}
      </>}
    </section>
  )
}
