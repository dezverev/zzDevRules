# rebuild-the-binary-after-editing-embedded-files

**Rule:** After editing a file the program embeds at compile time (include_str! or include_bytes! in Rust), rebuild the exact binary and profile you will launch; cargo test alone does not refresh that executable.

**Why:** Output from a stale executable shows the old embedded content, so a change looks like it did nothing or a fix looks broken.

**Check:** The binary that ran was rebuilt after the last edit to any embedded file, as its build log or timestamp shows.

**When:** Programs that embed files at compile time, such as Rust shaders loaded with include_str!.

**Triggers:** edited a shader or data file embedded with include_str!; screenshots or output do not reflect an embedded-file change; ran cargo test and then launched the app; testing an embedded-file change through the running app

**Related:** [check-the-witness-is-valid-for-this-build-and-mode](../verification/check-the-witness-is-valid-for-this-build-and-mode.md)

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** advice
