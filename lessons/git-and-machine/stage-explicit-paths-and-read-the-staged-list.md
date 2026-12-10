# stage-explicit-paths-and-read-the-staged-list

**Rule:** Before every commit, run git status with untracked files (git status -uall -s), stage only your own files or hunks by explicit path, and read the staged list: no caches, local data, tokens, private photos, stray files or other sessions' work.

**Why:** Broad staging sweeps in caches, private files, stray files from shell mistakes and other people's edits, and a .gitignore is not a security audit.

**Check:** The report states the exact staged set (with binary sizes) and what remains unstaged, and confirms private files and caches are excluded.

**Limits:** Never blanket-add, reset, or stash and drop unrelated work. In a checkout other sessions share, switching or creating a branch moves them too.

**Triggers:** about to commit; about to switch or create a branch in a shared checkout; the working tree has files you did not create; untracked samples or private photos are in the working tree; ran scripts that write caches inside the repo; a doc mixes your edits with others'; redirected output to a null device the shell does not support (nul from bash on Windows)

**Theme:** [Git, repo hygiene and the owner's machine](../../index/git-and-machine.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- Several agent sessions worked in one checkout, and creating a branch for one task moved another session off its branch.
- README and handoff files mixed unrelated additions from others with the agent's edits; only the agent's hunks were staged.
- On Windows, a 2>nul redirect inside bash created a stray file named nul in the repo root; it was caught only by git status -uall at the end.
