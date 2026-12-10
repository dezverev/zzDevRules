# conversation-acceptance-outranks-stale-flags

**Rule:** Treat work the owner accepted in conversation as the working baseline even when stored status or review flags lag behind; never use a stale flag (unreviewed, unvalidated, pending) as permission to regenerate, restage or overwrite it.

**Why:** Persisted flags are written by tooling at fixed moments and miss what the owner said afterwards; acting on them reruns or overwrites accepted work.

**Check:** When a stored flag disagrees with the conversation, the report quotes the owner's acceptance, names the disagreeing flag, and the accepted work is untouched.

**Limits:** Positive functional feedback is not proof of every view or detail; it makes the work the baseline, not a certification.

**Triggers:** a stored review flag says unreviewed after the owner said it works; tooling offers to regenerate, restage or refresh accepted work; resuming work on something already delivered; a progress file disagrees with what the owner said

**Related:** [latest-owner-direction-outranks-stale-plans](../decisions/latest-owner-direction-outranks-stale-plans.md)

**Theme:** [Preserving work](../../index/preserving-work.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- After delivery the owner said 'yeah looks like it works thank you' while the stored validated and user_reviewed flags still read false.
