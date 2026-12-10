# check-the-shared-library-before-writing-your-own

**Rule:** Before writing a capability, table each need against the pinned library's source and docs (the feature that covers it, or the gap); run the nearest feature as documented before rejecting it, and when it fits only partly, propose extending it instead of writing a parallel version.

**Why:** Work started by copying the previous app inherits its bespoke code unquestioned, and partial fits get treated as no fit, so the library never grows and the app carries private copies of what the library does.

**Check:** A needs table (need, library feature with path, or the gap and what the closest feature lacks) exists before the code and went to the owner; each rejected feature names the version and settings tried, what the run showed, the specific limit and the smallest extension; a rejection based on reading source alone is labelled a guess.

**Limits:** Copying a previous app's content patterns is fine; copying its techniques is not. A feature that works is the result: keep it and move on. Quick local work is allowed as a step if it is reviewed for the library before the work is called complete.

**Triggers:** starting a new app or feature on a shared library or framework; about to copy the closest existing app as a starting point; deciding a library feature won't work for this case; the library's feature almost fits but not at this scale or case; one output of a library component is wrong, so replacing the whole component; about to write a parallel version beside an existing feature

**Related:** [capability-claims-from-pinned-source](../grounding/capability-claims-from-pinned-source.md), [read-setting-docs-before-calling-a-library-defect](../reuse-and-dependencies/read-setting-docs-before-calling-a-library-defect.md)

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- Every scene in a series of game demos started by copying the previous one, so each bespoke rendering technique was inherited and never questioned; ten scenes used only the engine's app shell and a few post effects, showing neither what the engine could do nor what it lacked.
- Two outdoor scenes were built with their own haze, aerial perspective and clouds without running the engine's height fog or volumetrics once; the agent learned the features existed only when the owner asked about volumetric fog.
- The engine's HDR presentation pushed ocean blues toward purple, so the whole presentation pass was reimplemented in the app, though the actual gap was two tone curves and a white balance.
