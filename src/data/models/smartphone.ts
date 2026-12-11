import { defineModel } from '../schema'
import { identify, lesson, part, prototypeCredit, question } from './authoring'

const p = part.bind(null, 'smartphone')
const glass = p('cover-glass', 'Cover glass', 'display', [0,.27,0], [0,2.1,0], 'The clear front surface bonded to the display assembly.', 'Protects the panel while letting light pass through.')
const screen = p('display', 'Display panel', 'display', [0,.16,0], [0,1.55,0], 'The thin pixel panel beneath the front glass.', 'Turns image signals into the visible interface.')
const enclosure = p('frame', 'Frame and back', 'case', [0,-.17,0], [0,-1.88,0], 'A rigid enclosure around the device and beneath the modules.', 'Holds the components in alignment and absorbs everyday mechanical loads.')
const battery = p('battery', 'Battery', 'electronics', [-.15,-.01,.23], [-.54,-.61,.44], 'A flat rechargeable lithium-ion cell.', 'Supplies electrical energy while the device is away from a charger.')
const board = p('logic-board', 'Logic board and SoC', 'electronics', [.50,-.03,.05], [.88,.3,.25], 'A circuit board that carries the system-on-chip, memory, and other electronics.', 'Coordinates computing and provides electrical paths to the modules.')
const camera = p('camera', 'Rear camera module', 'modules', [-.39,-.01,-.98], [-.63,.73,-1.45], 'A lens stack and image sensor mounted together.', 'Focuses light on the sensor to capture images and video.')
const antenna = p('antenna', 'Antenna', 'modules', [.65,-.02,-1.22], [1.08,-.79,-1.45], 'Conductive elements placed near the edge of the enclosure.', 'Transmits and receives radio signals.')
const speaker = p('speaker', 'Loudspeaker', 'modules', [.38,-.01,1.22], [.76,-.14,1.60], 'A small driver and acoustic chamber near the lower edge.', 'Moves air to produce sound from an electrical signal.')
const port = p('charging-port', 'Charging port', 'modules', [0,-.035,1.41], [-.17,-1.05,1.82], 'The physical connector at the bottom edge of the phone.', 'Carries charging power and wired data through the appropriate cable.')

export const smartphone = defineModel({
  id: 'smartphone', title: 'Smartphone', category: 'technology', assetUrl: null,
  summary: 'A thin stack of glass, circuits, optics, and power turns a handheld computer into an everyday tool.',
  thumbnail: '/images/smartphone.svg',
  layers: [
    { id: 'case', name: 'Enclosure', order: 0 },
    { id: 'electronics', name: 'Power & compute', order: 1 },
    { id: 'modules', name: 'Modules', order: 2 },
    { id: 'display', name: 'Front stack', order: 3 },
  ],
  components: [enclosure, battery, board, camera, antenna, speaker, port, screen, glass],
  learningSteps: [
    lesson(enclosure, 'Give the device a structure', 'The enclosure makes room for modules, supports the display, and positions each connector at an opening.', .7),
    lesson(battery, 'Store power in a flat cell', 'The cell occupies a large area of the interior while keeping the device thin.', .85),
    lesson(board, 'Route data through the board', 'Traces and connectors join the processor, memory, and the rest of the device.', .9),
    lesson(camera, 'Focus an image', 'The lens focuses incoming light onto the sensor. Electronics read the resulting image signal.', .85, [3,4.5,4.6]),
    lesson(antenna, 'Connect by radio', 'Antenna placement near the edge helps the device exchange radio signals with other equipment.', .95),
    lesson(speaker, 'Convert a signal to sound', 'The loudspeaker moves a diaphragm so changes in the signal become changes in air pressure.', .85),
    lesson(port, 'Connect a cable', 'The port links the device to an external power source or a wired data connection.', .87),
    lesson(screen, 'Light the pixels', 'The panel produces an image by controlling many tiny elements independently.', .75),
    lesson(glass, 'Protect the front stack', 'The top glass takes direct contact with fingers and objects while keeping the image visible.', .8),
  ],
  challenges: [
    identify(board, [battery, speaker, screen], 'The board carries the processor and connects the modules.'),
    identify(camera, [antenna, speaker, port], 'The rear camera combines optics with an image sensor.'),
    identify(speaker, [port, antenna, battery], 'The speaker contains a driver and a small acoustic chamber.'),
    identify(glass, [screen, enclosure, battery], 'The clear glass is above the display panel.'),
    question('power', 'Which part supplies energy away from the charger?', 'Battery', ['Logic board', 'Camera', 'Frame'], 'The cell stores electrical energy for portable use.'),
    question('compute', 'Where does the system-on-chip sit?', 'On the logic board', ['Inside the loudspeaker', 'On the cover glass', 'Inside the camera lens'], 'The circuit board connects the SoC with memory and other modules.'),
    question('radio', 'Which part interacts directly with radio signals?', 'Antenna', ['Display panel', 'Battery', 'Charging port'], 'The antenna converts electrical and electromagnetic signals between the device and its environment.'),
    question('front-stack', 'Which part creates the visible image?', 'Display panel', ['Cover glass', 'Frame', 'Loudspeaker'], 'The display panel controls the pixels. The glass provides a clear protective surface.'),
  ],
  assetCredits: [prototypeCredit],
  assembly: { tolerance: .09 },
})
