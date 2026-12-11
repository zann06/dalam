import { defineModel } from '../schema'
import { identify, lesson, part, question } from './authoring'

const p = part.bind(null, 'heart')
const ra = p('right-atrium', 'Right atrium', 'chambers', [-.78,.13,.05], [-1.84,.65,.37], 'The upper chamber on the anatomical right.', 'Receives blood from the body through the superior and inferior vena cava.')
const tricuspid = p('tricuspid-valve', 'Tricuspid valve', 'valves', [-.51,-.31,.29], [-1.36,-.05,1.35], 'The three-leaflet valve between the right atrium and right ventricle.', 'Opens for ventricular filling and closes against backward flow.')
const rv = p('right-ventricle', 'Right ventricle', 'chambers', [.04,-.08,.47], [-1.34,-1.17,.97], 'The lower chamber that feeds the pulmonary circuit.', 'Pumps blood toward the lungs.')
const pulmonary = p('pulmonary-valve', 'Pulmonary valve', 'valves', [-.06,.80,.11], [-.77,1.88,1.13], 'A semilunar valve at the right ventricular outlet.', 'Allows blood into the pulmonary trunk and limits return into the right ventricle.')
const la = p('left-atrium', 'Left atrium', 'chambers', [-.26,.46,-.71], [.25,1.47,-1.38], 'The upper chamber on the anatomical left.', 'Receives oxygen-rich blood from the pulmonary veins.')
const mitral = p('mitral-valve', 'Mitral valve', 'valves', [.10,.07,-.49], [1.47,.5,1.02], 'The two-leaflet valve between the left atrium and ventricle.', 'Allows left ventricular filling and closes as the ventricle contracts.')
const lv = p('left-ventricle', 'Left ventricle', 'chambers', [.51,-.26,.23], [1.62,-1.22,.67], 'The lower left chamber, with a thick muscular wall.', 'Pumps blood into the aorta for distribution throughout the body.')
const aortic = p('aortic-valve', 'Aortic valve', 'valves', [-.28,.56,-.04], [.61,1.99,-.70], 'The semilunar valve at the left ventricular outlet.', 'Allows blood into the aorta and limits backward flow into the ventricle.')
const septum = p('septum', 'Interventricular septum', 'internal', [.40,-.19,.39], [.11,-.78,-1.21], 'The muscular wall between the ventricles.', 'Separates the two ventricular chambers and contributes to contraction.')
const papillary = p('papillary-muscles', 'Papillary muscles', 'internal', [.46,-.42,.46], [.23,-1.64,1.38], 'Muscle projections in the ventricles attached to the cords of the atrioventricular valves.', 'Tension the cords during contraction to help prevent the mitral and tricuspid valves from flipping back.')

export const heart = defineModel({
  id: 'heart', title: 'Human Heart', category: 'human', assetUrl: '/models/heart.glb',
  summary: 'Explore a specimen-derived heart and trace how its chambers and valves send blood to the lungs and the rest of the body.',
  thumbnail: '/images/heart-model.webp',
  layers: [
    { id: 'chambers', name: 'Chambers', order: 0 },
    { id: 'valves', name: 'Valves', order: 1 },
    { id: 'internal', name: 'Internal structures', order: 2 },
  ],
  components: [ra, tricuspid, rv, pulmonary, la, mitral, lv, aortic, septum, papillary],
  learningSteps: [
    lesson(ra, 'Return from the body', 'The superior and inferior vena cava bring oxygen-poor blood into the right atrium. Follow the highlighted receiving chamber.', .35),
    lesson(ra, 'Enter the right atrium', 'The right atrium collects incoming blood before it flows into the right ventricle.', .48),
    lesson(tricuspid, 'Pass the tricuspid valve', 'During filling, the open valve connects the right atrium and ventricle. It closes during ventricular contraction.', .79),
    lesson(rv, 'Pump toward the lungs', 'Contraction of the right ventricle pushes blood toward the pulmonary trunk.', .60),
    lesson(pulmonary, 'Cross the pulmonary valve', 'The valve opens toward the pulmonary trunk and closes as the pressure difference reverses.', .82),
    lesson(septum, 'Keep the two circuits separate', 'The interventricular septum divides the two ventricles. The right ventricle feeds the pulmonary circuit, where blood exchanges gases in the lungs.', .79),
    lesson(la, 'Return from the lungs', 'Pulmonary veins bring oxygen-rich blood into the left atrium. Follow the highlighted receiving chamber.', .52),
    lesson(la, 'Enter the left atrium', 'The left atrium receives the returning blood and feeds the left ventricle.', .49),
    lesson(mitral, 'Pass the mitral valve', 'The mitral valve opens for filling and closes during ventricular contraction.', .83),
    lesson(lv, 'Pump to the body', 'The thick muscle of the left ventricle generates the pressure required by the systemic circulation.', .58),
    lesson(aortic, 'Cross the aortic valve', 'Blood leaves the left ventricle through the aortic valve. The closed valve limits reverse flow.', .81),
    lesson(papillary, 'See how the cords stay taut', 'As the ventricles contract, papillary muscles pull on the valve cords. This helps keep the mitral and tricuspid leaflets from folding back into the atria.', .88),
  ].map((step, index) => ({ ...step, id: `circulation-${index + 1}` })),
  challenges: [
    identify(ra, [la, lv, rv], 'The right atrium receives venous blood returning from the body.'),
    identify(mitral, [tricuspid, pulmonary, aortic], 'The mitral valve sits between the left atrium and left ventricle.'),
    identify(septum, [lv, rv, papillary], 'The interventricular septum is the wall separating the two ventricles.'),
    identify(lv, [ra, rv, la], 'The left ventricle has a thick wall and pumps into the aorta.'),
    question('to-lungs', 'Which chamber pumps toward the lungs?', 'Right ventricle', ['Right atrium', 'Left atrium', 'Left ventricle'], 'The right ventricle sends blood through the pulmonary valve and trunk.'),
    question('lung-return', 'Which vessels return oxygen-rich blood from the lungs?', 'Pulmonary veins', ['Venae cavae', 'Pulmonary arteries', 'Aorta'], 'Pulmonary veins empty into the left atrium.'),
    question('outlet', 'Which valve guards the outlet to the aorta?', 'Aortic valve', ['Pulmonary valve', 'Tricuspid valve', 'Mitral valve'], 'This semilunar valve sits between the left ventricle and aorta.'),
    question('backflow', 'What do the valves do as pressure reverses across them?', 'Close to limit backward flow', ['Move blood into the lungs directly', 'Generate the heartbeat', 'Supply oxygen to the heart muscle'], 'Valve leaflets respond to pressure differences and help keep flow in one direction.'),
  ],
  assetCredits: [{
    source: 'HuBMAP CCF 3D Reference Object Library and NIH 3D (3DPX-021000)',
    author: 'Kristen Browne and the HuBMAP CCF team, using National Library of Medicine Visible Human data',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    url: 'https://3d.nih.gov/entries/3DPX-021000',
    checkedOn: '2026-12-11',
    attribution: 'Heart, Male v1.2 by Kristen Browne and the HuBMAP CCF team, using NLM Visible Human data. Centered, uniformly scaled, renamed, and color-packed for DALAM.',
    modified: true,
    status: 'final',
  }],
  assembly: { tolerance: .10 },
})
