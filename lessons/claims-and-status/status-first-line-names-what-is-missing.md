# status-first-line-names-what-is-missing

**Rule:** Never say done, fixed, working, verified or ready while anything requested is missing or the named problem still shows; open every status with that gap (NOT WORKING YET, HALF IMPLEMENTED) before tests or reviews.

**Why:** Otherwise test totals, review verdicts and the part that improved lead the report, and the owner discovers the silently ignored option or the unchanged problem themselves.

**Check:** The first line names the product state, what is missing or still visible and the missing connection (e.g. 'HALF SUPPORTED: <what works> ONLY; <what is still offered> DOES NOTHING'); tests, timings and review verdicts follow; the line is repeated at every checkpoint until the gap is gone.

**Limits:** One leading limitation, stated once per report; do not hedge everything or add caveats against claims nobody made.

**Triggers:** writing the first line of a status, PR description, checkpoint or final report; tests pass but the product does not reach the feature yet; the feature works in only one mode, platform, input device or entry point; stopping work with the reported problem still visible; the build compiled and started and you are about to say it works; a required check or review was not run; delivering a reduced or substituted version of the request; tempted to say almost done from test totals or time spent

**Related:** [evidence-proves-only-what-it-exercised](../verification/evidence-proves-only-what-it-exercised.md), [never-show-known-broken-work-as-progress](../delivery/never-show-known-broken-work-as-progress.md)

**Theme:** [Claims and status reports](../../index/claims-and-status.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a multiplayer game prototype, new terrain was wired up for one of two movement modes and presented as usable; the client still accepted the mode toggle and the server silently ignored it. The correct first line from the first checkpoint was HALF IMPLEMENTED.
- The agent's own render showed a model's fingertips still meeting, yet its message led with the improvement and put the known failure in the second half of the sentence.
- The agent wrote that a character's side-eye look was reduced by a smaller iris; the owner said it was literally unchanged.
