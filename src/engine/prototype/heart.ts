import { Group, CatmullRomCurve3, SphereGeometry, TubeGeometry, Vector3, type Material } from 'three'
import { bone, copper, finish, mesh, ring, sage } from './parts'

function chamber(group: Group, size: [number, number, number], color: string, tilt: number) {
  const shell = mesh(group, new SphereGeometry(1, 30, 22), finish(color, .14, .48))
  shell.scale.set(...size)
  shell.rotation.z = tilt
}

function vessel(group: Group, points: [number, number, number][], radius: number, material: Material) {
  const curve = new CatmullRomCurve3(points.map((point) => new Vector3(...point)))
  mesh(group, new TubeGeometry(curve, 20, radius, 12, false), material)
}

function valve(group: Group, radius: number, count: number) {
  ring(group, radius, .026, finish(bone, .19))
  const material = finish(copper, .20)
  for (let index = 0; index < count; index++) {
    const angle = index * Math.PI * 2 / count
    const leaflet = mesh(group, new SphereGeometry(1, 16, 12), material, Math.sin(angle) * radius * .44, .011, Math.cos(angle) * radius * .44)
    leaflet.rotation.y = angle
    leaflet.scale.set(radius * .61, .032, radius * .37)
  }
}

export const heartParts: Record<string, (group: Group) => void> = {
  'right-atrium': (group) => chamber(group, [.48,.47,.45], sage, -.29),
  'left-atrium': (group) => chamber(group, [.43,.40,.43], copper, -.21),
  'right-ventricle': (group) => chamber(group, [.65,.70,.48], sage, .31),
  'left-ventricle': (group) => chamber(group, [.61,.84,.57], copper, .42),
  'tricuspid-valve': (group) => valve(group, .29, 3),
  'mitral-valve': (group) => valve(group, .30, 2),
  'pulmonary-valve': (group) => valve(group, .24, 3),
  'aortic-valve': (group) => valve(group, .23, 3),
  'vena-cavae': (group) => {
    const material = finish(sage, .10, .44)
    vessel(group, [[.10,-.58,0],[0,-.22,0],[-.05,.17,-.02],[-.11,.54,-.11]], .17, material)
    vessel(group, [[.13,-.27,.04],[.10,-.46,-.03],[.14,-.60,-.31]], .14, material)
  },
  'pulmonary-trunk': (group) => {
    const material = finish(sage, .10, .44)
    vessel(group, [[.03,-.43,-.06],[.08,-.13,.03],[.02,.18,.03],[-.37,.26,-.07]], .19, material)
    vessel(group, [[.02,.13,.02],[.27,.22,-.10],[.49,.15,-.25]], .125, material)
  },
  'pulmonary-veins': (group) => {
    const material = finish(copper, .12, .44)
    for (const y of [-.17,.17]) {
      vessel(group, [[-.55,y,-.01],[-.19,y,.08],[.13,y,.1],[.42,y,-.09]], .104, material)
    }
  },
  aorta: (group) => {
    const material = finish(copper, .16, .40)
    vessel(group, [[-.06,-.46,.06],[.01,-.08,.04],[.10,.30,0],[.35,.46,-.10],[.56,.24,-.23],[.49,-.10,-.36]], .19, material)
    for (let index = 0; index < 3; index++) {
      const x = .13 + index * .14
      vessel(group, [[x,.32,-.09],[x,.53,-.09],[x-.02,.68,-.10]], .062, material)
    }
  },
}
