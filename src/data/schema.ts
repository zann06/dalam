import { z } from 'zod'
import { categoryIds } from './universes'

const Id = z.string().regex(/^[a-z0-9][a-z0-9-]*$/)
const text = z.string().min(1)
const localAsset = z.string().refine((path) => /^\/(?![\/\\])/.test(path), 'Use a root-relative local asset path')
const coordinate = z.number().finite()
const Vec3 = z.tuple([coordinate, coordinate, coordinate])
const Quat = z.tuple([coordinate, coordinate, coordinate, coordinate])
  .refine((values) => Math.abs(Math.hypot(...values) - 1) < 0.001, 'Use a normalized quaternion')

export const ComponentSchema = z.object({
  id: Id,
  name: text,
  meshNames: z.array(z.string().regex(/^[a-z0-9]+\.[a-z0-9_]+$/)).min(1),
  description: text,
  function: text,
  layerId: Id,
  assembledPosition: Vec3,
  explodedPosition: Vec3,
  assembledRotation: Quat.optional(),
  explodedRotation: Quat.optional(),
  visible: z.boolean().default(true),
  selectable: z.boolean().default(true),
})
const LayerSchema = z.object({ id: Id, name: text, order: z.number().int() })
const LearningStepSchema = z.object({
  id: Id,
  title: text,
  body: text,
  componentIds: z.array(Id).min(1),
  explode: z.number().min(0).max(1).optional(),
  camera: z.object({ position: Vec3, target: Vec3 }).optional(),
})
const ChallengeSchema = z.object({
  id: Id,
  type: z.enum(['identify', 'multiple-choice']),
  prompt: text,
  targetComponentId: Id.optional(),
  options: z.array(z.object({ id: Id, label: text })).min(2),
  correctOptionId: Id,
  explanation: text,
})
const CreditSchema = z.object({
  source: text,
  author: text,
  license: text,
  licenseUrl: z.url().optional(),
  url: z.url().optional(),
  checkedOn: z.iso.date().optional(),
  attribution: text,
  modified: z.boolean(),
  status: z.enum(['final', 'prototype']),
})

export const ModelSchema = z.object({
  id: Id,
  title: text,
  summary: text,
  category: z.enum(categoryIds),
  assetUrl: localAsset.nullable(),
  thumbnail: localAsset,
  components: z.array(ComponentSchema).min(6).max(12),
  layers: z.array(LayerSchema).min(2).max(4),
  learningSteps: z.array(LearningStepSchema).min(1),
  challenges: z.array(ChallengeSchema).min(8),
  assetCredits: z.array(CreditSchema).min(1),
  assembly: z.object({ tolerance: z.number().positive(), order: z.array(Id).optional() }),
}).superRefine((model, ctx) => {
  const issue = (path: (string | number)[], message: string) =>
    ctx.addIssue({ code: 'custom', path, message: `${model.id}: ${message}` })

  const unique = (values: string[], attribute: string, path: (string | number)[] = [attribute]) => {
    if (new Set(values).size !== values.length) issue(path, `Duplicate ${attribute}`)
  }

  const components = model.components.map(({ id }) => id)
  const layers = model.layers.map(({ id }) => id)
  unique(components, 'components')
  unique(layers, 'layers')
  unique(model.components.flatMap(({ meshNames }) => meshNames), 'meshNames', ['components'])
  unique(model.learningSteps.map(({ id }) => id), 'learningSteps')
  unique(model.challenges.map(({ id }) => id), 'challenges')

  model.components.forEach((part, index) => {
    if (!layers.includes(part.layerId)) issue(['components', index, 'layerId'], `${part.id} refers to unknown layer ${part.layerId}`)
  })
  model.learningSteps.forEach((step, index) => {
    for (const id of step.componentIds) {
      if (!components.includes(id)) issue(['learningSteps', index, 'componentIds'], `${step.id} refers to unknown component ${id}`)
    }
  })
  model.challenges.forEach((question, index) => {
    const options = question.options.map(({ id }) => id)
    unique(options, 'options', ['challenges', index, 'options'])
    if (!options.includes(question.correctOptionId)) issue(['challenges', index, 'correctOptionId'], `${question.id} has no correct option`)
    if (question.type === 'identify' && (!question.targetComponentId || !components.includes(question.targetComponentId))) {
      issue(['challenges', index, 'targetComponentId'], `${question.id} refers to unknown component ${question.targetComponentId}`)
    }
  })
  for (const id of components) {
    if (!model.learningSteps.some((step) => step.componentIds.includes(id))) issue(['learningSteps'], `No step covers ${id}`)
  }
  if (model.assembly.order) {
    unique(model.assembly.order, 'order', ['assembly', 'order'])
    if (model.assembly.order.length !== components.length || model.assembly.order.some((id) => !components.includes(id))) {
      issue(['assembly', 'order'], 'Assembly order must list every component')
    }
  }
  for (const credit of model.assetCredits) {
    if (credit.status === 'final' && (!model.assetUrl || !credit.url || !credit.checkedOn)) {
      issue(['assetCredits'], 'Final GLB requires a source URL and license verification date')
    }
  }
  if (model.assetUrl && !model.assetCredits.some((credit) => credit.status === 'final')) {
    issue(['assetCredits'], 'GLB has no final asset credit')
  }
})

export type ModelDefinition = z.output<typeof ModelSchema>
export type ModelInput = z.input<typeof ModelSchema>
export type ModelComponent = z.output<typeof ComponentSchema>
export type Vector = z.output<typeof Vec3>
export type ChallengeInput = z.input<typeof ChallengeSchema>
export type StepInput = z.input<typeof LearningStepSchema>

export function defineModel(input: ModelInput): ModelDefinition {
  return ModelSchema.parse(input)
}
