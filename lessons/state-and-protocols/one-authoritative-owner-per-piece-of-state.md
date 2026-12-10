# one-authoritative-owner-per-piece-of-state

**Rule:** Give each piece of state one authoritative owner that all changes go through: never update it in two places, keep a synced second copy, or let views and callbacks write it; a consumer that cannot see something should read the owner, not a mirror.

**Why:** A second writer or mirrored copy papers over the first one's limits and drifts from it, so the system looks right while doing something nobody actually computed or stored, and each fix adds another sync.

**Check:** Design notes name the one owner of each piece of state and every consumer that reads it; no code outside the owner assigns that state except explicit, named reset or teleport-style events; derived copies are rebuilt from the owner, never written back or synced every tick.

**Limits:** Derived read-only representations (caches, indexes, render or search data) built from the owner are fine as long as nothing treats them as a competing source of truth. While replacing an implementation, one candidate owns the live state and the other only reads it for comparison.

**Triggers:** adding a second library or service that holds the same data as an existing one; a consumer cannot see an object and a proxy or synced copy would fix it; the same entity or record is updated in two places; a special case or regime seems to need its own writer; UI, rendering or a callback wants to change core state directly; running a rewrite beside the old implementation for comparison

**Related:** [keep-the-first-correction-small-with-one-owner](../diagnosis/keep-the-first-correction-small-with-one-owner.md), [call-the-one-implementation-and-extend-it-in-place](../reuse-and-dependencies/call-the-one-implementation-and-extend-it-in-place.md), [a-rebuild-replaces-the-old-system-once-exercised](../reuse-and-dependencies/a-rebuild-replaces-the-old-system-once-exercised.md), [send-only-changes-across-a-costly-boundary](../performance/send-only-changes-across-a-costly-boundary.md), [optimisations-must-preserve-semantics](../performance/optimisations-must-preserve-semantics.md), [bots-and-scripts-use-the-real-command-path](../testing/bots-and-scripts-use-the-real-command-path.md)

**Theme:** [State ownership, concurrency and protocols](../../index/state-and-protocols.md) · **Kind:** craft · **Strength:** owner-stated

## What happened

- In a game's physics sandbox, the movement code's collision structure and a physics library's world held the same static geometry, plus a per-tick player proxy and hit tests against render meshes; the player could not be blocked by boards that existed only in the library's world, and each fix added another controller or sync.
- A flight model derived attitude from velocity, so in a stall a separate spin path took over attitude; that second writer papered over the first model's limitation, and both were deleted.
- Giving one walking machine its own rig module in a second app produced a second solver for it, which was rejected next to the original.
