# close-only-what-you-launched

**Rule:** Close every window and process you launched when its check ends, fails, times out or is interrupted, and confirm it exited; before retrying an interrupted run, stop only its orphaned processes; never kill by name or port, or close or rebuild under a session someone is using.

**Why:** Leftover test windows and orphaned build or test processes interfere with later runs and lock files, and killing by name throws away the unsaved state of sessions the owner may be using.

**Check:** The report confirms agent-launched processes exited, or names the window left open for the owner on purpose; a failed or interrupted run was diagnosed before relaunch.

**Limits:** Leave a window open only for an explicit owner-facing presentation, and say so. For a window the owner may be using, tell them it is stale or ask before closing it; on Windows a running executable locks its file, so ask before a rebuild needs it closed.

**Triggers:** launching the app or a test window for a check; a test timed out or was interrupted with the app still open; a port is busy when launching the app; the build fails because a running executable locks a file; about to pkill, taskkill or kill a process; retrying an interrupted gate; ending a session with windows still open

**Theme:** [Git, repo hygiene and the owner's machine](../../index/git-and-machine.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- An agent left test windows open while validating unrelated subsystems.
