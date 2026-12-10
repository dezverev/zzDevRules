# a-rebuild-replaces-the-old-system-once-exercised

**Rule:** Make a rebuild replace the old system rather than run beside it, and delete the old copy only after the replacement has been exercised for the workflows it replaces, with a verified rollback copy; say when.

**Why:** Two systems driving the same behaviour fight in ways users can feel, and a replacement proven only to be registered and callable has not been shown to do the old system's job.

**Check:** The handoff says when the old system is deleted and which workflows the replacement was exercised on; a rollback copy is verified.

**Limits:** Per-instance coefficients and test fixtures are data, not forks; a retired implementation is negative evidence, not code to copy. Passing its own tests does not count as exercising the replacement.

**Triggers:** adding an alternate mode beside the main implementation; one input device or client needs different behaviour; writing a test-only copy of a core routine; replacing a system while keeping the old one around; about to delete the old plugin or system after migrating

**Related:** [keep-the-first-correction-small-with-one-owner](../diagnosis/keep-the-first-correction-small-with-one-owner.md)

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a flight game, a separate spin module steered the aircraft's attitude beside the flight model; the pilot noticed the aircraft being put into the spin, and the owner rejected both.
- Working plugins in an agent harness were retired after checks proved only that the new built-in tools were registered and callable, before the replacements had been used for the workflows they replaced.
