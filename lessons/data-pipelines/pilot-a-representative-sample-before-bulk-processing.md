# pilot-a-representative-sample-before-bulk-processing

**Rule:** Before bulk-processing a new source, pilot its representative extremes (smallest, largest, sparsest, unusual encodings or features) in isolation and record the findings; automate only the repeatable baseline, never judgement calls such as groupings, substitutions or approval.

**Why:** A bulk run without a pilot bakes the same defect into every output and needs repeated finishing passes, and automation that guesses judgement calls makes its errors at scale.

**Check:** Pilot findings are recorded before the bulk run; the automated steps are listed, and anything needing judgement is a manual or owner step.

**Triggers:** building an import or conversion job for a whole dataset or pack; planning bulk processing of new external data; tempted to automate grouping, mapping or substitution choices; the first full run is about to start; a defect found late would cost a full rerun

**Related:** [debug-the-smallest-failing-unit-before-the-full-run](../data-pipelines/debug-the-smallest-failing-unit-before-the-full-run.md)

**Theme:** [Data import, conversion and pipelines](../../index/data-pipelines.md) · **Kind:** craft · **Strength:** incident-backed
