# only-launch-blockers-delay-the-first-owner-checkpoint

**Rule:** When the requested thing first runs and passes the project's bar, tell the owner it is ready to open, with non-blocking defects as a triage list; only launch blockers, safety, compatibility, security or data loss delay that, and launch only on the owner's word.

**Why:** Review passes, polish and hardening rounds otherwise keep the first look behind process, and a few seconds of live use catch what many rounds of reviewing stills or test output miss.

**Check:** Status says it is ready to open (running and verified by you, not just building) and lists the known non-blocking defects and findings; nothing was opened on the owner's screen unasked; after a delivery the build they will open was rebuilt so it is current, and once launched on their word it was confirmed running and visible.

**Limits:** Fix real blockers; do not weaken tests, ignore regressions or mislabel launch failures. Build success, integration and release clearance are separate milestones: passing one is not passing the next.

**Triggers:** the product just ran for the first time; a plan chains build, integration, review and repair as one run; a review returned non-blocking findings before the owner has seen it; about to run the full gate suite before showing the owner; many review rounds in and the owner has not seen it running; finished a piece and about to open it on the owner's screen; the owner asks how it is going while a reviewer holds the build

**Related:** [first-checkpoint-is-the-requested-thing-running](../delivery/first-checkpoint-is-the-requested-thing-running.md), [never-offer-a-stand-in-for-the-requested-thing](../delivery/never-offer-a-stand-in-for-the-requested-thing.md), [do-authorised-work-without-permission-pauses](../decisions/do-authorised-work-without-permission-pauses.md), [never-take-over-the-owners-desktop](../git-and-machine/never-take-over-the-owners-desktop.md)

**Theme:** [Delivery, handover and showing work](../../index/delivery.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- A planned run chained a file format, four exporters, an app builder, integration, two reviewers and a repair round; the viewer worked after integration but nobody opened it, and the owner was told not to run it because a reviewer was using Cargo.
- The owner first saw a live game build after 31 review rounds on frozen screenshots and caught a pop-in defect in about 30 seconds; it was fixed in 20 minutes.
