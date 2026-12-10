# never-take-over-the-owners-desktop

**Rule:** Never move the owner's cursor, inject OS keyboard or mouse input, steal focus, activate windows or capture the desktop; drive checks through the app's own input path and app-owned captures, and stop and ask if those cannot do a step.

**Why:** OS-level automation takes over the machine the owner is using, and focus-dependent checks pass or hang depending on what the person at the machine clicked.

**Check:** Evidence comes only from app-owned screenshots, scripted input through the app's own input path and state dumps; offscreen renders are labelled apart from what a real window showed; any timing run has the machine to itself.

**Limits:** Real-window validation stays allowed through existing runners and app-owned captures, coordinated with the owner.

**Triggers:** writing an automated UI or end-to-end check; need to simulate key presses or mouse movement; need a screenshot of the running window as evidence; the automation cannot reach a UI step; a browser test depends on pointer lock or focus; benchmarking or validating in a real window

**Theme:** [Git, repo hygiene and the owner's machine](../../index/git-and-machine.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- Browser checks waited on real pointer lock, which depends on OS focus, so they passed or hung depending on whether the person at the machine had clicked another window.
