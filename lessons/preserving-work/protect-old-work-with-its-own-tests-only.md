# protect-old-work-with-its-own-tests-only

**Rule:** Keep existing features working through their own tests; do not build bit-exact guarantees, frozen references or test suites around code your change did not touch, unless the owner asked.

**Why:** Proof machinery around untouched code spends the effort the requested work needed.

**Check:** The report names the cheapest check that existing behaviour still works, and most of the effort went into the requested work.

**Limits:** Existing features must still work: their own tests pass and everything else still builds. Shared code the change does touch is regression-checked.

**Triggers:** about to freeze reference outputs for an old feature before building the new one; writing tests for code no entry point reaches; most effort is going into proving an old feature did not change; adding proof machinery around untouched code

**Theme:** [Preserving work](../../index/preserving-work.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- Three frozen reference files proved an older two-room scene had not changed by a single bit while the requested scene still had no window.
