import { Group, SphereGeometry, type Material } from 'three'
import { bone, copper, cylinder, finish, graphite, mesh, sage } from './parts'

function lobes(group: Group, count: number, radius: number, size: [number, number, number], rise: number, material: Material) {
  const geometry = new SphereGeometry(1, 24, 14)
  for (let index = 0; index < count; index++) {
    const angle = index * Math.PI * 2 / count
    const node = mesh(group, geometry, material, Math.sin(angle) * radius, 0, Math.cos(angle) * radius)
    node.scale.set(...size)
    node.rotation.set(rise, angle, 0, 'YXZ')
  }
}

export const flowerParts: Record<string, (group: Group) => void> = {
  peduncle: (group) => { cylinder(group, .08, 1.65, finish(sage, .10, .52)) },
  receptacle: (group) => {
    const base = mesh(group, new SphereGeometry(1, 28, 14), finish(sage, .15, .47))
    base.scale.set(.32,.18,.32)
  },
  sepals: (group) => { lobes(group, 5, .43, [.18,.055,.47], .21, finish(sage, .09, .53)) },
  petals: (group) => { lobes(group, 5, .68, [.36,.105,.64], -.24, finish(bone, .10, .51)) },
  ovary: (group) => {
    const ovary = mesh(group, new SphereGeometry(1, 28, 16), finish(sage, .11, .40))
    ovary.scale.set(.25,.29,.25)
  },
  style: (group) => { cylinder(group, .055, .55, finish(sage, .10, .43)) },
  stigma: (group) => {
    lobes(group, 3, .072, [.07,.065,.115], -.16, finish(bone, .12, .45))
    cylinder(group, .075, .075, finish(graphite), 0, -.045)
  },
  filaments: (group) => {
    const material = finish(sage, .22, .37)
    for (let index = 0; index < 5; index++) {
      const angle = index * Math.PI * 2 / 5
      cylinder(group, .028, .68, material, Math.sin(angle) * .34, 0, Math.cos(angle) * .34, 16)
    }
  },
  anthers: (group) => { lobes(group, 5, .34, [.075,.083,.128], .30, finish(copper, .16, .47)) },
}
