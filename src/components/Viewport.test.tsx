import { createRoot, events, extend } from '@react-three/fiber'
import { act } from 'react'
import { BoxGeometry, Group, Mesh, MeshStandardMaterial, OctahedronGeometry } from 'three'
import type { WebGLRenderer } from 'three'
import { expect, it, vi } from 'vitest'
import { createInitialScene } from '../scene/sceneTools'
import type { SceneObject } from '../types/scene'
import { SceneModels } from './Viewport'

vi.mock('@react-three/drei', () => ({
  TransformControls: () => null,
  useGLTF: () => { throw new Error('Invalid GLB fixture') },
}))

it('isolates a failing asset while a selected sibling keeps its authored scale', async () => {
  extend({ BoxGeometry, Group, Mesh, MeshStandardMaterial, OctahedronGeometry })
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  const logError = vi.spyOn(console, 'error').mockImplementation(() => undefined)
  const canvas = {} as HTMLCanvasElement
  const gl = { render: vi.fn(), setPixelRatio: vi.fn(), setSize: vi.fn() } as unknown as WebGLRenderer
  const root = createRoot(canvas)

  try {
    await root.configure({ gl, frameloop: 'never', size: { width: 100, height: 100, top: 0, left: 0 } })
    const frame = createInitialScene().objects[0]!
    const badAsset: SceneObject = {
      ...frame,
      id: 'malformed',
      position: [3, 2, 1],
      assetUrl: '/bad.glb',
    }
    const store = root.render(<SceneModels objects={[frame, badAsset]} selectedId={frame.id} onSelect={vi.fn()} />)
    await act(async () => {})
    const [selected, failed] = store.getState().scene.children
    expect(selected?.scale.toArray()).toEqual(frame.scale)
    expect(selected?.children.length).toBeGreaterThan(1)
    expect(failed?.position.toArray()).toEqual(badAsset.position)
    const fallback = failed?.children[0]
    expect(fallback).toBeInstanceOf(Mesh)
    expect((fallback as Mesh<BoxGeometry, MeshStandardMaterial>).material.wireframe).toBe(true)
    expect(logError).toHaveBeenCalledWith('Unable to render scene asset:', expect.any(Error))
  } finally {
    await act(async () => root.unmount())
    logError.mockRestore()
    vi.unstubAllGlobals()
  }
})

it('selects on a click but ignores the click delivered after a drag', async () => {
  extend({ BoxGeometry, Group, Mesh, MeshStandardMaterial })
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  const canvas = new EventTarget() as HTMLCanvasElement
  const gl = { render: vi.fn(), setPixelRatio: vi.fn(), setSize: vi.fn() } as unknown as WebGLRenderer
  const root = createRoot(canvas)
  const onSelect = vi.fn()
  try {
    await root.configure({
      gl, events, frameloop: 'never',
      camera: { position: [0, 0.9, 5], rotation: [0, 0, 0] },
      size: { width: 100, height: 100, top: 0, left: 0 },
    })
    const frame = createInitialScene().objects[0]!
    const store = root.render(<SceneModels objects={[frame]} selectedId="" onSelect={onSelect} />)
    await act(async () => {})
    const state = store.getState()
    state.scene.updateMatrixWorld(true)
    state.camera.updateMatrixWorld(true)
    const handlers = state.events.handlers!
    const pointer = (offsetX: number) => ({ offsetX, offsetY: 50 }) as unknown as PointerEvent
    handlers.onPointerDown(pointer(45))
    handlers.onClick(pointer(55))
    expect(onSelect).not.toHaveBeenCalled()
    handlers.onPointerDown(pointer(55))
    handlers.onClick(pointer(55))
    expect(onSelect).toHaveBeenCalledExactlyOnceWith(frame.id)
  } finally {
    await act(async () => root.unmount())
    vi.unstubAllGlobals()
  }
})
