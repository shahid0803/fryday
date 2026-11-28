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
| D-008 | Use startup phase numbering for forward planning and preserve older reports as historical records. | Earlier reports reuse phase numbers for different objectives. The new roadmap links completion to the current baseline. See [Phase 0 evidence](PHASE-0-REPORT.md). |
