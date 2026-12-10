# reload-edited-modules-in-long-lived-processes

**Rule:** In a long-lived process (an application's embedded interpreter, a REPL, a notebook kernel, a bridge server), disk edits and branch switches do not update modules already imported: reload edited modules deliberately or restart, and confirm the running code is the new code.

**Why:** The process keeps running the code it imported, so results after an edit can come from the old version.

**Check:** After an edit, the running process reports the new version or constant before its results are trusted.

**Limits:** Blindly reloading registered UI classes can lose their cleanup ownership; reload deliberately.

**Triggers:** edited a script that a running process has already imported; behaviour looks like old code after an edit; switched branches while an application or kernel was open; a reload call does not pick up a module loaded from a file path

**Related:** [check-the-witness-is-valid-for-this-build-and-mode](../verification/check-the-witness-is-valid-for-this-build-and-mode.md)

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A cached authoring module in a long-lived Blender process made an installer run without the newly added constants.
- importlib.reload() could not rediscover a staging tool loaded from a file path; a fresh absolute-path module spec resolved it.
