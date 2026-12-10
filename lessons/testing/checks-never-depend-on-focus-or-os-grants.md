# checks-never-depend-on-focus-or-os-grants

**Rule:** Never let an automated check wait on real window focus or an OS-granted capability such as pointer lock or mouse capture: use a focus-independent stand-in, assert what the app decided rather than what the OS granted, and simulate the refusal paths.

**Why:** A check that waits on the real grant passes or hangs depending on whether someone clicked another window, which says nothing about the code.

**Check:** The check waits on app state (such as an input-captured flag) and passes with the window unfocused.

**Limits:** Use the real API only where the real API is the subject: named as such, run alone with the window focused, and outside every gate.

**Triggers:** a browser check needs pointer lock, mouse capture or another OS grant; a test hangs or fails when the window loses focus; testing a capture-refused or disconnect path; automation failed after someone clicked another window; writing a browser or desktop app test that needs focus

**Related:** [never-take-over-the-owners-desktop](../git-and-machine/never-take-over-the-owners-desktop.md)

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** advice
