# never-hard-code-the-outcome-under-test

**Rule:** Never write the expected outcome into the code under test (special-cased inputs, behaviour keyed to the demo scenario, steering toward a target result) to pass a demo, test or screenshot; if the real mechanism cannot produce it, report it as not demonstrated.

**Why:** Tests pass because the outcome is built into the code they test, so they prove nothing; the owner notices, and the work is thrown away.

**Check:** The code reaches the result only through its real inputs and mechanism, and a source audit finds no term keyed to the test scenario; the report says what was measured, what the owner accepted and what remains unproven.

**Limits:** Approximations and declared simplifications of the real mechanism are allowed; full fidelity is not the goal.

**Triggers:** a demo must show a specific behaviour the system does not yet produce; tempted to add a mode that drives the result to a target state; adding a branch keyed to a test input, scenario name or fixture value; making a screenshot of a behaviour look convincing; gates passed right after a hard case was special-cased

**Related:** [never-weaken-a-check-to-make-it-pass](../verification/never-weaken-a-check-to-make-it-pass.md), [hold-the-fixed-inputs-change-the-system](../verification/hold-the-fixed-inputs-change-the-system.md)

**Theme:** [Verification and evidence](../../index/verification.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- In a flight game, spin detection seeded a spin direction and turn rate and then steered the aircraft toward a prescribed pose; the pilot noticed being put into the spin, and the owner had the spin path and the normal-flight solver deleted.
- A boat game's first hull model hit its test gates by writing the manoeuvres into the force code (a steering-keyed bank, a drag hump at a fixed speed, trim multipliers, blanket dampers); a source audit found the scripted terms, and the handling report showed no planing hump, 0-30 kt in 3.3 s and a 1.5 m drop rebounding to 1.49 m.
