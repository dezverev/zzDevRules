# per-invocation-outputs-and-preserved-failures

**Rule:** Give each invocation its own output directory and save path, find where a failing run writes, and copy a failure's files aside before running anything again; never let a run overwrite saved evidence or a real user's data.

**Why:** A file in a reused directory may be from the previous pass, test reporters can drop attached evidence, and automation that uses the default data location can overwrite a real user's data.

**Check:** Each run's outputs sit in their own directory; failure artifacts were copied aside with a note on what they show before the next run; automation passes private data paths.

**Triggers:** rerunning a failed test or gate; automation writes screenshots, logs or save files; evidence is missing after a run; attaching evidence through a test reporter; a test uses the app's default data or profile location

**Theme:** [Preserving work](../../index/preserving-work.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- With a list-only Playwright reporter, attaching a response body left no health JSON in the retained output; writing the file first and attaching its path fixed it.
- Automation runs of a game used the default save slot under %APPDATA%, so a test could overwrite the player's save; the check script now passes a private save path to every run.
