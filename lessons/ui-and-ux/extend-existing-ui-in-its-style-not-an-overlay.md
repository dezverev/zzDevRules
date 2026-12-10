# extend-existing-ui-in-its-style-not-an-overlay

**Rule:** Before adding a new indicator or element, find the element that already owns that information and extend it in its style, and build new elements in the vocabulary of patterns the owner already liked; never float generic cards, toasts or banners over a specialised view.

**Why:** A generic overlay covers what is already there and ignores what the owner has shown they like; in one project neither the top bar the owner liked nor a praised first rebuild was used as the reference for new elements.

**Check:** Screenshots of the real view in each state are compared with the owner-liked references, and any reviewer brief includes those references.

**Limits:** Reusing what the owner liked is not copying another product's screen, and nothing counts as liked unless the owner said so. Menus and setup screens may use ordinary layouts.

**Triggers:** the owner asks for a new warning or indicator; the plan starts with adding a banner, toast or card; reusing menu components inside a specialised view; designing a new panel or stat display; the owner praised an existing element; writing a reviewer brief with reference images

**Theme:** [User interface and interaction](../../index/ui-and-ux.md) · **Kind:** craft · **Strength:** owner-stated

## What happened

- Asked for a directional cue on missile launch in a mech game's cockpit, the agent drew a dark rectangular card with the menu painter; it covered the approach warning, showed in the third-person camera and was rejected, and the owner specified the existing alert chevron in its original amber.
