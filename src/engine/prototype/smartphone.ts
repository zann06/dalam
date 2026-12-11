import { Group, MeshPhysicalMaterial } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { bone, box, copper, cylinder, finish, graphite, mesh, metal, sage } from './parts'

const rounded = (x: number, y: number, z: number, radius: number) => new RoundedBoxGeometry(x, y, z, 3, radius)

export const smartphoneParts: Record<string, (group: Group) => void> = {
  frame: (group) => {
    const frame = finish(metal, .75)
    mesh(group, rounded(1.65,.14,3.09,.06), frame)
    for (const x of [-.79, .79]) box(group, [.075,.24,2.88], frame, x, .13)
    for (const z of [-1.49, 1.49]) box(group, [1.5,.23,.07], frame, 0, .13, z)
    box(group, [.085,.08,.32], finish(copper), .84, .13, -.51)
  },
  battery: (group) => {
    mesh(group, rounded(.84,.12,1.78,.05), finish(graphite, .12))
    box(group, [.72,.01,1.63], finish(sage, .33), 0, .062)
    box(group, [.16,.025,.13], finish(copper), .28, .04, -.92)
  },
  'logic-board': (group) => {
    const copperPlate = finish(copper, .58)
    mesh(group, rounded(.37,.07,1.48,.025), finish(graphite, .23))
    box(group, [.29,.065,.40], finish(metal), 0, .062, -.23)
    box(group, [.20,.042,.21], copperPlate, 0, .079, .17)
    for (let index = 0; index < 12; index++) box(group, [.10,.012,.014], copperPlate, index % 2 ? .097 : -.097, .047, .35 + Math.floor(index / 2) * .052)
  },
  camera: (group) => {
    mesh(group, rounded(.60,.16,.53,.06), finish(graphite))
    for (const x of [-.14, .14]) {
      cylinder(group, .124, .12, finish(metal), x, .085)
      cylinder(group, .080, .021, finish(sage, .68, .15), x, .157)
    }
  },
  antenna: (group) => {
    box(group, [.24,.12,.27], finish(graphite))
    const trace = finish(copper)
    for (let index = 0; index < 4; index++) box(group, [.20,.013,.027], trace, 0, .065, -.09 + index * .061)
  },
  speaker: (group) => {
    mesh(group, rounded(.56,.15,.24,.04), finish(graphite))
    const grille = finish(metal)
    for (let index = 0; index < 8; index++) cylinder(group, .014, .012, grille, -.18 + index * .049, .078, .04, 12)
  },
  'charging-port': (group) => {
    mesh(group, rounded(.32,.14,.27,.05), finish(metal, .68))
    box(group, [.22,.069,.017], finish(graphite), 0, 0, .14)
    box(group, [.18,.014,.022], finish(copper), 0, 0, .154)
  },
  display: (group) => {
    mesh(group, rounded(1.58,.078,2.99,.038), finish(graphite, .37))
    box(group, [1.45,.017,2.81], finish(sage, .32), 0, .046)
    const trace = finish(copper)
    for (let index = 0; index < 9; index++) box(group, [.012,.015,.19], trace, -.22 + index * .055, .035, 1.38)
  },
  'cover-glass': (group) => {
    mesh(group, rounded(1.64,.057,3.05,.025), new MeshPhysicalMaterial({
      color: bone, metalness: .05, roughness: .17, transparent: true, opacity: .24, depthWrite: false, clearcoat: 1,
    }))
  },
}
