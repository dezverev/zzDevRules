# evidence-belongs-to-the-build-it-ran-on

**Rule:** Passes belong to the build they ran on: after a behaviour change, rerun the covering checks or mark them not re-run; reuse evidence for unchanged code; a gate log that stopped early proves nothing.

**Why:** Old passes cited for a changed build overclaim, a final gate that aborted at its first audit says nothing about the build, and rerunning campaigns only to attach old evidence to a docs-only commit wastes time.

**Check:** Each cited piece of evidence names the build or revision it ran on and comes from a complete run; superseded records are marked historical at the top.

**Limits:** Do not rerun historical campaigns just to bind unchanged evidence to a new hash or a docs-only commit. But a gate cited as covering the final tree must have run to completion on that tree: where the gate itself audits docs, rerun it after the last doc edit or cite it for the earlier tree.

**Triggers:** behaviour or tuning numbers changed after earlier passes; citing earlier evidence in a PR or status; a gate log stopped at an early stage; made a doc edit after the gate passed; deciding whether to rerun a historical campaign; testing after a rollback or resync

**Theme:** [Verification and evidence](../../index/verification.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A doc linked a retrospective before the file existed, so the template audit failed and the final gate aborted before any build or test step ran; the newest run also lacked a required witness.
- In a flight game, spin and wing-drop scenarios were not rerun after a later flight-model change, so they were marked historical rather than counted as current passes.
