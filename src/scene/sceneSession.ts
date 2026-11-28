import type { SceneCommand, SceneState, ToolResult } from '../types/scene'
import { createInitialScene, executeSceneCommand } from './sceneTools'

export type SceneTransaction = (current: SceneState) => { scene: SceneState; result: ToolResult }

export function createSceneSession(initial = createInitialScene()) {
  let current = initial
  const listeners = new Set<() => void>()

  function transact(transaction: SceneTransaction): ToolResult {
    const outcome = transaction(current)
    if (outcome.result.success && outcome.scene !== current) {
      current = outcome.scene
      listeners.forEach((notify) => notify())
    }
    return outcome.result
  }

  return {
    getSnapshot: () => current,
    subscribe(notify: () => void) {
      listeners.add(notify)
      return () => { listeners.delete(notify) }
    },
    transact,
    dispatch: (command: SceneCommand) => transact((scene) => executeSceneCommand(scene, command)),
  }
}
