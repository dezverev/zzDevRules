# repair-one-owner-visible-defect-at-a-time

**Rule:** When two owner-visible behaviours are broken, repair one, ask the owner whether it needs their trial before the next starts, then repair the other; never stack a new integration on a repair the owner has not seen.

**Why:** A second change stacked on an untried repair mixes two unknowns, and the owner has to stop the work to redefine the recovery order.

**Check:** Each repair was verified by you and passed any review gate before it went to the owner, and no second integration started before the owner said whether they need to try the first.

**Limits:** A repair goes to the owner only after your own checks and any review gate pass.

**Triggers:** two separate owner-visible behaviours are broken; found two bugs during one investigation; a fix is ready but the owner has not tried it; planning recovery after an owner rejection or a failed slice

**Theme:** [Delivery, handover and showing work](../../index/delivery.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a shooter, with rocket jumping broken in one movement mode and the other movement mode missing on new terrain, the recovery order became: fix rocket jumping, have the owner check its feel, then plan the missing mode.
