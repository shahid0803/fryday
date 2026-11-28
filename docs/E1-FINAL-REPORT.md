# FRYDAY Engine E1-FINAL acceptance

## Decision

**E1 complete.** Interactive tests A–D passed in the local browser. E2.1 can begin as a separately authorized, mock-first text and tool execution task. Live Meshy response normalization remains E4 work.

## Checkout and browser environment

The checkout started clean on `main` at `b7d36574284843cf5e92264154ab1493ea1b3662`. GitHub `origin/main` matched after a fetch. Windows ran the existing `dev:full` and `server` scripts with `ENABLE_3D_MOCKS=true`, `NODE_ENV=development`, and both provider keys blank. No real `.env` was used.

The sandboxed launch printed readiness, but separate local probes timed out or could not connect. After starting the development scripts in the host network context, Vite served `http://localhost:5174/` because 5173 was occupied at launch. The bundled backend child exited and the proxy initially returned 502. Starting the existing `npm run server` script independently restored the API on port 3001. Direct health, proxied health, Vite HTML and the fixture URL all returned HTTP 200. The session endpoint returned `mode: "mock"` and `session: null`. The in-app browser then reached the workspace and painted the live bicycle and TransformControls at 1280 × 720. Vite remained on loopback and no public tunnel, firewall change or production setting was used.

## Interactive observations

The transform values below come from the workspace telemetry, which displays canonical scene fields rounded to two decimals. Visual observations came from the live WebGL canvas. Transforms were exercised with actual browser pointer drags.

| Check | Result | Observation |
| --- | --- | --- |
| A. Repeated selection and scale | Pass | Switched from Frame to Seat and back three times. Frame stayed at position `[0.00, 0.90, 0.00]`, rotation `[0.00, 0.00, 0.00]`, scale `[1.00, 1.00, 1.00]`. Highlight and gizmo changed with the selection. Frame shape and size stayed stable. |
| B. Translate | Pass | X-axis handle moved the frame visibly. Position became `[0.71, 0.90, 0.00]`; rotation and scale stayed at baseline. One text `undo` restored the original position. |
| B. Rotate | Pass | Blue ring visibly tilted the frame. Rotation became `[0.00, 0.00, 0.55]` radians; position and scale stayed at baseline. One undo restored the original rotation. |
| B. Scale | Pass | Red handle visibly widened the frame. Scale became `[1.82, 1.00, 1.00]`; position and rotation stayed at baseline. One undo restored the original scale. An extra undo reported no prior scene, confirming that the three drags consumed exactly three entries and the repeated selections added none. |
| C. Mock generation and import | Pass | Submitted `generate a 3D cube`. Progress showed 0% and 50% while executing. The local fixture appeared as a pale triangular mesh alongside the bike after completion. The hierarchy grew from seven to eight rows and selected the new object at `[0.00, 0.80, 0.00]`. The fixture filename and prompt say cube, while the fixture geometry is a triangle. |
| C. Generated object edits | Pass | Translated to `[0.75, 0.80, 0.00]`, rotated to `[0.00, 0.00, 0.46]`, and scaled to `[1.76, 1.00, 1.00]` with pointer drags. The mesh changed visibly and the inactive fields were preserved in the telemetry. The existing frame was briefly hidden to expose overlapping controls and then restored. |
| C. Visibility, removal and undo | Pass | The eye controls hid and restored the mesh without losing its row. `remove generate a 3D cube` returned the scene to seven objects. One undo restored the mesh descriptor, selection, and all three edited transform fields. |
| D. Malformed asset isolation | Pass | A temporary loopback Vite middleware returned a successful mock task pointing to separate invalid GLB bytes. The loader logged the decode error. A red wireframe appeared on the failed object, which could be translated to `[1.42, 0.80, 0.00]` independently of the bike. Selecting Seat and removing the failed object worked, and the canvas still rendered the intact bike with seven objects. The tracked GLB was untouched. |

## Defect and repair

While dragging the generated object's X handle over the bicycle, the position committed but selection changed to Frame. React Three Fiber routed a click to the overlapping mesh after the drag. The viewport selection callback now ignores clicks with a pointer delta greater than two pixels. The usual short click still selects a mesh.

After the fix, the same starting pose and pointer coordinates translated the overlapped mock asset to `[0.75, 0.80, 0.00]` while retaining selection. One undo restored its original position and left all eight objects present. A focused regression uses the R3F event manager to exercise both a click with drag displacement and an ordinary mesh click. Integration interfaces are unchanged.

## Quality gates and scope

| Command | Result |
| --- | --- |
| `npm run typecheck` | Passed, exit 0. |
| `npm run lint` | Passed, exit 0. |
| `npm test` | Passed, exit 0. 30 tests across 5 files. |
| `npm run build` | Passed, exit 0. The existing Vite chunk warning remains. |

The renderer tests emit upstream Three.js deprecation notices. Browser acceptance covers one local desktop browser and a deterministic uncompressed fixture. It does not establish cross-browser support, real provider behavior, or engineering accuracy. The assistant reports task readiness and insertion before GLB decoding. A malformed asset then communicates load failure through its per-asset wireframe and console error. No OpenAI requests, Meshy requests, or paid credits were used.

Only the viewport click guard, its regression, and E1 handoff documents are included. The disposable malformed response ran outside the checkout. E2, realtime voice, CAD and the Experience design were outside this acceptance check.

## Repeat locally

1. In a checkout without provider credentials, enable `ENABLE_3D_MOCKS=true`, blank both provider key variables and run `npm run dev:full`. Use the Vite port printed in the terminal. If the proxy returns 502, confirm the backend on port 3001 and start `npm run server` separately if needed. Verify proxied `/api/health` and the keyless mock mode before submitting commands.
2. Switch Frame → Seat → Frame several times and log the three HUD tuples. Drag the X arrow in translate mode, the blue ring in rotate mode and the red handle in scale mode. After each drag, check that only its field changes and one `undo` restores the prior pose. After the third undo, another undo should report no prior scene on a fresh workspace.
3. Submit `generate a 3D cube`. Observe the progress and the visible fixture, drag all three modes, then use the object's eye controls. Remove it by name and undo removal. Repeat the X drag while the frame is visible and check that the generated object stays selected.
4. To reproduce malformed isolation without editing the model, use a disposable browser profile with a local response override for `/mock-assets/mock-cube.glb` that returns plain text instead of GLB bytes, or supply a separate invalid fixture via a local test middleware. Generate a new asset in a fresh tab to avoid the loader cache. Translate the failed object away from the frame, look for its red wireframe, select another part and remove the failed row. Confirm the bike is still rendered and discard the override afterward.
