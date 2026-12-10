# prove-each-new-test-can-fail

**Rule:** Prove a new test or guard can fail by reintroducing the defect, disabling the fix or injecting a fault, and make it drive the real producer and cross the transitions it protects.

**Why:** A test that cannot fail looks like coverage while broken code passes green: it asserts the formula's own output, uses a fixture disconnected from the guarded path, or keeps its assertion in a branch that never runs.

**Check:** Report the mutation, disabled fix or injected fault and the assertion that failed under it; every assertion is shown to execute; sanity checks show that different inputs give different outputs.

**Limits:** A mutant counts only when an assertion fails, never when compilation fails. Prefer behaviour tests over searches of source text; a structural check must follow calls and be justified.

**Triggers:** wrote a regression test for a bug fix; a new test or fixture passes on the first try; assertions sit inside conditionals or loops; a test feeds the consumer hand-built 'correct' values; a test checks saved state but not the consumer that uses it; using pixel or snapshot diffs to prove a refactor; writing structural or source-text tests

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- Two collision tests in a boat game could not fail: one asserted the formula's own radius and the other tolerated about 1.9 m of intrusion; a review pass caught both.
- A new multiplayer test put its key assertion inside `if step == 20`, a branch fast loopback runs skipped, and checked stand-in values during a 3 s spawn grace period.
- A static test that searched only validate() for a required call missed the helper that actually did the validating.
