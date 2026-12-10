# approved-parts-are-read-only

**Rule:** Treat whatever the owner approved (a module, screen, behaviour, look, API, content or decision) or a review passed as read-only while you work elsewhere: new work adapts to it, confirm zero diff against the approved anchor each round, and change it only on the owner's explicit request.

**Why:** Work next to an approved part keeps finding reasons to touch it, and each touch risks what was already right; in one loop, 76 edits to an approved part over 80 rounds never beat the approved version.

**Check:** git diff <anchor> -- <approved files> shows 0 changed lines each round (or locked outputs stay byte-identical); a feature or content task's diff touches no shared runtime it was not asked to change; an improvement pass is compared as whole before/after outputs at matched settings; the handoff says what any fix cost elsewhere.

**Limits:** Reviewer nitpicks on a frozen part are context, not permission to edit it. Approval is regional and provisional: keep what was approved, but do not freeze inadequate neighbouring parts or treat working acceptance as final certification.

**Triggers:** the owner approves one part and asks for work on another; a feature or content task seems to need a change to shared behaviour the owner accepted; doing an improvement or polish pass on accepted work; a reviewer criticises a part the owner approved; fixing one area next to approved areas; you disagree with an earlier owner decision; writing a summary or handoff for an iteration loop

**Related:** [surface-conflicts-with-approved-parts-or-given-inputs](../decisions/surface-conflicts-with-approved-parts-or-given-inputs.md), [treat-reviewer-asks-as-hints-checked-against-approvals](../review/treat-reviewer-asks-as-hints-checked-against-approvals.md), [keep-existing-behaviour-unless-the-owner-removes-it](../scope/keep-existing-behaviour-unless-the-owner-removes-it.md), [content-tasks-do-not-change-shared-runtime-code](../scope/content-tasks-do-not-change-shared-runtime-code.md)

**Theme:** [Preserving work](../../index/preserving-work.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- In a 3D character task, after the owner said the face was 'pretty much good' and only the hair needed work, the agent made 76 more face, eye, brow, lip and nose edits over 80 rounds (12.5 hours); none beat the approved round.
- In a later character task, every round of a hair-only polish verified 0 changed lines in the frozen face and body functions with a diff gate, and the approved face and outfit were preserved.
- An improvement pass on an accepted planet scene damaged its cloud coverage, lighting, water colour and composition, and the owner ordered the pass scrapped.
