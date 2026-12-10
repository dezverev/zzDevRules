# test-a-checkers-candidate-filter-not-only-its-decision

**Rule:** When a checker first gathers candidates (a broad phase, index, query or file glob) and then decides on each, test the candidate generator itself with cases it must return; a correct decision step never sees candidates the filter dropped.

**Why:** A filter that silently drops candidates makes a correct checker report zero findings.

**Check:** Regression cases cover the generator (identical, reversed, contained, shared-edge and disjoint inputs) and a known-bad input the checker must flag.

**Triggers:** writing a validator or linter with a prefilter; a checker reports zero findings suspiciously; reusing an index or query built for another data shape; testing only the core comparison function of a checker

**Related:** [prove-each-new-test-can-fail](../testing/prove-each-new-test-can-fail.md)

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A UV overlap checker reused a 3-D bounding-volume index that omitted coplanar candidates; a corrected 2-D broad phase exposed 70 overlaps in a layout the old checker had passed.
