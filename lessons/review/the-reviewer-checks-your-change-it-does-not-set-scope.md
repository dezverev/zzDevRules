# the-reviewer-checks-your-change-it-does-not-set-scope

**Rule:** A reviewer verifies your change, not the scope: fix findings your change caused or inside the owner's requested milestone, list pre-existing or out-of-scope ones for the owner, and never alter approved work outside the task to raise a score.

**Why:** Treating every finding as a to-do turns a bounded task into hours of unrequested rework, and changing approved work to please a reviewer breaks what the owner already accepted.

**Check:** A written list of the intended visible changes exists before review; every finding is sorted as caused by the change or inside the milestone (fixed) or pre-existing or out of scope (listed for the owner with the reviewer's words and evidence); the diff touches only files the request justifies.

**Limits:** Don't overcorrect: when the owner objects, stop starting new work and ask what they mean; don't halt running work on a guess.

**Triggers:** the reviewer names things the task never touched; thinking 'to reach the bar we also need to...' about older work; the reviewer flags something you were not asked to change; a fix list has more items than the request had changes; a view stays below the bar because of older content; the diff touches subsystems outside the request

**Related:** [ask-before-any-material-scope-expansion](../scope/ask-before-any-material-scope-expansion.md), [record-unrelated-failures-do-not-adopt-them](../verification/record-unrelated-failures-do-not-adopt-them.md), [approved-parts-are-read-only](../preserving-work/approved-parts-are-read-only.md)

**Theme:** [Review and critique](../../index/review.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- Asked for AI/player system parity in a game, an agent captured whole scenes and sent a fix pass for every critic finding (dash bursts, impact rings, beam colours, labels), then proposed animation work that would have changed the player's mech; the owner stopped the work three times.
- During a park grass and lighting pass that scored 7.68, an agent edited an approved character's shader to paint fake jeans, a belt stripe and a grey top and flattened its metallic arms; the owner found the character broken.
