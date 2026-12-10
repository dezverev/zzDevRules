# one-shared-predicate-for-every-consumer-of-a-variant

**Rule:** Gate everything a variant or specially treated case must show or do through one shared predicate, and when adding a variant audit every consumer that branches on it (data, processing passes, rendering, UI), not only the one you are editing.

**Why:** Separate checks of the same condition drift apart, and a heuristic tuned for one variant silently fires on the next one.

**Check:** The predicate is defined once and every consumer calls it; the handoff lists each consumer audited, rendering and UI code included.

**Triggers:** adding a variant, tier or special case to an existing product; several systems each test the same feature or category; writing the same classification condition in a second file; a heuristic tuned for one model or customer is reused for another; a new variant shows behaviour meant for another

**Theme:** [State ownership, concurrency and protocols](../../index/state-and-protocols.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a city game, treating every memorial node as a monument in three separate modules spawned giant bronze statues on roads, walks and sidewalks; routing all of them through one shared predicate fixed it.
- In a mech game, a cockpit display showed shoulder pods on an unarmed variant because one shader branch was not gated by the shared predicate.
- Shader heuristics written for one car model turned a second car's chrome emblem and plate bolts into white paint and flooded its dial faces with glow.
