# a-review-covers-only-the-revision-it-read

**Rule:** A review covers only the revision it read: record which one, and re-review a materially rewritten plan, design, handoff or diff before calling it finished, or mark its first line 'rewritten, not yet reviewed'.

**Why:** A review of yesterday's draft does not certify today's text, and a warning buried at the end leaves the owner believing the document in front of them was checked.

**Check:** The re-review ran on the current text, with settled owner decisions given to reviewers as inputs and new facts checked hardest, or the first line says 'rewritten, not yet reviewed'; stale review records are removed or marked.

**Limits:** Typo fixes, rewording that changes no claim, and folding a review's findings as stated are not rewrites; for a code diff, scale the re-review to the change (one focused pass for a resized constant).

**Triggers:** the owner answered open decisions and the plan was rewritten; a diff was reworked after the owner tried it, before opening the PR; about to cite an earlier review in a PR body or handoff; a document's structure changed since its review; adding new factual claims to a reviewed plan; reporting a rewritten plan as done

**Related:** [evidence-belongs-to-the-build-it-ran-on](../verification/evidence-belongs-to-the-build-it-ran-on.md)

**Theme:** [Review and critique](../../index/review.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A reviewed handoff for a combined app was rewritten from scratch around the owner's answers and reported finished, with 'not vetted' as one line near the end; the owner had to notice that it had never been checked.
