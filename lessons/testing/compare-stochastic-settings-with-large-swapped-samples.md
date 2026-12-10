# compare-stochastic-settings-with-large-swapped-samples

**Rule:** Compare settings of a stochastic simulation with large parallel samples run with sides or starting positions swapped; a difference that a small sample shows can vanish in a larger one.

**Why:** Small samples of a noisy outcome produce confident-looking differences, and a fixed side or starting position adds a bias of its own.

**Check:** The report gives the sample size per setting, shows sides or positions swapped, and calls no difference decisive until a larger run confirms it.

**Triggers:** comparing win or success rates between two settings; a probe result looks decisive; running Monte Carlo or other randomized simulations; tuning parameters of a match, market or other stochastic simulation; a comparison has an asymmetric starting position

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a sports-management sim, a 100-match probe read 37% and 53% for two settings that a 400-match parallel probe put close together.
