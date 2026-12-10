# format-only-edited-first-party-files

**Rule:** Run formatters only on the first-party files or packages you edited, never workspace-wide (cargo fmt --all): rustfmt on a crate root follows mod declarations, and workspace formatting reaches other apps and path dependencies.

**Why:** Formatting untouched files buries the real change in noise and edits code other packages or people own.

**Check:** The diff contains only files you meant to change.

**When:** Repos whose formatter can reach beyond the edited files, notably Rust/Cargo workspaces.

**Triggers:** about to run cargo fmt or rustfmt; formatting after a small edit; working with path dependencies on local checkouts; formatting code in a multi-app workspace; the diff contains files you did not mean to change

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- Running rustfmt on src/lib.rs followed its mod declarations and reformatted untouched modules.
