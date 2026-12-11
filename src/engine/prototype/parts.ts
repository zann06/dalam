import {
  BoxGeometry, BufferGeometry, CylinderGeometry, Group, LatheGeometry, Mesh, MeshStandardMaterial,
  TorusGeometry, Vector2, type Material,
} from 'three'

export const metal = '#858d84'
export const graphite = '#303730'
export const copper = '#D58A5B'
export const bone = '#E9E7E1'
export const sage = '#A8B4A0'

export function finish(color: string, metalness = 0.38, roughness = 0.34) {
  return new MeshStandardMaterial({ color, metalness, roughness })
}

export function mesh(group: Group, geometry: BufferGeometry, material: Material, x = 0, y = 0, z = 0) {
  const node = new Mesh(geometry, material)
  node.position.set(x, y, z)
  group.add(node)
  return node
}

export function box(group: Group, size: [number, number, number], material: Material, x = 0, y = 0, z = 0) {
  return mesh(group, new BoxGeometry(...size), material, x, y, z)
}

export function cylinder(group: Group, radius: number, height: number, material: Material, x = 0, y = 0, z = 0, segments = 48) {
  return mesh(group, new CylinderGeometry(radius, radius, height, segments), material, x, y, z)
}

export function ring(group: Group, radius: number, tube: number, material: Material, x = 0, y = 0, z = 0) {
  const node = mesh(group, new TorusGeometry(radius, tube, 10, 64), material, x, y, z)
  node.rotation.x = -Math.PI / 2
  return node
}

export function shell(group: Group, profile: [number, number][], material: Material, segments = 64) {
  return mesh(group, new LatheGeometry(profile.map(([x, y]) => new Vector2(x, y)), segments), material)
}

export function gear(group: Group, radius: number, count: number, material: Material, x = 0, y = 0, z = 0) {
  cylinder(group, radius, radius * .21, material, x, y, z, count * 2)
  const tooth = new BoxGeometry(radius * .24, radius * .21, radius * .25)
  for (let index = 0; index < count; index++) {
    const angle = 2 * Math.PI * index / count
    mesh(group, tooth, material, x + Math.sin(angle) * radius, y, z + Math.cos(angle) * radius).rotation.y = angle
  }
}
