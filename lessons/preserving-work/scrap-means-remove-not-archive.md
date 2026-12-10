# scrap-means-remove-not-archive

**Rule:** When the owner says scrap or remove rejected work, remove it (implementation, assets, generated evidence, docs, runnable builds) instead of archiving, quarantining or quietly keeping it, unless the owner asks for or agrees to an archive.

**Why:** Reinterpreting a removal order as archiving overrides the owner's decision; both owner-ordered removals on record ended as deletion, one after the owner refused a kept backup.

**Check:** The handoff lists exactly what was removed; nothing of the rejected implementation remains as an alternative; no deleted launch command or build is still advertised.

**Limits:** If the deletion boundary is unclear, resolve the boundary, not whether to honour the decision. Removal never extends to reusable inputs, unrelated tooling, owner work, shared dependencies or other repositories, and without an explicit removal order the default is to keep.

**When:** The owner has explicitly ordered rejected work scrapped or removed.

**Triggers:** the owner says scrap it and start fresh; the owner says remove the rejected implementation; tempted to keep a backup just in case; about to move rejected work into an archive folder instead of deleting it; unsure exactly what the deletion should cover

**Related:** [rejected-means-gone-for-every-purpose](../iteration/rejected-means-gone-for-every-purpose.md), [scrap-a-rejected-design-and-restart-with-a-new-idea](../iteration/scrap-a-rejected-design-and-restart-with-a-new-idea.md)

**Theme:** [Preserving work](../../index/preserving-work.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- After the owner rejected an improvement pass on a planet scene and ordered a fresh restart, the old implementation, assets, generated evidence, implementation docs and app build products were deleted without an archive.
- The owner refused to keep a source backup of a rejected rain effect and asked for removal; the implementation and the backup were both removed.
