# justify-new-workflow-machinery

**Rule:** Add a workflow stage, agent role, tracking system or rule only if it prevents a recurring failure no existing part prevents and is worth its context, latency and coordination cost.

**Why:** Extra machinery injects instructions for unused roles, forces fixed pipelines and competes with the code and the owner for attention.

**Check:** A new rule from an incident is folded into the guide it belongs to rather than growing a parallel process.

**Limits:** If the answer is unclear, do not add it; use the existing contract or handoff instead of a new tracking system.

**Triggers:** proposing a new agent, stage or skill; writing a new rule after an incident; tempted to add a tracking system; the workflow instructions keep growing

**Related:** [no-storage-or-build-management-machinery](../git-and-machine/no-storage-or-build-management-machinery.md), [no-measurement-or-qualification-platform-instead-of-the-fix](../diagnosis/no-measurement-or-qualification-platform-instead-of-the-fix.md)

**Theme:** [Delegation and subagents](../../index/delegation.md) · **Kind:** conduct · **Strength:** advice
