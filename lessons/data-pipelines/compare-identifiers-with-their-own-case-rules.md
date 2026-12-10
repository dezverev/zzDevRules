# compare-identifiers-with-their-own-case-rules

**Rule:** Compare identifiers under the case rules of the system that defines them: keep object IDs, keys and membership lookups exact-case, and keep case-insensitive filesystem normalisation separate.

**Why:** Casefolding identifiers that are case-sensitive rejects valid data or merges distinct items.

**Check:** Validation tests include names that differ only by case.

**Triggers:** writing membership or hierarchy checks; normalising names on Windows or macOS; a validator rejects names that differ only by case; matching imported names to a manifest

**Theme:** [Data import, conversion and pipelines](../../index/data-pipelines.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- An imported house contained an empty 'AL' with a child mesh 'Al' and distinct 'grass' and 'Grass' members; casefolding falsely rejected the valid hierarchy.
