import {
  ACESFilmicToneMapping, AmbientLight, Box3, Color, DirectionalLight, HemisphereLight,
  PerspectiveCamera, Scene, Spherical, Vector2, Vector3, WebGLRenderer, type Group,
} from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import type { ModelDefinition, Vector } from '@/data/schema'
import { routeSeconds } from '@/lib/motion'
import { disposeModel } from '../loader/model'
import { ComponentMaterials } from '../material/Materials'
import { ComponentRegistry } from '../registry/ComponentRegistry'
import { RaycastSelection } from '../selection/RaycastSelection'
import { Labels } from '../labels/Labels'
import { initialView, updateVisibility, type ViewState } from '../visibility/viewState'
import { PlacementGuide } from '../assembly/PlacementGuide'
import { checkExploded } from '../registry/checkExploded'

type CameraCommand = 'left' | 'right' | 'up' | 'down' | 'zoom-in' | 'zoom-out' | 'pan-left' | 'pan-right' | 'pan-up' | 'pan-down'
type Animation = { from: number; to: number; started: number }
type CameraMovement = { destination: Vector3; target: Vector3; started: number; from: Vector3; origin: Vector3 }
type Callbacks = {
  select: (id: string | null) => void
  explosion: (amount: number) => void
  context: (lost: boolean) => void
  fault: () => void
}

const duration = routeSeconds * 1000
const ease = (t: number) => 1 - (1 - t) ** 3

export class ViewerEngine {
  private readonly scene = new Scene()
  private readonly camera = new PerspectiveCamera(38, 1, .05, 100)
  private readonly renderer: WebGLRenderer
  private readonly controls: OrbitControls
  private readonly registry: ComponentRegistry
  private readonly materials: ComponentMaterials
  private readonly picking: RaycastSelection
  private readonly labels: Labels
  private readonly guide: PlacementGuide
  private readonly observer: ResizeObserver
  private readonly home = new Vector3()
  private readonly center = new Vector3()
  private readonly offset = new Vector3()
  private readonly spherical = new Spherical()
  private readonly pointerStart = new Vector2()
  private readonly reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  private frame: number | undefined
  private selected: string | null = null
  private hovered: string | null = null
  private explosion = 0
  private animation: Animation | undefined
  private cameraMovement: CameraMovement | undefined
  private paused = false
  private pointer: number | undefined
  private view: ViewState
  private width = 0
  private height = 0
  private assembled?: ReadonlySet<string>
  private placement?: { id: string; attempt: (id: string, position: Vector) => void }

  constructor(private readonly canvas: HTMLCanvasElement, context: WebGL2RenderingContext, overlay: HTMLElement,
    private readonly modelGroup: Group, private readonly model: ModelDefinition, private readonly callbacks: Callbacks) {
    this.registry = new ComponentRegistry(modelGroup, model)
    this.materials = new ComponentMaterials(this.registry, model)
    this.picking = new RaycastSelection(this.registry, model)
    this.view = initialView(model)
    this.labels = new Labels(overlay, this.registry, model)
    this.guide = new PlacementGuide(this.scene, this.registry, model)
    this.renderer = new WebGLRenderer({ canvas, context, antialias: true, alpha: false })
    this.renderer.setClearColor(new Color('#ececeb'))
    this.renderer.toneMapping = ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.22
    this.scene.add(modelGroup)
    const key = new DirectionalLight('#fff', 3.1)
    key.position.set(4, 7, 3)
    const rim = new DirectionalLight('#fff', 1.8)
    rim.position.set(-4, 1, -3)
    this.scene.add(new AmbientLight('#fff', .42), new HemisphereLight('#fff', '#535353', 1.08), key, rim)
    const bounds = new Box3().setFromObject(modelGroup)
    bounds.getCenter(this.center)
    const size = bounds.getSize(new Vector3()).length()
    this.home.set(.81, .72, 1).normalize().multiplyScalar(Math.max(size * 1.75, 4.5)).add(this.center)
    this.camera.position.copy(this.home).lerp(this.center, this.reduced ? 0 : -.18)
    this.controls = new OrbitControls(this.camera, canvas)
    this.controls.target.copy(this.center)
    this.controls.minDistance = Math.max(size * .4, .5)
    this.controls.maxDistance = size * 5
    this.controls.enableDamping = !this.reduced
    this.controls.addEventListener('change', this.invalidate)
    this.controls.addEventListener('start', this.stopCameraMovement)
    this.controls.update()
    canvas.addEventListener('pointerdown', this.pointerDown)
    canvas.addEventListener('pointermove', this.pointerMove)
    canvas.addEventListener('pointerup', this.pointerUp)
    canvas.addEventListener('pointerleave', this.pointerLeave)
    canvas.addEventListener('pointercancel', this.pointerLeave)
    canvas.addEventListener('webglcontextlost', this.contextLost)
    canvas.addEventListener('webglcontextrestored', this.contextRestored)
    this.observer = new ResizeObserver(this.resize)
    this.observer.observe(canvas)
    this.resize()
    if (process.env.NODE_ENV === 'development') checkExploded(this.registry, model, this.camera)
    if (!this.reduced) this.moveCamera(this.home, this.center)
  }

  private readonly resize = () => {
    if (this.paused) return
    const bounds = this.canvas.getBoundingClientRect()
    if (bounds.width <= 0 || bounds.height <= 0) return
    this.camera.aspect = bounds.width / bounds.height
    this.width = bounds.width
    this.height = bounds.height
    this.camera.updateProjectionMatrix()
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, bounds.width < 720 ? 1.5 : 2))
    this.renderer.setSize(bounds.width, bounds.height, false)
    this.invalidate()
  }

  private readonly invalidate = () => {
    if (this.frame === undefined && !this.paused) this.frame = requestAnimationFrame(this.render)
  }

  private readonly render = (now: number) => {
    this.frame = undefined
    if (this.paused) return
    if (this.animation) {
      const { from, to, started } = this.animation
      const t = Math.min(1, (now - started) / duration)
      this.applyExplosion(from + (to - from) * ease(t))
      if (t >= 1) this.animation = undefined
    }
    if (this.cameraMovement) {
      const { from, origin, destination, target, started } = this.cameraMovement
      const t = Math.min(1, (now - started) / duration)
      this.camera.position.lerpVectors(from, destination, ease(t))
      this.controls.target.lerpVectors(origin, target, ease(t))
      if (t >= 1) this.cameraMovement = undefined
    }
    this.controls.update()
    try {
      this.renderer.render(this.scene, this.camera)
    } catch {
      this.paused = true
      this.callbacks.fault()
      return
    }
    this.labels.render(this.camera, this.width, this.height, this.view.labels, this.selected, this.view.xray)
    if (this.animation || this.cameraMovement) this.invalidate()
  }

  private applyExplosion(amount: number) {
    this.explosion = amount
    this.registry.setExplosion(amount, this.assembled)
    this.callbacks.explosion(amount)
  }

  setExplosion(amount: number, animate = false) {
    const to = Math.min(1, Math.max(0, amount))
    this.animation = undefined
    if (animate && !this.reduced && this.explosion !== to) this.animation = { from: this.explosion, to, started: performance.now() }
    else this.applyExplosion(to)
    this.invalidate()
  }

  setLabelNames(format: (name: string) => string) {
    this.labels.setNames(format)
    this.invalidate()
  }

  setSelected(id: string | null) {
    this.selected = id
    this.refreshMaterials()
  }

  setViewState(view: ViewState) {
    this.view = view
    updateVisibility(this.registry, this.model, view)
    if (this.hovered && !this.registry.get(this.hovered)?.visible) {
      this.hovered = null
      this.canvas.style.cursor = ''
    }
    this.refreshMaterials()
  }

  setViewStateForMode() {
    this.setViewState(initialView(this.model))
  }

  configureAssembly(assembled: ReadonlySet<string>, id: string | undefined, attempt: (id: string, position: Vector) => void) {
    this.assembled = assembled
    this.placement = id ? { id, attempt } : undefined
    this.guide.show(id)
    this.controls.enabled = !id
    this.registry.setExplosion(this.explosion, assembled)
    this.setSelected(id ?? null)
  }

  clearAssembly() {
    this.guide.show(undefined)
    this.assembled = undefined
    this.placement = undefined
    this.controls.enabled = true
    this.setSelected(null)
    this.registry.setExplosion(this.explosion)
  }

  private refreshMaterials() {
    this.materials.apply(this.selected, this.hovered, this.view.xray)
    this.invalidate()
  }

  private moveCamera(position: Vector3, target: Vector3) {
    if (this.reduced) {
      this.camera.position.copy(position)
      this.controls.target.copy(target)
    } else {
      this.cameraMovement = { destination: position, target, from: this.camera.position.clone(), origin: this.controls.target.clone(), started: performance.now() }
    }
    this.invalidate()
  }

  setCamera(position?: Vector, target?: Vector) {
    this.moveCamera(position ? new Vector3(...position) : this.home, target ? new Vector3(...target) : this.center)
  }

  frameMode(mode: 'assembly' | 'challenge' | 'interior') {
    const framing = {
      assembly: { distance: 1.16, yaw: -.22 },
      challenge: { distance: 1.07, yaw: .17 },
      interior: { distance: 1.18, yaw: -.14 },
    }[mode]
    // The reference heart spreads farther on the vertical axis than its assembled bounds.
    const room = this.model.id === 'heart' ? 1.13 * Math.max(1, .85 / this.camera.aspect) : 1
    const { distance, yaw } = framing
    const position = this.home.clone().sub(this.center).multiplyScalar(distance * room)
      .applyAxisAngle(new Vector3(0, 1, 0), yaw).add(this.center)
    this.moveCamera(position, this.center)
  }

  dollyOut() {
    const away = this.camera.position.clone().lerp(this.controls.target, -.23)
    this.moveCamera(away, this.controls.target.clone())
  }


  private readonly stopCameraMovement = () => { this.cameraMovement = undefined }

  act(command: CameraCommand) {
    this.stopCameraMovement()
    this.offset.subVectors(this.camera.position, this.controls.target)
    if (command.startsWith('pan-')) {
      this.offset.set(command === 'pan-left' ? -.22 : command === 'pan-right' ? .22 : 0, command === 'pan-up' ? .22 : command === 'pan-down' ? -.22 : 0, 0)
      this.offset.applyQuaternion(this.camera.quaternion)
      this.camera.position.add(this.offset)
      this.controls.target.add(this.offset)
    } else if (command === 'zoom-in' || command === 'zoom-out') {
      this.camera.position.copy(this.controls.target).add(this.offset.multiplyScalar(command === 'zoom-in' ? .89 : 1.12))
    } else {
      this.spherical.setFromVector3(this.offset)
      this.spherical.theta += command === 'left' ? -.14 : command === 'right' ? .14 : 0
      this.spherical.phi += command === 'up' ? -.13 : command === 'down' ? .13 : 0
      this.spherical.makeSafe()
      this.camera.position.copy(this.controls.target).add(this.offset.setFromSpherical(this.spherical))
    }
    this.controls.update()
    this.invalidate()
  }

  private readonly pointerDown = (event: PointerEvent) => {
    if (event.button !== 0) return
    this.pointer = event.pointerId
    this.pointerStart.set(event.clientX, event.clientY)
    if (this.placement) {
      this.setExplosion(1)
      this.canvas.setPointerCapture(event.pointerId)
    }
  }

  private readonly pointerMove = (event: PointerEvent) => {
    if (this.placement) {
      if (event.pointerId === this.pointer) {
        this.guide.preview(event.clientX, event.clientY, this.canvas.getBoundingClientRect(), this.camera)
        this.invalidate()
      }
      return
    }
    if (event.pointerType === 'touch' || event.buttons !== 0) return
    const id = this.picking.pick(event.clientX, event.clientY, this.canvas.getBoundingClientRect(), this.camera)
    if (id === this.hovered) return
    this.hovered = id
    this.canvas.style.cursor = id ? 'pointer' : ''
    this.refreshMaterials()
  }

  private readonly pointerUp = (event: PointerEvent) => {
    if (event.pointerId !== this.pointer) return
    this.pointer = undefined
    if (this.placement) {
      const position = this.guide.position(event.clientX, event.clientY, this.canvas.getBoundingClientRect(), this.camera)
      if (this.canvas.hasPointerCapture(event.pointerId)) this.canvas.releasePointerCapture(event.pointerId)
      this.registry.setExplosion(this.explosion, this.assembled)
      if (position) this.placement.attempt(this.placement.id, position)
      this.invalidate()
      return
    }
    if (Math.hypot(event.clientX - this.pointerStart.x, event.clientY - this.pointerStart.y) > 5) return
    this.callbacks.select(this.picking.pick(event.clientX, event.clientY, this.canvas.getBoundingClientRect(), this.camera))
  }

  private readonly pointerLeave = () => {
    if (this.placement && this.pointer !== undefined) this.registry.setExplosion(this.explosion, this.assembled)
    this.pointer = undefined
    this.hovered = null
    this.canvas.style.cursor = ''
    this.refreshMaterials()
  }

  private readonly contextLost = (event: Event) => {
    event.preventDefault()
    this.paused = true
    if (this.frame !== undefined) cancelAnimationFrame(this.frame)
    this.frame = undefined
    this.callbacks.context(true)
  }

  private readonly contextRestored = () => {
    this.paused = false
    this.resize()
    this.callbacks.context(false)
  }

  dispose() {
    this.paused = true
    if (this.frame !== undefined) cancelAnimationFrame(this.frame)
    this.observer.disconnect()
    this.controls.dispose()
    this.canvas.removeEventListener('pointerdown', this.pointerDown)
    this.canvas.removeEventListener('pointermove', this.pointerMove)
    this.canvas.removeEventListener('pointerup', this.pointerUp)
    this.canvas.removeEventListener('pointerleave', this.pointerLeave)
    this.canvas.removeEventListener('pointercancel', this.pointerLeave)
    this.canvas.removeEventListener('webglcontextlost', this.contextLost)
    this.canvas.removeEventListener('webglcontextrestored', this.contextRestored)
    this.materials.dispose()
    this.labels.dispose()
    this.guide.dispose()
    disposeModel(this.modelGroup)
    this.renderer.dispose()
  }
}

export type { CameraCommand }
