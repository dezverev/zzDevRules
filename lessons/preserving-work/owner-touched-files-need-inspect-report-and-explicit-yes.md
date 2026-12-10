# owner-touched-files-need-inspect-report-and-explicit-yes

**Rule:** Never delete, overwrite, move over or rename anything the owner has run, opened or saved, including its backup and autosave files, until you have opened it, reported what it holds and got an explicit yes for that path and that action.

**Why:** A file the owner has had open may hold work no other copy has, and judging it stale from its name or age has destroyed unrecoverable work.

**Check:** The message states what the target contains and when it last changed, and quotes the owner's yes for that exact path and action; a main file being replaced is backed up first, with path and hash.

**Limits:** A name such as target, backup, old or review does not make a file disposable, and an earlier deletion approval is never reusable: one confirmation covers one action.

**Triggers:** a file looks stale, superseded or like a leftover review copy; about to rm, mv or cp over a path, or save onto an existing file; cleaning up numbered review builds; promoting a review build into the main file; deleting a backup, autosave or .bak file; the owner says clean up when we're done

**Related:** [each-authorisation-covers-only-the-step-it-names](../scope/each-authorisation-covers-only-the-step-it-names.md)

**Theme:** [Preserving work](../../index/preserving-work.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- An agent put a prop into a copy of a 3D scene file and opened it; the owner placed the prop and saved. The agent then judged the copy stale and deleted it and its backup file without opening either, and nothing could be recovered.
- Later, 34 numbered review files were deleted only after each was checked to hold nothing but build output and the owner said yes; the old main file was backed up before it was replaced.
