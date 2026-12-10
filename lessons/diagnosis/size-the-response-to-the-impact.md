# size-the-response-to-the-impact

**Rule:** Give a rare, brief, cosmetic, harmless corner case the smallest change that keeps existing assertions meaningful plus one report line; do not ask the owner or add flags, counters, fields, specs or docs for it.

**Why:** A once-per-session, at most 100 ms cosmetic glitch became a three-option owner question and a new diagnostic field with spec and README updates; the right fix was one line.

**Check:** The report carries one line naming the case and the chosen behaviour (e.g. 'cosmetic, intentional').

**Limits:** It gets proper treatment when it affects correctness, behaviour users rely on, consistency between clients, data, security or cost, repeats in steady state, or a user reported it. If you genuinely cannot tell, ask in one sentence, not a menu.

**Triggers:** found an edge case during live testing; about to ask the owner how to handle a rare glitch; adding a counter, diagnostic field or flag for one case; a startup-window cosmetic artifact appears; tempted to update specs and docs for a corner case

**Related:** [ask-before-any-material-scope-expansion](../scope/ask-before-any-material-scope-expansion.md), [own-design-and-routine-choices-show-one-result-not-a-menu](../decisions/own-design-and-routine-choices-show-one-result-not-a-menu.md)

**Theme:** [Diagnosis and root cause](../../index/diagnosis.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a multiplayer game, a shot fired about 32 ms after joining spawned a fallback effect lasting at most about 100 ms once per join; the agent posed a three-option design question and started a witness field, consumer updates and a browser smoke spec until the owner stopped it. The fix was one line.
