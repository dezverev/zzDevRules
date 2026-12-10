# keep-the-tree-compiling-between-edits

**Rule:** Keep the working tree building between edits whenever the owner may run the app from it.

**Why:** The owner may run the app at any moment, including mid-edit, as happened below.

**Check:** After each edit step the tree builds; multi-file changes are ordered so that no intermediate state breaks the build.

**Triggers:** making a multi-step edit across files; the owner is testing builds while you work; leaving a half-finished change in the working tree; pausing mid-refactor

**Theme:** [Git, repo hygiene and the owner's machine](../../index/git-and-machine.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- The owner ran the app from the working tree while an edit was in progress.
