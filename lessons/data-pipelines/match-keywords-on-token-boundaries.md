# match-keywords-on-token-boundaries

**Rule:** When tagging or classifying items by name, match keywords on word or token boundaries or explicit phrases, never raw substrings, and keep adversarial collisions in the regression fixtures.

**Why:** Substring matching finds short words inside longer ones and assigns confident wrong categories.

**Check:** Fixtures include collisions such as bowl/bow, bush/bus and carpet/car, and the classifier gets them right.

**Triggers:** auto-tagging a large library from file or object names; classifying items into categories by keyword; items appear in the wrong category; enrichment produces odd tags; writing keyword rules for a catalog or search

**Theme:** [Data import, conversion and pipelines](../../index/data-pipelines.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- Substring matching on a game prop library's names turned bowls into bows, thatch into hats, a pivot axe into a weapon, bush into bus, carpet into car and products into duct.
