# keep-a-real-path-test-beside-debug-fixtures

**Rule:** Use debug-only fixture actions to keep older end-to-end tests' setups exact, but give the real user path its own end-to-end test so the fixture never hides a regression.

**Why:** A shortcut that settles state can mask a regression in the path users actually take.

**Check:** A separate test runs the real path from a fresh start to the goal through the ordinary input path.

**Triggers:** old end-to-end tests broke after behaviour changes; adding a debug shortcut to set up a test state; a test relies on a debug settle or seed action; proving the real user path still works end to end

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** advice
