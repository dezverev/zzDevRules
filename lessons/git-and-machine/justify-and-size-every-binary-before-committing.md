# justify-and-size-every-binary-before-committing

**Rule:** Before committing binaries, follow the repo's storage convention, state each binary's purpose and raw and compressed size, record bundle sizes, move to large-file storage (such as Git LFS) when the agreed trigger fires, and never trim, split or relocate assets to dodge a size limit.

**Why:** Binary history is permanent and every clone pays for it, while workarounds for a size limit degrade the content or break its layout.

**Check:** The report says what each binary is, why it must be in history and what it weighs; the README or NOTICE records each bundle's exact byte size; after an LFS migration the binaries are verified identical after checkout.

**Limits:** If two files share most of their content, they are one file.

**When:** Repos that store binary source files or asset bundles.

**Triggers:** saving several variants of an accepted binary; adding binaries to git; first save into an assets folder; a push warns about file size; a bundle grows between versions; tempted to shrink or split files to fit a host's size limit

**Theme:** [Git, repo hygiene and the owner's machine](../../index/git-and-machine.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- Five accepted looks of one 3D asset set were saved as five source files although the repo kept one source file per set with accepted looks promoted into it; the owner: 'ITS ONE FILE WITH PROMOTED LOOKS'.
- A 93.48 MiB bundle was pushed with GitHub's large-file warning, just under its 100 MiB hard limit; the owner chose to move to Git LFS on set triggers rather than trim textures to fit.
- When a second bundle above 50 MiB landed, the LFS migration ran right after the merge and all 22 binaries were verified identical after checkout.
