# record-licence-per-asset-never-infer-rights

**Rule:** Record source, licence and redistribution status for every third-party asset, dataset or reference from the maker's own terms, never inferred from folder names, metadata, 'free' or code reuse; anything not public-domain or CC0 needs the owner's yes for that item and use.

**Why:** Rights to one component or a 'cc0' folder name do not cover every file in a pack, and an unchecked licence claim can put other people's work into something that ships.

**Check:** A per-file or per-pack record (a sources file or NOTICE) lists source, terms page, hash, licence and redistribution status, keeps the provenance of different parts apart (models and textures, code and data), says which items are other people's and must come out before anything is published, and records the owner's yes for each item that is not public-domain or CC0; non-free reference photos are listed, not stored.

**Limits:** Freely licensed images, and measurements traced from photos, may be stored. Studying how a third-party asset is built is encouraged; build your own that way.

**Triggers:** importing a downloaded, purchased or store-bought pack; the owner asks about licensing; a folder name, mirror site or metadata file says the asset is free or CC0; saving downloaded reference images; reusing an asset, clip or fixture from another repository; about to commit, export, publish or ship third-party files; tempted to use a better-looking third-party asset after your own was rejected

**Related:** [fetch-external-data-reproducibly-and-test-provenance](../data-pipelines/fetch-external-data-reproducibly-and-test-provenance.md), [copy-the-smallest-piece-in-with-provenance](../reuse-and-dependencies/copy-the-smallest-piece-in-with-provenance.md)

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- The agent claimed CC0 for all the files in a set after reading the terms for four of ten; the character it was showing was not on the maker's CC0 list, and its file said 'Other'.
- Six creator pages stated CC0 for their models but named third-party texture sources, so texture rights were recorded as unverified.
- After its own generated characters were rejected twice, the agent showed recoloured third-party sample characters; the owner rejected the generic look and asked for a generator script instead.
