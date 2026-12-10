# promote-the-tested-artifact-unchanged

**Rule:** When the owner approves a tested artifact, keep its tested bytes and candidate labels: audit the live state against it instead of re-saving or rebuilding it, and record the approval separately in the review or handoff.

**Why:** Re-saving or rebuilding just to mark approval replaces tested bytes for no reason and breaks the link between the artifact's hash and its test evidence.

**Check:** The committed or shipped artifact's hash equals the tested candidate's hash; the approval is recorded in the review, handoff or release record, not written into the artifact.

**When:** A tested candidate file or build is being approved.

**Triggers:** the owner approved a candidate file or build; the approved file shows as modified in its editor; about to save or rebuild to mark something approved; tempted to relabel a candidate as approved inside the file; promoting a release candidate to a release

**Related:** [build-candidates-beside-promote-on-approval](../preserving-work/build-candidates-beside-promote-on-approval.md), [evidence-belongs-to-the-build-it-ran-on](../verification/evidence-belongs-to-the-build-it-ran-on.md)

**Theme:** [Delivery, handover and showing work](../../index/delivery.md) · **Kind:** conduct · **Strength:** incident-backed
