# FRYDAY architecture

## Verified topology

`App.tsx` owns React scene state. The scene hierarchy, viewport and telemetry read that state. Viewport events and the local parser ultimately use `executeSceneCommand` in `src/scene/sceneTools.ts`. The engine copies state before applying commands and maintains up to 25 snapshots. The viewport projects objects into independent Three.js groups. Their IDs, visibility and authored transforms are canonical scene fields. The current `parentId` field does not define transform inheritance.

`RealtimeAIClient` handles local text and requests the session endpoint. It has no live connection to a model. Vite proxies `/api` to Express in development. Express serves the health, session and generation APIs. The generation client polls a task and inserts an asset descriptor. The loader fetches the asset separately. Each of these boundaries requires its own result and error handling. See the [verified status](CURRENT-STATUS.md).

## Planned evolution

| Boundary | Ownership and contract | Initial implementation direction |
| --- | --- | --- |
| Canonical scene | Versioned serializable scene, typed commands with structured results, deterministic undo, stable IDs and explicit transforms | Keep the current command union and React state. Establish one dispatch path with acknowledgments outside React updaters. Introduce schema versions at the persistence boundary before storing projects. Keep render objects and gesture preview state outside saved project data. |
| Conversational orchestration | Server-side provider-neutral chat and tool proposal interface. A validated tool registry maps a safe subset to canonical commands | Convert provider events to typed application events. Parse schemas at runtime, enforce target/revision/authorization checks, confirm costly or destructive mutations, propagate idempotency and acknowledge the actual committed result. Store minimal context and preserve local command fallback. |
| Realtime input and awareness | Voice transport adapter for session negotiation, scoped ephemeral access, audio and normalized events | Add interactive voice only after deterministic tool parity. Share the registry with typed text. Start with selected-object summaries and user-approved viewport snapshots. Permission, cancellation, disconnect and replay are part of the protocol. |
| Projects and assets | Tenant-owned records backed by versioned persistence and private object storage | Project revisions reference stable asset IDs, content hashes, provenance, units and permissions. Use optimistic revision checks, tested migrations and short-lived read URLs. Normalize and cache render derivatives while retaining source asset bytes. |
| Concept geometry | Preview/reference assets such as generated or imported GLBs | Keep arbitrary mesh geometry untrusted and size-limited. Persist provider job status separately from files. Preserve the original mesh and any explicit display normalization. A GLB can be placed, viewed and measured approximately when scale is known. It does not imply editable components, physical plausibility or manufacturability. |
| Engineering geometry | Separate Python geometry service owning deterministic parameterized features and exact geometry | Size-limit and authorize typed jobs from Express. Use versioned parameter specs, explicit units, service/kernel version and recomputation. Return immutable CAD artifacts and tessellated derivatives. Choose kernel and export formats after a licensing and round-trip spike. Phase 6 should prove one editable part, such as a bracket, before general modeling. |
| Assemblies and spatial checks | Instances, rigid transforms, coordinate frames, mates, data provenance and deterministic queries | Treat conceptual bounds as approximate. Run clearance/interference against supported CAD or certified input geometry when available, with recorded tolerances and uncertainty. Return candidate regions with reasons and unknowns. |
| Engineering knowledge | Permissions-scoped retrieval over curated sources with citation metadata | Keep document data out of instructions. Preserve document and standard versions, applicability, license, dates and source passages. Missing evidence produces an explicit uncertainty state. |
| Calculations and simulation | Versioned functions and validated solvers with traceable assumptions | Validate inputs and dimensions. Return methods, units, assumptions, tolerance, applicability, and independent checks. Use reviewed reference cases. AI can propose inputs or explain results. Calculation and verification remain deterministic. |
| SaaS operations | Authentication, tenant authorization, secrets, quotas, monitoring and deployment | Enforce tenant ownership for project, asset and job operations. Use scoped credentials, sanitized structured traces, metrics, alerting, restore rehearsals and budget ceilings. Prefer local integration and synthetic projects in CI. |

## Key domain contracts

- **Scene change** carries stable actor/project context, tool or manual provenance, normalized arguments, expected revision, and an idempotency key when replay is possible. An acknowledged result includes the actual updated revision and affected IDs. A rejected proposal produces zero changes.
- **Asset** identifies its kind (concept mesh, parametric specification, CAD artifact or render derivative), content hash, provenance, lifecycle and unit/axis conventions. Rendering and engineering access consult the correct asset kind. Stable IDs and revision records survive provider URL expiry.
- **Engineering result** carries inputs, units, geometry revision, method and software version, relevant source/standard version, assumptions, limitations, output and verification status. Review status is independent of AI confidence.
- **Trust boundary** treats prompts, model outputs, uploaded assets, and retrieved text as input. Only deterministic validation, policy and application code authorize tool execution or provider spend. Use limits for job duration, file size, model calls, storage and revision conflicts.

Architecture choices and revisiting conditions are recorded in the [decision log](DECISION-LOG.md).
