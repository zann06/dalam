import type { ChallengeInput, ModelInput, StepInput, Vector } from '../schema'

type PartInput = ModelInput['components'][number]

export function part(model: string, id: string, name: string, layerId: string,
  assembledPosition: Vector, explodedPosition: Vector, description: string, purpose: string): PartInput {
  return { id, name, meshNames: [`${model}.${id.replaceAll('-', '_')}`], layerId, assembledPosition, explodedPosition, description, function: purpose }
}

export function lesson(part: PartInput, title: string, body: string, explode: number, position?: Vector): StepInput {
  return { id: part.id, title, body, componentIds: [part.id], explode, camera: position && { position, target: part.assembledPosition } }
}

export function identify(target: PartInput, alternatives: [PartInput, PartInput, PartInput], explanation: string): ChallengeInput {
  return {
    id: `identify-${target.id}`, type: 'identify', prompt: 'Which component is highlighted?',
    targetComponentId: target.id, options: [target, ...alternatives].map(({ id, name }) => ({ id, label: name })),
    correctOptionId: target.id, explanation,
  }
}

export function question(id: string, prompt: string, correct: string, alternatives: [string, string, string], explanation: string): ChallengeInput {
  return {
    id, type: 'multiple-choice', prompt,
    options: [correct, ...alternatives].map((label, index) => ({ id: `${id}-${index + 1}`, label })),
    correctOptionId: `${id}-1`, explanation,
  }
}

export const prototypeCredit = {
  source: 'Generated procedural geometry',
  author: 'DALAM',
  license: 'No third-party model asset',
  attribution: 'Original DALAM educational prototype',
  modified: false,
  status: 'prototype',
} as const
