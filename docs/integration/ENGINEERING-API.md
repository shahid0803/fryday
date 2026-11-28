# Engineering API and HTTP boundary

## IMPLEMENTED — current Express routes

These are unversioned local-development routes in `server/index.ts`. Vite proxies `/api` to port 3001 by default.

| Route | Current behavior |
| --- | --- |
| `GET /api/health` | HTTP 200 with `{ ok: true, status: 'online' }`. |
| `POST /api/realtime/session` | No key returns HTTP 200 with local `mode: 'mock'`, message, and null session. A configured server attempts provider bootstrap and returns `mode: 'realtime'` with its session response or `mode: 'error'` with details. Client transport is separate and missing. |
| `POST /api/3d/text-to-3d` | JSON input `TextTo3DRequest`. Checks prompt length and requires a string preview task ID for refine. Returns HTTP 202 with `{ ok: true, task }`. Advertised failure paths include 400 validation, 429 process-local IP throttle, 503 no provider, 502 provider failure. |
| `GET /api/3d/tasks/:taskId` | HTTP 200 on success with `{ ok: true, task }`. |
| `POST /api/3d/tasks/:taskId/cancel` | HTTP 200 with task on cancellation success. The current client does not expose a cancel control. Mock cancellation removes the task so subsequent polling fails. |

`TextTo3DRequest` has `prompt: string`, optional `mode: 'preview' | 'refine'`, `previewTaskId`, and `texturePrompt`. `TextTo3DTask` has `id`, `status: 'PENDING' | 'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED' | 'CANCELED'`, numeric `progress`, provider tag, and optional `modelUrl`, `thumbnailUrl`, and `error`. The provider interface supplies asynchronous `createTask(input)`, `getTask(taskId)`, and `cancelTask(taskId)`. Structured operational errors use `{ ok: false, error: string }` where handled by the routes. Defaults such as Express malformed JSON responses can differ.

## PARTIAL

The mock route works with `ENABLE_3D_MOCKS=true`, nonproduction Node mode and both provider keys blank. The live Meshy creation adapter has a known response mismatch. HTTP routes have no tenant ownership layer, durable storage or production usage controls. Prototype scene coordinates, GLB appearance and telemetry cannot establish engineering dimensions.

## PROPOSED — typed engineering results

The planned versioned contracts below describe future domain messages. No calculation, collision, CAD, project or verification HTTP routes exist today.

```ts
type GeometryRefV1 = { projectId: string; revision: string; objectId: string; frameId: string }
type QuantityV1 = { value: number; unit: string }
type MeasurementV1 = {
  subject: GeometryRefV1
  target?: GeometryRefV1
  kind: 'distance' | 'angle' | 'dimension'
  value: QuantityV1
  tolerance: QuantityV1
  methodVersion: string
  basis: 'concept-approximation' | 'cad'
}
type SpatialRelationshipV1 = {
  from: GeometryRefV1
  to: GeometryRefV1
  relation: 'near' | 'inside' | 'intersects' | 'disjoint' | 'indeterminate'
  evidenceIds: string[]
}
type CollisionResultV1 = {
  pair: [GeometryRefV1, GeometryRefV1]
  outcome: 'clear' | 'contact' | 'overlap' | 'indeterminate'
  clearance?: QuantityV1
  tolerance: QuantityV1
  solverVersion: string
  limitations: string[]
}
type VerificationResultV1 = {
  outcome: 'pass' | 'fail' | 'indeterminate'
  inputRevision: string
  methodVersion: string
  assumptions: string[]
  sources: Array<{ id: string; version: string; locator: string }>
  evidenceIds: string[]
  independentCheck: 'pending' | 'matched' | 'disagreed'
  limitations: string[]
}
```

Use explicit units, coordinate frames, geometry revisions, algorithm versions, deterministic computation, and independent reference cases. The Python geometry service owns parameterized geometry and engineering exports when implemented. Concept meshes remain visual references unless a method explicitly supports them with stated uncertainty. AI can explain results and request validated operations. It cannot certify results or substitute for independent review. Future project and asset APIs require authorization, validated schema versions and revision checks. See the [scene persistence sketch](SCENE-API.md).
