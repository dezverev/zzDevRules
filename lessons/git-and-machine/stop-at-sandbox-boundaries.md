# stop-at-sandbox-boundaries

**Rule:** If a sandbox, permission or platform boundary blocks an action, stop, tell the owner plainly which boundary blocked it, and give the exact tested command for them to run; never tunnel around it or hide it behind retries.

**Why:** Guessed retries against a boundary can never succeed and only spend the owner's time; an agent's shell may even run on a desktop the owner cannot see.

**Check:** The report names the boundary and gives a tested one-line command; a window offered to the owner was opened through the launcher or command that reaches their desktop and confirmed visible there.

**Limits:** Builds, tests and headless runs still run from the agent's shell; only what must cross the boundary, such as a window the owner must see, goes through the owner or the sanctioned launcher.

**Triggers:** a GUI launched from the agent's shell never appears for the owner; a permission error or sandbox blocks a command; about to write low-level OS or process hacks to do an ordinary thing; the harness cannot reach the owner's desktop or device; launching an app for the owner to see

**Related:** [stop-and-establish-the-cause-before-the-next-action](../diagnosis/stop-and-establish-the-cause-before-the-next-action.md), [time-benchmarks-alone-on-an-idle-warmed-machine](../performance/time-benchmarks-alone-on-an-idle-warmed-machine.md)

**Theme:** [Git, repo hygiene and the owner's machine](../../index/git-and-machine.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- The agent's shell ran on an isolated Windows desktop, not the owner's; it took four guessed GUI launch attempts before one read-only check revealed the boundary.
