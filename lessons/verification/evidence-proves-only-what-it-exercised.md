# evidence-proves-only-what-it-exercised

**Rule:** Claim each state (implemented, integrated, validated, reviewed, owner-accepted, deployed) only from evidence gathered at that level, and report the states separately with what has not happened; a build, test, screenshot or scripted run proves only what it exercised.

**Why:** Narrow checks get reported as broad claims: headless evidence passed off as a usable build, full preview coverage as a finished review, a scripted driver's pass as accepted handling. Each level needs its own evidence, and the owner judges the experience.

**Check:** For each claim, name the evidence and what it does not establish (real input path, device, other platforms, feel, owner acceptance); the handoff names the state each part reached, carries a 'not established' list, copies test counts from the actual runner summary and records owner acceptance at the scope the owner actually gave it. A script that knows the exact inputs shows only that the flow can be completed; before judging usability, also run imperfect, human-like input and look at the result.

**Limits:** Tests are still needed for what they assert; the limit is on promoting one level of evidence into a claim about the next. Useful side fixes are fine, but they ship separately and do not close the original request.

**Triggers:** about to write 'verified', 'done' or 'deployed' from unit tests, a build or a merged PR; writing a completion report, status update or handoff; a screenshot or headless run is the only evidence for motion, input or feel; scripted or headless automation passed and you want to claim the real device, input path or user experience; an automated driver or script that knows the exact inputs completed the flow; some checks were skipped or could not run, or only a sample was reviewed; a loader, exporter or validation report returned OK; the owner gave positive feedback and you are recording it

**Related:** [progress-is-runnable-behaviour-not-artifacts](../claims-and-status/progress-is-runnable-behaviour-not-artifacts.md), [only-the-owner-accepts-approves-or-decides](../claims-and-status/only-the-owner-accepts-approves-or-decides.md), [status-first-line-names-what-is-missing](../claims-and-status/status-first-line-names-what-is-missing.md), [delivered-means-the-real-entry-point-selects-it](../delivery/delivered-means-the-real-entry-point-selects-it.md)

**Theme:** [Verification and evidence](../../index/verification.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- At a milestone, extensive headless test evidence was treated as a substitute for an interactive build.
- An asset catalog finished with 2,530 previews and zero placeholders while 1,636 metadata records still needed review and only a sampled pilot had been visually checked; complete preview coverage was not a complete review.
- In a driving game, an automated route driver held the road for 2.3 km and a feedback-controlled driver held a slide, yet the owner still rejected the car; the scripted passes showed only that it was controllable.
