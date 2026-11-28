# FRYDAY decision log

| ID | Decision | Rationale and revisit condition |
| --- | --- | --- |
| D-001 | Use freshly verified Git `main` as the source baseline. Preserve both ZIP trees separately. | Git contains merged work and history. Port isolated ZIP changes only when a regression justifies them and the diff is reviewed. |
| D-002 | Keep React, TypeScript, Vite, React Three Fiber, Three.js, Drei, Express and the existing command/provider boundaries. | Working foundations are already present. Consider a new dependency only when a verified requirement cannot be met with the existing stack at reasonable cost. |
| D-003 | Close local import and authoring regressions before enabling model-driven mutations. | Existing tests missed a corrupt fixture and persisted display scale. A repeatable browser gate is a prerequisite for orchestration. |
| D-004 | Use one validated tool registry and a provider-neutral event contract. | Keep manual, text and voice changes equivalent, reviewable and replay-safe. Revisit the transport implementation independently of command semantics. |
| D-005 | Separate conceptual mesh assets from versioned parameterized CAD behind a Python service. | Rendering, exact geometry, provenance and editability differ. Select a kernel and exports using licensing and golden-case results. |
| D-006 | Use explicit units, constraint tolerances and independent verification for engineering outputs. | Generative AI can help interact with the system. Repeatable geometry/calculation and qualified review supply engineering evidence. |
| D-007 | Default development to local deterministic checks and an offline provider path. | This prevents credit use and shortens iteration. Paid smoke testing requires explicit authorization and budget per provider. |
| D-008 | Preserve older reports as historical records. Startup phase numbering is superseded by D-009. | Earlier reports reuse phase numbers for different objectives. See [Phase 0 evidence](PHASE-0-REPORT.md). |
| D-009 | Use E0–E16 for FRYDAY ENGINE. Experience owns final brand and visuals independently. | The current frontend is a functional Engine test client. Integrate the supplied `FRYDAY-UI-FINAL.zip` at E15 against tested contracts. |
| D-010 | Keep one in-process scene session for manual, parsed text and generated asset commits. | The dispatcher obtains the latest snapshot and returns results synchronously without timing assumptions in React updaters. Keep the existing command union and snapshot behavior. |
| D-011 | Document versioned proposals separately from current runtime contracts. | Use `src/types/scene.ts` for existing shared types. Introduce negotiated v1 event and tool envelopes with the owning phase, without breaking local callbacks or existing HTTP paths. |
| D-012 | Verify assets at separate transport, decode and render boundaries. | An HTTP 200 or READY status does not prove a GLB renders. Keep the Three.js byte-level regression, isolate fallback per object, and verify pointer and visual behavior in-browser as a separate acceptance check. |
