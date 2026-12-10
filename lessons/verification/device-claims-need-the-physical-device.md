# device-claims-need-the-physical-device

**Rule:** Claim behaviour on a physical device (phone, tablet, headset or specific hardware: performance, thermals, tracking, touch feel, reload endurance) only from that device; report emulator, simulator, desktop-mirror and workstation results separately, never as device evidence.

**Why:** Desktop runs and simulated input say nothing about the device's presentation, tracking or thermals; only on-device use exposed mobile throttling, frame drops and browser reload crashes.

**Check:** The handoff separates desktop or simulated evidence from device evidence, labels synthetic input as synthetic, declares what happens when device input is missing (no silent fallback to the last value), and for device work leaves a build ready on the device with what only the device can confirm listed.

**When:** Work whose behaviour depends on a specific physical device: mobile, XR, touch or other hardware.

**Triggers:** testing a mobile or XR feature without the device; verifying from a desktop mirror, emulator or simulator; device input is lost but the app keeps the last value; scripting device input for tests; porting to phone browsers or designing touch controls; claiming a mobile build holds its frame rate from desktop checks; assuming the device is connected and configured because the owner has one

**Theme:** [Verification and evidence](../../index/verification.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A touch-control layout for a game ported to mobile browsers needed four fast iterations on a physical phone, going from a bottom steering strip with separate gas and brake buttons to twin thumbsticks.
