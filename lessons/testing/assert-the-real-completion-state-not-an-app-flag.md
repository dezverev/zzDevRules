# assert-the-real-completion-state-not-an-app-flag

**Rule:** Assert that offloaded or one-shot work (GPU bakes and uploads, culling, clustering, background precomputation) reached its real completion state, read back from the system that does the work, never from an app-local boolean or a flag saying it was requested.

**Why:** A flag can say done while the work repeats every frame or never happens at all, and only the executing system's own state shows which.

**Check:** A test that actually runs (not skipped) reads back the executing system's own state, such as pending work, list lengths or bytes uploaded.

**Limits:** Observe the real system state, not an independent diagnostic model that can disagree with it.

**Triggers:** gating a one-shot bake, upload or job behind a boolean; performance is much worse with a feature turned on; adding a GPU culling or clustering path; verifying that an optimisation actually took effect; a precomputation or cache is reported ready

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- Gating a shadow pool's update behind an app-local one-shot boolean left 168 cubemap faces re-rendering every frame (about 23.5 ms), holding a VR headset at 28.3 frames per second with the lights on.
- Light-cluster admission could still shade with the full light list when the compute pass was missing, so the check now reads back populated, short lists.
