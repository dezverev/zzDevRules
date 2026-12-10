# verified-byte-backups-before-freeing-data

**Rule:** Before deleting or freeing stored data, make verified byte copies (a hash-verified archive plus a separate backup) and recheck them; a hash manifest or an image rollback cannot restore pruned bytes.

**Why:** A hash proves what the bytes were, not that they still exist anywhere, and retention can prune files silently.

**Check:** Copies are verified before any space or slot is freed, and current data is rechecked afterwards.

**Triggers:** archiving or deleting old profiles, logs or recordings; freeing storage on a host; relying on hash manifests as preservation; retention may prune files automatically; about to report that all historical files are preserved

**Theme:** [Preserving work](../../index/preserving-work.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A game server's existing retention removed its oldest bot-log segment and sidecar (58,490 bytes) with no unlink trace, so 'all historical files preserved' was false despite the hash manifests.
