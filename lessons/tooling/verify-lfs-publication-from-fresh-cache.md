# verify-lfs-publication-from-fresh-cache

**Rule:** Verify that a Git LFS file is published by downloading its object into a fresh, separate LFS cache; a valid local pointer and git lfs fsck prove only local objects.

**Why:** A warm local object can hide that the remote never received the upload.

**Check:** The pointer's OID and size match the file's hash, and the object was fetched into a fresh cache after publication.

**When:** Repos with Git LFS files.

**Triggers:** committing binaries tracked by Git LFS; claiming a file is published; after pushing a PR with LFS files; git lfs fsck passes and you want to call the upload done

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** advice
