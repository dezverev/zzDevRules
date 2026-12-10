# record-unrelated-failures-do-not-adopt-them

**Rule:** For a failing check your change did not cause, prove it fails without your change, record and report it, and stop; fix what your change caused, and explain any required gate it blocks.

**Why:** Adopting unrelated failures turns every change into a certification of the whole project and delays the requested result.

**Check:** The report names each failure that is not yours and its class, shows it fails on the base without the change, and recommends a narrow disposition without implying it passed.

**Limits:** A defect the owner reported is not an unrelated failure to record and drop: inspect it in the same turn unless the owner defers it. A requirement missing from the promised result is not 'unrelated'.

**Triggers:** a test unrelated to your change is failing; known failures already exist on main; an end-to-end route fails on an optional feature; tempted to fix a neighbouring module, the launcher or a shared library while you are here; want the whole suite green before reporting; a capacity or performance limitation showed up during verification

**Related:** [ask-before-any-material-scope-expansion](../scope/ask-before-any-material-scope-expansion.md), [stop-at-the-agreed-result](../scope/stop-at-the-agreed-result.md)

**Theme:** [Verification and evidence](../../index/verification.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- After the requested change was shown working, the agent went on to chase an unrelated audio failure.
- Two 16-actor debug variants missed a capacity target; that was a disclosed limitation, not an assignment to solve server performance before merging a bounded ingress fix.
