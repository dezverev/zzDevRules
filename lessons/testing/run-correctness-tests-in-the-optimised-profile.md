# run-correctness-tests-in-the-optimised-profile

**Rule:** Run correctness tests in the optimised build profile that ships, and keep explicit bounds guards rather than relying on unchecked indexing; a pass in the debug profile does not clear the optimised build.

**Why:** Optimisers, disabled debug checks and code generators can break code that a debug build runs correctly.

**Check:** The report names the build profiles the tests ran in.

**Limits:** This does not ask for every test in every profile: run correctness tests in the shipped optimised profile, and add a debug-profile run only where a profile-dependent defect is known.

**When:** Compiled, optimised or generated code whose behaviour can differ between build profiles.

**Triggers:** tests pass in the debug build; the optimised build behaves differently from the debug build; choosing which build profile to run tests in; replacing a guarded access with unchecked indexing; code relies on debug-only assertions or overflow checks

**Related:** [build-in-the-existing-warm-profile-and-cache](../tooling/build-in-the-existing-warm-profile-and-cache.md)

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- On one GPU vendor's driver, the optimised build miscompiled unguarded dynamic indexing into a large fixed-size stack while the debug build passed every test.
