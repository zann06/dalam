import { BufferGeometry, DoubleSide, Float32BufferAttribute, Group, SphereGeometry, type Material } from 'three'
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

function perianth(group: Group, length: number, width: number, lift: number, tint: string) {
  const rows = 24
  const columns = 12
  const positions: number[] = []
  const indices: number[] = []
  for (let row = 0; row <= rows; row++) {
    const along = row / rows
    const taper = .045 + Math.sin(Math.PI * along ** 1.45) ** .7
    for (let column = 0; column <= columns; column++) {
      const across = column / columns * 2 - 1
      const curl = lift * (along ** 1.7 + across ** 2 * along * .66)
      const ridge = .018 * along * (1 - Math.abs(across)) ** 5
      const ripple = .018 * Math.cos(column * .88) * (along * Math.abs(across)) ** 2
      positions.push(across * width * taper, curl + ridge + ripple, .13 + along * length)
      if (row > 0 && column > 0) {
        const corner = row * (columns + 1) + column
        indices.push(corner - columns - 2, corner - 1, corner - columns - 1, corner - 1, corner, corner - columns - 1)
      }
    }
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  const material = finish(tint, .03, .71)
  material.side = DoubleSide
  for (let index = 0; index < 5; index++) {
    const petal = mesh(group, geometry, material)
    petal.rotation.y = index * Math.PI * 2 / 5
    petal.rotation.x = (index % 3 - 1) * .043
  }
}

export const flowerParts: Record<string, (group: Group) => void> = {
  peduncle: (group) => { cylinder(group, .08, 1.65, finish(sage, .10, .52)) },
  receptacle: (group) => {
    const base = mesh(group, new SphereGeometry(1, 28, 14), finish(sage, .15, .47))
    base.scale.set(.32,.18,.32)
  },
  sepals: (group) => { perianth(group, .75, .13, -.14, '#708454') },
  petals: (group) => { perianth(group, 1.14, .39, .32, '#e5ccc2') },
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
