# copy-the-smallest-piece-in-with-provenance

**Rule:** When reusing code from another repo, copy only the smallest piece a named behaviour needs and record its source repo, revision, path, notices, licence and local changes; never add path or git dependencies on another checkout.

**Why:** Pulling code in because it is there forks whole apps or imports manifests that point back home, and the source keeps moving, so unrecorded copies and path dependencies drift silently.

**Check:** The repo builds with no sibling checkout present; each copied file records what it is for, where it came from (revision, notices, hashes) and what changed; a dirty source tree at copy time is noted.

**Limits:** Cross-repo work is normal: a problem in the other repo can be fixed there, on its own branch. A copy already in the repo may be extended as features need, with its record kept current.

**Triggers:** reusing code from another repo; copying a whole app as a starting point; importing another project's manifest or adding a path dependency on ../; 'we will need it eventually'; the copied module has local fixes; a needed change lies in another repo

**Related:** [record-licence-per-asset-never-infer-rights](../reuse-and-dependencies/record-licence-per-asset-never-infer-rights.md), [put-each-change-in-the-repo-it-belongs-to](../git-and-machine/put-each-change-in-the-repo-it-belongs-to.md)

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** advice
