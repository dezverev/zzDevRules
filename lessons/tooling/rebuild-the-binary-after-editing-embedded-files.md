# rebuild-the-binary-after-editing-embedded-files

**Rule:** After editing a file the build embeds or bundles into the program (compile-time includes such as Rust's include_str!, generated code, bundled assets), rebuild the exact binary or bundle you will launch; running the tests does not refresh that executable.

**Why:** Output from a stale executable shows the old embedded content, so a change looks like it did nothing or a fix looks broken.

**Check:** The binary that ran was rebuilt after the last edit to any embedded file, as its build log or timestamp shows.

**When:** Programs that embed or bundle files at build time.

**Triggers:** edited a shader, template or data file the build embeds; output does not reflect an embedded-file change; ran the tests and then launched the app; testing an embedded-file change through the running app

**Related:** [check-the-witness-is-valid-for-this-build-and-mode](../verification/check-the-witness-is-valid-for-this-build-and-mode.md)

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** advice
