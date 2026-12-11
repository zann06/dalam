import { defineModel } from '../schema'
import { identify, lesson, part, prototypeCredit, question } from './authoring'

const p = part.bind(null, 'heart')
const cava = p('vena-cavae', 'Venae cavae', 'vessels', [-.85,.93,-.15], [-1.94,1.95,-.3], 'The superior and inferior vena cava are large veins leading to the right atrium.', 'Carry blood from the body back to the heart.')
const ra = p('right-atrium', 'Right atrium', 'chambers', [-.67,.48,.04], [-1.45,.74,.45], 'The upper chamber on the anatomical right.', 'Receives blood returning from the body.')
const tricuspid = p('tricuspid-valve', 'Tricuspid valve', 'valves', [-.54,.02,.09], [-1.83,-.19,.35], 'The three-leaflet valve between the right atrium and right ventricle.', 'Opens for ventricular filling and closes against backward flow.')
const rv = p('right-ventricle', 'Right ventricle', 'chambers', [-.35,-.49,.26], [-1.13,-1.48,.93], 'The lower chamber that feeds the pulmonary circuit.', 'Pumps blood toward the lungs.')
const pulmonary = p('pulmonary-valve', 'Pulmonary valve', 'valves', [-.08,.35,.47], [-.24,1.32,1.05], 'A semilunar valve at the right ventricular outlet.', 'Allows blood into the pulmonary trunk and limits return into the right ventricle.')
const trunk = p('pulmonary-trunk', 'Pulmonary trunk', 'vessels', [-.15,.94,.50], [-.69,2.23,.70], 'The vessel that divides into the right and left pulmonary arteries.', 'Carries blood away from the right ventricle toward both lungs.')
const veins = p('pulmonary-veins', 'Pulmonary veins', 'vessels', [.69,.61,-.57], [1.76,1.42,-1.30], 'Vessels that enter the left atrium from the lungs.', 'Return oxygen-rich blood to the heart.')
const la = p('left-atrium', 'Left atrium', 'chambers', [.55,.52,-.27], [1.49,.70,-.48], 'The upper chamber on the anatomical left.', 'Receives blood from the pulmonary veins.')
const mitral = p('mitral-valve', 'Mitral valve', 'valves', [.55,.02,-.08], [1.88,-.23,-.30], 'The two-leaflet valve between the left atrium and ventricle.', 'Allows left ventricular filling and closes as the ventricle contracts.')
const lv = p('left-ventricle', 'Left ventricle', 'chambers', [.42,-.57,.01], [1.31,-1.66,.03], 'The lower left chamber, with a thick muscular wall.', 'Pumps blood into the aorta for distribution throughout the body.')
const aortic = p('aortic-valve', 'Aortic valve', 'valves', [.25,.33,-.27], [.64,1.48,-.79], 'The semilunar valve at the left ventricular outlet.', 'Allows blood into the aorta and limits backward flow into the ventricle.')
const aorta = p('aorta', 'Aorta', 'vessels', [.26,.94,-.26], [.92,2.48,-.50], 'The main artery leaving the left ventricle.', 'Carries blood from the heart to the systemic circulation.')

export const heart = defineModel({
  id: 'heart', title: 'Human Heart', category: 'human', assetUrl: null,
  summary: 'Follow the chambers, valves, and vessels that send blood to the lungs and through the rest of the body.',
  thumbnail: '/images/heart.svg',
  layers: [
    { id: 'chambers', name: 'Chambers', order: 0 },
    { id: 'valves', name: 'Valves', order: 1 },
    { id: 'vessels', name: 'Great vessels', order: 2 },
  ],
  components: [cava, ra, tricuspid, rv, pulmonary, trunk, veins, la, mitral, lv, aortic, aorta],
  learningSteps: [
    lesson(cava, 'Return from the body', 'Blood travels to the right atrium through the superior and inferior vena cava.', .8),
    lesson(ra, 'Enter the right atrium', 'The right atrium collects incoming blood before it flows into the right ventricle.', .75),
    lesson(tricuspid, 'Pass the tricuspid valve', 'During filling, the open valve connects the right atrium and ventricle. It closes during ventricular contraction.', .86),
    lesson(rv, 'Pump toward the lungs', 'Contraction of the right ventricle pushes blood toward the pulmonary trunk.', .8),
    lesson(pulmonary, 'Cross the pulmonary valve', 'The valve opens toward the pulmonary trunk and closes as the pressure difference reverses.', .87),
    lesson(trunk, 'Branch into two arteries', 'The pulmonary trunk splits into vessels for the right and left lungs, where blood exchanges gases.', .92),
    lesson(veins, 'Return from the lungs', 'Pulmonary veins bring oxygen-rich blood into the left atrium.', .84),
    lesson(la, 'Enter the left atrium', 'The left atrium receives the returning blood and feeds the left ventricle.', .83),
    lesson(mitral, 'Pass the mitral valve', 'The mitral valve opens for filling and closes during ventricular contraction.', .85),
    lesson(lv, 'Pump to the body', 'The thick muscle of the left ventricle generates the pressure required by the systemic circulation.', .89),
    lesson(aortic, 'Cross the aortic valve', 'Blood leaves the left ventricle through the aortic valve. The closed valve limits reverse flow.', .9),
    lesson(aorta, 'Enter the systemic circuit', 'The aorta branches into arteries that carry blood to the tissues.', .93),
  ],
  challenges: [
    identify(ra, [la, lv, rv], 'The right atrium receives venous blood returning from the body.'),
    identify(mitral, [tricuspid, pulmonary, aortic], 'The mitral valve sits between the left atrium and left ventricle.'),
    identify(trunk, [aorta, veins, cava], 'The pulmonary trunk leads from the right ventricle toward the lungs.'),
    identify(lv, [ra, rv, la], 'The left ventricle has a thick wall and pumps into the aorta.'),
    question('to-lungs', 'Which chamber pumps toward the lungs?', 'Right ventricle', ['Right atrium', 'Left atrium', 'Left ventricle'], 'The right ventricle sends blood through the pulmonary valve and trunk.'),
    question('lung-return', 'Which vessels return oxygen-rich blood from the lungs?', 'Pulmonary veins', ['Venae cavae', 'Pulmonary arteries', 'Aorta'], 'Pulmonary veins empty into the left atrium.'),
    question('outlet', 'Which valve guards the outlet to the aorta?', 'Aortic valve', ['Pulmonary valve', 'Tricuspid valve', 'Mitral valve'], 'This semilunar valve sits between the left ventricle and aorta.'),
    question('backflow', 'What do the valves do as pressure reverses across them?', 'Close to limit backward flow', ['Move blood into the lungs directly', 'Generate the heartbeat', 'Supply oxygen to the heart muscle'], 'Valve leaflets respond to pressure differences and help keep flow in one direction.'),
  ],
  assetCredits: [prototypeCredit],
  assembly: { tolerance: .10 },
})
