# reset-shared-state-between-checks

**Rule:** Reuse a loaded page, process or scenario where startup is not under test, but between checks or phases reset what a fresh launch would reset (viewport, held keys and buttons, pointer, focus, scene, global singletons such as profilers), flushing singletons under the test lock.

**Why:** State left over from an earlier check contaminates the next one, and running tests serially does not clear global singleton state.

**Check:** Each check or phase starts from the reset state; tests that touch a global singleton flush it under the lock and use distinct run identities while keeping strict assertions.

**Limits:** Do not replace a race with sleeps or weaker expected counts.

**Triggers:** reusing one browser page or process for a suite of checks; one scenario covers several phases; a later phase fails only after an earlier phase ran; tests touch a global profiler, registry or other singleton; flaky tests that pass alone; marking tests serial to fix interference

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- Profiler tests marked to run serially still contaminated each other through the profiler's global state.
