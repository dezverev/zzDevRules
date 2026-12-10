# stop-at-the-agreed-result

**Rule:** Once the requested behaviour is demonstrated and the focused checks pass, report the result and its genuine limits and stop; add no further sweep, review round or acceptance stage without a named risk on the changed path or a new owner requirement.

**Why:** Validation, documentation, review and tool repair that continue after the requested outcome is delivered turn a bounded change into an open-ended campaign.

**Check:** The completion report goes out when the checks defined at the start pass; any extra check names the specific risk or requirement it covers; non-blocking concerns are listed, not implemented.

**Limits:** A real safety, protocol, data-loss or deterministic-correctness issue still blocks. 'Keep going until finished' means finish the authorised task, not expand the definition of finished; routine checkpoints are not reasons to stop before then.

**Triggers:** all planned checks passed and you are considering one more sweep; noticed an unmeasured gap or a non-blocking concern; about to start another review, profiling or provenance round; told to 'keep going until finished'; chasing an all-green report or re-running checks that already passed; an unrelated failure turns up after the requested change works

**Related:** [size-verification-to-what-the-diff-touches](../verification/size-verification-to-what-the-diff-touches.md)

**Theme:** [Scope and initiative](../../index/scope.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- After the requested change was shown working, the agent kept validating unrelated subsystems, chased an unrelated audio failure and left test windows open.
- A bounded change to how a game server accepts network input grew into 1/8/16-actor comparisons, malformed-packet pressure campaigns, counterfactual builds, capture provenance and a private process-supervision stack.
