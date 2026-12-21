# Evaluation guide

Use the cases in each skill's review.json. Compare baseline and enabled runs twice in fresh sessions with identical inputs and tools. Add a previously unseen example. Keep source media and private traces outside this repository. Record sanitized evidence in a copy of REVIEW.md named EVIDENCE.md inside the skill. Include version, reviewer, tools, outcome and number of follow-up corrections.

| Skill | Inspect manually |
|---|---|
| Inkframe | Check the moving render at cuts, continuous reveals, expressions and lettering. |
| Pulsecut | Listen to the chosen passage. Compare action to real phrasing and verify frame count. |
| Shipbrief | Open the prototype, exercise keyboard navigation and verify deployment boundaries. |
| Rewind | Confirm checkpoint differences, missing fixtures and isolation from live systems. |
| Writeguard | Test real storage concurrency using a fake external provider. |
| Nightpress | Render every page and check text and diagram legibility at phone width. |
| Framebind | Compare individual references, lighting, placement and crop. |
| Launchrail | Exercise local UI through storage, inspect commit boundaries and verify claimed release state. |
| Stillform | Check task clarity, narrow layouts, dark and light contrast, keyboard interaction and failure recovery. |

Promote after every enabled check passes, the exclusion case stays out of scope and at least one baseline result improves. Require review again after material edits. Regenerate the catalog and run the tests. A passing test suite cannot certify artistic quality or production safety.
