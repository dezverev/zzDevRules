# label-placeholders-proxies-and-fixtures

**Rule:** Label every placeholder, stub, mock, proxy or synthetic fixture in the product and in reports, claim only the path it exercises, and never let it pass as finished work or the requested real thing.

**Why:** A stand-in proves nothing about what it stands in for, and a polished placeholder is still a placeholder.

**Check:** Status lists which parts are real and which are labelled placeholders, stubs or fixtures, and states the limits of any reduced or preloaded data set.

**Limits:** Labelled synthetic fixtures are honest; a light task does not automatically need the full real pipeline.

**Triggers:** using stubs, mocks or fake data in a slice; building a placeholder setup for an integration test; a placeholder has been polished; reporting a slice with stand-ins as representative; a requested real component was replaced by a stand-in; showing a finite preloaded data set as if it were the live system

**Related:** [cut-content-not-correctness](../scope/cut-content-not-correctness.md), [name-and-track-every-stand-in-until-deleted](../reuse-and-dependencies/name-and-track-every-stand-in-until-deleted.md), [later-is-a-boundary-and-placeholders-are-done](../delivery/later-is-a-boundary-and-placeholders-are-done.md)

**Theme:** [Claims and status reports](../../index/claims-and-status.md) · **Kind:** conduct · **Strength:** advice
