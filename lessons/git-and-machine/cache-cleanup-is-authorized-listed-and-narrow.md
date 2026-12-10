# cache-cleanup-is-authorized-listed-and-narrow

**Rule:** Never run a clean command (git clean, a build tool's clean such as cargo clean) or a blind recursive delete of build directories, recordings or evidence as a fix or tidy-up; with the owner's word for exact paths, list and inspect them, delete only verified generated build output there, and never follow symlinks or junctions.

**Why:** Directories named target or build often also hold saved results, assets and cited evidence, and deleted run data cannot be recovered.

**Check:** The exact paths and their contents are shown to the owner beforehand; afterwards the report gives what was removed, what remains, the git state and the change in actual free space, not summed file sizes.

**Limits:** A directory named target or build is not proof of disposability, and a size budget does not authorize deleting owner work; no drive-wide or name-glob deletion.

**Triggers:** the disk is full and a build tool's clean command looks like the fix; tidying up build directories; deleting old build, probe or output folders; about to run git clean; a size budget seems to justify deleting files; the owner approved deleting a folder

**Theme:** [Git, repo hygiene and the owner's machine](../../index/git-and-machine.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- An agent deleted probe folders without the owner's authority, and two target/ folders removed on the owner's word also held run folders that could not be recovered.
- With the owner's authorization for identified target directories, only verified compiler products were removed while mixed result folders, sources, assets and history stayed; free space on the system drive rose about 111 GiB and 92 GiB in two cleanups.
