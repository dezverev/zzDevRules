# reproduce-new-work-anomalies-on-the-known-good-baseline

**Rule:** When an anomaly appears on new content, a branch or after your change, first reproduce it on known-good content or clean main; if it does not reproduce there, assume the new work is wrong, and get explicit approval before changing shared code for it.

**Why:** Shared changes made to rescue new content break what already worked, and a defect blamed on new work may already be in the accepted base.

**Check:** Report whether it reproduces on known-good content or clean main, what shared behaviour would change and what could regress; offer the content fix and the shared change as separate options.

**Limits:** Before substantial work on an anomaly seen only in a scripted path, ask for a short manual check; that does not defer safety, protocol, data-loss or readily reproducible failures.

**Triggers:** new content, data or configuration shows a glitch; a defect appears on my feature branch or after my change; tempted to fix shared code or a framework for new content; reviewers attribute a defect to the new work; an anomaly only shows up in a scripted path; suspecting the framework is wrong after adding content

**Related:** [record-unrelated-failures-do-not-adopt-them](../verification/record-unrelated-failures-do-not-adopt-them.md)

**Theme:** [Diagnosis and root cause](../../index/diagnosis.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A large movement correction seen on a new game map was investigated inside the map's branch and led to shared gameplay edits, which regressed jumping on maps that had worked.
- Investigating an odd rocket jump during new terrain work, testing clean main showed the defect predated the branch.
- A small fleck blamed on a new body-shape control in a character creator turned out to be a patch in the accepted base clothing mesh.
