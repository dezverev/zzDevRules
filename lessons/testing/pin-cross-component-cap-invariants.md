# pin-cross-component-cap-invariants

**Rule:** When constants in different components must satisfy a relationship (such as one side's lead limit staying below the other side's input window plus its horizon), pin that relationship in a cross-component integration test before changing any of them.

**Why:** Each constant can be tuned independently and still pass its own component's tests while the combination silently breaks, for example by making two recovery windows disjoint.

**Check:** A test imports the constants from each component and asserts the relationship; it runs whenever any of them changes.

**Triggers:** changing a limit, window, horizon or timeout constant; tuning client and server limits separately; constants in different packages depend on each other; a recovery or retry window depends on two components together

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** advice
