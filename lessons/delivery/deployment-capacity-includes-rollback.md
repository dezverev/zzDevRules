# deployment-capacity-includes-rollback

**Rule:** Before a deployment, check fresh capacity for a rollback or diagnostic restart, not just room for one successful boot; dated capacity observations are not guarantees.

**Why:** A rollout that takes the last free slot or space leaves no way back if it fails.

**Check:** Fresh configuration and capacity checks are recorded per host before the rollout, with the room left for a rollback.

**Limits:** Low capacity is not permission to reclaim data without approval.

**Triggers:** deploying a new image to a host; a host's storage or slots are nearly full; relying on an earlier capacity audit; planning a rollback path

**Theme:** [Delivery, handover and showing work](../../index/delivery.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A host had 15 of 16 profiling slots in use before the next rollout; taking the last would have left no room for a profiling-enabled restart or a rollback.
