# run-the-ordinary-action-yourself-before-handing-over

**Rule:** Before asking the owner to try it, run the exact build being offered through the real interface and input path from a fresh start, doing the whole ordinary action and its natural follow-up the way a person would.

**Why:** Passing tests and staged runs miss what a person hits first: a build was offered after 646 passing tests and killed the player 0.875 s after spawning.

**Check:** The handover gives the exact command, build, device and starting state, the action and follow-up exercised (imperfect setup and recovery included), what was observed and whether input was scripted or human, how long and how exact inputs must be, and the known limitations, stated before launch.

**Limits:** Keep the check proportional to the change; it is not a broad suite or performance campaign before the basic action works. Cheats, forced states and perfect inputs isolate mechanics; they do not qualify the ordinary experience.

**Triggers:** about to say 'try it' or hand a build to the owner; only the ideal input sequence has been tested; a scripted scenario or unit tests pass but the feature was not used end to end; testing used admin rights, forced states, seeded data or setup steps the owner won't do; changed a constant and the visible part looks right; the owner would naturally do the next step (undo, go back, reset, switch view); writing an acceptance test for an owner-requested feature

**Related:** [verify-through-the-real-requested-path](../verification/verify-through-the-real-requested-path.md), [reproduce-the-reported-symptom-before-fixing](../diagnosis/reproduce-the-reported-symptom-before-fixing.md), [exercise-each-exposed-value-before-handing-over](../verification/exercise-each-exposed-value-before-handing-over.md)

**Theme:** [Delivery, handover and showing work](../../index/delivery.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A game rewrite reported 646 passing tests and invited the owner to try a build that killed the player 0.875 simulated seconds after spawning and then looked frozen.
- After changing a shotgun's firing cadence, the agent ran narrow cadence and animation tests, checked that a client connected with the shotgun selected, and handed over; the owner's first shots showed the ammo returning to full.
- In a flight game the agent accepted '720 degrees within 20 s' from an ideal stall; the owner could not enter the spin on a gamepad, and later probes showed entry needed 9 to 11.5 s of held input.
