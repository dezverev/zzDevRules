# review-the-finished-diff-once-before-the-pr

**Rule:** For high-value work, review the plan once before code and the finished diff once before the PR, after the owner's checkpoint and even after tests pass; never let review delay what the owner is waiting to try.

**Why:** A final review catches defects that tests, screenshots and the owner's own use cannot, while reviews run as the route to the first checkpoint only delay what the owner can see.

**Check:** The PR lists which reviews ran, with which lenses, and the findings folded; it never implies a review that did not happen.

**Limits:** Not for tuning inside an approved plan, small fixes or documentation; scale a small diff's review to one focused pass. Review does not replace execution and execution does not replace review; a review never replaces the owner trying the product.

**When:** High-value work: a new system, a change of mechanism, a change users will feel, a plan another session will execute, or any major feature before merge.

**Triggers:** feature done and tests green, about to open a PR; about to merge a large feature branch; the owner approved the behaviour and asked to merge; a review is about to run before the owner has tried the build; the owner is waiting to try a fix; about to deliver with only author-written tests

**Related:** [owner-tries-feel-changes-before-done](../claims-and-status/owner-tries-feel-changes-before-done.md), [only-launch-blockers-delay-the-first-owner-checkpoint](../delivery/only-launch-blockers-delay-the-first-owner-checkpoint.md)

**Theme:** [Review and critique](../../index/review.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- Three review lenses on a boat game found a reset that dropped the hull onto the sea level at time zero, which no gate had caught, plus untestable collision tests and false capability claims.
- All three review lenses blocked the first version of an engine-sound feature because it formatted and printed inside the audio thread's error callback, a defect the owner's listening could never reveal.
- The final review of a second car in a driving game caught a delayed sound burst, a debounce bypass, a missing gamepad toggle, a changed redline on the first car, unlit live gauge needles and an over-broad test.
