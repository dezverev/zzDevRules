# prove-the-generator-reproduces-committed-output

**Rule:** Before re-running, refactoring or replacing a generator or exporter for committed output, rebuild from an empty output directory in a fresh process and prove the result matches the committed files byte for byte, so the diff holds only your change.

**Why:** Opening a cached file proves only that it opens, and an unverified rebuild mixes unrelated drift into the change; byte comparison turns 'probably the same' into proof.

**Check:** Report byte equality, or exactly which fields differ and why, with strict counts and bounds and the installed bytes recorded; generated files come from a script run in a fresh background process, not from a saved interactive session or the owner's open window, and two clean builds produce the same hash.

**Limits:** Byte identity is the default proof; where a documented nondeterminism breaks it (a tool version change, a choice that varies between processes), strict counts plus a bounded difference budget and recorded installed bytes are accepted, with exactly what differs reported. Keep names and generator text that end up inside the output stable.

**Triggers:** about to re-run a generator after a code change; refactoring or consolidating an exporter or code generator; a generator has not been run from scratch recently; reviewing a generated-file diff larger than expected; rebuilding a shipped file or recovering an uncommitted one; rebuilt files differ after a tool upgrade or between processes

**Related:** [commit-the-source-behind-every-committed-file](../git-and-machine/commit-the-source-behind-every-committed-file.md)

**Theme:** [Data import, conversion and pipelines](../../index/data-pipelines.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- Moving an asset exporter onto a shared helper left every committed file byte-identical, which git status showed instantly; rebuilding on a newer authoring-tool version matched vertex positions exactly but changed a few normals and the index order.
- Separate runs of the authoring tool chose different interior diagonals when triangulating flat caps, even on an older, unchanged kit.
- A generated model and an independent rebuild of its script hashed identically, proving the committed file matched its source.
