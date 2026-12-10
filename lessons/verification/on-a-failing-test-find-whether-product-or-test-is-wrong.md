# on-a-failing-test-find-whether-product-or-test-is-wrong

**Rule:** When a test fails after a change, establish whether the product, the test's premise or the measurement is wrong before changing any of them; re-anchor a test that encodes old behaviour to the product contract.

**Why:** Many failures after a rewrite are test premises built on the old implementation, and a test that waits for the old behaviour may be waiting for the bug; changing the product to satisfy it restores the defect.

**Check:** Report which failures were product defects and which were test-premise or interpretation errors, and the contract each updated test now asserts.

**Limits:** Re-anchoring is not loosening: the updated test asserts the product contract or the real behaviour. Do not explain away a genuine mismatch or leave data out to silence it.

**Triggers:** tests fail after replacing a model, solver or algorithm; a fix makes an existing test fail; a test asserts behaviour that seems wrong; tempted to revert part of a fix to satisfy a test; a subagent reports failing tests; a check fails and the fix seems obvious

**Theme:** [Verification and evidence](../../index/verification.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- After a boat physics rewrite, four of seven failing tests were premises written around the old solver's dampers, not physics defects.
- After a collision fix the player correctly slid into a cave and reached its real end wall, but an old test still waited for 16 nearly stationary entrance frames, which were the bug.
- A one-character mistake in a test's expected slug blocked a handoff.
