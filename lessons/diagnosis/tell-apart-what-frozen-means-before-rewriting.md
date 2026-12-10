# tell-apart-what-frozen-means-before-rewriting

**Rule:** When the owner says the app is 'frozen' or 'broken', first tell apart the candidate states (output not updating, input not reaching the app, processing paused or blocked, a terminal or error state, failed recovery) from existing state and one short reproduction before rewriting any subsystem.

**Why:** Vague symptom words cover several unrelated states, and rewriting the first plausible subsystem chases a story instead of the cause.

**Check:** The diagnosis names which state the app was in, from state read or a reproduction, before any subsystem is rewritten.

**Triggers:** the owner says the app froze or hangs; the owner says the controls or input are broken; about to rewrite input, event or rendering code after a bug report; the symptom could be an error state, a pause or a stalled display

**Theme:** [Diagnosis and root cause](../../index/diagnosis.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a first-person game, a reported freeze turned out to be the player dying in under a second plus a terminal state that suppressed looking around and gave weak feedback; rewriting input capture or movement would have chased the wrong story.
