# commit-the-check-that-caught-the-defect

**Rule:** Commit each check that caught a defect together with its fix, as a test or script runnable from a clean clone; ship a conversion pipeline with its verification under scripts/, not in a scratch or ignored folder.

**Why:** Verification tooling left in scratch or git-ignored folders is lost, and the next run of the pipeline repeats the same defect.

**Check:** The regenerate command and each check run from a clean clone; each recorded defect names its permanent guard.

**Triggers:** wrote an ad-hoc check that found a bug; verification scripts live in a scratch or ignored folder; a conversion's output now loads in the app; closing out an export or conversion pipeline; fixing a defect the owner found

**Related:** [prove-each-new-test-can-fail](../testing/prove-each-new-test-can-fail.md)

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a game scene-conversion pipeline, each owner-found defect (glass floors, intruding arrays, giant collision boxes, wrong scale) was fixed together with a permanent Rust unit test guarding it.
