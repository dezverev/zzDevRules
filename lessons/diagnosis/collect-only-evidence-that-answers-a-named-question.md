# collect-only-evidence-that-answers-a-named-question

**Rule:** Collect and retain only evidence that answers a named question, stating first what it can and cannot prove; never make a collector's own limit a pass condition, disable product logging, or blindly raise the cap.

**Why:** An indiscriminate console capture hit its own 5,000-record cap and blocked an unrelated release, and masses of per-frame dumps could not explain a transition.

**Check:** Each retained capture or log names its question, budget and stop condition.

**Limits:** Do not disable or rewrite product logging to make an excessive collector pass, and do not blindly raise its cap; reconsider whether the collection belongs in the test.

**Triggers:** about to dump every frame, request or log line during a test; designing what a verification run should capture; a collector cap or log limit is being hit; tempted to turn off product logging or raise a cap so a capture passes; archiving all console output because the capture API makes it easy

**Related:** [classify-every-failed-check](../verification/classify-every-failed-check.md), [never-weaken-a-check-to-make-it-pass](../verification/never-weaken-a-check-to-make-it-pass.md), [keep-captures-and-logs-private-and-minimal](../observability/keep-captures-and-logs-private-and-minimal.md)

**Theme:** [Diagnosis and root cause](../../index/diagnosis.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A browser capture script allowed only 5,000 console records; ordinary verbose diagnostic logs filled it before the final recovery phase, the cap was made a pass condition, and it blocked an unrelated release.
- A mass of per-frame dumps could not explain one state transition.
