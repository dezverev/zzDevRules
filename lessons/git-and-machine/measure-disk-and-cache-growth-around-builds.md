# measure-disk-and-cache-growth-around-builds

**Rule:** Before and after cold builds, extra build profiles, dependency-mode switches or full gates, measure free space, cache sizes and file counts; stop on surprising multi-gigabyte growth and find what grew before adding variants.

**Why:** Build caches grow quietly until the disk fills, and huge file counts slow lookups long before the disk is full.

**Check:** The report gives build-directory sizes, file counts and actual free space before and after; on growth it names the directory and artifact type that grew before building again, and gives logical size apart from the free-space change.

**Limits:** A large inherited cache is a problem to inspect, not permission to grow it. Do not start a cache-management project, adopt another repo's thresholds as hard gates, or move the mess to another drive.

**When:** Repos with large compiler caches, such as Rust/Cargo workspaces.

**Triggers:** about to do a cold build, a full gate or add a build profile; switching between local and pinned dependency mode; disk space is getting low; a build directory is already several gigabytes; incremental checks got slower without code changes; handing off after build-heavy work

**Theme:** [Git, repo hygiene and the owner's machine](../../index/git-and-machine.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- Development of one feature ran the system drive out of space before the requested scene could launch; compiler caches measured 21 to 81 GiB per repository, mostly compiled libraries, PDBs, incremental state and build variants.
- A client's target/debug/deps held 1,022,475 files; limiting the dependency search directory to the 3,516 files needed cut the same check from 6.5 s to 1.6 s.
- An engine's compiler cache reached about 60 GiB, and its existing size was offered as justification for adding more.
