# register-new-tests-in-the-gate-with-their-consumers

**Rule:** Wire each new test or end-to-end check into the gate in the same edit, and before a broad gate run, inventory the tests added and removed and everything that pins their counts, updating them together.

**Why:** A check the gate does not run protects nothing and costs a full re-run to retrofit, and a full gate that stops on stale bookkeeping buys nothing.

**Check:** Exact additions and removals are listed and focused inventory checks run before the full gate; each new check names the artifact it produces.

**Limits:** Register exact additions, not an unrelated baseline refresh; never blanket-accept deletions.

**Triggers:** adding a new automation scenario or test; a new test exists but the gate does not run it; added or removed tests before running the full gate; the repo has test inventories or count assertions; adding a new package to the workspace; the full gate failed on accounting

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- Two new scenario scripts each had to be wired into the gate script after a review flagged them; writing the entry in the same edit would have cost nothing.
- Two full gate runs stopped on bookkeeping: first new test identities were unregistered, then a companion test still pinned the old counts.
