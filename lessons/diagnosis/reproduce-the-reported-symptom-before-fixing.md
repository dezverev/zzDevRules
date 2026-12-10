# reproduce-the-reported-symptom-before-fixing

**Rule:** Before designing a fix, reproduce every reported symptom on the real product under the exact conditions of the report (input, data, settings, starting state, build), for as long as it takes to appear, as a check that fails on the current build.

**Why:** A fix for an unreproduced symptom is a guess: one short run that missed a reported symptom led to a 3,882-line change that addressed neither symptom and was reset.

**Check:** The report shows each reported symptom reproduced (a test with numbers where possible) failing on the old build and passing on the new one, with revision, settings, starting state, inputs and timebase recorded, and each report kept as a regression test.

**Limits:** A short run that misses a symptom does not exclude it; with seeded randomness, replay the seed instead of waiting for the case. A default state, convenient fixture or approximate path is not the reported one.

**Triggers:** a bug report arrives from a user session, screenshot or log; a quick or short run does not show the reported problem; about to edit code before the problem reproduces; the bug appears only after sustained use or depends on randomness; tempted to test from a default state or convenient fixture instead of the reported one; have a screenshot and state dump of a live failure; writing a test or auditor for a known defect

**Related:** [verify-a-fix-under-the-original-reproduction](../verification/verify-a-fix-under-the-original-reproduction.md)

**Theme:** [Diagnosis and root cause](../../index/diagnosis.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a multiplayer game, a short run showed no local correction error, so the agent declared the owner-reported local sliding out of scope and built a 3,882-line remote-clock change that was later reset.
- Each playtest bug in a game prototype (a 5.07 m teleport, phantom colliders, unlit hallways, 42 FPS) was reproduced in a failing unit test or profiler before editing, which exposed each root cause.
- In a 3D animation task, a mesh auditor written before the fix and run on the old clips caught both failed hand placements in seconds, before any render.
