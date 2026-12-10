# test-ui-at-small-and-resized-windows

**Rule:** Exercise controls by pointer through the real input path at small and resized window sizes, and check panel overlaps across several sizes; a working hotkey or a review at the default size does not show a control is reachable.

**Why:** Controls get clipped or covered at sizes nobody tried while their hotkeys still work.

**Check:** The automated witness resizes the window and clicks the controls; a test checks for overlaps at several window sizes.

**Triggers:** adding or rearranging panels or buttons; estimating panel heights; the UI was only checked at the default resolution; a control works by hotkey but nobody clicked it; reviewing UI from a single default-size screenshot

**Related:** [review-every-view-and-state](../verification/review-every-view-and-state.md)

**Theme:** [User interface and interaction](../../index/ui-and-ux.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A garage screen's initial height estimate hid Save in a 480-pixel-tall window; the input witness now resizes to 1280×480 and clicks Revert and Save at that size.
- A relay button was clipped at 600 pixels even though its hotkey worked.
- Reviewing only a 1280×720 frame missed a compact dock that could cover map pins at 540×350.
