import { describe, expect, it } from 'vitest'
import { models } from '@/data/models'
import { universes } from '@/data/universes'
import { contentId } from '@/data/content-id'
import { interfaceId } from './interface-id'
import { translate } from './i18n'

describe('atlas translations', () => {
  it('covers every published catalog title, summary, layer, part, lesson and challenge', () => {
    const dictionaries = { ...contentId, ...interfaceId }
    const messages = [
      ...Object.values(universes).flatMap((universe) => [universe.name, universe.description, universe.detail]),
      ...models.flatMap((model) => [
        model.title, model.summary,
        ...model.layers.map(({ name }) => name),
        ...model.components.flatMap((part) => [part.name, part.description, part.function]),
        ...model.learningSteps.flatMap((step) => [step.title, step.body]),
        ...model.challenges.flatMap((question) => [
          question.prompt, question.explanation, ...question.options.map(({ label }) => label),
        ]),
      ]),
    ]
    expect([...new Set(messages)].filter((message) => !Object.hasOwn(dictionaries, message))).toEqual([])
  })

  it('formats messages without changing the English source', () => {
    const key = 'Question {current} / {total}'
    expect(translate('id', key, { current: 2, total: 8 })).toBe('Pertanyaan 2 / 8')
    expect(translate('en', key, { current: 2, total: 8 })).toBe('Question 2 / 8')
  })
})
