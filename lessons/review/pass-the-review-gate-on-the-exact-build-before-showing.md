# pass-the-review-gate-on-the-exact-build-before-showing

**Rule:** Where the project gates visual changes on an independent reviewer, pass a fresh blind review at the project's bar on the exact build and every reachable view before showing the owner, calling it done or merging.

**Why:** Blind reviewers block builds that look done to their authors, and skipping the gate puts visibly broken work on the owner's screen.

**Check:** The handoff names the outputs you inspected, the fresh reviewer's score and fatal-defect count for every view of this exact build, the bar applied and the reviewer's inputs.

**Limits:** Not for a new project's first window, which is shown as soon as it runs. A pass is necessary, not sufficient: inspect your own output first. Skip the gate only if the owner asks to see raw work in progress, and say first that it has not passed. Once the build passes, show it promptly with the rest as a triage list. An explicit owner acceptance ends the loop below the bar; a comparative remark ('much nicer') does not.

**When:** Visual changes, in a project that runs an independent visual reviewer, to an app that already runs.

**Triggers:** added a visual element, effect or screen to an app that already runs; about to show the owner a visual change; telling yourself that showing it first lets you skip the review; the reviewer scored one view but another is reachable; about to mark visual work done or merge it; the owner liked the look but the gate has not passed; the score is just under the bar

**Related:** [show-one-finished-candidate-not-a-partial-with-a-question](../delivery/show-one-finished-candidate-not-a-partial-with-a-question.md), [look-at-every-output-yourself-before-anyone-else](../delivery/look-at-every-output-yourself-before-anyone-else.md), [report-review-status-as-it-is](../claims-and-status/report-review-status-as-it-is.md), [review-every-view-and-state](../verification/review-every-view-and-state.md)

**Theme:** [Review and critique](../../index/review.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- Asked for a shield block and a beam weapon, an agent built them from unbevelled cubes, let a 9.5 m impact effect white out 70% of the screen, and opened the build for the owner without one screenshot or critic round.
- In a VR project, ten fresh blind critic rounds blocked four broken builds, catching static turrets, ungrounded animation, hidden vertical pops and weapons detaching from hands.
