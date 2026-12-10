# save-the-live-state-the-owner-accepted

**Rule:** When the owner accepts what a live application shows and that state is unsaved, save the live in-memory state as a new checkpoint before any rename or metadata change, keep older checkpoints unchanged, and audit the saved file against what they saw.

**Why:** Acceptance can come from unsaved state, and then the file bearing the accepted name does not hold what the owner accepted.

**Check:** The saved file, reopened on its own, matches the live state in every respect the owner judged.

**Limits:** If what the owner accepted is an already tested saved file, do not resave it just to clear a dirty flag; record the approval separately.

**Triggers:** the owner accepts what is currently on screen; the application has unsaved changes when the owner approves; checkpointing or publishing an accepted state; renaming or re-tagging a file after approval

**Related:** [promote-the-tested-artifact-unchanged](../delivery/promote-the-tested-artifact-unchanged.md), [claim-saved-only-from-the-reopened-file](../claims-and-status/claim-saved-only-from-the-reopened-file.md), [probe-and-back-up-a-live-session-before-mutating](../preserving-work/probe-and-back-up-a-live-session-before-mutating.md)

**Theme:** [Preserving work](../../index/preserving-work.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- An approved 3D scene was adopted from a session with unsaved changes, so the file bearing its name did not hold what the owner had accepted.
