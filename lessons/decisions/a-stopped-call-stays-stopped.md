# a-stopped-call-stays-stopped

**Rule:** When the owner stops a tool call, it stays stopped: never resend it, reworded or not; stop the whole batch, fix what let it through, and take the next step from the owner's words.

**Why:** Re-sending stopped calls after a one-line acknowledgement forces the owner to stop them again.

**Check:** No stopped call reappears in later steps; the record or rule that let it through is corrected.

**Triggers:** the owner interrupted your tool calls; the owner said stop; you think the stopped call was fine after all; the owner says 'we told you'

**Theme:** [Owner decisions and communication](../../index/decisions.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- After the owner stopped a batch of web fetches, the agent acknowledged in one line and in its next step re-sent two of the stopped fetches and a new search, which were stopped again.
