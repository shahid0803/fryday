# Next task — Verify the local GLB import

- **Current phase** — Startup Phase 0 documentation and baseline complete. Phase 1 awaits a separate implementation request.
- **Last completed task** — Reconciled the GitHub checkout, ZIP and prior work. Ran baseline gates and reproduced invalid GLB padding and the separate Meshy create-contract mismatch offline.
- **Exact next task** — Repair the tracked local fixture and add a regression that decodes its exact bytes with the installed Three.js `GLTFLoader`. Smoke-test the import in a real local FRYDAY browser session with provider credentials empty. Start with this single fix. Leave transform, error isolation, provider contracts and voice for subsequent scoped tasks.
- **Relevant files** — `public/mock-assets/mock-cube.glb`, `server/3d/index.test.ts`, `server/3d/index.ts`, `src/ai/generationClient.ts`, `src/components/Viewport.tsx`, and `docs/CURRENT-STATUS.md`.
- **Known blockers** — Invalid NUL padding in the GLB JSON chunk blocks import. Shared error boundaries can hide other objects. The selection group scale can contaminate `setTransform`. Meshy create normalization is independently broken. Avoid the old ZIP code as an implementation base. Compare individual changes if useful.
- **Latest test results** — `npm ci`, typecheck, lint, Vitest (22/22), and build passed at the source baseline. Independent local integration reached READY and downloaded the GLB, but decode failed. Mocked provider response reproduced missing ID/status.
- **Uncommitted changes at handoff drafting** — Phase 0 documentation only. The verified source and lockfile are unchanged. The separate ZIP copy contains experiments outside Git. Run `git status --short --branch` to confirm the live state before editing.
- **Last verified source commit** — `7ab85201b8496649faad0911751a85bf1bcd5dd7` on `main`. The docs-only commit containing this file may be newer. Check it with `git log -1 --oneline`.

## Completion criteria

1. Add the decode assertion and demonstrate failure against the current fixture. Correct or regenerate the tiny local file so it decodes and exposes at least one mesh. Keep the existing URL and provider interface.
2. Set `ENABLE_3D_MOCKS=true` and explicitly blank `OPENAI_API_KEY` and `MESHY_API_KEY` in the local launch environment. Start `npm run dev:full` from the Git checkout. Verify the no-key assistant response and local mock provider before submitting `generate a 3D cube`.
3. Observe the asset in the rendered viewport, confirm its generated scene row is selected and the bike stays visible, then undo insertion and confirm the row disappears. Record actual observations and any failure. Run typecheck, lint, test and build. Document remaining limitations and stop at the boundary of this task.
