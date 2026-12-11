import { Box3, Raycaster, Vector2, Vector3, type Group, type Intersection, type PerspectiveCamera } from 'three'
import type { ModelDefinition } from '@/data/schema'
import type { ComponentRegistry } from '../registry/ComponentRegistry'

type Label = { id: string; name: string; root: Group; element: HTMLSpanElement; center: Vector3; width: number; x: number; y: number }

export class Labels {
  private readonly entries: Label[]
  private readonly drawn: Label[] = []
  private readonly world = new Vector3()
  private readonly projected = new Vector3()
  private readonly cameraSpace = new Vector3()
  private readonly ndc = new Vector2()
  private readonly ray = new Raycaster()
  private readonly hits: Intersection[] = []

  constructor(overlay: HTMLElement, private readonly registry: ComponentRegistry, model: ModelDefinition) {
    this.entries = model.components.flatMap((part) => {
      const root = registry.get(part.id)
      if (!root) return []
      const element = document.createElement('span')
      element.textContent = part.name
      element.className = 'model-label'
      element.hidden = true
      const center = root.worldToLocal(new Box3().setFromObject(root).getCenter(new Vector3()))
      overlay.append(element)
      return [{ id: part.id, name: part.name, root, element, center, width: part.name.length * 6.3 + 32, x: 0, y: 0 }]
    })
  }

  setNames(format: (name: string) => string) {
    for (const entry of this.entries) {
      const name = format(entry.name)
      entry.element.textContent = name
      entry.width = name.length * 6.3 + 32
    }
  }

  render(camera: PerspectiveCamera, width: number, height: number, active: boolean, selected: string | null, xray: boolean) {
    this.drawn.length = 0
    if (active) {
      const featured = this.entries.find((entry) => entry.id === selected)
      const limit = width < 540 ? 3 : 8
      if (featured) this.place(featured, camera, width, height, xray)
      for (const entry of this.entries) {
        if (this.drawn.length >= limit) break
        if (entry !== featured) this.place(entry, camera, width, height, xray)
      }
    }
    for (const entry of this.entries) {
      const visible = this.drawn.includes(entry)
      if (entry.element.hidden === visible) entry.element.hidden = !visible
    }
  }

  private place(entry: Label, camera: PerspectiveCamera, width: number, height: number, xray: boolean) {
    if (!entry.root.visible) return
    this.world.copy(entry.center).applyMatrix4(entry.root.matrixWorld)
    if (this.cameraSpace.copy(this.world).applyMatrix4(camera.matrixWorldInverse).z >= 0) return
    this.projected.copy(this.world).project(camera)
    if (Math.abs(this.projected.z) > 1) return
    const x = Math.round((this.projected.x + 1) * width / 2)
    const y = Math.round((1 - this.projected.y) * height / 2)
    if (x < 0 || x + entry.width >= width || y < 30 || y > height - 15) return
    if (this.drawn.some((other) => Math.abs(other.y - y) < 25 && x < other.x + other.width && other.x < x + entry.width)) return

    if (!xray) {
      this.ndc.set(this.projected.x, this.projected.y)
      this.ray.setFromCamera(this.ndc, camera)
      this.ray.far = this.world.distanceTo(camera.position)
      this.hits.length = 0
      this.ray.intersectObjects(this.registry.roots, true, this.hits)
      const blocker = this.hits.find((hit) => {
        const id = this.registry.owner(hit.object)
        return id && this.registry.get(id)?.visible
      })
      if (blocker && this.registry.owner(blocker.object) !== entry.id) return
    }

    if (entry.x !== x || entry.y !== y) {
      entry.x = x
      entry.y = y
      entry.element.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }
    this.drawn.push(entry)
  }

  dispose() { for (const { element } of this.entries) element.remove() }
}
