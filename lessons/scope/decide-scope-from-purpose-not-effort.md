# decide-scope-from-purpose-not-effort

**Rule:** Before dropping part of a fix or calling a cheaper variant equivalent, state the purpose in one sentence and list each case people will observe and what each variant does there; any difference means not equivalent, and 'simpler' or 'might break a test' is no reason.

**Why:** A smaller variant that differs in some observable case is a different feature, and choosing it quietly takes a decision that belongs to the owner.

**Check:** The purpose sentence and the observable cases are written side by side for each variant; every dropped part has a purpose-grounded reason (a different feature, nobody needs it, the owner said no); tests pin each case that differed and fail on the incomplete version; a real trade-off went to the owner with the analysis before code.

**Limits:** The opposite mistake is as real: rare cosmetic corners get the smallest change, not more machinery. Do not relabel correct behaviour as a risk to make the cheaper option look prudent.

**Triggers:** choosing between a minimal and a complete fix; a scout or plan offers two options, minimal and complete; claiming a simpler fix gives the same result; about to write 'out of scope' in a handoff; picking which settings or controls to expose in a requested tuning UI; the complete version might break an existing test or change behaviour; a fix works with one input device or mode and the others are untested

**Theme:** [Scope and initiative](../../index/scope.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- Fixing bullet tracers in a shooter, the agent chose the minimal variant, which matched the shot's direction but not its endpoint and so drew misses short, and told the owner the complete variant was 'out of scope' because it might change another effect and break a test; the owner rejected the decision outright.
- Asked for live car tuning, the first handoff proposed four suspension sliders only because their coefficients already existed.
