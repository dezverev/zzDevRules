# separate-feature-defects-from-qualification-gaps

**Rule:** Classify remaining work as feature defect, required gate, qualification gap, performance observation or optional improvement; fix the defects, state the gaps as limits, and promptly ask for a scope decision on gates you cannot close.

**Why:** Treating untested environments and inconclusive measurements as unfinished implementation keeps a working feature in qualification indefinitely.

**Check:** Each remaining item is listed under its class; unpassed gates are stated as unpassed with a scope question.

**Limits:** Do not declare an unpassed mandatory gate passed, and do not waive safety requirements yourself.

**Triggers:** a platform or environment cannot be tested here; a mandatory gate cannot be closed within practical scope; deciding whether remaining work blocks delivery; an optional improvement came up during implementation; listing what is left at the end of a task

**Theme:** [Verification and evidence](../../index/verification.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A working baked-lighting feature kept accumulating qualification work for untested platforms and inconclusive measurements; the right move was to separate the working feature from the gaps, explain the trade-off and stop adding unapproved work.
