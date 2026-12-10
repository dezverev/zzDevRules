# stop-when-a-key-decision-appears-mid-implementation

**Rule:** If a key decision appears during implementation, stop that piece (a subagent stops and reports) and put it to the owner before the next dependent piece; listing it in a report afterwards is not asking.

**Why:** A behaviour change that turns up mid-work and is only reported is a change the owner never chose.

**Check:** Each key decision found mid-work was put to the owner before the next dependent piece started, and the handoff carries the owner's answer.

**Limits:** Work that does not depend on the decision carries on while waiting.

**Triggers:** implementation reveals the planned approach changes behaviour the owner will notice; a subagent hits a capability gap that needs a system or library switch; a side effect changes behaviour during an unrelated task; about to list a behaviour change under 'what you will notice' instead of asking about it

**Theme:** [Owner decisions and communication](../../index/decisions.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a flight game, a new trim change turned 'more power accelerates' into 'more power climbs'; the agent listed it in the report before the owner flew instead of asking when it appeared, so the owner never chose it.
