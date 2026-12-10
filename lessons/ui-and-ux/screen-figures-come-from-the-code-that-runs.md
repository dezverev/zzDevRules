# screen-figures-come-from-the-code-that-runs

**Rule:** Have every figure a screen shows returned by the code that actually runs the logic, never a screen-side copy of the rules; prove agreement with tests over whole runs, and never show more just because it is proven correct.

**Why:** A screen that computes its own version of the rules shows plans or forecasts the system will not follow.

**Check:** Screen figures come from functions the core logic also calls; tests compare displayed figures with the computed outcomes over whole runs.

**When:** Screens that show forecasts, previews or plans of what the system will do.

**Triggers:** a UI shows forecasts or previews of results; the screen computes its own copy of the rules; tempted to show more forecast data because it is accurate; a screen shows a plan the system will not follow; a preview and the actual result disagree

**Related:** [consumers-read-the-producers-own-values](../state-and-protocols/consumers-read-the-producers-own-values.md)

**Theme:** [User interface and interaction](../../index/ui-and-ux.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a sports-management game the screen showed the home training plan on tournament and match days, which the simulated player does not follow; one shared day-plan function and career-long tests fixed it.
