# scope-limits-never-skip-basic-correctness

**Rule:** Under any scope limit, still check for crashes, hangs, invalid or non-finite state, unbounded work, leaks, latency regressions, broken controls, reset and lifecycle, that the change altered the targeted behaviour over a long enough run, and that claims match what was measured.

**Why:** Scope discipline is easily misread as licence to skip basic correctness, and a check that watches too short a window passes a change that fails later.

**Check:** The handoff lists these basic checks as run, in proportion to the change, with run lengths long enough to show the targeted behaviour.

**Limits:** This is a floor, not a campaign: run these in proportion to the change.

**Triggers:** declining extra realism or validation work; shipping a quick approximation; choosing the minimum checks for a small change; a fix 'should' work but was observed only briefly; a failure takes minutes to develop but the test runs for seconds

**Related:** [size-verification-to-what-the-diff-touches](../verification/size-verification-to-what-the-diff-touches.md), [watch-long-enough-for-the-failure](../diagnosis/watch-long-enough-for-the-failure.md)

**Theme:** [Verification and evidence](../../index/verification.md) · **Kind:** conduct · **Strength:** advice

## What happened

- A flight-game trim test watched 20 seconds of a divergence that took minutes to develop.
