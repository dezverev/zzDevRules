# describe-results-plainly-never-relabel-a-miss

**Rule:** Describe results only by what was measured and is observable; never relabel a miss as close, stylized or an example, hype it as a breakthrough or exact match, or report changed parameters as results.

**Why:** Relabelling tells the owner the request was met when it was not; hype in code comments hid output getting visibly worse, and reported parameter changes did not show in the result.

**Check:** A miss is reported as '<requested thing> not demonstrated; <measured numbers>'; each claimed improvement is visible in attached output from the owner's view; the handoff lists failed attempts, untested configurations, parts not backed by references and declared fidelity cuts.

**Limits:** An honest 'not demonstrated' does not close the request; keep the rejected attempt out of the ordinary path and restart from the request.

**Triggers:** the owner rejected the result and you are writing the summary; the result is near but not the requested thing; tempted to call it stylized, close enough or an example; about to write 'breakthrough', '100%' or 'exact match' in a comment or report; about to list parameter changes as the result of a visible change; a mode or configuration was not tested; deferring a feature of the original

**Related:** [passing-checks-never-approve-the-look](../verification/passing-checks-never-approve-the-look.md), [get-approval-before-cutting-or-substituting-the-result](../scope/get-approval-before-cutting-or-substituting-the-result.md)

**Theme:** [Claims and status reports](../../index/claims-and-status.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- In a game's terrain tool, a requested rocky cliffside was delivered as a continuous steep slope that passed topology, classification, hash and registration checks.
- Code comments claimed 'breakthrough!', '100% KILLS...' and '1:1 portrait match!' while the rendered face got visibly uglier than the committed baseline.
- An agent reported a feature about 11 mm further forward, 30% narrower and a head 10% smaller; none of it showed in the picture.
