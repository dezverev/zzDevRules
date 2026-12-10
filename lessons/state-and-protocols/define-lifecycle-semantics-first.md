# define-lifecycle-semantics-first

**Rule:** Before coding a networked or distributed feature, define what happens on create, delete, omission, ownership or relevance change, discontinuous jumps, disconnect and reconnect, restart, and late, duplicate or reordered messages, and test the discontinuities visibly.

**Why:** Lifecycle edges left undefined behave however the code happens to, and surface as warps, duplicates or ghosts.

**Check:** A design note lists each lifecycle edge with its intended behaviour before the code; tests or witnesses cover reconnect, duplicate and reordered delivery, command rejection and each documented discontinuity.

**Limits:** Static or intentionally discontinuous state may use absolute snapshots when that is documented and visibly tested.

**Triggers:** adding respawn, teleport or reset to a networked system; clients disconnect and reconnect; handling out-of-order or duplicate messages; entities or records enter or leave a client's view; a command can be rejected or an owner can leave; adding restart to a live session

**Theme:** [State ownership, concurrency and protocols](../../index/state-and-protocols.md) · **Kind:** craft · **Strength:** advice
