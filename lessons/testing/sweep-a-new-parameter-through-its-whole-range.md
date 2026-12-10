# sweep-a-new-parameter-through-its-whole-range

**Rule:** Verify a new parameter, control or moving part in the real runtime across its whole range in steps (eighths; partial travel, full travel and the return) with the other parameters at their ends, not only at rest, zero and the endpoints.

**Why:** Defects live mid-range and in combinations, and a good rest state says nothing about the motion.

**Check:** The report lists the values, combinations and travel positions swept and where they ran.

**Triggers:** adding a slider, setting or configuration parameter; checking only extreme or default values; a defect appears mid-range; approving an animated or articulated part from its rest state; offline measurements disagree with the live result

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** owner-stated

## What happened

- Checks of a new character shape slider ran at -1, 0 and +1 while the defect was at +0.5, and offline measurements in the rest pose did not match the review pose and misled twice.
- Pop-up headlight pose checks passed, but at full lift the lower edge stood about 38 mm clear of the hood lip and the owner spotted the gap.
