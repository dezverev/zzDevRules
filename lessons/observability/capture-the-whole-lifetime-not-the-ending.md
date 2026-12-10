# capture-the-whole-lifetime-not-the-ending

**Rule:** Make captures and reports cover a whole lifetime (a session, job, connection or entity from start to end) and total all episodes first; never trigger capture on the failure or crash, or keep only a window before it.

**Why:** A pre-failure window frames the data around the dramatic ending and hides the waiting, searching and idling that need fixing, and a crash's cause is usually at its entry, not its end; the crash is one sample.

**Check:** The end-of-session summary gives time and share per state, unexplained idle or no-progress intervals, episode counts and totals across the whole run, and the build, data and configuration identity.

**Limits:** Boundaries inside a session (rounds, batches, requests) are events in the record, not reasons to truncate it.

**Triggers:** deciding when logging or capture starts and stops; proposing a ring buffer of the seconds before a crash or failure; only recording the interesting or failing episodes; a process idles and nobody can see why; starting analysis of a recording from the worst moment; investigating a crash or lockup in a long recording

**Theme:** [Logging, telemetry and observability](../../index/observability.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- After a game's per-tick bot log failed, the follow-up idea of keeping only a compact window before each bot death was also judged wrong: it framed the data around the dramatic ending and hid the searching, waiting and idling the bot needed improved.
