import { Group, Mesh, type Object3D } from 'three'
import type { ModelDefinition } from '@/data/schema'
import { ComponentTransform } from '../transform/TransformEngine'

export class ComponentRegistry {
  readonly roots: Group[] = []
  private readonly parts = new Map<string, Group>()
  private readonly owners = new WeakMap<Object3D, string>()
  private readonly transforms = new Map<string, ComponentTransform>()

  constructor(scene: Group, model: ModelDefinition) {
    const names = new Map<string, Object3D>()
    scene.traverse((node) => {
      const name = typeof node.userData.name === 'string' ? node.userData.name : node.name
      if (!name) return
      if (names.has(name) && model.components.some((part) => part.meshNames.includes(name))) {
        throw new Error(`${model.id}: multiple scene nodes named "${name}"`)
      }
      names.set(name, node)
    })

    const mappings = model.components.map((part) => ({
      part,
      nodes: part.meshNames.map((name) => {
        const node = names.get(name)
        if (!node || node === scene) throw new Error(`${model.id}: component "${part.id}" is missing scene node "${name}"`)
        let hasMesh = false
        node.traverse((descendant) => {
          if (descendant instanceof Mesh) hasMesh = true
          const owner = this.owners.get(descendant)
          if (owner) throw new Error(`${model.id}: node "${name}" overlaps the mesh mapping for "${owner}"`)
          this.owners.set(descendant, part.id)
        })
        if (!hasMesh) throw new Error(`${model.id}: node "${name}" contains no mesh`)
        return node
      }),
    }))

    const unmappedMeshes: Mesh[] = []
    scene.traverse((node) => {
      if (node instanceof Mesh && !this.owners.has(node)) unmappedMeshes.push(node)
    })
    if (unmappedMeshes.length) throw new Error(`${model.id}: unmapped scene mesh "${unmappedMeshes[0].name}"`)

    for (const { part, nodes } of mappings) {
      const root = new Group()
      root.position.set(...part.assembledPosition)
      if (part.assembledRotation) root.quaternion.set(...part.assembledRotation)
      root.visible = part.visible
      scene.add(root)
      for (const node of nodes) root.attach(node)
      this.roots.push(root)
      this.parts.set(part.id, root)
      this.transforms.set(part.id, new ComponentTransform(root, part))
    }
  }

  get(id: string) { return this.parts.get(id) }
  owner(object: Object3D) { return this.owners.get(object) }

  setExplosion(amount: number, assembled?: ReadonlySet<string>) {
    for (const [id, transform] of this.transforms) transform.apply(assembled?.has(id) ? 0 : amount)
  }
}
