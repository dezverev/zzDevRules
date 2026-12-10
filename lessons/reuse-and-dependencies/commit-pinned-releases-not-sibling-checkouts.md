# commit-pinned-releases-not-sibling-checkouts

**Rule:** Make committed builds pin released versions of shared dependencies with a coherent lockfile and one version of any library whose types cross between packages; building against a sibling checkout through a path dependency is local mode and is never committed.

**Why:** Mixing copied internals, registry and path versions, sibling checkouts or vendored patches leaves a build nobody can reproduce, identify or move to another machine, and two versions of one library in a build generally cannot exchange each other's types (as with two wgpu versions in a Rust build).

**Check:** The manifest pins a released tag or version, or a recorded snapshot from one tree at one revision with any selected patches; no path dependency is committed; the lockfile resolves one version of each type-sharing library.

**When:** Projects that consume shared libraries or frameworks also developed locally.

**Triggers:** changing dependency manifests or a pin; about to commit with a path dependency on a sibling checkout; vendoring part of a shared library into a new repo; copying another app's manifest as a starting point; type or version mismatch errors between two copies of one library; upgrading a shared dependency

**Related:** [copy-the-smallest-piece-in-with-provenance](../reuse-and-dependencies/copy-the-smallest-piece-in-with-provenance.md), [dependencies-are-read-only](../reuse-and-dependencies/dependencies-are-read-only.md)

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** advice
