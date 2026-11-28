# FRYDAY flagship demo script

## Rehearsal setup

Use a pinned checkout, an empty disposable workspace, credential-free configuration, and the [current status](../CURRENT-STATUS.md). Rehearse every advertised interaction. The baseline has command and parser tests, with browser interactions still to verify. If a control fails, identify the limitation and continue with labelled evidence from the tested layer. Use a storyboard for future steps instead of simulating a successful live feature.

| Step | Presenter action | Baseline evidence and presentation |
| --- | --- | --- |
| 1. Create a bicycle assembly | Open the Mountain Bike template, identify frame, wheels and motor attachment area. | The project initializes a procedural seven-part bicycle. Present it as a preset of flat scene objects. A structured physical assembly is planned. |
| 2. Remove selected components | Select the relevant parts, try `remove both tyres`, and use `undo`. Show selected IDs or the object list after each action. | The parser and atomic batch command are unit-verified. Rehearse command submission and acknowledgment in-browser before promising a live run. |
| 3. Insert a motor | Use `add electric motor` and inspect the scene row. | A procedural motor command exists. It provides demo geometry without a provider. The mock GLB cannot currently render on the verified baseline. |
| 4. Identify candidate placement regions | Show two candidate areas and why they matter for attachment and access. | Planned Phase 7. A storyboard can label examples as user-defined. FRYDAY has no candidate engine today. |
| 5. Check geometric constraints | Demonstrate clearance and interference checks against known geometry and units. | Planned phases 6–7. Precomputed storyboard values, if used, must be labelled illustrative and traceable to their fixture. |
| 6. Modify the model | Move the motor, adjust the supported mount dimensions, then rerun checks. | Scene transforms exist. Browser drag correctness remains open and selection can alter authored scale. Parameter edits and recomputation are planned. |
| 7. Show measured results | Compare before and after with units, geometry revision, tolerance and applicability. | Position/rotation/scale telemetry exists. Clearance measurements and verified engineering results are planned. |
| 8. Export an editable CAD part | Export the supported mount, show editable parameters and round-trip it in the documented compatible tool. | Planned Phase 6. Demonstrate only when that part family, format and round-trip pass. Generic uploaded/generated GLBs do not supply an editable CAD feature history. |

Close by asking where the workflow saves time, where reviewers need stronger evidence, and what they would require before trusting the handoff. The demo is a product demonstration, with no engineering certification, customer claim or benchmark implied.
