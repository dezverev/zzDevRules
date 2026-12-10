# never-buy-performance-by-lowering-quality

**Rule:** Never move a performance number by lowering resolution, detail, workload, counts, update rate, tolerances, correctness or the approved look, or by silently disabling work; cut real waste and take genuine trade-offs to the owner.

**Why:** Such cuts hide the cost or change accepted behaviour, and a benchmark made green that way is not a fix; numbers measured with a feature switched off are not achievable savings unless its removal is accepted.

**Check:** Before/after on the same setup, with evidence that output and behaviour are unchanged alongside the performance win; any proposed trade-off is shown in the real product with what gets cheaper, what changes and how much it helps, and waits for the owner's choice.

**Limits:** Proposing a cheaper representation when the dominant cost is inherent is fine as an owner choice; a new limit needs a named target, a measured cost and owner agreement, and no test may enforce a limit nobody asked for.

**Triggers:** below the performance target and lowering a setting would fix the number; about to cap counts, shrink a batch or lower an update rate for performance; about to lower resolution, detail or draw distance to save time; considering cutting solver iterations, tolerances or catch-up limits to fit a budget; about to suppress telemetry or enlarge queues to hide overload; adding a test that enforces a new limit; retrying or tweaking a benchmark until it passes

**Related:** [exhaust-lossless-work-removal-before-quality-cuts](../performance/exhaust-lossless-work-removal-before-quality-cuts.md), [ablation-locates-cost-it-is-not-a-shipping-saving](../performance/ablation-locates-cost-it-is-not-a-shipping-saving.md), [cut-content-not-correctness](../scope/cut-content-not-correctness.md), [never-weaken-a-check-to-make-it-pass](../verification/never-weaken-a-check-to-make-it-pass.md), [performance-claims-need-matched-measurements](../performance/performance-claims-need-matched-measurements.md)

**Theme:** [Scope and initiative](../../index/scope.md) · **Kind:** conduct · **Strength:** incident-backed
