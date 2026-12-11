import {
  AmbientLight, DirectionalLight, Group, MeshBasicMaterial, MeshLambertMaterial, PerspectiveCamera, Scene, WebGLRenderer,
} from 'three'
import { box, cylinder, gear, ring } from '../prototype/parts'
import { packPrototypePart } from '../prototype/pack'
import { disposeModel } from '../loader/disposeModel'

type Status = 'loading' | 'ready' | 'unsupported' | 'lost' | 'error'

function sculpture() {
  const group = new Group()
  const steel = new MeshLambertMaterial({ color: '#5c5c5c' })
  const polished = new MeshLambertMaterial({ color: '#aaa' })
  const dark = new MeshLambertMaterial({ color: '#242424' })
  const silver = new MeshLambertMaterial({ color: '#ddd' })
  const brushed = new MeshLambertMaterial({ color: '#7d7d7d' })
  const glass = new MeshBasicMaterial({ color: '#777', transparent: true, opacity: .12, depthWrite: false })
  cylinder(group, 1.20, .15, steel, 0, -1.56, 0, 32)
  ring(group, 1.13, .035, polished, 0, -1.45)
  ring(group, 1.16, .09, steel, 0, -1.02)
  gear(group, .43, 16, polished, -.35, -.59, .12)
  gear(group, .28, 12, brushed, .42, -.37, -.27)
  gear(group, .22, 12, polished, .32, -.37, .40)
  cylinder(group, 1.12, .075, dark, 0, .34, 0, 36)
  ring(group, 1.05, .018, polished, 0, .39)
  for (let index = 0; index < 60; index++) {
    if (index % 5 === 0) continue
    const angle = index * Math.PI / 30
    box(group, [.010,.008,.045], silver, Math.sin(angle) * 1.01, .385, Math.cos(angle) * 1.01).rotation.y = angle
  }
  for (let index = 0; index < 12; index++) {
    const angle = index * Math.PI / 6
    box(group, [.034,.015,index % 3 === 0 ? .15 : .095], silver,
      Math.sin(angle) * .91, .39, Math.cos(angle) * .91).rotation.y = angle
  }
  box(group, [.046,.03,.78], silver, .14, .82, -.26).rotation.y = -.53
  box(group, [.075,.03,.56], polished, -.15, .80, -.12).rotation.y = .91
  ring(group, 1.17, .020, brushed, 0, 1.52)
  cylinder(group, 1.17, .044, glass, 0, 1.52, 0, 36)
  packPrototypePart(group)
  group.rotation.y = -.28
  return group
}

export function mountWatchStudy(canvas: HTMLCanvasElement, update: (status: Status) => void) {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true })
  if (!context) {
    update('unsupported')
    return
  }

  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  const camera = new PerspectiveCamera(34, 1, .05, 40)
  camera.position.set(4.1, 3.6, 6.5)
  camera.lookAt(0, 0, 0)
  const scene = new Scene()
  const watch = sculpture()
  const key = new DirectionalLight('#fff', 2.15)
  const rim = new DirectionalLight('#fff', 1.3)
  key.position.set(4, 5, 1)
  rim.position.set(-4, 2, -2)
  scene.add(watch, new AmbientLight('#fff', .52), key, rim)

  let frame: number | undefined
  let visible = true
  let lost = false
  let lastTime = 0
  const start = () => { if (frame === undefined && visible && !lost) frame = requestAnimationFrame(render) }
  function render(now: number) {
    frame = undefined
    if (!visible || lost) return
    if (lastTime) watch.rotation.y += Math.min(now - lastTime, 50) * .00015
    lastTime = now
    try {
      renderer.render(scene, camera)
    } catch {
      lost = true
      update('error')
      return
    }
    start()
  }

  const resize = () => {
    const { width, height } = canvas.getBoundingClientRect()
    if (!width || !height || lost) return
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    start()
  }
  const stop = () => {
    if (frame !== undefined) cancelAnimationFrame(frame)
    frame = undefined
    lastTime = 0
  }
  const contextLoss = (event: Event) => {
    event.preventDefault()
    lost = true
    stop()
    update('lost')
  }
  const contextRestore = () => {
    lost = false
    resize()
    update('ready')
  }
  const size = new ResizeObserver(resize)
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) start()
    else stop()
  })
  size.observe(canvas)
  visibility.observe(canvas)
  canvas.addEventListener('webglcontextlost', contextLoss)
  canvas.addEventListener('webglcontextrestored', contextRestore)
  resize()
  update('ready')

  return () => {
    stop()
    size.disconnect()
    visibility.disconnect()
    canvas.removeEventListener('webglcontextlost', contextLoss)
    canvas.removeEventListener('webglcontextrestored', contextRestore)
    disposeModel(watch)
    renderer.dispose()
  }
}
