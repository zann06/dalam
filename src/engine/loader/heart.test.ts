import { readFile } from 'node:fs/promises'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { describe, expect, it } from 'vitest'
import { heart } from '@/data/models/heart'
import { ComponentRegistry } from '../registry/ComponentRegistry'
import { disposeModel } from './disposeModel'

describe('HuBMAP heart reference', () => {
  it('loads locally and registers each anatomical structure as an explodable part', async () => {
    const bytes = await readFile('public' + heart.assetUrl)
    const data = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength)
    const { scene } = await new GLTFLoader().parseAsync(data, '')
    try {
      const registry = new ComponentRegistry(scene, heart)
      expect(registry.roots).toHaveLength(10)
      registry.setExplosion(1)
      for (const part of heart.components) {
        registry.get(part.id)!.position.toArray().forEach((value, axis) => {
          expect(value).toBeCloseTo(part.explodedPosition[axis], 8)
        })
      }
      registry.setExplosion(0)
      for (const part of heart.components) {
        expect(registry.get(part.id)?.position.toArray()).toEqual(part.assembledPosition)
      }
    } finally {
      disposeModel(scene)
    }
  })
})
