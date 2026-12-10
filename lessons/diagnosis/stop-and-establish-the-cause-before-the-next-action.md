# stop-and-establish-the-cause-before-the-next-action

**Rule:** When an action does not give the expected result, stop, query the actual state read-only, and find a cause that explains every symptom before retrying, working around it or saying it works.

**Why:** Four guessed launch fixes in ten minutes, including a 60-line wrapper, failed where one five-second read-only query showed the cause; retry spirals pile up changes without understanding.

**Check:** Name the read-only query run, the fact it returned, and how the cause explains every observed symptom.

**Triggers:** an app 'launched' but the owner sees nothing; a fix changed nothing and you are about to try another flag; third attempt at the same compiler error; retrying a failing command hoping it passes; about to write a wrapper script or OS workaround around an unconfirmed theory; stacking speculative edits after a failure; the owner asks why you are guessing

**Related:** [inspect-state-before-retrying-a-mutating-call](../diagnosis/inspect-state-before-retrying-a-mutating-call.md), [when-a-fix-keeps-failing-change-the-cause-not-the-constants](../iteration/when-a-fix-keeps-failing-change-the-cause-not-the-constants.md), [stop-at-sandbox-boundaries](../git-and-machine/stop-at-sandbox-boundaries.md)

**Theme:** [Diagnosis and root cause](../../index/diagnosis.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- Asked to open a desktop app, the agent told the owner the window was open on the strength of stdout and window handles, then tried three more guessed launch methods including a 60-line process-creation wrapper; one read-only query then showed its shell ran on an isolated desktop where no window could ever appear.
