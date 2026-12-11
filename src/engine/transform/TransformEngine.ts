import { Quaternion, Vector3, type Object3D } from 'three'
import type { ModelComponent } from '@/data/schema'

export class ComponentTransform {
  private readonly assembled: Vector3
  private readonly exploded: Vector3
  private readonly assembledRotation: Quaternion
  private readonly explodedRotation: Quaternion

  constructor(private readonly node: Object3D, part: ModelComponent) {
    this.assembled = new Vector3(...part.assembledPosition)
    this.exploded = new Vector3(...part.explodedPosition)
    this.assembledRotation = part.assembledRotation ? new Quaternion(...part.assembledRotation) : node.quaternion.clone()
    this.explodedRotation = part.explodedRotation ? new Quaternion(...part.explodedRotation) : this.assembledRotation
  }

  apply(progress: number) {
    const t = Math.min(1, Math.max(0, progress))
    this.node.position.lerpVectors(this.assembled, this.exploded, t)
    this.node.quaternion.slerpQuaternions(this.assembledRotation, this.explodedRotation, t)
  }
}
