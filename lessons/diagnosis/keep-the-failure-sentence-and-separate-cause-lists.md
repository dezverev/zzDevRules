# keep-the-failure-sentence-and-separate-cause-lists

**Rule:** Write one sentence naming the observed failure and the outcome that resolves it, and keep initiating cause, downstream amplification or recovery, measurement-tool defects and unrelated limitations in separate lists.

**Why:** Otherwise recovery defects, broken instrumentation and adjacent measured wins stand in for progress on the original cause.

**Check:** The failure sentence stays at the top of every update; side fixes get their own patch, scope and acceptance decision.

**Limits:** Not a ban on useful side fixes: they ship separately and do not close the original request. Not permission to stop at the diagnosis when the requested action still fails.

**Triggers:** starting a bug or performance investigation; found a real defect that is not the reported one; a recovery or tooling defect is absorbing the investigation; an adjacent fix improved something but not the request

**Related:** [separate-feature-defects-from-qualification-gaps](../verification/separate-feature-defects-from-qualification-gaps.md), [a-reproduced-failure-is-the-start-of-the-fix](../scope/a-reproduced-failure-is-the-start-of-the-fix.md)

**Theme:** [Diagnosis and root cause](../../index/diagnosis.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- An investigation into why a game server stopped sustaining its tick rate accumulated reporters, storage and ownership machinery, probes, scheduler and kernel readers, transport batching and a client-recovery change without identifying the initiating workload; the owner asked to retire the stack and restart from main.
- In a flight simulator, asked for a flat spin, the work isolated a rudder rebound and added a yaw damper: a real, measured, narrow win that did not answer the request.
