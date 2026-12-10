# harvest-verified-wins-then-purge-rejected-clutter

**Rule:** When rolling back a direction the owner explicitly rejected, carry only verified, strictly non-regressive wins onto the good baseline, verify the baseline, then list the rejected backups and superseded outputs and delete them on the owner's word.

**Why:** Backing up rejected work 'just in case' keeps the wrong direction alive and buries the good baseline under clutter.

**Check:** The baseline still matches its anchor and passes all checks after the harvest; only the current best anchor and the active working output remain; the deletion list was shown and the owner said yes.

**Limits:** Applies to clutter from an owner-rejected direction, not to unreviewed work in progress; when the owner orders a full revert nothing is harvested. Only disposable output you made in this task that nobody else opened and one repo command recreates may go without a per-path yes, and the handoff lists it.

**When:** The owner has explicitly rejected the direction being rolled back.

**Triggers:** the owner says the recent direction is wrong; rolling back to an approved checkpoint; dozens of obsolete output folders sit in the working area; about to back up rejected files just in case; a rejected branch contains one or two real fixes

**Theme:** [Preserving work](../../index/preserving-work.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- When the owner pointed out a 3D model had degraded below an earlier accepted round, the agent backed up the rejected files instead of carrying verified wins onto the accepted round and deleting the rest, while 2.22 GB sat across 146 obsolete capture folders and backups.
