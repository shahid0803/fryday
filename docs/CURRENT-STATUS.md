# FRYDAY ENGINE current status

E0 and E1 are complete. E1-FINAL started from clean `main` at `b7d3657`, synchronized with GitHub. FRYDAY EXPERIENCE remains a separate track, with the current frontend serving as an Engine test client. See the [interactive acceptance report](E1-FINAL-REPORT.md) and historical [Phase 0 baseline](PHASE-0-REPORT.md) and [Phase 2 report](PHASE-2-REPORT.md).

| Subsystem | Status | Evidence and limitations |
| --- | --- | --- |
| Functional frontend and bike | Implemented, browser verified | Existing React workspace with seven procedural objects, hierarchy, telemetry and assistant. Verified the local viewport and controls in the E1-FINAL browser run. |
| Canonical state and commands | Implemented, unit verified within prototype | In-memory typed scene, clone-before-command, selection, add/remove, transforms, visibility, batch commands and generated insertion. Snapshot cloning is broad and potentially costly. `parentId` is metadata, with flat rendering and no assembly semantics. |
| Undo/reset, generated IDs, batch and visibility | Implemented, unit verified | 25-snapshot limit, reset is reversible, collisions receive distinct IDs, and exact IDs now precede fuzzy aliases. Batch removal is atomic. Hidden objects remain recoverable. No redo or durable history. |
| Selection and transforms | Browser and regression verified | Repeated selection preserved authored scale. Real translate, rotate and scale drags each committed only their field and required one undo. An R3F click-distance guard keeps overlapping meshes from stealing selection after a drag. |
| Local assistant and dispatch | Fixed, unit verified | Manual changes, parsed local text and asynchronous generation results use the same scene session and read latest state on commit. Verified acknowledgments and preservation of intervening edits. Broad generation intent can still intercept some bike prompts. |
| AI tool registry | Scaffolding | Two overlapping catalogs and the legacy tool adapter. No model-driven transport, single runtime-validated registry, authorization policy or reliable tool result loop. |
| Realtime voice | Mock/no-key route verified, realtime missing | Local fallback, session route and microphone acquisition. No end-to-end transport, streamed transcription, playback, or event dispatch. Provider compatibility and live audio unverified. |
| Express | Implemented, spot-verified | Vite proxy, health, realtime session, create/poll/cancel routes. Local smoke verified health, no-key fallback, prompt validation and mock create/poll. |
| Mock 3D | Implemented, browser verified | The local task progressed, its tracked GLB visibly rendered beside the bike, and the generated object was selected, transformed, hidden, restored, removed and recovered with undo. Both keys were blank. |
| Live Meshy | Broken create contract, confirmed with stub | `createTask` expects a full task, while the documented create response has `result` with the task ID. Real service, cancellation semantics and live asset delivery were not exercised. [Meshy Text to 3D API](https://docs.meshy.ai/en/api/text-to-3d) |
| Generated assets / GLB | Per-asset isolation, browser verified | An invalid local asset produced a red wireframe without hiding sibling objects or breaking controls. The failed object could be moved and removed. Asset ownership, persistence and remote lifecycle are E4/E12 work. |
| Server typing | Implemented, gate verified | `tsconfig.node.json` includes `server/**/*.ts`. No scope expansion was needed. |
| Engineering features | Missing | Parametric CAD, export, assemblies, constraints, unit-aware measurements, engineering retrieval/calculation/simulation, and review workflows. |
| SaaS and observability | Missing beyond basics | No accounts, tenant-scoped authorization, project saves, asset ownership, spend guard or production monitoring. CORS is open and rate limiting is process-local. |

Quality gates passed with 30 tests across 5 files. The production build retains a chunk-size warning. No OpenAI or Meshy requests were made. E2.1 is ready to start as a separately requested, mock-first text task. See [next task](NEXT-TASK.md) and [integration contracts](integration/FRONTEND-CONTRACT.md).
