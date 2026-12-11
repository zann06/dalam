import { defineModel } from '../schema'
import { identify, lesson, part, prototypeCredit, question } from './authoring'

const watchPart = part.bind(null, 'watch')
const back = watchPart('case-back', 'Case back', 'case', [0,-0.44,0], [0,-2.42,0], 'The rear plate of the case.', 'Closes the rear opening and protects the movement.')
const caseRing = watchPart('case-ring', 'Case and bezel', 'case', [0,-0.04,0], [0,-1.63,0], 'The ring-shaped housing and rim around the face.', 'Supports the crystal and encloses the movement.')
const crown = watchPart('crown', 'Crown and stem', 'case', [1.32,-0.04,0], [2.05,-1.09,0], 'The side knob and shaft through the case.', 'Lets the wearer wind the spring or set the hands.')
const barrel = watchPart('barrel', 'Mainspring and barrel', 'power', [-0.49,-0.23,0.27], [-0.67,-0.9,0.47], 'A coiled metal spring contained in a toothed drum.', 'Stores energy when wound and releases it into the gear train.')
const gear = watchPart('gear-train', 'Gear train', 'power', [0.15,-0.21,-0.3], [0.34,-0.22,-0.32], 'A series of wheels and smaller pinions.', 'Transmits rotation and sets relative speeds through the movement.')
const escapement = watchPart('escapement', 'Escape wheel and pallet fork', 'regulation', [0.57,-0.12,0.42], [0.94,0.47,0.62], 'An escape wheel paired with a pivoted lever.', 'Locks and releases the train in steps while delivering impulses to the balance.')
const balance = watchPart('balance', 'Balance wheel and hairspring', 'regulation', [-0.45,-0.06,-0.52], [-0.66,1.01,-0.7], 'An oscillating wheel linked to a thin spiral spring.', 'Sets the rate of the watch through repeated oscillations.')
const dial = watchPart('dial', 'Dial', 'display', [0,0.18,0], [0,1.56,0], 'The marked face behind the hands.', 'Provides fixed references for reading the hands.')
const hands = watchPart('hands', 'Hands', 'display', [0,0.27,0], [0,2.05,0], 'Pointers mounted at the center of the dial.', 'Move over the dial at different rates to display time.')
const crystal = watchPart('crystal', 'Crystal', 'display', [0,0.43,0], [0,2.62,0], 'The transparent cover above the hands.', 'Protects the dial and hands while keeping them visible.')

export const watch = defineModel({
  id: 'watch', title: 'Mechanical Watch', category: 'engineering', assetUrl: null,
  summary: 'A wound spring, a train of gears, and an oscillating balance turn stored energy into measured time.',
  thumbnail: '/images/watch-cutaway.webp',
  components: [back, caseRing, crown, barrel, gear, escapement, balance, dial, hands, crystal],
  layers: [
    { id: 'case', name: 'Case', order: 0 },
    { id: 'power', name: 'Power & train', order: 1 },
    { id: 'regulation', name: 'Regulation', order: 2 },
    { id: 'display', name: 'Display', order: 3 },
  ],
  learningSteps: [
    lesson(crown, 'Wind the watch', 'Turning the crown in winding position transfers motion through the stem to the winding mechanism.', 0.75, [5,3.1,4.5]),
    lesson(barrel, 'Store energy in the spring', 'The mainspring coils tighter as you wind. As it relaxes, it drives the barrel and supplies the movement with energy.', 0.85, [3.4,4.7,5]),
    lesson(gear, 'Transfer rotation', 'Each pair of wheels and pinions changes the rate of rotation. Power travels through the train toward the escapement.', 0.85),
    lesson(escapement, 'Release the train in steps', 'The pallet fork alternately holds and releases the escape wheel. The train advances a small amount on each release.', 0.9, [4.5,4,4.3]),
    lesson(balance, 'Regulate the beat', 'The balance wheel and hairspring oscillate. The escapement gives the oscillator small impulses to replace lost energy.', 0.9),
    lesson(hands, 'Turn motion into a reading', 'The mechanism drives pointers at different rates. Read each one against a common reference on the dial.', 0.72),
    lesson(dial, 'Read against the dial', 'The hour and minute marks provide reference points even while the hands keep moving.', 0.65),
    lesson(crystal, 'Protect the display', 'The transparent crystal covers the dial and the moving hands.', 0.85, [3,5.5,4.8]),
    lesson(caseRing, 'House the movement', 'The case supports and protects the movement and holds the front cover around the display.', 0.55),
    lesson(back, 'Close the case', 'The back closes the housing behind the movement. Its removal exposes the movement in many watch designs.', 0.8, [4,1.5,5.5]),
  ],
  challenges: [
    identify(barrel, [gear, caseRing, balance], 'The mainspring stores mechanical energy inside a toothed barrel.'),
    identify(escapement, [crown, hands, gear], 'The escape wheel and pallet fork let the train advance in discrete steps.'),
    identify(balance, [barrel, dial, escapement], 'The wheel and hairspring oscillate and regulate the movement.'),
    identify(crystal, [dial, back, caseRing], 'The crystal is the transparent cover above the hands.'),
    question('power-source', 'What supplies energy after the watch is wound?', 'The mainspring unwinds', ['The balance speeds up', 'The crown stores a charge', 'The gear teeth contract'], 'Winding stores energy in the spring. Relaxing the spring delivers torque through the barrel.'),
    question('fork', 'Which part alternately locks and releases the escape wheel?', 'Pallet fork', ['Minute hand', 'Crown stem', 'Case back'], 'The pallets on the fork engage the escape wheel teeth in turn.'),
    question('rates', 'Why do the hands move at different rates?', 'Gears transmit rotation at different ratios', ['Each hand has a separate spring barrel', 'The dial rotates beneath the hands', 'The hands have different lengths'], 'Different gear ratios allow several time intervals to appear on the same face.'),
    question('oscillator', 'Which pair forms the rate-setting oscillator?', 'Balance wheel and hairspring', ['Case and crystal', 'Dial and hands', 'Stem and barrel'], 'The hairspring draws the rotating balance back toward its neutral position on each oscillation.'),
  ],
  assetCredits: [prototypeCredit],
  assembly: { tolerance: 0.09 },
})
