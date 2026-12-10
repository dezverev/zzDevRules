# call-the-one-implementation-and-extend-it-in-place

**Rule:** When another app, mode or component needs a system's behaviour, make it call the one implementation with its own data and extend that implementation in place; never copy, port, retype or re-implement it.

**Why:** Copies drift apart, so every fix has to be made several times or is lost in the copy that matters.

**Check:** No 'ported from' headers, and no logic or numbers typed in two places; other apps and modes on the shared system still work and their tests pass; the same inputs resolve through the same code for every caller.

**Limits:** Per-instance data (mass, mounts, tuning) differs per instance; the system is shared. Different behaviour is made configurable in the shared code.

**Triggers:** putting an existing feature into another app; adding a mode, role or AI that uses the player's or main user's systems; copying code to tune it freely; a fix has to be made 'in the other app too'; one app needs different behaviour from a shared system; editing the same logic in several places

**Related:** [bots-and-scripts-use-the-real-command-path](../testing/bots-and-scripts-use-the-real-command-path.md), [keep-the-first-correction-small-with-one-owner](../diagnosis/keep-the-first-correction-small-with-one-owner.md)

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- Two game apps each got their own copy of a mech movement solver; only one was polished and the other was 'improved' on its own, costing two days of doubled or lost fixes and a weaker animation in the app people actually played.
- One simulation file grew five copy-pasted weapon-firing pipelines beside the player's, plus two projectile loops with different hitbox models; fixing one weapon in a PR left the other five copies broken.
