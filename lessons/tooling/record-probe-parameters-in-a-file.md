# record-probe-parameters-in-a-file

**Rule:** Write a probe's parameters into its own file (for example probe.json beside its output) rather than leaving them in shell history.

**Why:** Parameters typed on the command line are lost or replaced by script defaults on the next run, and comparisons then use the wrong values.

**Check:** Each probe output directory holds the parameter file it ran with.

**Triggers:** running a parameterised probe or benchmark; about to re-run an earlier probe; probe settings were typed on the command line; comparing a probe run against a build's values

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A probe was re-run with the script's default parameters instead of the build's values, and the right values had to be recovered from the session transcript.
