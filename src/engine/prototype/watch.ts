import { Group, MeshPhysicalMaterial } from 'three'
import { bone, box, copper, cylinder, finish, gear, graphite, metal, ring, sage, shell } from './parts'

type Build = (group: Group) => void

export const watchParts: Record<string, Build> = {
  'case-back': (group) => {
    const steel = finish(metal, .62)
    cylinder(group, 1.16, .12, steel)
    ring(group, 1.05, .022, finish(sage), 0, -.061)
    ring(group, .93, .016, finish(graphite), 0, -.064)
  },
  'case-ring': (group) => {
    const steel = finish(metal, .65)
    shell(group, [[1.13,-.32],[1.23,-.29],[1.27,-.2],[1.28,.07],[1.22,.27],[1.14,.27],[1.12,.18],[1.12,-.24],[1.13,-.32]], steel)
    ring(group, 1.22, .032, finish(copper), 0, .23)
    for (const x of [-.7, .7]) for (const z of [-1.19, 1.19]) box(group, [.25,.16,.34], steel, x, -.12, z)
  },
  crown: (group) => {
    const steel = finish(metal)
    cylinder(group, .20, .20, steel, .08).rotation.z = Math.PI / 2
    cylinder(group, .067, .27, finish(copper), -.13).rotation.z = Math.PI / 2
    const ridge = finish(sage)
    for (let index = 0; index < 16; index++) {
      const angle = index * Math.PI / 8
      box(group, [.20,.04,.035], ridge, .08, Math.sin(angle) * .195, Math.cos(angle) * .195).rotation.x = -angle
    }
  },
  barrel: (group) => {
    gear(group, .38, 24, finish(copper))
    cylinder(group, .331, .15, finish(graphite))
    ring(group, .29, .018, finish(bone), 0, .082)
    ring(group, .205, .016, finish(copper), 0, .082)
    cylinder(group, .073, .17, finish(metal))
  },
  'gear-train': (group) => {
    const brass = finish(copper, .57)
    gear(group, .33, 26, brass, -.19, .014, .14)
    gear(group, .254, 20, finish(sage), .35, 0, .13)
    gear(group, .193, 15, brass, .15, .003, -.23)
    const pinion = finish(metal)
    cylinder(group, .069, .14, pinion, -.19, .035, .14)
    cylinder(group, .05, .16, pinion, .35, .035, .13)
    cylinder(group, .05, .13, pinion, .15, .035, -.23)
  },
  escapement: (group) => {
    gear(group, .19, 14, finish(copper), -.18)
    const fork = finish(metal)
    box(group, [.3,.055,.060], fork, .16, .05, .05).rotation.y = -.28
    box(group, [.05,.06,.19], fork, .029, .05, -.02)
    cylinder(group, .05, .108, finish(sage), .28, .04, .08)
  },
  balance: (group) => {
    const brass = finish(copper)
    ring(group, .30, .032, brass)
    for (let index = 0; index < 3; index++) box(group, [.6,.031,.021], brass).rotation.y = index * Math.PI / 3
    const coil = finish(sage)
    for (const radius of [.12,.16,.20,.24]) ring(group, radius, .007, coil, 0, .03)
    cylinder(group, .05, .111, finish(metal))
  },
  dial: (group) => {
    cylinder(group, 1.11, .075, finish(graphite, .20, .52))
    ring(group, 1.04, .012, finish(copper), 0, .043)
    const marker = finish(bone, .13)
    for (let index = 0; index < 60; index++) {
      if (index % 5 === 0) continue
      const angle = index * Math.PI / 30
      box(group, [.010,.006,.045], marker, Math.sin(angle) * 1.015, .041, Math.cos(angle) * 1.015).rotation.y = angle
    }
    for (let index = 0; index < 12; index++) {
      const angle = index * Math.PI / 6
      box(group, [.036,.022,index % 3 === 0 ? .17 : .105], marker, Math.sin(angle) * .9, .045, Math.cos(angle) * .9).rotation.y = angle
    }
  },
  hands: (group) => {
    const minute = new Group()
    minute.rotation.y = -.52
    box(minute, [.039,.035,.84], finish(bone), 0, .028, -.34)
    group.add(minute)
    const hour = new Group()
    hour.rotation.y = 1.03
    box(hour, [.068,.035,.57], finish(sage), 0, -.011, -.21)
    group.add(hour)
    const seconds = new Group()
    seconds.rotation.y = -.8
    box(seconds, [.015,.02,1.02], finish(copper), 0, .047, -.32)
    group.add(seconds)
    cylinder(group, .062, .12, finish(copper))
  },
  crystal: (group) => {
    cylinder(group, 1.14, .067, new MeshPhysicalMaterial({
      color: '#bbbfb5', metalness: .12, roughness: .28,
      opacity: .23, transparent: true, depthWrite: false, clearcoat: .7,
    }))
    ring(group, 1.14, .014, finish(sage, .27))
  },
}
