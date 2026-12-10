# never-hand-over-an-unrun-command

**Rule:** Never hand over, advertise or document a command or recipe you have not run exactly as written in this checkout; if the environment prevents running or observing it, say so plainly.

**Why:** An invented or copied command presented as verified hands the owner a recipe that may not work here, and a successful compile or test run does not show the product starts and works.

**Check:** The command in the handoff is the exact string run in this checkout, with what was observed and how its processes stop; hardware, build profile, dependency pins and platforms not run are stated; there is no claim of having used it without actual interaction.

**Triggers:** writing the 'how to run it' line of a handoff or README; about to ask the owner to try it; copying a launch recipe from another repo or an old doc; the environment prevents launching or observing the product; the build compiles and tests pass and you are about to give a command; claiming a platform works after only compiling for it; about to say you tried it

**Related:** [write-portable-run-here-name-unrun-platforms](../tooling/write-portable-run-here-name-unrun-platforms.md), [stop-at-sandbox-boundaries](../git-and-machine/stop-at-sandbox-boundaries.md), [hand-over-files-and-features-with-full-path-and-how-to-use](../delivery/hand-over-files-and-features-with-full-path-and-how-to-use.md)

**Theme:** [Claims and status reports](../../index/claims-and-status.md) · **Kind:** conduct · **Strength:** incident-backed
