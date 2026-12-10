# format-only-edited-first-party-files

**Rule:** Run formatters only on the first-party files you edited, never repo- or workspace-wide, and check what a formatter's scope follows (rustfmt on a crate root follows module declarations; a workspace-wide run reaches other apps and local path dependencies).

**Why:** Formatting untouched files buries the real change in noise and edits code other packages or people own.

**Check:** The diff contains only files you meant to change.

**When:** Repos whose formatter can reach beyond the edited files.

**Triggers:** about to run a formatter over a directory, package or workspace; formatting after a small edit; working with path dependencies on local checkouts; formatting code in a multi-app repo; the diff contains files you did not mean to change

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- Running rustfmt on src/lib.rs followed its mod declarations and reformatted untouched modules.
