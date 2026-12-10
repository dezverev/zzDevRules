# verify-unchanged-files-with-git-hash-object

**Rule:** To check that a subagent or script left a document unchanged, record git hash-object <file> before handing it over and compare after; git diff reports nothing for an untracked file whatever happened to it.

**Why:** git diff compares against the index, so an untracked contract can be rewritten without any diff appearing.

**Check:** The before and after hashes are both recorded and equal.

**Triggers:** checking a subagent did not edit an implementation or contract document; the file you need frozen is untracked; verifying handoff integrity by hand; dispatching a subagent against a frozen document

**Related:** [write-and-freeze-the-implementation-contract](../delegation/write-and-freeze-the-implementation-contract.md)

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** advice
