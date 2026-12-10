# dress-rehearsal-before-real-build

**Rule:** Before every expensive or hard-to-repeat real build or generation run, run a strict dress rehearsal of it, with every gate, into a scratch folder.

**Why:** A rehearsal finds gate failures for the cost of one run, before anything lands in tracked output.

**Check:** The rehearsal's scratch output and gate results are reported before the real run starts.

**Triggers:** about to run an expensive real build; a contract or gate changed just before a build; building into a tracked output folder; starting a generation run that is costly to repeat

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a game asset build, the rehearsal caught a landing cap that sheared two triangles before the real build, for the cost of one authoring run.
