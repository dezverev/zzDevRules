# commit-only-accepted-work-within-the-request

**Rule:** Commit only owner-accepted work within the scope of the commit request; keep candidates, trials, rejected builds and review sheets in a git-ignored local folder, and stage by name after reading the list, never git add -A.

**Why:** A commit request names what to keep; sweeping in trials and rejected work bloats history and makes rejected work look kept.

**Check:** For each staged file: is everything in it accepted, by whom and in what words; how many binaries and how big; is anything a trial or a picture of a rejected result?

**Triggers:** the owner says commit so we keep X; about to git add a folder or -A; saving into a tracked folder; trial builds and review sheets sit beside accepted work; about to tell the owner something is saved

**Related:** [each-authorisation-covers-only-the-step-it-names](../scope/each-authorisation-covers-only-the-step-it-names.md)

**Theme:** [Git, repo hygiene and the owner's machine](../../index/git-and-machine.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- Told 'MAKE SURE TO COMMIT STUFF SO WE KEEP THE FEMALE ONE WE LIKED', the agent staged six 3D source files including a rejected male face, six review sheets (three of rejected work) and scripts from a thrown-out approach, bloating Git LFS.
