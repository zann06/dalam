import { defineModel } from '../schema'
import { identify, lesson, part, prototypeCredit, question } from './authoring'

const p = part.bind(null, 'flower')
const stem = p('peduncle', 'Peduncle', 'support', [0,-1.01,0], [0,-2.50,0], 'The stalk supporting this single flower.', 'Supports the flower and connects it to the rest of the plant.')
const base = p('receptacle', 'Receptacle', 'support', [0,-.16,0], [0,-1.37,0], 'The broadened tip of the stalk where floral parts attach.', 'Provides a common base for the floral organs.')
const sepals = p('sepals', 'Sepals', 'outer', [0,-.07,0], [0,-.82,0], 'The outer whorl of leaflike structures around the flower.', 'Typically protects the developing flower bud.')
const petals = p('petals', 'Petals', 'outer', [0,.24,0], [0,.04,0], 'The broad inner whorl surrounding the reproductive organs.', 'Can help attract pollinators through shape, color, or scent.')
const ovary = p('ovary', 'Ovary', 'pistil', [0,.09,0], [-.82,.53,.30], 'The enlarged base of the pistil that contains ovules.', 'Encloses the ovules and can develop into fruit after fertilization.')
const style = p('style', 'Style', 'pistil', [0,.55,0], [-.59,1.16,.16], 'The stalk connecting the stigma and ovary in this flower.', 'Provides the route along which pollen tubes can grow toward the ovary.')
const stigma = p('stigma', 'Stigma', 'pistil', [0,.94,0], [-.40,2.27,.32], 'The terminal surface of the pistil.', 'Receives pollen during pollination.')
const filaments = p('filaments', 'Filaments', 'stamens', [0,.40,0], [.80,.79,.29], 'Thin stalks, each supporting an anther.', 'Hold the anthers where pollen can be transferred.')
const anthers = p('anthers', 'Anthers', 'stamens', [0,.78,0], [.80,1.77,.29], 'The pollen-bearing ends of the stamens.', 'Produce and release pollen.')

export const flower = defineModel({
  id: 'flower', title: 'Flower', category: 'nature', assetUrl: null,
  summary: 'Separate the whorls of a generalized flowering plant and trace the structures involved in pollination.',
  thumbnail: '/images/flower.svg',
  layers: [
    { id: 'support', name: 'Support', order: 0 },
    { id: 'outer', name: 'Sepals & petals', order: 1 },
    { id: 'stamens', name: 'Stamens', order: 2 },
    { id: 'pistil', name: 'Pistil', order: 3 },
  ],
  components: [stem, base, sepals, petals, ovary, style, stigma, filaments, anthers],
  learningSteps: [
    lesson(stem, 'Support the flower', 'The peduncle joins the flower to the plant and holds the flower in position.', .79),
    lesson(base, 'Find the common base', 'The receptacle is the attachment region for the other floral parts.', .85),
    lesson(sepals, 'Protect the bud', 'Before opening, the sepals often enclose and protect the developing flower.', .9),
    lesson(petals, 'Open the corolla', 'The petals together form the corolla. In many species they help draw pollinators toward the center.', .7),
    lesson(filaments, 'Raise the anthers', 'Each filament is part of a stamen. It positions its anther beyond the central support.', .83),
    lesson(anthers, 'Release pollen', 'Pollen is produced in the anthers and released when they mature.', .9),
    lesson(stigma, 'Receive pollen', 'The stigma is the surface where pollen lands during pollination.', .88),
    lesson(style, 'Follow the path to the ovary', 'A compatible pollen grain can germinate and grow a tube through the style.', .92),
    lesson(ovary, 'Locate the ovules', 'The ovary contains the ovules. After fertilization, an ovule can develop into a seed.', .85),
  ],
  challenges: [
    identify(stem, [base, filaments, style], 'The peduncle supports the whole flower.'),
    identify(anthers, [stigma, filaments, sepals], 'The anthers are the pollen-bearing tips of the stamens.'),
    identify(stigma, [ovary, anthers, base], 'The stigma sits at the top of the pistil and receives pollen.'),
    identify(ovary, [petals, anthers, base], 'The ovary sits at the base of the pistil and contains the ovules.'),
    question('bud-cover', 'Which structures usually enclose a developing flower bud?', 'Sepals', ['Anthers', 'Filaments', 'Ovary'], 'The outer whorl of sepals can protect the developing inner organs.'),
    question('pollen-path', 'Where can a pollen tube grow after germinating on a compatible stigma?', 'Through the style toward the ovary', ['Along the peduncle toward the roots', 'Across a petal into an anther', 'From the ovary toward a sepal'], 'The style connects the receptive surface to the ovary.'),
    question('stamen', 'Which pair makes up a typical stamen?', 'Anther and filament', ['Stigma and style', 'Petal and sepal', 'Ovary and receptacle'], 'The filament supports the anther, which produces pollen.'),
    question('attachment', 'Where do the floral organs attach in this generalized flower?', 'Receptacle', ['Stigma', 'Anther', 'Style'], 'The receptacle is the broadened base at the tip of the floral stalk.'),
  ],
  assetCredits: [prototypeCredit],
  assembly: { tolerance: .09 },
})
