import { Object3D, Quaternion } from 'three'
import { describe, expect, it } from 'vitest'
import { watch } from '@/data/models/watch'
import { ComponentTransform } from './TransformEngine'

describe('component transform', () => {
  it('returns authored endpoints precisely and follows dragging linearly', () => {
    const node = new Object3D()
    const part = { ...watch.components[0], assembledPosition: [1, 0, 2] as [number, number, number], explodedPosition: [5, 4, -2] as [number, number, number] }
    const transform = new ComponentTransform(node, part)
    transform.apply(1)
    expect(node.position.toArray()).toEqual(part.explodedPosition)
    transform.apply(.25)
    expect(node.position.toArray()).toEqual([2, 1, 1])
    transform.apply(0)
    expect(node.position.toArray()).toEqual(part.assembledPosition)
  })

  it('slerps rotations and restores the original quaternion', () => {
    const node = new Object3D()
    const start: [number, number, number, number] = [0, 0, 0, 1]
    const end: [number, number, number, number] = [0, 1, 0, 0]
    const transform = new ComponentTransform(node, { ...watch.components[0], assembledRotation: start, explodedRotation: end })
    transform.apply(.5)
    expect(node.quaternion.angleTo(new Quaternion(0, Math.SQRT1_2, 0, Math.SQRT1_2))).toBeCloseTo(0)
    transform.apply(1)
    expect(node.quaternion.toArray()).toEqual(end)
    transform.apply(0)
    expect(node.quaternion.toArray()).toEqual(start)
  })
})
