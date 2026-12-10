# never-poll-background-tasks

**Rule:** Batch independent work in parallel and let completion notifications wake you; never run a polling loop on background tasks or subagents.

**Why:** Polling wastes turns and context while the work completes on its own.

**Check:** Independent agents or jobs were launched together, and no sleep-and-check loop waited on them.

**When:** Harnesses that notify you when a background task or subagent finishes.

**Triggers:** waiting on background builds or subagents; about to write a sleep-and-check loop; launching several reviewers or agents at once; checking whether a background task has finished

**Theme:** [Delegation and subagents](../../index/delegation.md) · **Kind:** conduct · **Strength:** advice
