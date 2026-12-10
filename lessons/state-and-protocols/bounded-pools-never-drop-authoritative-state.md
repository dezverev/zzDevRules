# bounded-pools-never-drop-authoritative-state

**Rule:** Bound every pool, queue and event buffer with documented overflow behaviour; when full it may drop a cosmetic or derived item, never authoritative state such as a committed change, a record or an entity.

**Why:** A full pool that silently swallows an item also silently drops whatever outcome that item carried.

**Check:** Each bounded pool documents its capacity and what happens at the bound, and a test that fills it shows only cosmetic or derived items are dropped.

**Limits:** Dropping a cosmetic effect or other derived item under load is acceptable.

**Triggers:** sizing a pool, queue or event buffer; writing overflow handling; items or records disappear under load; capping events or effects for performance; choosing what to drop when a buffer is full

**Theme:** [State ownership, concurrency and protocols](../../index/state-and-protocols.md) · **Kind:** craft · **Strength:** advice
