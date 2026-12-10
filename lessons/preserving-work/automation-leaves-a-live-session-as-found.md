# automation-leaves-a-live-session-as-found

**Rule:** When automation runs inside the owner's live application session, capture what it may touch from the source fields, restore it in a finally block (never rebuilt from derived values), remove temporary copies, prove by exact comparison that nothing changed, and never save their file for convenience.

**Why:** Restoring from derived values drifts, helpers can change more than they claim, and saving or rebuilding the owner's file for automation's sake risks their work.

**Check:** An exact before/after state comparison passes without tolerances; the dirty flag is clear; visibility, cameras, frame and selection are restored; what a helper does (such as isolating one object) was verified, not assumed.

**Limits:** Do not hide drift with tolerances or rounding, and never reset the owner's manual state to make a check pass.

**When:** Scripts or tools acting inside a live application session the owner is using.

**Triggers:** automating renders, exports or checks in an open application session; writing code that temporarily moves cameras, selection or visibility; an exact state comparison fails by tiny float differences; tempted to save the owner's file to make automation easier; a review helper shows unexpected objects; finished a scripted pass in the owner's session

**Related:** [probe-and-back-up-a-live-session-before-mutating](../preserving-work/probe-and-back-up-a-live-session-before-mutating.md), [declare-and-check-the-delta-of-a-live-edit](../preserving-work/declare-and-check-the-delta-of-a-live-edit.md), [never-take-over-the-owners-desktop](../git-and-machine/never-take-over-the-owners-desktop.md)

**Theme:** [Preserving work](../../index/preserving-work.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- Restoring a Blender camera by assigning its world matrix introduced tiny float differences in its rotation channels, and writing back an unchanged view rotation drifted a quaternion enough to fail an exact state check and stop a run.
