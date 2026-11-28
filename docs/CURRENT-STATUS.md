# FRYDAY current status

Phase 0 baseline on 2026-11-29 | `main` / `7ab85201b8496649faad0911751a85bf1bcd5dd7`. This assessment grades specific capabilities by evidence. A passing unit test or a prior report alone does not establish a working browser flow.

| Subsystem | Status | Evidence and limitations |
| --- | --- | --- |
| Cinematic UI and bike | Implemented, build verified | React shell, seven procedural objects, viewport, scene hierarchy, telemetry, command bar, assistant feed and intro. Project, History and Settings tabs have no distinct workspace. Interaction and accessibility not reverified in a browser on this commit. |
| Canonical state and commands | Implemented, unit verified within prototype | In-memory typed scene, clone-before-command, selection, add/remove, transforms, visibility, batch commands and generated insertion. Snapshot cloning is broad and potentially costly. `parentId` is metadata, with flat rendering and no assembly semantics. |
| Undo/reset and generated IDs | Implemented, unit verified | 25-snapshot limit, reset preserves pre-reset state, collisions get distinct generated IDs, and insertion is reversible. No redo or durable history. |
| Selection and transforms | Partial, defect visible in source | Mouse-up dispatches `setTransform`. Selected group scale is multiplied by 1.03 and can be captured as authored scale. Direct App handlers use render-closure state. Actual pointer drags, one-entry undo and same-frame dispatch interactions remain unverified. |
| Text commands | Partial, parser verified | Local regex and aliases cover bike commands including `remove both tyres` and `undo`. Broad generation intent may intercept bike prompts. `RealtimeAIClient` assigns a command result inside a React updater and reads it immediately outside, so acknowledgments depend on updater timing. No browser test of this boundary. |
| AI tool registry | Scaffolding | Two overlapping catalogs and the legacy tool adapter. No model-driven transport, single runtime-validated registry, authorization policy or reliable tool result loop. |
| Realtime voice | Mock/no-key route verified, realtime missing | Local fallback, session route and microphone acquisition. No end-to-end transport, streamed transcription, playback, or event dispatch. Provider compatibility and live audio unverified. |
| Express | Implemented, spot-verified | Vite proxy, health, realtime session, create/poll/cancel routes. Local smoke verified health, no-key fallback, prompt validation and mock create/poll. |
| Mock 3D | Mock task works, viewport import blocked | Client polls to `READY` and Vite serves the tracked fixture. GLTFLoader rejects its JSON padding. Mock flag applies outside production only when a Meshy key does not take priority. Cancellation is provider-unit-tested. |
| Live Meshy | Broken create contract, confirmed with stub | `createTask` expects a full task, while the documented create response has `result` with the task ID. Real service, cancellation semantics and live asset delivery were not exercised. [Meshy Text to 3D API](https://docs.meshy.ai/en/api/text-to-3d) |
| Generated assets / GLB | Partial | Descriptor insertion, selection, transformability in command state and undo are covered. Shared viewport boundaries can replace all mapped objects for one failed asset. No durable project or asset store, ownership, local import or reliable remote asset lifecycle. |
| Engineering features | Missing | Parametric CAD, export, assemblies, constraints, unit-aware measurements, engineering retrieval/calculation/simulation, and review workflows. |
| SaaS and observability | Missing beyond basics | No accounts, tenant-scoped authorization, project saves, asset ownership, spend guard or production monitoring. CORS is open and rate limiting is process-local. |

Preserve the React/TypeScript/Vite workspace, Three.js/R3F/Drei abstractions, Express routes, typed command union, bike fixture, mock provider interface, and existing tests. Read [Phase 0 evidence](PHASE-0-REPORT.md) for reproduced outcomes and [next task](NEXT-TASK.md) for the first repair. No supported aggregate completion percentage is inferred from the historical reports.
