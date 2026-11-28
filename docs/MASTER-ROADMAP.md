# FRYDAY ENGINE master roadmap

Track A owns functional engineering work in this repository. Track B, FRYDAY EXPERIENCE, independently owns final brand, visual design, animation, landing page and immersive presentation. Treat the existing frontend as a functional test client. E15 is the integration point for the separately supplied frontend. Preserve working behavior and keep engine logic independent of visual lifecycles.

This supersedes the startup phase numbering for execution. The old roadmap remains available in Git at `df56670` and the earlier phase reports remain historical evidence. Numbering describes milestones. Pull E12/E13 prerequisites forward before exposing durable tenant data or enabling paid endpoints. Use local mocks and deterministic fixtures by default. Paid provider requests need explicit approval and a budget.

See [current status](CURRENT-STATUS.md), [integration contracts](integration/FRONTEND-CONTRACT.md) and [the exact next task](NEXT-TASK.md). E2 starts only on a separate request.

## E0 — Engine reconciliation and integration contracts

- **Existing implementation** — Git and prior phase evidence reconciled. Engine/Experience ownership and four integration contracts documented.
- **Missing functionality** — Keep evidence and contracts current as implementations change.
- **Dependencies** — Verified main, prior reports, and actual TypeScript interfaces.
- **Deliverables** — Engine rules, roadmap, contract set and resumable handoff.
- **Acceptance criteria** — Current APIs and proposals are distinguishable. Reconciled changes are recorded and committed.
- **Testing requirements** — Git diff review, documentation link checks and existing quality gates.

## E1 — Scene engine stabilization

- **Existing implementation** — Typed commands, undo/reset, batch operations, hidden recovery, stable IDs, latest-state dispatch and mock GLB decode.
- **Missing functionality** — Keep exercising the full interaction path in real browsers. Expand browser regression coverage where useful.
- **Dependencies** — E0, scene contracts, React/R3F/Drei and deterministic fixtures.
- **Deliverables** — A stable command session, gesture handling and per-asset error isolation.
- **Acceptance criteria** — One drag gives one undo, unrelated fields stay unchanged, async work preserves intervening edits, and an invalid GLB does not hide siblings.
- **Testing requirements** — Unit tests for commands and transforms, mocked asynchronous transactions, GLTFLoader decode, and browser interaction smoke.

## E2 — Conversational AI and real function calling

- **Existing implementation** — Local parser and tool catalogs. The canonical scene session can report committed results.
- **Missing functionality** — One runtime-validated registry, provider-neutral orchestration, tool-call policy, request/revision checks and acknowledgments.
- **Dependencies** — E1 scene safety, synthetic task corpus and mock adapter.
- **Deliverables** — A small typed tool execution path with contract tests. Paid smoke needs separate approval.
- **Acceptance criteria** — Fixture requests produce one allowed edit. Invalid or unconfirmed requests leave the session intact. Replies match commits.
- **Testing requirements** — Schema, authorization, stale revision, duplicate request and mocked dialogue cases.

## E3 — Realtime voice and visual awareness

- **Existing implementation** — Keyless local fallback, session bootstrap and mic acquisition.
- **Missing functionality** — Transport, transcript/playback/interruption, voice activity and user-approved scene or viewport context.
- **Dependencies** — E2 event and tool contracts, browser media support and privacy rules.
- **Deliverables** — Transport adapter and normalized voice/context events.
- **Acceptance criteria** — A controlled voice interaction performs one eligible edit and safely recovers on interruption or denial.
- **Testing requirements** — Synthetic audio, reconnect/replay tests, visual consent checks and text/voice parity.

## E4 — Generative 3D and asset pipeline

- **Existing implementation** — Express task routes, local polling/GLB, provider abstraction and scene descriptors.
- **Missing functionality** — Repair live create/status/delete normalization, enforce bounded polling and job/asset validation, persist owned assets and provenance.
- **Dependencies** — E1 fixture stability. E12/E13 storage and isolation before durable/shared assets. Explicit approval for provider spend.
- **Deliverables** — Offline provider contract tests, durable task and asset interfaces and sanitized render derivatives.
- **Acceptance criteria** — A supported concept asset is usable after URL expiry and reload, with isolated failure on bad inputs.
- **Testing requirements** — Stub API response matrix, malformed/large GLBs, timeouts, cache and tenant tests.

## E5 — Parametric CAD engine

- **Existing implementation** — Concept renderer and scene descriptors provide a display surface.
- **Missing functionality** — Separate Python geometry service, deterministic parameter specification, exact geometry and export.
- **Dependencies** — Units and axes, versioned jobs, licensing and an agreed round-trip format.
- **Deliverables** — One editable part family, such as a bracket, with artifacts and separate render meshes.
- **Acceptance criteria** — Parameter changes reproduce measured dimensions and the supported export round-trips independently.
- **Testing requirements** — Golden geometry, unit checks, timeout and unsupported input tests.

## E6 — Mechanical assemblies and constraints

- **Existing implementation** — Flat scene records carry parent metadata.
- **Missing functionality** — Rigid instances, coordinate frames, mates, constraints and revision-aware solving.
- **Dependencies** — E5 supported geometry, stable IDs and unit conventions.
- **Deliverables** — Assembly data model, basic mate solver and known-result fixture.
- **Acceptance criteria** — Moving an instance obeys supported constraints and inconsistent constraints have explicit outcomes.
- **Testing requirements** — Transform composition, under/overconstraint and undo/reload cases.

## E7 — Spatial reasoning and collision detection

- **Existing implementation** — Prototype transforms only.
- **Missing functionality** — Candidate placement, spatial relationships, exact or approximate clearance and collision checks.
- **Dependencies** — E5/E6 with valid geometry units, tolerances and frames.
- **Deliverables** — Typed query results and a motor-placement assembly scenario.
- **Acceptance criteria** — Known collisions and clearances match fixtures within tolerance, with approximation and uncertainty visible.
- **Testing requirements** — Geometry golden cases, flipped axes, unit conversions and boundary tolerances.

## E8 — Engineering calculation engine

- **Existing implementation** — Engineering-result contract sketches.
- **Missing functionality** — Versioned deterministic calculations, dimensional analysis and assumptions for narrow cases.
- **Dependencies** — Supported units, source methods and qualified domain review.
- **Deliverables** — One bounded calculation library and traceable outputs.
- **Acceptance criteria** — An independent implementation reproduces outputs for documented inputs and tolerances.
- **Testing requirements** — Reference calculations, dimensional mismatch, invalid inputs and sensitivity.

## E9 — Civil and Mechanical Engineering knowledge and RAG

- **Existing implementation** — No retrieval corpus or service.
- **Missing functionality** — Curated retrieval with citations, edition/applicability, permission controls and abstention.
- **Dependencies** — Licensed material, source metadata and target query set. Use local evaluation first.
- **Deliverables** — Source register, retrieval adapter and reviewed evaluation set.
- **Acceptance criteria** — Answers link to verifiable passages with edition and applicability, or state insufficient evidence.
- **Testing requirements** — Citation fidelity, stale or missing source, prompt injection and access isolation.

## E10 — Engineering verification

- **Existing implementation** — Conceptual report contracts and documented evidence rules.
- **Missing functionality** — Independent reproduction, review workflow, revisions and limitations for results.
- **Dependencies** — E7/E8 supported methods, E9 evidence when applicable and reviewed reference cases.
- **Deliverables** — Versioned verification records with pass, fail and indeterminate outcomes.
- **Acceptance criteria** — Reviewers can trace a decision from inputs and methods to independent evidence without relying on an LLM.
- **Testing requirements** — Adversarial inputs, disagreement, stale revision and reference reproducibility.

## E11 — Engineering simulation

- **Existing implementation** — No simulation solver integration.
- **Missing functionality** — One supported analysis with explicit boundary conditions, materials and convergence evidence.
- **Dependencies** — E5–E8 geometry and calculations, E10 review protocol and solver selection.
- **Deliverables** — Isolated bounded solver and benchmark fixtures.
- **Acceptance criteria** — Supported reference case reproduces results within stated limits, and nonconvergence is reported.
- **Testing requirements** — Analytic comparison, mesh sensitivity, limit enforcement and invalid input.

## E12 — Project persistence and database

- **Existing implementation** — Scene snapshots are in memory only.
- **Missing functionality** — Versioned projects, revisions, stable asset references, migrations and backups.
- **Dependencies** — Scene schema, E4 asset ownership contract and E13 auth before shared use.
- **Deliverables** — Repository/storage implementation and project save/load API.
- **Acceptance criteria** — Reload restores a revision accurately. Concurrent saves detect conflicts.
- **Testing requirements** — Round-trip, migration, recovery, conflict and tenant access tests.

## E13 — Authentication, security and usage management

- **Existing implementation** — Server-only keys and local per-IP throttle.
- **Missing functionality** — Identity, project/asset ownership, tool authorization, quotas, secrets and audit records.
- **Dependencies** — Project/job contracts and threat model. Pull controls forward before shared data or paid access.
- **Deliverables** — Auth boundary, spend guardrails and operational security checks.
- **Acceptance criteria** — Unauthorized access and over-budget jobs fail with no side effects.
- **Testing requirements** — Cross-tenant requests, least privilege, quotas, session expiry and secret checks.

## E14 — Production infrastructure and deployment

- **Existing implementation** — Vite production build and Express development entry point.
- **Missing functionality** — CI/CD, staging, monitored workloads, backups and rollback.
- **Dependencies** — E12/E13 production dependencies, storage, secret manager and monitoring choices.
- **Deliverables** — Reproducible deploy, health/alerts and recovery runbooks.
- **Acceptance criteria** — Staging meets agreed isolation and recovery checks within cost ceilings.
- **Testing requirements** — Deploy smoke, load, restoration and rollback drills.

## E15 — Final FRYDAY EXPERIENCE integration

- **Existing implementation** — Functional test frontend and draft versioned contracts.
- **Missing functionality** — Integrate the separately supplied FRYDAY-UI-FINAL.zip without losing Engine capabilities.
- **Dependencies** — Experience artifact and validated capability matrix for Engine features.
- **Deliverables** — Adapter between final frontend and Engine plus parity evidence.
- **Acceptance criteria** — Previously working scene, AI, backend, CAD and engineering flows pass against the replacement UI.
- **Testing requirements** — Contract compatibility, accessibility of functional controls, event replay and end-to-end parity.

## E16 — Product validation and startup launch

- **Existing implementation** — Prototype baseline, positioning and demo storyboard.
- **Missing functionality** — Closed pilots, measured workflow value, documented limitations and launch readiness.
- **Dependencies** — Secure staging, reviewed workflows, repeatable demo and evidence-backed release criteria.
- **Deliverables** — Pilot findings, versioned demo, cost and support plan, and release evidence.
- **Acceptance criteria** — Pilot and investor claims trace to observed evidence. Demo and rollback are rehearsed.
- **Testing requirements** — Moderated task studies, pinned demo rehearsals, fact checks and regression gates.
