# read-agents-map-code-they-do-not-diagnose

**Rule:** Use a read subagent to map unfamiliar code into files, symbols and line ranges, then read the cited slices yourself; never send one to inspect logs, traces, screenshots or source to answer a debugging question or make a design decision.

**Why:** Broad main-thread exploration fills context with raw files, while a reader's summary of a failure lets fixes and foundation pieces stack on an untested premise and produces layered guess fixes.

**Check:** Diagnosis happens in the parent, or in a diagnosis-only debugger that returns evidence and recommendations; the parent inspects cause, alternatives and recommended verification before editing.

**Limits:** A read agent is an available tool, not a required stage, and a file or line range you already know may be read directly. A debugger does not implement, approve the fix, touch Git or install anything; the parent owns the decision and the fix.

**When:** Harnesses that offer read-only or research subagents.

**Triggers:** starting work in an unfamiliar area or repo; about to open many files to find where something is; a bug report arrives and you plan to delegate; about to ask a reader agent to look at logs or a stack trace; calling a debugging question 'factual' to route it to a reader; using a reader's summary to make a design decision

**Related:** [stop-and-establish-the-cause-before-the-next-action](../diagnosis/stop-and-establish-the-cause-before-the-next-action.md), [settle-facts-with-direct-probes](../grounding/settle-facts-with-direct-probes.md)

**Theme:** [Delegation and subagents](../../index/delegation.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- With a read agent available but uncalled for 49 messages, a parent explored a repository itself; the owner then clarified that the ban on delegating diagnosis does not block initial orientation in a bug-fix task.
