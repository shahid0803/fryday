# FRYDAY master roadmap

This roadmap uses the startup handoff phase numbers. Historical reports used different numbers. The November 29 reconciliation verified the source revision in [current status](CURRENT-STATUS.md). Preserve existing behavior that meets acceptance and skip reimplementation. The exact next task is [local GLB import](NEXT-TASK.md).

Treat the numbers as delivery milestones. Pull forward tenant isolation before shared storage or external pilots, and validate typed tool calling before live voice. Every phase uses credit-free defaults and explicit release evidence. Relative paths ending in /** indicate proposed boundaries, subject to review.

## Phase 0 — Repository reconciliation

- **Status** — Complete for the source baseline and documentation.
- **Objective** — Establish a source-backed, resumable baseline.
- **Prerequisites** — Verified remote access, supplied ZIP and historical reports.
- **Features** — Compare revisions, reproduce gates, record known failures and commit the handoff.
- **Likely files** — AGENTS.md, docs/**
- **Architecture decisions** — Git main is authoritative. Preserve the ZIP as reference.
- **Dependencies** — Git, npm lockfile, existing local toolchain.
- **Security risks** — Credential exposure and accidentally overwriting repository history.
- **API cost** — Zero provider credits.
- **Testing strategy** — Clean clone, actual gates, local service/loader smoke and stubbed provider contract.
- **Acceptance criteria** — Record exact revision, gate outcomes, gaps and one bounded next task.
- **Exclusions** — Application edits and live paid tests.
- **Deliverables** — Baseline report, status, architecture, decisions, roadmap and startup docs.

## Phase 1 — Core scene engine stabilization

- **Status** — Partial.
- **Objective** — Make the existing workspace reliably editable and testable.
- **Prerequisites** — Phase 0 evidence. Start with the tracked GLB decode failure.
- **Features** — Repair fixture and prove browser import. In separate tasks, isolate failed assets, fix authored scale/gizmo commit and unify state dispatch and result acknowledgments.
- **Likely files** — public/mock-assets/mock-cube.glb, server/3d/index.test.ts, src/App.tsx, src/components/Viewport.tsx, src/scene/**, src/ai/realtimeClient.ts
- **Architecture decisions** — Keep canonical command state, pure command evaluation, 25-entry history and transform commits on drop. Preserve tested batch/reset/ID behavior.
- **Dependencies** — Existing Three.js, R3F/Drei, Vitest and local server.
- **Security risks** — Invalid asset input, lost updates and accidental destructive commands.
- **API cost** — Zero. Real provider credentials stay empty.
- **Testing strategy** — Fixture decode regression, browser import and undo, browser drag and selection tests, replay and batch command tests.
- **Acceptance criteria** — Existing gates stay green. Import renders with bike visible. Bad assets are isolated. One drag yields one undo and translate/rotate preserve authored scale. Command acknowledgments match actual changes.
- **Exclusions** — New state manager, real providers, CAD or UI redesign.
- **Deliverables** — Fixture repair evidence, scene dispatch and viewport regressions, repeatable browser smoke.

## Phase 2 — Professional cinematic UI/UX

- **Status** — Cinematic shell shipped, acceptance pending.
- **Objective** — Make the working edit loop understandable and accessible.
- **Prerequisites** — Stable Phase 1 edit and import paths.
- **Features** — Retain visual system. Polish focus, reduced motion, loading/error feedback, responsive panels and clear object/command status. Label or defer inactive tabs.
- **Likely files** — src/components/**, src/App.css, src/index.css, docs/UI-DESIGN-SYSTEM.md
- **Architecture decisions** — Prioritize legibility, keyboard navigation and reliable feedback over visual effects.
- **Dependencies** — Design baseline and agreed desktop/mobile test matrix.
- **Security risks** — Invisible controls, misleading AI or engineering-ready status, external font availability/privacy.
- **API cost** — Zero provider credits.
- **Testing strategy** — Keyboard and screen-reader checks, responsive/browser smoke, render performance and asset states.
- **Acceptance criteria** — A first-time operator can complete the bike demo with clear selection, success and error feedback at supported widths.
- **Exclusions** — New visual identity, extra tabs without functionality, voice implementation.
- **Deliverables** — UX checklist, scoped fixes and repeatable demo flow.

## Phase 3 — Conversational AI and tool calling

- **Status** — Scaffold only.
- **Objective** — Map text into safe, auditable scene edits.
- **Prerequisites** — Phase 1 dispatcher, stable IDs and Phase 2 feedback.
- **Features** — Provider-neutral chat interface, mock provider, validated tool registry, confirmations, contextual prompts and committed results.
- **Likely files** — src/ai/**, src/scene/sceneTools.ts, src/types/scene.ts, server/ai/**
- **Architecture decisions** — Use explicit tool proposals, stable target IDs, revision checks and idempotency. Keep local command mode.
- **Dependencies** — Runtime schema validation, small scenario corpus, approved provider selection.
- **Security risks** — Injection, unintended deletion, context leakage, replay and cost amplification.
- **API cost** — Offline by default. Live validation only with approval and a capped evaluation set.
- **Testing strategy** — Schema, policy, stale revision and replay tests plus deterministic end-to-end transcripts.
- **Acceptance criteria** — Fixture conversations perform expected edits once. Invalid or unauthorized proposals make no changes. UI reports actual tool outcomes.
- **Exclusions** — Voice, live visual uploads, general reasoning and autonomous loops.
- **Deliverables** — Validated registry, mock orchestration and evaluation suite.

## Phase 4 — Real-time voice and visual awareness

- **Status** — Session scaffold only.
- **Objective** — Give voice users the same safe edit workflow.
- **Prerequisites** — Phase 3 registry and transport-agnostic events.
- **Features** — Session negotiation, streaming audio/transcripts, playback, interruption and limited selected-object context. Consider explicit viewport snapshots after basic voice works.
- **Likely files** — src/ai/realtimeClient.ts, src/components/CommandBar.tsx, src/components/AssistantFeed.tsx, server/index.ts, server/ai/**
- **Architecture decisions** — Keep long-lived keys server-side. Share the validated registry across text and voice. Separate transport states from task states.
- **Dependencies** — Browser media support, provider adapter, consent and retention policy.
- **Security risks** — Mic and viewport privacy, stale session tokens and duplicated or reordered tool events.
- **API cost** — Mock event streams and prerecorded synthetic inputs first. Cap any approved minutes or image requests.
- **Testing strategy** — Fake audio and transport harness, denied permission, disconnect, reconnection and tool parity tests.
- **Acceptance criteria** — A controlled conversation performs one intended edit, interruption stops playback, and denial/disconnect return to text safely.
- **Exclusions** — Continuous screen capture and engineering interpretation of imagery.
- **Deliverables** — Transport adapter, permission UX and voice/tool parity evidence.

## Phase 5 — Generative 3D and persistent assets

- **Status** — Partial mock/task plumbing, live contract broken.
- **Objective** — Make concept assets survive provider URLs and reloads.
- **Prerequisites** — Stable fixture import, minimal identity and tenant storage controls from Phase 10, scoped provider approval for any paid validation.
- **Features** — Fix Meshy create/status/delete contract offline, bounded polling, persistent jobs, cached sanitized assets, save/load and ownership.
- **Likely files** — server/3d/**, src/ai/generationClient.ts, src/components/Viewport.tsx, server/projects/**, server/assets/**, public/mock-assets/**
- **Architecture decisions** — Separate task IDs from asset IDs. Persist originals with provenance and keep disposable renderer derivatives.
- **Dependencies** — Job runner and versioned project and asset storage. Size, format and integrity validation.
- **Security risks** — Untrusted meshes, unsafe remote URLs, tenant leaks, abuse and storage growth.
- **API cost** — Fixtures in CI. Per-user budgets, cache reuse and capped provider checks only when approved.
- **Testing strategy** — Stub create/status/delete responses, corruption and timeout cases, reload and cross-tenant checks.
- **Acceptance criteria** — A versioned test project saves and reloads a safely stored concept asset. Costs are metered. Bad assets fail locally.
- **Exclusions** — Converting arbitrary GLBs into engineering solids or editable component trees.
- **Deliverables** — Adapter contract tests, persistent concept assets and pilot storage workflow.

## Phase 6 — Parametric CAD engine

- **Status** — Missing.
- **Objective** — Prove one editable engineering-grade part.
- **Prerequisites** — Explicit units and project/artifact schema. Kernel licensing and deterministic export spike.
- **Features** — Parameterize a bracket or motor mount, edit dimensions, regenerate, display tessellation, export and re-import an agreed CAD format.
- **Likely files** — services/geometry/**, server/geometry/**, src/types/**, src/components/**
- **Architecture decisions** — Use a separate isolated Python geometry process and typed jobs. Retain editable parameter spec alongside the export and mesh derivative.
- **Dependencies** — Geometry kernel, isolated worker, schema versions, export interoperability.
- **Security risks** — Resource exhaustion, nondeterministic regeneration, parser attacks and format/license constraints.
- **API cost** — Local geometry and golden files. No inference requirement.
- **Testing strategy** — Golden dimensions, invalid parameters, deterministic geometry comparisons, round-trip and timeout tests.
- **Acceptance criteria** — Changing one parameter reliably changes the intended measured dimension. Independent tooling reads the supported export.
- **Exclusions** — General CAD editor, arbitrary mesh reverse engineering, vendor interoperability guarantees.
- **Deliverables** — One supported part family, typed service and editable handoff with documented export limits.

## Phase 7 — Spatial reasoning and mechanical assemblies

- **Status** — Missing.
- **Objective** — Evaluate candidate motor placement and measurable constraints.
- **Prerequisites** — Phase 6 geometry, stable IDs, unit and frame conventions.
- **Features** — Assembly instances and rigid poses, bounding queries, clearances/interference, candidate regions and measured before/after results.
- **Likely files** — services/geometry/**, server/spatial/**, src/types/**, src/scene/**, src/components/**
- **Architecture decisions** — Use deterministic spatial queries. Record tolerance, geometry revision and approximation level. Distinguish visual groups from rigid assemblies.
- **Dependencies** — Reference geometry, candidate placement rules, known-result fixtures.
- **Security risks** — Incorrect units or frames, overconfident clearance conclusions and unsupported shapes.
- **API cost** — Local deterministic queries. AI can explain results with approved usage only.
- **Testing strategy** — Golden assemblies with known fit, failure, boundary distances, transform composition and unit conversion.
- **Acceptance criteria** — Candidate regions include reason and uncertainty. Known collisions are rejected and reported measures match fixtures within declared tolerance.
- **Exclusions** — Automatic certification, dynamic simulation and unsupported assembly-wide optimization.
- **Deliverables** — Assembly model and repeatable bicycle motor-placement demo.

## Phase 8 — Civil and mechanical engineering knowledge retrieval

- **Status** — Missing.
- **Objective** — Retrieve traceable engineering references for narrow pilot questions.
- **Prerequisites** — Source permissions, provenance schema and documented pilot questions. May proceed in parallel after the core contracts.
- **Features** — Curated corpus ingestion, access control, citation passages, standard editions, applicability and abstention.
- **Likely files** — server/knowledge/**, docs/engineering/**, src/ai/**
- **Architecture decisions** — Keep evidence separate from instructions. Capture edition, license, scope, dates and citations.
- **Dependencies** — Licensed documents, reviewed question set and retrieval storage.
- **Security risks** — Licensing, stale standards, injection, tenant content leakage and unsupported conclusions.
- **API cost** — Local retrieval baseline. Meter and approve optional embedding or reranking calls.
- **Testing strategy** — Citation fidelity, known-answer retrieval, stale or missing evidence, access isolation and injection handling.
- **Acceptance criteria** — Reviewed pilot cases show verifiable passages and edition information or an explicit evidence gap.
- **Exclusions** — Broad standards coverage, definitive compliance advice and automated engineering approval.
- **Deliverables** — Curated source register, retrieval endpoint and reviewed evaluation results.

## Phase 9 — Engineering calculations, verification and simulation

- **Status** — Missing.
- **Objective** — Provide deterministic, reviewable results for supported cases.
- **Prerequisites** — Unit-aware geometry, curated method references and domain reviewer availability.
- **Features** — Versioned formulas, dimensional checks, documented assumptions, independent checks, and one bounded simulation reference suite.
- **Likely files** — services/calculation/**, services/geometry/**, server/engineering/**, docs/engineering/**
- **Architecture decisions** — Use deterministic calculators and validated solvers. Record method, geometry revision, applicability, uncertainty and independent verification status.
- **Dependencies** — Approved reference cases, solver decision, review protocol and versioned test data.
- **Security risks** — Unsafe reliance, invalid boundary conditions, misleading solver convergence and unit mismatch.
- **API cost** — Compute limits and timeouts. No model-generated authoritative numbers.
- **Testing strategy** — Analytic and external reference comparisons, dimensional tests, sensitivity and invalid-input cases.
- **Acceptance criteria** — A reviewer can independently reproduce each offered result within stated tolerance and trace it to inputs and method.
- **Exclusions** — Certification, unsupported civil projects, uncontrolled simulation and zero-error claims.
- **Deliverables** — Reviewed calculation records and a narrowly validated solver workflow.

## Phase 10 — Commercial SaaS platform and deployment

- **Status** — Missing beyond a development server.
- **Objective** — Operate safely for authenticated teams.
- **Prerequisites** — Stable contracts and hosting decision. Pull tenant isolation, authorization and spend limits forward before external pilots or durable asset access.
- **Features** — Authentication, tenant authorization, quota, backups, migrations, telemetry, monitoring, staging, cost and incident workflows.
- **Likely files** — server/auth/**, server/projects/**, server/assets/**, infra/**, .github/workflows/**, docs/operations/**
- **Architecture decisions** — Enforce ownership on every project, asset and job request. Use private storage, scoped links and sanitized telemetry.
- **Dependencies** — Identity provider, storage, CI, monitoring, deployment and secret manager decisions.
- **Security risks** — Cross-tenant disclosure, credentials in logs, abuse, unbounded cost and failed recovery.
- **API cost** — Meter storage/compute/provider usage. Use ceilings and budgets before live traffic.
- **Testing strategy** — Tenant separation, denied access, migration rollback, restore drill, quota and alert checks.
- **Acceptance criteria** — Staging demonstrates recoverable data, isolation and spend controls with documented operational owners.
- **Exclusions** — Unneeded microservices, enterprise SSO or compliance claims unsupported by an audit.
- **Deliverables** — Staging deployment, test evidence, and incident and cost runbooks.

## Phase 11 — User pilots and product validation

- **Status** — Missing evidence.
- **Objective** — Measure the workspace against realistic prototype workflows.
- **Prerequisites** — Safe staging, reviewed demo and opt-in pilot protocol.
- **Features** — Recruit target teams, collect consent, run task studies and interviews, track observed failures and prioritize repairs.
- **Likely files** — docs/startup/**, docs/pilots/**, narrow analytics and workflow code where justified
- **Architecture decisions** — Use data minimization and keep evidence auditable. Define baseline and success metrics before the pilot.
- **Dependencies** — Available students or teams, consent and support process.
- **Security risks** — Sensitive design files, biased samples, incidental telemetry and unsupported claims.
- **API cost** — Pre-allocate pilot caps. Default pilot exercises use deterministic assets.
- **Testing strategy** — Moderated scripted tasks, repeatability, defect reproduction and metric validation.
- **Acceptance criteria** — Document actual participation, completion and friction with sample size and limits. Review results before advancing.
- **Exclusions** — Invented users, revenue, testimonials or uncontrolled engineering use.
- **Deliverables** — Pilot protocol, findings, decision memo and prioritized backlog.

## Phase 12 — Investor-ready launch

- **Status** — Missing evidence.
- **Objective** — Package a repeatable product and evidence-backed pitch.
- **Prerequisites** — Operational readiness, pilot evidence and stable demo. Relevant rights and safety obligations reviewed.
- **Features** — Release checklist, dependable flagship demo, cost model, pitch materials, limitations, support and rollback plan.
- **Likely files** — docs/startup/**, docs/operations/**, release and deployment configuration if needed
- **Architecture decisions** — Use a pinned demo baseline and cite real validation evidence. Separate live features from roadmap.
- **Dependencies** — Release owner, test environment, verified business data and demo assets.
- **Security risks** — Overstated traction, unsafe promises, provenance errors and live-demo failure.
- **API cost** — Maintain forecast assumptions and usage caps. Use offline demo fixtures by default.
- **Testing strategy** — Pinned dress rehearsal, rollback check, fact-check release claims and reference demo outputs.
- **Acceptance criteria** — The demo runs from a clean setup and clearly labels simulated or planned steps. Claims trace to evidence.
- **Exclusions** — Invented revenue, customers, certifications, benchmarks or market validation.
- **Deliverables** — Versioned release, demo script, pitch evidence and operating plan.
