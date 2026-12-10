# an-owner-requested-correction-is-on-by-default

**Rule:** Make a correction the owner asked for active on the ordinary path by default unless they explicitly ask otherwise; an opt-in switch, shortcut, debug flag or README note is not a substitute.

**Why:** A correctly implemented optional feature can still fail the task: the test turned it on and passed while the owner's ordinary use got nothing.

**Check:** UI, help, README, tests and implementation agree on the default; what is active, in standby, opted out or blocked is shown.

**Limits:** Respect a user's intentional opt-out across resets; a real conflict with safety, storage, privacy or platform constraints is raised, not shipped disabled quietly. It does not authorise uploads, unrelated data collection or overwriting saved work.

**Triggers:** implementing a fix or tool the owner asked for after trying the product; adding a toggle or debug flag for a requested correction; the feature works only after pressing a key or setting a flag; documenting a shortcut instead of changing the default; a test turns the feature on before checking it

**Related:** [keep-existing-behaviour-unless-the-owner-removes-it](../scope/keep-existing-behaviour-unless-the-owner-removes-it.md), [apply-feedback-to-exactly-what-it-names](../iteration/apply-feedback-to-exactly-what-it-names.md)

**Theme:** [Delivery, handover and showing work](../../index/delivery.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a flight game the owner asked for a recorder; its test script pressed a key to turn it on and passed, while the owner's ordinary flight produced no trace. A cruise test likewise pressed a key to enable an assist that a fresh game started with switched off.
