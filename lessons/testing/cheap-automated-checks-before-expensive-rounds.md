# cheap-automated-checks-before-expensive-rounds

**Rule:** Turn each mechanical defect found by an expensive round (manual review, vision critic, full capture, device session) into a fast automated audit or unit test, run it across every relevant state, and require zero flags before the next expensive round.

**Why:** Slow rounds spent finding mechanical errors are wasted: most of the lost time comes from defects a cheap check would have caught first.

**Check:** Report each audit script or unit test run and its flag count (zero) before the expensive batch.

**Limits:** Keep expensive human or vision review for form, design and feel, not for mechanical errors a script can catch.

**When:** Iterating through slow review, capture or on-device rounds.

**Triggers:** a reviewer or the owner found a clipping, overlap or detachment defect; about to start the first review round on a new piece of work; about to run another expensive capture to check a logic fix; the same mechanical bug keeps coming back; a clearance or layout was only checked in one state; eyeballing text weight, colour or blend; a device session would be the first test of a logic change

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A sub-second Python auditor of an exported character caught detached grips, inverted motions and locked elbows that had otherwise taken about 12 slow render-and-vision-critic cycles.
- In a VR squad-AI prototype, 31 full simulation-and-capture runs were spent on cover recounts, overwritten orders, navigation stalls and timing bugs that pure-CPU unit tests could have caught.
- Colour blend exponents that looked fine by eye measured 8 to 11 levels too heavy.
