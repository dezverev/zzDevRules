# source-projects-are-read-only-work-on-a-copy

**Rule:** Treat an original or unversioned source project as read-only: open, upgrade, reserialize, add scripts to or export from it only on a verified disposable copy, and write outputs to fresh versioned paths outside it.

**Why:** Without version control there is no history to restore from, and in some tools merely opening a project is a write: Unity reimports it, rewrites its Library and .meta files and may upgrade it.

**Check:** Before each step that touches the source, state its path, whether it can write, where the verified copy is and what could be lost; the original stays untouched (no reserialization, no new files) and outputs carry new versioned paths.

**Limits:** Accepted exports are not overwritten either: re-exports go to new versioned paths.

**When:** Source material without version control or a confirmed backup, or an upstream project content is exported from.

**Triggers:** need to export or migrate content from a legacy project; about to open an original project in its editor or IDE; the source folder has no git history; adding an export script to a source project; a conversion tool might save into the source tree; re-exporting an accepted output

**Related:** [dependencies-are-read-only](../reuse-and-dependencies/dependencies-are-read-only.md)

**Theme:** [Preserving work](../../index/preserving-work.md) · **Kind:** conduct · **Strength:** advice
