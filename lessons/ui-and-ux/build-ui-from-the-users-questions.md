# build-ui-from-the-users-questions

**Rule:** Build an interface from the questions its users ask (what can I do, what is happening, what should I do next) answered in plain words, and keep raw internal values one toggle away rather than on the main screen.

**Why:** Panels that dump raw signed values and rate lists read as a debug view, even when the overall layout looks like a product.

**Check:** A reviewer who has not seen the code can answer each question from screenshots; the developer view stays behind a toggle.

**Limits:** Raw numbers are debug values; figures users manage day to day stay visible where they are decided.

**Triggers:** asked for real UX instead of a debug UI; designing panels or a dashboard over simulation or system state; displaying internal values to users; a panel lists raw signed values or rates; colours or bands on screen do not match their meaning

**Theme:** [User interface and interaction](../../index/ui-and-ux.md) · **Kind:** craft · **Strength:** owner-stated

## What happened

- Asked for real game UX instead of debug UI in a city-building sim, the first draft read as a game, but its panels were still data dumps of raw signed values, confusing rate lists and mood colours that did not match their bands until a blind review pass.
