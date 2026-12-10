# compare-only-compatible-platform-metadata-fields

**Rule:** Don't assume same-named metadata fields mean the same thing across APIs or platforms; confirm each field's meaning on the target platform and compare only fields with the same meaning (on Windows under CPython 3.12+, path stat ctime is creation time while fstat ctime is change time).

**Why:** API names do not guarantee identical semantics, and file-identity or change-detection code built on them fails only on some platforms.

**Check:** A minimal reproduction confirms each compared field's meaning on the target platform.

**When:** File metadata comparisons, especially across platforms.

**Triggers:** comparing path and descriptor stat results; writing file-identity or change-detection code; porting filesystem code to Windows; using ctime to detect file changes; lstat and fstat disagree on a field

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- Under CPython 3.12 on Windows, lstat and fstat disagreed on ctime for the same file.
