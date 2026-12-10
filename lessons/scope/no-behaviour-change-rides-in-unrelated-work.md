# no-behaviour-change-rides-in-unrelated-work

**Rule:** Never bundle a change users will notice into a cleanup, refactor, dead-code removal, extraction or new-content change; it needs its own change, a user complaint or measured problem behind it, and its own owner check before merge.

**Why:** A behaviour change hidden in a cleanup skips the owner's check and ships unnoticed.

**Check:** A user-visible behaviour change has its own change, a user complaint or measured problem in use behind it, and the owner has tried it before merge.

**Triggers:** doing a cleanup or refactor and noticing a behaviour oddity; a scout or reviewer flags an adjacent finding; an extraction into a shared library touches behaviour code; adding content or a scenario that seems to need a tweak

**Related:** [one-outcome-per-branch-or-pr](../git-and-machine/one-outcome-per-branch-or-pr.md)

**Theme:** [Scope and initiative](../../index/scope.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a multiplayer game, a dead-code cleanup PR grew a change to how rocket jumps were resolved from a scout's 'adjacent finding', and it shipped without the owner playing it.
