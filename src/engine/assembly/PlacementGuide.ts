import { Mesh, MeshBasicMaterial, Plane, Raycaster, Vector2, Vector3, type Group, type PerspectiveCamera, type Scene } from 'three'
import type { ModelDefinition, Vector } from '@/data/schema'
import type { ComponentRegistry } from '../registry/ComponentRegistry'

export class PlacementGuide {
  private readonly material = new MeshBasicMaterial({ color: '#D58A5B', transparent: true, opacity: .38, depthWrite: false, wireframe: true })
  private readonly plane = new Plane()
  private readonly pointer = new Vector2()
  private readonly world = new Vector3()
  private readonly direction = new Vector3()
  private readonly target = new Vector3()
  private readonly ray = new Raycaster()
  private ghost: Group | undefined
  private active: Group | undefined
  private id?: string

  constructor(private readonly scene: Scene, private readonly registry: ComponentRegistry, private readonly model: ModelDefinition) {}

  show(id?: string) {
    if (id === this.id) return
    this.ghost?.removeFromParent()
    this.ghost = undefined
    this.active = undefined
    this.id = id
    const component = this.model.components.find((part) => part.id === id)
    if (!component) return
    this.active = this.registry.get(component.id)
    if (!this.active) return

    this.target.set(...component.assembledPosition)
    this.ghost = this.active.clone(true)
    this.ghost.position.copy(this.target)
    if (component.assembledRotation) this.ghost.quaternion.set(...component.assembledRotation)
    else this.ghost.quaternion.identity()
    this.ghost.traverse((node) => {
      if (node instanceof Mesh) {
        node.material = this.material
        node.renderOrder = 20
      }
    })
    this.scene.add(this.ghost)
  }

  private project(x: number, y: number, bounds: DOMRect, camera: PerspectiveCamera) {
    this.pointer.set((x - bounds.left) / bounds.width * 2 - 1, 1 - (y - bounds.top) / bounds.height * 2)
    camera.updateMatrixWorld()
    this.plane.setFromNormalAndCoplanarPoint(camera.getWorldDirection(this.direction), this.target)
    this.ray.setFromCamera(this.pointer, camera)
    return this.ray.ray.intersectPlane(this.plane, this.world)
  }

  preview(x: number, y: number, bounds: DOMRect, camera: PerspectiveCamera) {
    if (this.active && this.project(x, y, bounds, camera)) this.active.position.copy(this.world)
  }

  position(x: number, y: number, bounds: DOMRect, camera: PerspectiveCamera): Vector | undefined {
    if (this.active && this.project(x, y, bounds, camera)) return this.world.toArray()
  }

  dispose() {
    this.show(undefined)
    this.material.dispose()
  }
}
