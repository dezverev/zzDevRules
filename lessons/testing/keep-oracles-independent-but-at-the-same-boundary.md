# keep-oracles-independent-but-at-the-same-boundary

**Rule:** Keep a test oracle independent of the code under test but entering through the same boundary; make each failing fixture reach the invariant it targets, cover later gates and cleanup paths, and never weaken production code so an oracle can agree.

**Why:** An oracle that shares the new helper proves nothing and one that skips a boundary step misses real updates, while a malformed fixture can trip an earlier check and leave the later gate it was meant for untested.

**Check:** Name the oracle's path; show each negative fixture reaches the intended check; later stages and failure or cleanup paths (cleanup after failed validation, exact schema versions and types) have their own cases.

**Triggers:** writing an oracle or reference implementation for a test; a test compares new code to itself through a shared helper; a negative fixture fails for an unexpected reason; tempted to change production code so a test can decode or compare; only the first stage or happy path of a pipeline has tests; writing cleanup code that runs after a failed validation

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A test oracle bypassed the client's advance step and missed a real update to the rendered-view tick.
- A negative fixture used an out-of-range value and tripped an earlier invariant instead of the adapter-failure path it was written for.
- A metadata oracle tried to fully decode an intentionally oversized 128-hit fixture beyond the 64-hit decoder cap; the test switched to independent header inspection instead of weakening the decoder.
