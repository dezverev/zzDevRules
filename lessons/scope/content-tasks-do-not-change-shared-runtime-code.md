# content-tasks-do-not-change-shared-runtime-code

**Rule:** A task that adds content, data, configuration or a scenario may exercise but never change shared runtime code (core behaviour, input handling, protocol, shared models); any shared change needs a stop, a blast-radius explanation, owner approval and its own branch.

**Why:** Shared code changed to rescue one piece of content breaks everything else that relied on it, as when debugging one bad game map broke jumping on maps that had worked.

**Check:** The content branch has no shared-runtime diff; an approved shared change sits on its own branch, and every previously passing content case is rerun first, reverting at the first regression.

**Limits:** Content-only artifacts (data, assets, spawns, generated payloads, append-only registration, content tests) are allowed by default. Do not bend the content either: no flattening it or rearranging data so a prewritten test passes. Check the content's own data, scale and placement before blaming the shared code.

**Triggers:** new content exposes an anomaly in shared behaviour; unchanged shared code cannot handle the new content; tempted to retune a shared component so one content item works; imported data exposes a problem in accepted behaviour; a prewritten test fails after importing content; a new scenario will not pass with the current shared model

**Related:** [reproduce-new-work-anomalies-on-the-known-good-baseline](../diagnosis/reproduce-new-work-anomalies-on-the-known-good-baseline.md), [approved-parts-are-read-only](../preserving-work/approved-parts-are-read-only.md), [hold-the-fixed-inputs-change-the-system](../verification/hold-the-fixed-inputs-change-the-system.md)

**Theme:** [Scope and initiative](../../index/scope.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a multiplayer game, uncommitted debugging for a new cliff map changed shared networked velocity, collision clipping and jump input before anyone was consulted; the owner then found jumping broken on new and old maps.
- In a flight game, work toward a new scenario moved the aircraft's centre of gravity and added elevator travel to obtain a flat spin, and earlier scenarios stopped passing.
