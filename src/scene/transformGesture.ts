import type { Object3D } from 'three'
import type { TransformUpdate } from '../types/scene'

export type TransformMode = 'translate' | 'rotate' | 'scale'

export function readTransformUpdate(
  mode: TransformMode,
  object: Pick<Object3D, 'position' | 'rotation' | 'scale'>,
): TransformUpdate | null {
  const field = mode === 'translate' ? 'position' : mode === 'rotate' ? 'rotation' : 'scale'
  const { x, y, z } = object[field]
  if (![x, y, z].every(Number.isFinite)) return null
  return { [field]: [x, y, z] }
}
