# a-failed-measurement-is-a-stop

**Rule:** When an experiment's measurement is unavailable or unreliable, stop that experiment and record why; do not repair telemetry open-endedly, retry until a lucky capture, or lower a gate after seeing the result.

**Why:** A server investigation ended up diagnosing its own log retention instead of the server, and the real cause was never found.

**Check:** Before a replacement experiment, say how it advances the initiating-cause question and why existing measurements cannot.

**Limits:** Sampling can be appropriate; perfect record coverage is not a prerequisite for every question. A flake cascade is one piece of evidence, not several regressions. For a suspected bug in a dependency, cut the smallest repro and report it upstream instead of building diagnostics downstream.

**Triggers:** a capture, profiler or log stream returns missing or broken data; a measurement tool itself seems broken; about to fix the measurement tooling instead of the bug; tempted to rerun until a capture passes; a threshold looks wrong after seeing the data; a flaky test fails in several places at once

**Related:** [classify-every-failed-check](../verification/classify-every-failed-check.md), [never-weaken-a-check-to-make-it-pass](../verification/never-weaken-a-check-to-make-it-pass.md)

**Theme:** [Diagnosis and root cause](../../index/diagnosis.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A game-server investigation's console stream lacked 33 of 1,451 records during qualification; the investigation ended up diagnosing its own console retention instead of the server, and the initiating cause was never found.
