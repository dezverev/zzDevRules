# name-and-track-every-stand-in-until-deleted

**Rule:** Name every local stand-in or duplicate of a shared system as such in module docs, README and handoff, point to the proposal or migration that would remove it, track it until gone, and delete it once the shared library provides the capability.

**Why:** An unrecorded stand-in is a silent fork: the library never learns of the gap, the duplication is never removed, and the product keeps leaving out or re-implementing what the library already does.

**Check:** README, ledger and reply name each workaround and the proposal or migration that removes it; a move the owner deferred is recorded as open, not finished; no local code duplicates a capability the pinned library version has; the pin names the release containing every capability the app relies on.

**Triggers:** building a temporary local version of something the library lacks; the owner deferred moving onto the shared system; a copy of a system has to exist for a while; working around a library limitation through its public API; a new library release covers your local version; listing a feature the library provides as 'not yet' in a report

**Related:** [label-placeholders-proxies-and-fixtures](../claims-and-status/label-placeholders-proxies-and-fixtures.md), [declare-borrowed-parts-in-the-first-line](../claims-and-status/declare-borrowed-parts-in-the-first-line.md), [upstream-change-is-a-proposal-until-authorized](../reuse-and-dependencies/upstream-change-is-a-proposal-until-authorized.md)

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- Game scenes built on a shared engine shipped props without shadows and wrote their own shadow maps while the engine's directional shadows (available for many releases), ambient occlusion and height fog sat unused; the owner found it.
