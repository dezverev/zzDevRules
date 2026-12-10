# back-up-and-carry-owner-state-forward

**Rule:** Before an authorized overwrite, back up the correct source, state the backup path and hash and verify the copy; when replacing a file the owner edited, read their settings, edits or selections out of it and reapply them in the replacement first.

**Why:** A backup of the wrong file, or a replacement that drops the owner's saved state, loses their work just as surely as no backup.

**Check:** The message gives the backup path and hash, and lists the owner state carried into the new file with its values.

**Limits:** A backup does not authorize the overwrite; the overwrite itself still needs the owner's yes for that path.

**When:** An authorized overwrite or replacement of an existing file.

**Triggers:** replacing a file the owner edited with a regenerated version; about to overwrite a file with an authorized new version; regenerating an export or build output over an existing file; promoting a candidate over the main file; the owner tuned values by hand in the file being replaced

**Theme:** [Preserving work](../../index/preserving-work.md) · **Kind:** conduct · **Strength:** incident-backed
