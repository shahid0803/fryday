import { Object3D } from 'three'
import { describe, expect, it } from 'vitest'
import { createSceneSession } from './sceneSession'
import { readTransformUpdate } from './transformGesture'

describe('gizmo commits', () => {
  it('commits only the active field and preserves exact values and one undo entry per gesture', () => {
    const session = createSceneSession()
    const frame = () => session.getSnapshot().objects.find((object) => object.id === 'frame')!
    const original = frame()
    const renderObject = new Object3D()
    renderObject.position.set(1.234567, 2, 3)
    renderObject.rotation.set(0.1, 0.2, 0.3)
    renderObject.scale.set(2, 3, 4)

    const commit = (mode: 'translate' | 'rotate' | 'scale') =>
      session.dispatch({ type: 'setTransform', objectId: 'frame', ...readTransformUpdate(mode, renderObject) })

    commit('translate')
    expect(frame().position).toEqual([1.234567, 2, 3])
    expect(frame().scale).toEqual(original.scale)
    expect(frame().rotation).toEqual(original.rotation)
    commit('rotate')
    expect(frame().rotation).toEqual([0.1, 0.2, 0.3])
    expect(frame().scale).toEqual(original.scale)
    commit('scale')
    expect(frame().scale).toEqual([2, 3, 4])
    expect(session.getSnapshot().history).toHaveLength(3)
    commit('scale')
    expect(session.getSnapshot().history).toHaveLength(3)
    session.dispatch({ type: 'undoScene' })
    expect(frame().scale).toEqual(original.scale)
  })

  it('rejects non-finite renderer values', () => {
    const renderObject = new Object3D()
    renderObject.scale.set(1, Infinity, 1)
    expect(readTransformUpdate('scale', renderObject)).toBeNull()
  })
})
