# debug-the-smallest-failing-unit-before-the-full-run

**Rule:** Debug a pipeline failure on the smallest failing item, boundary or file, and pilot a representative sample before a bulk run; rerun the expensive full pipeline only after the isolated fix is shown.

**Why:** Repeated full runs while debugging one conversion kept the owner waiting hours, and batch-wide defects are cheaper to find on a sample than across hundreds of outputs.

**Check:** The failing unit is named and its isolated fix shown before any full rerun; a bulk run cites the pilot sample it followed.

**Limits:** Keep authoring, conversion and verification separate while isolating the failure.

**Triggers:** a full export, import, migration or batch job is failing; about to rerun the whole pipeline to test a fix; debugging one item in a batch; each debug iteration takes many minutes; about to bulk-process hundreds of files or records; starting a new batch conversion

**Related:** [pilot-a-representative-sample-before-bulk-processing](../data-pipelines/pilot-a-representative-sample-before-bulk-processing.md)

**Theme:** [Data import, conversion and pipelines](../../index/data-pipelines.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- The agent repeatedly ran expensive full animation exports while debugging one conversion, and the owner waited hours.
