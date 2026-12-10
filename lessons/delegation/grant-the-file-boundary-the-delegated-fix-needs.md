# grant-the-file-boundary-the-delegated-fix-needs

**Rule:** When assigning a child a file list, grant the boundary the fix needs or split the work deliberately; a child that blocks because the fix lies outside its files is right to block.

**Why:** A file list drawn without tracing the fix leaves the child unable to finish and hands the change back to the parent.

**Check:** Before dispatch, the call sites the fix needs were traced and lie inside the granted files, or the split says who changes the rest.

**Triggers:** assigning a file list to a subagent; a child blocked because the fix is outside its files; scoping a delegated fix that may need a call-site change; splitting a fix across file boundaries

**Theme:** [Delegation and subagents](../../index/delegation.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A delegated shadow fix needed an app-side call in a file excluded from the child's assigned list; the child blocked, and the parent made the six-line change.
