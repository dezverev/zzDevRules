# off-path-runs-the-old-code-bit-for-bit

**Rule:** When adding an optional feature, control or variant-specific behaviour to shared code, keep the off or other path on the old code with no new arithmetic, and prove existing outputs stay bit-identical with the feature off or at zero.

**Why:** A shared edit can move accepted results that never use the feature, and only identity checks make 'the new control at zero changes nothing' provable; they did so on each of eleven builds in one project.

**Check:** Bit-for-bit digests or identical outputs for the other variants with the feature off, and the previous outputs identical with the new control at 0; where compilers may reorder floating point, the new variant's code lives in a separate copy so the old path's compiled output cannot shift.

**Limits:** 'Mostly unchanged', 'visually close' and 'the same except during the transition' do not satisfy it.

**Triggers:** adding an optional feature or control to accepted behaviour; adding behaviour for one variant in shared code; adding a branch or field to code an accepted output depends on; claiming a new feature does not change existing results; an accepted baseline drifts slightly after an unrelated edit; introducing a blend or transition between two modes

**Related:** [regress-accepted-work-when-changing-shared-code](../preserving-work/regress-accepted-work-when-changing-shared-code.md), [observers-only-read-accepted-state](../observability/observers-only-read-accepted-state.md), [keep-existing-behaviour-unless-the-owner-removes-it](../scope/keep-existing-behaviour-unless-the-owner-removes-it.md)

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a first-person shooter, a rejected aim-down-sights recoil change also changed the established hip-fire viewmodel kick, regressing hip-fire aiming.
- In a shared GPU renderer, a branch on a uniform, and even a function reachable only from the other branch, moved an accepted scene's pixels by one step because the shader compiler reassociated floating point; bisecting it cost hours.
