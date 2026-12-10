# scope-a-rejection-to-what-was-rejected

**Rule:** Separate what the owner rejected from what still works: replace or remove only the rejected part, and keep the reusable inputs it consumed, provenance records, accepted commits and unrelated saved work.

**Why:** A rejection names one thing; sweeping away its inputs and neighbours destroys work nobody rejected.

**Check:** The exact cleanup scope is listed before acting; the current build can no longer run the rejected path; reusable inputs and accepted work are confirmed intact.

**Limits:** It does not mean keeping the rejected implementation itself when its removal was ordered, and rejecting the look is not a request to rebuild the system under it.

**Triggers:** the owner rejected the implementation and you are cleaning it up; the owner rejected the look but the mechanism works; deciding what to delete after a rejection; the rejected work consumed shared assets, packages or recordings; the owner liked one aspect of a rejected result

**Related:** [apply-feedback-to-exactly-what-it-names](../iteration/apply-feedback-to-exactly-what-it-names.md)

**Theme:** [Preserving work](../../index/preserving-work.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- Removing a rejected VR audio implementation, the agent also deleted the reusable sound package it had consumed; the package had to be restored byte-exact.
- The owner rejected a long-hair variant but later asked for a messier version of it without the side pieces: its fault was the sides, not the mess.
