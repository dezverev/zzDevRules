# validate-immutable-data-once-at-its-trust-boundary

**Rule:** Validate immutable admitted data once at its trust boundary and enforce that fast-path precondition, keeping checks on per-call or changing inputs in the hot path; never simply delete validation for speed.

**Why:** Rechecking data that can no longer change wastes the hot path, while blindly removing checks recovers little and loses safety.

**Check:** Name the boundary where the data is validated, how the fast path ensures only validated data reaches it (type, constructor or flag), and which per-call checks remain.

**Triggers:** validation shows up in a hot-path profile; re-checking invariants every frame or request on data that cannot change; tempted to remove checks to gain speed; designing a shared API that receives pre-validated data

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In an animation engine, joint and weight invariants were rechecked for every tuple although the admitted data could no longer change.
