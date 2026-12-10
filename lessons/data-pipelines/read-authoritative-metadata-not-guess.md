# read-authoritative-metadata-not-guess

**Rule:** Take each input's layout, conventions and identity from its own authoritative metadata (headers, labels, sidecar files, recorded lists, the producing tool's resolved values), file by file, never by guessing from appearance, names, a preview or another file's convention.

**Why:** One collection can mix conventions per file and a preview can disagree with the recorded data; guessed sizes, axes or identities produce errors that each local fix only moves elsewhere.

**Check:** A per-file probe of the relevant metadata is recorded before the converter is written; values the producing tool computes (effective overrides, imported sub-items) come from that tool, not from re-parsing its raw files; a mismatch with a preview is documented, not 'fixed'.

**Limits:** A binary or custom reader is acceptable only after its output has been checked against values already known from the text metadata.

**Triggers:** writing a converter or exporter for files from another tool; setting frame sizes, offsets, pivots or axes for imported content; a collection may mix conventions from file to file; output looks different from the source's preview or screenshot; tempted to parse a tool's raw project files instead of asking the tool; stacking corrective transforms until the result looks right

**Related:** [trust-code-and-manifests-over-docs-and-comments](../grounding/trust-code-and-manifests-over-docs-and-comments.md), [settle-facts-with-direct-probes](../grounding/settle-facts-with-direct-probes.md)

**Theme:** [Data import, conversion and pipelines](../../index/data-pipelines.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A 3D scene pack mixed axis conventions per file; one conversion rule stood rugs upright and laid fences down, and two different 'fixes' each broke another subset until both groups were measured.
- Probing the axis metadata of all 528 source files before writing the exporter avoided the mixed-axis orientation bugs of earlier packs.
- A pack's preview showed yellow-green striped wallpaper and a dark ceiling while its recorded materials said red damask and pale plaster; the recorded data was used and the discrepancy documented rather than retinted.
