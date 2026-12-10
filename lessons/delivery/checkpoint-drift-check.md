# checkpoint-drift-check

**Rule:** At each checkpoint, compare the remaining work with the requested outcomes; at about twice the expected effort, or when checks keep spawning checks with nothing usable changed, reduce the plan or stop and ask.

**Why:** Bounded-looking increments add up to detours that no single step reveals.

**Check:** At each checkpoint the plan is re-cut against the original outcomes, and any drift is reported to the owner.

**Limits:** This is about work growing beyond the ask, not about giving up on a rejected result or a requested action that still fails; those keep being worked.

**Triggers:** several stages are done and nothing the owner can use has changed; one benchmark or fixture produced a need for another; work has reached about double the estimate; the diff is mostly checks, tooling and documents; a second framework is needed to verify the first; the next visible checkpoint has been deferred more than once

**Related:** [ask-before-any-material-scope-expansion](../scope/ask-before-any-material-scope-expansion.md)

**Theme:** [Delivery, handover and showing work](../../index/delivery.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A bounded change to a game server's network receive path grew into 1/8/16-actor comparisons and a pressure analyser that emitted about 222,000 assertions and timed out.
