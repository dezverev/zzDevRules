# probe-and-back-up-a-live-session-before-mutating

**Rule:** Before first changing a live session the owner also uses (editor, design tool, notebook, running app), check which document is open and its unsaved state, back up its in-memory state, build candidates as new outputs, and never reset, reload, close or rerun setup scripts over it.

**Why:** A live session can hold unsaved owner work (unsaved edits, hand-made adjustments, another project's document) that a reset, reload, rerun builder or file-system copy loses, and the open document may not be the one you meant.

**Check:** The report gives the probed document path and state and the in-memory backup made before the first change; after restoring missing controls or views, nothing the owner set by hand has changed.

**Limits:** A file-system copy misses unsaved edits, and temporary backups are recovery aids, not build inputs. A one-time operation the owner explicitly requests is fine; it should refuse to run twice.

**When:** Work against a live application session the owner also uses.

**Triggers:** about to import into or run a script in the owner's open editor or app; the open document might not be the intended one; the live session has unsaved changes or differs from disk; wanting to undo changes by reverting or reloading the file; restoring missing controls or panels in a live session; about to rerun a create, setup or fit script on the current file

**Theme:** [Preserving work](../../index/preserving-work.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A 3D character was first imported into the other scene file open in the owner's live session; the fix was a destination-file check before the first change.
- One pass began with a live session whose unsaved in-memory state differed byte-for-byte from the committed file; the candidate was built from a backup of the live state instead of discarding it.
