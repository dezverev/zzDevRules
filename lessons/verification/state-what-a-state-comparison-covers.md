# state-what-a-state-comparison-covers

**Rule:** Compare saved or live state semantically (canonicalise both sides, normalise IDs stably, compare exactly and type-sensitively, list explicit allowances) and state what each fingerprint covers; a matching hash is not 'all state unchanged'.

**Why:** Naive comparisons both invent and miss differences, and a fingerprint silently omits whatever it was not built to cover.

**Check:** The report lists what the audit covers and what it omits, with no implicit float tolerance or ignored keys.

**Limits:** Equality is often looser than the schema (in Python, 3.0 == 3 and True == 1): check types explicitly where a schema requires them.

**Triggers:** writing a state fingerprint or preservation audit; comparing a live session with a saved file; claiming state was preserved; an audit reports unexpected differences after reopening; comparing JSON-loaded values with in-memory data

**Related:** [claim-saved-only-from-the-reopened-file](../claims-and-status/claim-saved-only-from-the-reopened-file.md), [evidence-proves-only-what-it-exercised](../verification/evidence-proves-only-what-it-exercised.md)

**Theme:** [Verification and evidence](../../index/verification.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A string-based comparison of a 3D scene's object IDs reported spurious custom-property differences after the file was reopened.
- A fingerprint matched while an ad hoc leaf comparison reported geometry differences that came from representation alone, such as JSON lists against in-memory tuples.
