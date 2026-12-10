# owner-picks-the-unification-base-keep-approved-behaviour

**Rule:** When unifying two versions of a system, have the owner pick the base from a side-by-side comparison of both running; then carry everything approved in the other copy into the shared code, checked against the last approved output view by view.

**Why:** The base an agent picks for convenience can be the worse one, and a unification that drops approved behaviour from one side is a regression the numbers do not show.

**Check:** A side-by-side capture of both versions preceded the choice; output from the last approved round sits beside the new output, view by view, before the owner tries it.

**Limits:** Never pick the base by ease, recency, code cleanliness or which one is easier to run; a numeric test is not a substitute for looking at the behaviour.

**Triggers:** asked to unify or standardize two implementations; choosing which copy becomes the shared one; switching an app onto a shared implementation; a unification removes behaviour the owner liked; a numeric test is the only check of a switched behaviour

**Related:** [approved-parts-are-read-only](../preserving-work/approved-parts-are-read-only.md), [compare-with-the-approved-version-and-references-first](../delivery/compare-with-the-approved-version-and-references-first.md), [put-key-decisions-to-the-owner-first-and-wait](../decisions/put-key-decisions-to-the-owner-first-and-wait.md)

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- Asked to standardize two mech movement solvers, an agent picked the one in 'the playable app' as the base and spent an hour switching the other app onto it; side by side, the owner said the air movement looked a lot better on the old one.
- After a course app was moved onto the viewer's flight code it hung still in the hover, because that code took none of the course's motion; the flight code was then extended to carry the course's hover life, which the owner approved.
