# prove-preservation-by-exact-diff-separately-from-improvement

**Rule:** Test a change with separate contracts: an exact, item-by-item diff of everything that must not change across the whole output, direct tests of what may change, and independent evidence that the intended improvement happened.

**Why:** Totals, one summary number, crops of the edited area and the builder's own success report can all pass while protected data drifts or the improvement is absent.

**Check:** Protected items are compared directly and individually (identities, values, positions, weights), not as totals or one view; the whole output is checked, not only the target region; the improvement is shown by evidence independent of whoever built it.

**Limits:** Equal totals can hide new items replacing old ones, and one matching sample does not prove the rest unchanged. This is for data the change touches or must preserve; it does not ask for frozen references around code the change did not touch.

**Triggers:** writing tests for a change that must preserve existing data; a builder or subagent reports success; comparing summary counts or one metric between versions; reviewing only the region a change was meant to touch; claiming everything else is unchanged; refitting a configuration against an approved one

**Related:** [protect-old-work-with-its-own-tests-only](../preserving-work/protect-old-work-with-its-own-tests-only.md), [evidence-proves-only-what-it-exercised](../verification/evidence-proves-only-what-it-exercised.md)

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a character-modelling pass, crops of the chest hid a waist that had widened by 5 to 10 pixels, and side views were called unchanged without being measured.
- A refitted hand hold passed a single wrist-bend measure at the approved 28.3 degrees while the thumb base had turned 77 degrees and visibly kinked the wrist.
