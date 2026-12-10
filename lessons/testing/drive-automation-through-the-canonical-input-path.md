# drive-automation-through-the-canonical-input-path

**Rule:** Feed scripted input through the same input events real users and devices produce, observe through app-owned captures and a state dump of what the app decided, and compile script and state endpoints out of release builds; no automation-only path, no OS input injection.

**Why:** Automation that bypasses the real input path tests something other than the product; OS-level cursor and keyboard injection tests whatever is on screen and takes over the machine; a release-build injection switch ships to users; and a state dump of rendering counters cannot say whether the product works.

**Check:** Every binding or control has a scripted equivalent; scripted runs assert on domain fields from the state dump; the release build lacks the script and state endpoints; synthetic device input is labelled synthetic.

**Limits:** Scripted runs cover input handling, state and output; native event delivery, the compositor and window-manager behaviour remain manual checks. Do not add an open diagnostic endpoint or log credentials to make capture convenient.

**Triggers:** writing automation that drives the camera, player, cursor or UI; adding a key binding or control; tempted to use OS-level mouse or keyboard automation or desktop screenshots for a test; adding a debug endpoint or runtime flag for scripted tests; a test harness sets internal state directly instead of sending input; scripted runs need something to assert against; shipping a release build that still has debug automation

**Related:** [never-take-over-the-owners-desktop](../git-and-machine/never-take-over-the-owners-desktop.md), [bots-and-scripts-use-the-real-command-path](../testing/bots-and-scripts-use-the-real-command-path.md)

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** advice
