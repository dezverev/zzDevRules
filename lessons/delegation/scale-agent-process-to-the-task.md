# scale-agent-process-to-the-task

**Rule:** Run only the agent stages a task needs; do typos, small fixes, rule or postmortem writing and tiny joins between accepted pieces directly in the parent, never as an agent ceremony or review round.

**Why:** Always-on stages and delegated tiny edits cost context, latency and coordination, and turn integration into machinery maintenance that delays the usable result.

**Check:** Each spawned agent or review stage answers a risk the task actually has; tiny edits and joins appear as direct parent changes.

**Limits:** Required role boundaries still apply where the workflow does not permit direct edits. Stages such as read agents, debuggers, contracts, confidence gates and reviews are available tools, not compulsory, even when a task triggers one; the parent decides.

**Triggers:** asked for a small fix, typo or doc edit; asked to write a rule, postmortem or agent-instructions change; a few-line wiring change connects accepted pieces; deciding whether to spawn subagents or review a change; workflow rules seem to require a child for every edit

**Related:** [size-verification-to-what-the-diff-touches](../verification/size-verification-to-what-the-diff-touches.md)

**Theme:** [Delegation and subagents](../../index/delegation.md) · **Kind:** conduct · **Strength:** incident-backed
