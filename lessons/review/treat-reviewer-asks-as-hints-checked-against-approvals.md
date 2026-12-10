# treat-reviewer-asks-as-hints-checked-against-approvals

**Rule:** Treat a reviewer's asks as a noisy hint list: check each against references, invariants and owner approvals before applying it, favour asks that repeat, never undo approved work or a verified measurement for one, and never let its score replace your judgment.

**Why:** Chasing a reviewer's score can make the product worse in ways the reviewer cannot see, reviewers contradict each other between rounds, and a reviewer cannot see the approvals and measurements you hold.

**Check:** For each applied ask, the reference, invariant or approval checked is named, and asks that reversed earlier ones are recorded; real conflicts with approved work or working controls went to the owner; before offering the build, the regressions the reviewer cannot see that you looked for are listed.

**Limits:** Not a licence to skip a review the project requires before the owner sees the work. When references do not settle a question, ask the owner for a better reference rather than guess.

**Triggers:** the reviewer asks for a different shape, layout or proportion; reviewers contradict earlier rounds; a reviewer flags something the owner already approved; a reviewer's ask conflicts with a verified measurement; the reviewer wants something where working controls sit; the score is climbing and you're about to ship on it; the reviewer passed the build but it looks wrong to you

**Related:** [approved-parts-are-read-only](../preserving-work/approved-parts-are-read-only.md), [passing-checks-never-approve-the-look](../verification/passing-checks-never-approve-the-look.md), [weigh-reviewer-asks-by-repetition-and-settle-reversals](../review/weigh-reviewer-asks-by-repetition-and-settle-reversals.md)

**Theme:** [Review and critique](../../index/review.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- In a 15-round critic pass on a driving game, chasing still-frame scores from 5.00 to 7.48 dropped the steering wheel into the driver's lap, turned white paint into chrome and scattered unshadowed grass; eleven rounds praised the cockpit without catching the wheel, and the owner caught it in minutes.
- Arms the owner had liked on a mech model were reworked on critic advice into sleeves and then cut-off plates; the owner banned the result.
- Twelve blind critic rounds ran on a car model while the calibrated photo overlay already showed its roof floating above the real car's roofline.
