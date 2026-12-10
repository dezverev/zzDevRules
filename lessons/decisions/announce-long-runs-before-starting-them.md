# announce-long-runs-before-starting-them

**Rule:** Before any compute or run longer than a minute or two, tell the owner what it is, why it is needed and how long it will take, and say promptly if it outgrows that estimate.

**Why:** A long silent run leaves the owner unable to tell work from a hang, and they have to interrupt to ask.

**Check:** The message before the run states what, why and expected duration.

**Limits:** If the situation does not need the compute, do not run it.

**Triggers:** starting an optimiser, search, export, migration or long test run; launching parallel compute jobs; a task is taking much longer than estimated; the owner has not heard from you for many minutes

**Theme:** [Owner decisions and communication](../../index/decisions.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- Fitting a 3D hand pose, the agent ran a parameter search four times in parallel, then again with limits, for about 25 minutes, and did not say what it was doing until the owner asked why it was taking so long.
