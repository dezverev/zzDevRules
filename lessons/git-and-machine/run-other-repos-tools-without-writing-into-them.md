# run-other-repos-tools-without-writing-into-them

**Rule:** Run tools that live in a repository this task does not own so they write nothing into that checkout (for Python, python -B or PYTHONDONTWRITEBYTECODE=1, so no __pycache__ appears).

**Why:** Running or importing another repo's code can write caches into a checkout that is not yours (Python writes __pycache__ by default), leaving untracked files in someone else's work.

**Check:** git status in the other checkout shows no new untracked files after your run.

**When:** Tooling that lives in another repo.

**Triggers:** calling a script from ../another-repo; running or importing code from another checkout; using another repo's tooling to stage or build something; another checkout shows new untracked cache files after your run

**Related:** [put-each-change-in-the-repo-it-belongs-to](../git-and-machine/put-each-change-in-the-repo-it-belongs-to.md), [read-a-tools-side-effects-before-running-it](../tooling/read-a-tools-side-effects-before-running-it.md)

**Theme:** [Git, repo hygiene and the owner's machine](../../index/git-and-machine.md) · **Kind:** conduct · **Strength:** incident-backed
