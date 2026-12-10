# reference-repo-evidence-is-not-verification-here

**Rule:** Treat another project's accepted behaviour, docs or recorded measurements as describing that project on that day; trust its live code over its docs, then verify the behaviour in your own project.

**Why:** A reference's results ran on its code, data and machines, not yours, and references can be stale even about themselves.

**Check:** Anything taken from a reference cites its live code at a named revision rather than its docs, and every claim carried over is backed by a check run here.

**Triggers:** citing another repo's handoff or report as proof; reusing a reference project's performance numbers; reading another project's README about its own state; porting a feature that works in another repo

**Related:** [trust-code-and-manifests-over-docs-and-comments](../grounding/trust-code-and-manifests-over-docs-and-comments.md), [capability-claims-from-pinned-source](../grounding/capability-claims-from-pinned-source.md)

**Theme:** [Verification and evidence](../../index/verification.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A reference project's root README said no runnable app existed while its live tree had one.
