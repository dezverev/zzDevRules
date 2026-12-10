# pixel-assert-a-region-only-the-change-can-satisfy

**Rule:** Assert in automation what the eye would check (contrast, pixel change, movement, brightness) in a fixed-view or object-relative region only the change can satisfy, away from text overlays, animated areas and whole-frame motion.

**Why:** Captures without visible-property assertions let rendering regressions through, and whole-frame differences pass for the wrong reason.

**Check:** The crop and reference frame are named, and the check fails with the feature disabled.

**When:** Automated checks of visual output (screenshot or image assertions).

**Triggers:** adding a new rendered scene, page or app to automation; the end-to-end run only checks that captures exist; writing a pixel or screenshot assertion for a visual feature; checking an animated part on a moving object; verifying a lighting, theme or state change by pixels; a capture includes text overlays or animated content

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- With no end-to-end assertions on shadow contrast, ambient-occlusion contrast, wind pixel change or forward movement, none of a forest scene's rendering regressions tripped a check.
- Whole-frame pixel differences would pass when a tank moves but its old tread geometry stays rigid, so the check compares hull-local tread positions across two forward state dumps instead.
