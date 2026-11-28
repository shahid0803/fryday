import { readFile } from 'node:fs/promises'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { describe, expect, it, vi } from 'vitest'
import { DevelopmentMockProvider } from './index'

describe('credit-free 3D provider', () => {
  it('completes a local task with an importable GLB URL', async () => {
    const provider = new DevelopmentMockProvider()
    const created = await provider.createTask({ prompt: 'mock mountain bike' })

    expect(created.status).toBe('IN_PROGRESS')
    const now = vi.spyOn(Date, 'now').mockReturnValue(Date.now() + 5000)
    const task = await provider.getTask(created.id).finally(() => now.mockRestore())
    expect(task.status).toBe('SUCCEEDED')
    expect(task.modelUrl).toBe('/mock-assets/mock-cube.glb')
    const fixture = new URL(`../../public${task.modelUrl}`, import.meta.url)
    const bytes = Uint8Array.from(await readFile(fixture))
    const model = await new GLTFLoader().parseAsync(bytes.buffer, '')
    let hasMesh = false
    model.scene.traverse((object) => { hasMesh ||= 'isMesh' in object && object.isMesh === true })
    expect(hasMesh).toBe(true)
  })

  it('cancels a local task without contacting an external provider', async () => {
    const provider = new DevelopmentMockProvider()
    const created = await provider.createTask({ prompt: 'mock asset' })
    const canceled = await provider.cancelTask(created.id)

    expect(canceled.status).toBe('CANCELED')
  })
})
