# classify-every-failed-check

**Rule:** Give every failed check one verdict before acting on it (product failure, measurement or setup failure, or known or unrelated limitation); a failed capture or tool is neither a pass nor proof of a defect.

**Why:** Unclassified failures send work the wrong way: a collector's own limit or a wrong test setup gets treated as a product problem, or a product problem gets waved off as noise.

**Check:** Each failed or unavailable check carries one verdict and names the observation that was lost and whether the decision needs it; product defects, test or setup defects and missing evidence are reported separately.

**Limits:** A measurement failure is not a product pass either; keep the valid observations and say precisely what was not verified.

**Triggers:** a test, capture or scenario failed during verification; a checker, collector or analyzer crashed, timed out or hit its own limit; unclear whether the product or the harness is wrong; the setup or mode used to test may itself have caused the failure; about to change a bound after a failing run; writing up results that include tool failures

**Related:** [a-failed-measurement-is-a-stop](../diagnosis/a-failed-measurement-is-a-stop.md), [keep-the-failure-sentence-and-separate-cause-lists](../diagnosis/keep-the-failure-sentence-and-separate-cause-lists.md), [collect-only-evidence-that-answers-a-named-question](../diagnosis/collect-only-evidence-that-answers-a-named-question.md)

**Theme:** [Verification and evidence](../../index/verification.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A full pilot run stopped because the agent's own capture script kept only 5,000 browser console records, and that collector limit was treated as an obstacle to finishing the product change.
- Four failures in engine-sound work were the instrument, not the sound: a pitch-detection threshold, a shift detector, fade tests and a click check.
- A test launched a game mode whose server rules reject the weapon under test; the resulting ammo reset was a setup failure, not a reason to change the mode's weapon policy.
