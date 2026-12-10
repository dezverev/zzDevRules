# doc-and-ui-claims-trace-to-what-ran

**Rule:** Make every claim in docs, UI labels, help text and handoffs (counts, timings, commands, defaults, labels, 'verified') trace to a command run in this session or to the implementation, and re-check them before committing.

**Why:** Docs and labels are claims the owner relies on: a README documented a command the client does not accept, and a key label that said less than the key did was an unsupported claim.

**Check:** README, UI, help, tests and implementation agree; anything not run is stated plainly as not run; a list of what the product does well names built capabilities, not what such products usually have.

**Triggers:** writing 'verified', a count or a timing in a handoff; updating a README or design doc at close-out; documenting CLI commands or defaults; writing key labels, tooltips or help text; a control's behaviour changed but its label did not; quoting a timing from memory; asked to list what the product does well

**Related:** [trust-code-and-manifests-over-docs-and-comments](../grounding/trust-code-and-manifests-over-docs-and-comments.md)

**Theme:** [Claims and status reports](../../index/claims-and-status.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A README documented a bridge command the client does not accept, and its counts were stale (850 placements against 851 in the data).
- An on-screen label read 'T AUTO TRIM' although the T key also switched off the rate dampers.
