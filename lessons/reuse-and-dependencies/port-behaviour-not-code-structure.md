# port-behaviour-not-code-structure

**Rule:** Port what a system does, not its files: record the source version, intended behaviour and formulas, units, coordinate frames, time and randomness assumptions, kept and approved changes, and a witness that tells faithful behaviour from a shortcut.

**Why:** Translating each source file line for line builds a compatibility layer for the old platform instead of the product, and replaced components or ported rules otherwise change behaviour silently.

**Check:** A migration contract exists before porting; source code that is never reached at runtime is a review candidate, not a requirement.

**Limits:** A generic entity system, editor or framework is not a prerequisite for a small product; add one only for a demonstrated benefit with the owner's agreement.

**Triggers:** rewriting an application in another language or framework; a plan maps each source file to a target file; migrating rules, logic or content from a reference codebase; porting a script because the original had it; replacing a component while porting; porting save or transaction logic

**Related:** [verify-through-the-real-requested-path](../verification/verify-through-the-real-requested-path.md)

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** advice
