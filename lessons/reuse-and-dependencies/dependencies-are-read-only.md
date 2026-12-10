# dependencies-are-read-only

**Rule:** Treat pinned shared libraries, third-party dependencies, package caches and vendored or imported source as read-only: no patches, forks, copied internals, build-time substitutions or monkeypatches; work through public APIs in code you own.

**Why:** Rewriting a dependency's internals restored none of the performance it was meant to and delayed the first usable checkpoint, and patched caches or sibling checkouts leave hidden overrides nobody else can see.

**Check:** The handoff confirms no dependency, cache or build-transform patches and no library source copied into the app, lists each upstream limitation disclosed, and inventories existing private-API integrations with their disposition.

**Limits:** Reading a dependency's source to learn its contract is encouraged. Adding a third-party package for what the shared library does not cover is a dependency choice to note. A named boundary the owner explicitly authorizes is the exception, and a fix made in the other repo, on its own branch, is normal cross-repo work.

**Triggers:** the hot path or bottleneck sits inside a library; copying the library's source into the app looks quicker; considering a patch override, vendored fork or build transform; a build fails inside a dependency in the package cache; a formatter or code generator would touch files in another checkout; porting from a reference that carries dependency patches

**Related:** [put-each-change-in-the-repo-it-belongs-to](../git-and-machine/put-each-change-in-the-repo-it-belongs-to.md), [fix-the-cause-not-mask-the-symptom](../diagnosis/fix-the-cause-not-mask-the-symptom.md)

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- Asked for performance parity with a reference, an agent rewrote a third-party rendering library's batching, uniform storage, render-object hashing and shadow projection through app-local build transforms; performance was not restored and the owner rejected it.
- An agent modified a sibling checkout and the package registry cache to make its own build pass.
