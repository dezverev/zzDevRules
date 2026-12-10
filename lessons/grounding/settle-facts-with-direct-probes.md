# settle-facts-with-direct-probes

**Rule:** Settle decisive facts (file and record counts, formats, coordinate frames, geometry, schemas) with small scripts that print the numbers; treat scout summaries and reasoning as plans, not authority.

**Why:** Summaries carry wrong counts, paths and API anchors, and reasoning in circles costs more than a script that prints the answer.

**Check:** Counts and frame facts in the plan come from a cited script run.

**Triggers:** planning an import from a scout's report; a summary gives file or record counts; deciding which format features to support before an import; unsure which axis convention or transform applies; a delegated diagnosis failed on a data or geometry question; reasoning in circles about rotations or layouts

**Related:** [inspect-every-child-return-yourself](../delegation/inspect-every-child-return-yourself.md), [read-agents-map-code-they-do-not-diagnose](../delegation/read-agents-map-code-they-do-not-diagnose.md), [build-scripts-fail-loudly](../tooling/build-scripts-fail-loudly.md)

**Theme:** [Grounding: read the code and the brief before acting](../../index/grounding.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- Source-map summaries gave approximate or wrong file counts; a small inventory script established 200 input files.
- When a diagnosis subagent died mid-run on an axis-frame question, three small scripts printing the world matrix, raw bounding box and transforms settled it in minutes.
- A hard-coded waist height in a shader ran for several review rounds without touching a vertex, because the shirt on that character rig started higher.
