# claim-saved-only-from-the-reopened-file

**Rule:** Claim a file is saved, unchanged or equivalent only from evidence (the reopened file, its bytes or audited fields), never from a dirty flag, a scheduled save, a partial fingerprint or memory.

**Why:** Editor state and disk can diverge: a file on disk changed independently while the dirty flag read False, and scheduling a save is not completing one.

**Check:** The handoff names what was compared (bytes, audited fields, a live probe) and what was excluded, and reports the save, a separate dirty-state check and a cold reopen (with embedded scripts disabled where relevant) as separate steps.

**Triggers:** writing a handoff that says what was saved; the dirty flag is false after edits; about to report a document or project file as saved; comparing a candidate file with the live session; about to say a file matches the reviewed state; a save was scheduled or queued rather than confirmed

**Related:** [inspect-state-before-retrying-a-mutating-call](../diagnosis/inspect-state-before-retrying-a-mutating-call.md)

**Theme:** [Claims and status reports](../../index/claims-and-status.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- During a 3D editor session the agent made no save, yet the file on disk changed independently; the editor's dirty flag read False and was no evidence that the last pose had been saved.
