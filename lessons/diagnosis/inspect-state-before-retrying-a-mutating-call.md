# inspect-state-before-retrying-a-mutating-call

**Rule:** After a timeout, disconnect or error on a mutating call (import, save, build, migration, remote request), inspect the actual files and state before retrying; the mutation may already have happened.

**Why:** An error response is not proof that nothing happened, and resending a completed import or save can duplicate or corrupt work.

**Check:** The report says what state was inspected after the failure and before any retry.

**Triggers:** a remote or bridge call timed out; a build, import or save returned an error; a mutating command did not return; about to resend a command that failed; the connection to a tool dropped mid-operation

**Related:** [stop-and-establish-the-cause-before-the-next-action](../diagnosis/stop-and-establish-the-cause-before-the-next-action.md)

**Theme:** [Diagnosis and root cause](../../index/diagnosis.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- An audit tool's creation step saved its file successfully before its capability probe failed, so the error came back for a call that had already written.
- A 28-by-26 grid of full-mesh skinning evaluations run in one synchronous call to a live Blender session exceeded the bridge's 120-second timeout; the timeout did not mean Blender had stopped.
