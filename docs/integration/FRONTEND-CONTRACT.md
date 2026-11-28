# FRYDAY Engine / Experience frontend contract

The current React frontend exercises Engine functionality. FRYDAY EXPERIENCE is developed independently and will be supplied as `FRYDAY-UI-FINAL.zip`. E15 will integrate it against this boundary. Engine code is owned here and must continue to work when the presentation is replaced.

## IMPLEMENTED — current in-process interface

| Consumer | Source and entry point |
| --- | --- |
| React or another colocated frontend | `createSceneSession(initial?: SceneState)` from `src/scene/sceneSession.ts` returns `getSnapshot(): SceneState`, `subscribe(notify: () => void): () => void`, `dispatch(command: SceneCommand): ToolResult`, and `transact(transaction: SceneTransaction): ToolResult`. |
| React host | Create one session per workspace and consume it with `useSyncExternalStore(session.subscribe, session.getSnapshot)`. Treat snapshots and command inputs as read-only. Use dispatch for typed actions. Transactions run synchronously against the latest snapshot, even when triggered after asynchronous work. |
| Viewport | Receives scene objects, selected ID, transform mode and interaction callbacks. Renderer objects are transient. Send completed gizmo edits via `setTransform`. Keep selection styling, orbit, local camera motion and animation state in the presentation. |
| Assistant and generation | Subscribe to status, transcript and generation callbacks. Text submission uses the same scene session as the viewport. HTTP calls use the current unversioned Express endpoint paths. |

Current shared domain types are in `src/types/scene.ts`. The source interfaces are authoritative. [Scene commands and state](SCENE-API.md) · [Assistant callbacks](ASSISTANT-EVENTS.md) · [HTTP and engineering boundary](ENGINEERING-API.md)

## PARTIAL — transport and state lifecycle

The integration is a TypeScript module boundary in one browser process. A reload loses the scene and history. Express does not host the scene session. The assistant state exposes coarse activity labels. A renderer failure is local to its asset and logged in the console. The current test frontend has no subscription to asset render status.

## PROPOSED — v1 frontend adapter

Use a small shared TypeScript module with a protocol version and capability flags when the standalone frontend is integrated. Keep existing unversioned endpoints and in-process calls during migration. Add fields compatibly within v1, make unknown event types safe to ignore, and negotiate a new major version for breaking changes. Commands and results should be authoritative and correlated by request ID. Rendering readiness and animation completion are presentation concerns.

```ts
type CameraRequestV1 = {
  requestId: string
  operation: 'frame-selection' | 'frame-objects' | 'reset-view'
  objectIds?: string[]
}
type CameraResultV1 = {
  requestId: string
  outcome: 'handled' | 'unsupported' | 'not-found'
}
```

Camera requests are optional local view intents. They never alter authored transforms or history. The Experience adapter validates object IDs and may honor reduced-motion settings. Test the replacement frontend with a synthetic project, a healthy and malformed GLB, tool events, and a voice transport fake before switching the test workspace. Preserve scene, AI, backend, CAD, and engineering capabilities and keep the existing test frontend available until parity is demonstrated.
