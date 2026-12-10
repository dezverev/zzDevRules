# verify-motion-in-motion

**Rule:** Verify anything that moves or changes over time (animation, transitions, trails, scrolling, live updates, controls, camera, feel) live or in multi-frame strips from onset through recovery, never only from still frames.

**Why:** Stills hide pop-in, shimmer, sliding parts and stutter that anyone watching sees within seconds.

**Check:** Each dynamic effect has a test over time plus a five-frame strip (onset, early, mid, peak, recovery) taken at the moments that show it; interaction changes have a recorded live run; control and camera changes have a before and after at the same spot.

**Triggers:** a feature passed a static review and has animations or transitions; adding an effect that grows, fades or settles over time; something whose point is motion (water, flags, loading indicators, live charts); fine patterns or tall surfaces that may shimmer while scrolling or moving; verifying a control scheme or camera change; about to send screenshots as proof of feel; choosing which frames to capture for motion review

**Related:** [watch-long-enough-for-the-failure](../diagnosis/watch-long-enough-for-the-failure.md), [fix-the-cause-not-mask-the-symptom](../diagnosis/fix-the-cause-not-mask-the-symptom.md)

**Theme:** [Verification and evidence](../../index/verification.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a sports game, every one of 31 review rounds used a single frozen frame of a slide; the owner saw the skid mark pop in at full length within seconds of watching live.
- A motion-strip review failed a serve animation at 6.4 for a hair clump in its first three frames that the single still, scored 8.4, could not show.
- Procedural glass walls in a city scene shimmered and strobed when walking past them, which the stills never showed.
