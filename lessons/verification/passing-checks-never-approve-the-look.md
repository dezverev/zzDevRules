# passing-checks-never-approve-the-look

**Rule:** Judge whether a result is the requested thing by looking at the real output (the running product, page, screen, generated file or sound) against the brief and references; passing tests, metrics and reviewer scores constrain it but never approve it.

**Why:** Checks prove what they check, not that the output is what was asked for; when they are treated as approval, the owner or an integrator ends up finding the visible failures.

**Check:** The report states what was seen in the running product or output against the brief or reference, separately from the list of checks that passed, and names the discriminating check that would fail the wrong implementation.

**Limits:** Checks still establish what they check (validity, determinism, input handling, cost) and stay as supporting evidence; do not force a visibly worse result just to bring a metric to zero. Not a realism requirement: the bar is the brief and the product's own style.

**Triggers:** all tests and gates are green on a visual or user-facing feature; a metric, diff count, gap or clearance number says it is fine; a reviewer or critic scored the work well; about to build a classifier or metric to settle a visual question; the first real image or page of a new feature; optimising an error or overlap count to zero; the window opened or the sound played, so it seems verified

**Related:** [look-at-every-output-yourself-before-anyone-else](../delivery/look-at-every-output-yourself-before-anyone-else.md)

**Theme:** [Verification and evidence](../../index/verification.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- In a game level, a requested rocky cliffside was delivered as a continuous steep hillside that passed topology, classification, hash, registration and readiness checks but was not a cliff.
- An exported weapon model was installed with 'all checks pass' while it framed wrongly in the game; the exporter's checks proved the package matched its source, not that the source was right, and the integrator found the problem by playing.
- A fidelity pass on an accepted planet scene added normals, volumetric clouds and water calculations with passing tests, but damaged its cloud coverage, lighting, water colour and composition; a changed-pixel threshold proved only that pixels changed.
