# budget-new-work-on-a-critical-path-before-building-it

**Rule:** Before adding work to a fixed-rate step or latency-critical path (a frame, tick, request or callback), time the current path in an optimised build, derive its budget from the slowest tolerated case with headroom for the rest, and benchmark the candidate's core against it first.

**Why:** A correct but unmeasured algorithm or effect can consume the whole budget and leave nothing for the rest of the path.

**Check:** Report the baseline median/p95/p99/worst, the stated budget, the multipliers (steps per slow frame, retries or replays, passes, samples) and the candidate's measured cost; over budget, bound the work, cut iterations or choose another algorithm.

**Limits:** Measuring should not become a project: one timing around the step loop answers it. Exact or slow reference implementations belong in tests; lowering rates, tolerances or quality to fit are owner decisions. Unoptimised development numbers are not performance evidence.

**Triggers:** adding a new solver, model or check to a per-tick or per-request path; considering exact or arbitrary-precision math in a hot loop; new per-step work runs every tick; rollback, retry or catch-up replays the step many times; building a new visual effect or layer that runs every frame; the system slows down badly under load

**Related:** [performance-budgets-are-agreed-not-imported-or-invented](../performance/performance-budgets-are-agreed-not-imported-or-invented.md), [no-optimization-campaign-before-it-runs](../performance/no-optimization-campaign-before-it-runs.md)

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A multiplayer game put an exact arbitrary-precision collision solver into its 64 Hz server step and the client's replay path without measuring it; at about 7.8 ms per step, two players used up the tick.
- In a game, a volumetric atmospheric-entry effect with 100+ ray-march steps and nested distance-field loops ran the cockpit view at 23 fps.
