# pin-accepted-behaviour-before-changing-it

**Rule:** Before changing accepted behaviour, pin its current values or a behaviour report from the reference build in tests that assert the user-facing outcome, change only the named value, and compare before and after.

**Why:** Without a pinned baseline, claims about a change are impressions, and values that ride along with other work alter accepted behaviour unnoticed.

**Check:** The report shows the before/after comparison (for example the same automation's output compared cell by cell) and that unmentioned values stayed identical; tests assert the final outcome, not a stored intermediate number.

**Limits:** Do not keep a newly found accidental regression as legacy behaviour: compare against the last accepted implementation, handoff and owner direction, and ask if they disagree.

**Triggers:** about to rewrite or replace a core algorithm or control law; asked to change one named value such as a size, limit or origin; adding a presentation layer (sound, UI, effects) on top of existing logic; refactoring code that carries accepted behaviour; writing a test for a change the user will notice; unrelated work touches values that drive accepted behaviour

**Related:** [make-each-tuning-change-a-predicted-measured-experiment](../diagnosis/make-each-tuning-change-a-predicted-measured-experiment.md)

**Theme:** [Preserving work](../../index/preserving-work.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a driving game, an engine-sound change was shown not to touch the physics: the same automation before and after produced 180 telemetry rows with 0 differing cells.
