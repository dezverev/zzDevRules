# input-survives-modals-and-mode-switches

**Rule:** When a modal, overlay or mode switch takes input, keep delivering resize and scale-factor events and key releases to the views underneath, and after it closes ignore OS auto-repeats of keys held before it until a fresh press.

**Why:** Views starved of resize events lose their layout anchors, swallowed key releases leave keys stuck down, and keys held across a switch move things by themselves.

**Check:** Regression tests cover a resize under a modal, keys held across a mode toggle, and OS key repeats and focus loss after a modal closes.

**Triggers:** adding title screens, menus, maps or modal cards over a live view; routing input per screen or per modal; toggling between control or camera modes; a view drifts or zoom misbehaves after a screen change; closing a modal that paused movement or editing

**Theme:** [User interface and interaction](../../index/ui-and-ux.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a city-building sim, the window's first resize arrived under the title screen, whose input routing skipped the camera, so zoom stopped anchoring at the cursor; key releases were also swallowed under cards, so the camera drifted.
- Review found an aerial camera kept movement keys held across a mode toggle, so after returning it panned by itself and the claim that the aerial view was untouched was false.
