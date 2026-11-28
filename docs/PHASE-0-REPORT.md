# FRYDAY Phase 0 — Repository reconciliation

Baseline checked 2026-11-29 on Windows with Node 24.18.0, npm 11.16.0, and Git 2.55.0.windows.2. Application source and lockfile were held at the verified baseline for this task.

## Git and reconciliation

- Fresh clone of [shahid0803/fryday](https://github.com/shahid0803/fryday/tree/7ab85201b8496649faad0911751a85bf1bcd5dd7) in `work/fryday-git`. Both origin URLs are `https://github.com/shahid0803/fryday.git`. Initial checkout was clean on `main`, tracking `origin/main`, with zero ahead/behind. Remote default branch and HEAD were independently checked with `git ls-remote --symref origin HEAD`.
- Verified source revision `7ab85201b8496649faad0911751a85bf1bcd5dd7` (PR #3 merge). Relevant history from newest to oldest includes `72c129a` (feature-branch merge), `978323c` (scene state and mock), `0ef3d30` (scene commands), `afaa29b` (cinematic shell), `b819801` (early audit), and `6520f66` (text-to-3D).
- Compared the pristine ZIP and interrupted Codex copy with the clone. ZIP copies lack Git metadata. The interrupted copy contains alternate scene updates and dispatch, per-asset error boundary edits, a different GLB fixture, separate server typing, and extra client/route/provider tests. Keep both ZIP copies intact. They are reference material for selective reuse after review, with no code imported into this documentation commit. The earlier 32-test result and inconclusive UI interaction belonged to the interrupted ZIP copy, outside this Git baseline.
- The clone has one npm lockfile and no other package-manager lockfiles. `npm ci` preserved the lockfile. Tracked environment configuration consists of `.env.example` with placeholders. The 604-byte mock fixture is already tracked despite the blanket GLB ignore pattern.

## Reproduced quality gates

| Check | Result |
| --- | --- |
| `npm ci --no-audit --no-fund` | Exit 0, 231 packages installed from the lockfile. npm reported an esbuild lifecycle approval notice. |
| `npm run typecheck` | Exit 0. The project references cover client, Vite config and `server/**/*.ts`. |
| `npm run lint` | Exit 0. Oxlint. |
| `npm test` | Exit 0, 22 tests in 2 files. Scene commands/parser and mock provider completion/cancel. |
| `npm run build` | Exit 0. Vite reported a 1,277.43 kB JS chunk (348.24 kB gzip), above its 500 kB warning threshold. |
| Integration smoke | No committed integration script or browser suite. A scratch harness used local Express, a Vite proxy, the actual polling client, Three.js GLTFLoader and scene commands. Results below. |

The separate scratch check verified health HTTP 200, the keyless realtime mock response, short-prompt HTTP 400, mock task completion with client status `READY`, and fixture delivery HTTP 200. Command-level insertion, selection and undo worked with the returned asset descriptor. Three.js rejected the actual served GLB with `Unexpected non-whitespace character after JSON at position 530`. The JSON chunk ends with a space followed by two NUL bytes. Replacing the NUL bytes with spaces in memory allowed the loader to parse a mesh. Repository bytes were left intact. The committed provider tests check the URL, so they miss the decode failure.

A separate stubbed Meshy create call returned `{ result: "fixture-provider-id" }`; the adapter returned undefined ID and status. Meshy documents the create response as a task ID under `result`. The client rejects the malformed normalized task. No OpenAI or Meshy service calls were made. [Meshy Text to 3D API](https://docs.meshy.ai/en/api/text-to-3d)

## Earlier reports vs. the merge

- The [September 21 Phase 0 report](https://github.com/shahid0803/fryday/blob/7ab85201b8496649faad0911751a85bf1bcd5dd7/docs/PHASE-0-REPORT.md) and [architecture audit](ARCHITECTURE-AUDIT.md) describe the original eight-test prototype. Single-word undo, hidden rows, batch tyre commands, and gizmo commit wiring have since appeared. The Meshy create mismatch and missing realtime transport remain.
- The September 24 Codex ZIP audit documented in-place changes, broken reset undo, duplicate generated IDs, incomplete mock, and client-only typechecking. The clone has copied command state, retained reset history, safe generated IDs, a mock task URL, and server typechecking. The URL's presence did not establish asset validity.
- The [September 26 Phase 2 report](PHASE-2-REPORT.md) claims render scaling and per-asset GLB isolation were fixed. On merged `main`, `Viewport.tsx` still scales the selected group by 1.03 and reads that scale on mouse-up. Its error and suspense boundaries wrap the mapped object set. The documented command name `transformObject` is actually `setTransform` here. The historical phase names differ from the startup roadmap.
- [UI design system](UI-DESIGN-SYSTEM.md) and the merged component tree support retaining the cinematic shell. This baseline built the shell. The current interaction and accessibility acceptance still need browser evidence.

See [current status](CURRENT-STATUS.md) for feature-level confidence and open issues, [architecture](ARCHITECTURE.md) for future boundaries, [roadmap](MASTER-ROADMAP.md) for phases, and [next task](NEXT-TASK.md) for the narrow implementation handoff.
