# never-invent-a-requirement-or-gate

**Rule:** Treat no target, platform, fallback, minimum spec, limit, prerequisite, quality bar or acceptance criterion as real until the owner names it, and never let a hypothetical target write the rules for the real ones; experiment measurements never become release gates.

**Why:** An invented constraint shapes everything built after it: tests start defending it, and removing it later means unwinding milestones of work.

**Check:** Every target, constraint or gate in the plan cites the owner request that created it, and each constraint also names the measured cost behind it; no test defends a constraint nobody asked for.

**Limits:** Do not remove real checks either: budgets that come from the real targets are written down and enforced. Keep useful experiment code and findings separately; do not claim an unqualified experiment is validated, nor that missing validation makes an acceptable result unusable.

**Triggers:** writing acceptance criteria or bounds for your own change; listing prerequisites the owner never mentioned before a requested fix; a plan assumes a fallback for an older platform, browser or device; capping sizes, formats or limits 'for compatibility'; an audit or experiment produced measurements you want to gate on; about to support an extra platform or require specialist hardware; carrying a rule from a plan into code without checking who asked for it; a reference implementation had a cap you are about to inherit

**Related:** [fidelity-work-needs-its-own-owner-request](../scope/fidelity-work-needs-its-own-owner-request.md), [measure-before-writing-bounds-and-criteria](../testing/measure-before-writing-bounds-and-criteria.md), [no-unapproved-design-in-assertions](../testing/no-unapproved-design-in-assertions.md)

**Theme:** [Scope and initiative](../../index/scope.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- A graphics port plan decided on day one, unasked, that the browser build needed a fallback to an older graphics API; eleven milestones followed with CPU-side workarounds, capped buffers and formats, and tests that failed on large buffers, until the owner rejected it.
- A hands-off flight test passed only on its fourth run; the first three failed on bounds the agent had written before measuring anything.
- A renderer was clamped to the default limits of the weakest imaginable GPU, which produced CPU-bound designs for hardware nobody targeted.
