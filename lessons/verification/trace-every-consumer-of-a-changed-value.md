# trace-every-consumer-of-a-changed-value

**Rule:** When a change touches a shared value, cache or diagnostic, trace every consumer, including indirect, test and diagnostic ones, and assert the ordinary user action at the real boundary.

**Why:** One layer can reject, undo or misread another layer's result, so a change that looks local can silently starve a consumer elsewhere.

**Check:** List the consumers inspected and the boundary-level check of the ordinary action.

**Triggers:** refactoring a cache or shared data structure; changing a value that drives prediction, validation, presentation, audio or persistence; making a debug or diagnostic property lazy; a change looks local but the value is read elsewhere

**Theme:** [Verification and evidence](../../index/verification.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A render-only cache for a game HUD left toolbar hit-testing reading an empty second cache; the original toolbar-click test caught it.
- Making a debug property lazy had to preserve its absence for checks that tested whether it existed, and hiding the HUD needed an explicit opt-in for tests that read its text.
- After a thrust change cut an aircraft's level top speed to about 83 m/s, a wingtip vapour effect that appeared only between 111 and 157 m/s became unreachable while its unit test, fed hand-picked speeds, still passed; the owner noticed.
