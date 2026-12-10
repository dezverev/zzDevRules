# bound-review-to-one-round-told-the-bar

**Rule:** Run one review round once the work looks right, tell every reviewer the acceptance bar, return below-bar findings as triage entries, and never commission another review of unchanged work.

**Why:** Review has diminishing returns: of eight rounds costing about fifteen minutes and several hundred thousand tokens each, the last three found only things the owner later deferred or ignored.

**Check:** Each reviewer prompt states the bar; a round that returns only triage entries is recorded as a pass.

**Limits:** Review still blocks on what users will see and on safety, truth, protected data and authorization; material findings are resolved.

**Triggers:** about to launch another review round; writing reviewer prompts; a review returned only minor findings; the previous review finished and the work is unchanged; deciding whether a review pass is worth the cost

**Related:** [stop-at-the-agreed-result](../scope/stop-at-the-agreed-result.md), [visible-at-normal-size-then-triage-the-rest](../ui-and-ux/visible-at-normal-size-then-triage-the-rest.md)

**Theme:** [Review and critique](../../index/review.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- Eight review rounds were run on one feature: the first five found things the owner would have seen or false claims, the last three found items the owner deferred or ignored.
