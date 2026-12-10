# write-and-freeze-the-implementation-contract

**Rule:** When you delegate coding through an implementation contract, make it context-rich (approved design, first usable checkpoint first, invariants, touchpoints and consumers, bounded stages, risks, acceptance, real-path witness) and freeze it while a child works.

**Why:** Without it the child implements an ungrounded direction and approved invariants and acceptance criteria are lost; a contract edited while a child works from it no longer describes what the child was sent to do.

**Check:** The contract is unchanged after the child returns (compare a hash taken at dispatch); rejected or superseded contracts are marked so they cannot be read as active authorization.

**Limits:** A written contract is an available tool, not a compulsory stage; the parent decides whether a delegation uses one. Writing design documents and scaffolds stays parent work and is not a way to delegate the choice of solution.

**Triggers:** about to hand implementation to a subagent; the plan exists only in the conversation; a child is working and the plan needs changing; a contract was rejected or superseded

**Related:** [verify-unchanged-files-with-git-hash-object](../tooling/verify-unchanged-files-with-git-hash-object.md)

**Theme:** [Delegation and subagents](../../index/delegation.md) · **Kind:** conduct · **Strength:** advice
