import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSceneSession } from '../scene/sceneSession'
import type { TranscriptMessage } from '../types/scene'
import { RealtimeAIClient } from './realtimeClient'

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('local assistant scene transactions', () => {
  it('evaluates queued text against the latest manual changes and acknowledges the actual result', async () => {
    vi.useFakeTimers()
    const client = new RealtimeAIClient()
    const session = createSceneSession()
    let messages: TranscriptMessage[] = []
    client.onTranscript((transcript) => { messages = transcript })

    const pending = client.sendText('remove both tyres', session.transact)
    session.dispatch({ type: 'hideObject', objectId: 'seat' })
    await vi.advanceTimersByTimeAsync(160)
    await pending

    const scene = session.getSnapshot()
    expect(scene.objects.find((object) => object.id === 'seat')?.visible).toBe(false)
    expect(scene.objects.some((object) => object.type === 'wheel')).toBe(false)
    expect(scene.history).toHaveLength(2)
    expect(messages.at(-1)?.text).toMatch(/Removed 2 objects/)
  })

  it('inserts a completed mock response into the latest scene and publishes one successful change', async () => {
    vi.useFakeTimers()
    const client = new RealtimeAIClient()
    const session = createSceneSession()
    const notify = vi.fn()
    const unsubscribe = session.subscribe(notify)
    let resolveResponse!: (response: Response) => void
    const fetch = vi.fn(() => new Promise<Response>((resolve) => { resolveResponse = resolve }))
    vi.stubGlobal('fetch', fetch)

    const pending = client.sendText('generate a 3D cube', session.transact)
    await vi.advanceTimersByTimeAsync(160)
    expect(fetch).toHaveBeenCalledWith('/api/3d/text-to-3d', expect.anything())
    session.dispatch({ type: 'removeObject', objectId: 'seat' })
    resolveResponse(Response.json({
      task: { id: 'local-fixture', status: 'SUCCEEDED', progress: 100, modelUrl: '/mock-assets/mock-cube.glb' },
    }))
    await pending
    expect(session.getSnapshot().objects.some((object) => object.id === 'seat')).toBe(false)
    expect(session.getSnapshot().selectedId).toBe('generated-local-fixture')
    expect(session.getSnapshot().history).toHaveLength(2)
    expect(notify).toHaveBeenCalledTimes(2)
    unsubscribe()
  })

  it('does not publish a new snapshot for a rejected command', async () => {
    vi.useFakeTimers()
    const client = new RealtimeAIClient()
    const session = createSceneSession()
    const before = session.getSnapshot()
    const notify = vi.fn()
    const unsubscribe = session.subscribe(notify)
    const pending = client.sendText('remove unrecognized item', session.transact)
    await vi.advanceTimersByTimeAsync(160)
    await pending
    expect(session.getSnapshot()).toBe(before)
    expect(notify).not.toHaveBeenCalled()
    unsubscribe()
  })
})
