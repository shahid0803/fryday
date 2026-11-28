# Scene API

## IMPLEMENTED — current TypeScript contract

`src/types/scene.ts` defines `SceneObject`, `SceneSnapshot`, `SceneState`, `SceneCommand`, `TransformUpdate`, `SceneContext` and `ToolResult`. `src/scene/sceneTools.ts` exports:

```ts
createInitialScene(): SceneState
executeSceneCommand(scene: SceneState, command: SceneCommand): { scene: SceneState; result: ToolResult }
getSceneContext(scene: SceneState): SceneContext
applySceneTool(scene: SceneState, toolName: string, args?: Record<string, unknown>): { scene: SceneState; result: ToolResult }
```

`applySceneTool` is the legacy adapter. It provides limited validation. Typed commands are intended for trusted callers. Current `ToolResult` has `success: boolean` and optional `action`, `objectId`, `objectIds`, `message`, `error`, and `details`.

| Command discriminant | Other fields |
| --- | --- |
| `selectObject`, `hideObject`, `showObject`, `removeObject` | `objectId: string` |
| `hideObjects`, `showObjects`, `removeObjects` | `objectIds: string[]` |
| `moveObject`, `rotateObject`, `scaleObject` | `objectId` and the corresponding `position`, `rotation`, or `scale` tuple |
| `setTransform` | `objectId` and any of those three optional tuples |
| `createObject` | Required `objectId`, `name`. Optional `objectType`, transform tuples, `parentId`, `metadata`, `assetUrl`, `thumbnailUrl`, `generated`. |
| `insertGeneratedAsset` | `asset: { id: string; name: string; modelUrl: string; thumbnailUrl?: string }` plus optional asset transform tuples. |
| `resetScene`, `undoScene` | No additional fields. |

- Objects contain `id`, `name`, `type`, `visible`, position/rotation/scale triples and optional parent, metadata and asset fields. Position is in prototype scene units, rotation is Euler radians (Three.js default XYZ), and scale is dimensionless. Units are not calibrated for engineering.
- `SceneState` contains `scene: string`, `selectedId: string`, `objects: SceneObject[]`, and `history: SceneSnapshot[]`. Snapshots contain the first three fields. The empty-object fallback can leave a selected ID with no matching object. Read selection through object lookup rather than assuming it exists.
- Exact object IDs precede normalized names and fuzzy aliases. Hidden objects remain in state and can be shown again. Batch mutations snapshot once. Selection alone does not snapshot. The newest-first history keeps up to 25 entries. Reset creates a snapshot and undo restores it. No redo.
- Gizmo release submits only the selected mode's field with finite, unrounded values. Changes below the existing command epsilon may be treated as unchanged. A no-op transform adds no history entry.
- A generated object is a `generated-model` descriptor with `generated: true` and `assetUrl`. Insertion normalizes and suffixes collisions and returns the assigned ID. Renderer normalization is a display operation independent of authored transforms.
- The scene session commits successful results synchronously. Rejections do not replace the published snapshot. Pure reads such as context omit geometry buffers. UI components can render stale data briefly while React updates, so handlers must dispatch against the current session.

## PARTIAL

There are no scene HTTP endpoints, durable revisions, hierarchy transform inheritance, multi-user locks or external runtime schema validation. `parentId` is metadata. Never pass untrusted model arguments directly to the scene command union. The default scene describes editable render nodes with approximate positions and dimensions.

## PROPOSED — v1 validated tools and project persistence

```ts
type SceneToolProposalV1 = {
  version: 1
  requestId: string
  expectedRevision: string
  tool: string
  arguments: unknown
}
type SceneToolOutcomeV1 =
  | { version: 1; requestId: string; ok: true; revision: string; affectedObjectIds: string[] }
  | { version: 1; requestId: string; ok: false; code: string; message: string }
type ProjectSnapshotV1 = {
  schemaVersion: 1
  projectId: string
  revision: string
  scene: Pick<SceneState, 'scene' | 'selectedId' | 'objects'>
  assetIds: string[]
}
```

E2 should validate schemas, finite values, exact target IDs, confirmation and any applicable authorization before dispatch. A retry with the same request ID must never duplicate a mutation. E12 should persist immutable project revisions with optimistic concurrency and private stable asset references. Define a persisted asset representation before writing records so ephemeral provider URLs never become identifiers. Persisted history, conflict handling, and schema migrations have separate acceptance tests. No v1 wire endpoint exists today.
