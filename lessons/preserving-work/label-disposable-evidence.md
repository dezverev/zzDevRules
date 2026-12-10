# label-disposable-evidence

**Rule:** Keep disposable evidence labelled and countable (one directory is the deliverable, scratch is named as scratch) and commit a probe's conclusions, such as where a threshold came from, instead of leaving scratch scripts as the only record.

**Why:** Unlabelled run directories and one-off scripts leave nobody able to tell which output is the evidence or where a number came from.

**Check:** The handoff names the one deliverable directory; other output sits under a scratch name; each threshold or conclusion is written in a committed file.

**Triggers:** rerunning a test or probe into new output directories; writing one-off helper scripts to scan dumps or logs; closing out a session with many evidence folders; a threshold was chosen from a scratch analysis

**Related:** [measure-before-writing-bounds-and-criteria](../testing/measure-before-writing-bounds-and-criteria.md)

**Theme:** [Preserving work](../../index/preserving-work.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- Landing one wave-response test in a boat game took eleven run directories (six without a report), 14 probe entries and five one-off scripts, and the origins of its thresholds lived only in scratch helpers.
