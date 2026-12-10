# Finding the lessons for a task

`RULES.md` at the root is the short set to load every session. This index covers every lesson. Everything is plain
markdown with relative links, so it reads the same from wherever the repo is cloned.

## How to look something up

1. **Pick themes.** The kind of work picks the craft themes (tests, performance, data pipelines, state and protocols,
   tooling, UI); the moments the task will hit pick the conduct themes (a decision for the owner, touching accepted
   work, a diagnosis, delegating, showing a result, reporting status). "It is slow" means performance and diagnosis;
   "bring it over from X" means reuse and preserving behaviour; "is it done?" means verification and claims.
2. **Scan the theme file.** One entry per lesson: its rule, its When condition, and its triggers (the moments in a
   task where it matters). Match the triggers against the task.
3. **Open the lesson file** for the full rule, why it exists, how to check it, its limits and what happened.

Searching works too: every lesson file has `**Rule:**`, `**Triggers:**` and `**Theme:**` lines, so a grep of
`lessons/` for a word finds the lessons that mention it.

## Conduct themes

How to work: grounding, scope, decisions, verification, reporting.

| Theme | Covers | Lessons |
| --- | --- | --- |
| [Grounding: read the code and the brief before acting](grounding.md) | Reading the handoff, the rules and the actual code before acting; trusting code and data read now over memory, docs and comments. | 14 |
| [Scope and initiative](scope.md) | Doing what was asked, all of it and only it; keeping existing behaviour; product direction stays with the owner. | 23 |
| [Owner decisions and communication](decisions.md) | Which decisions go to the owner and which you make yourself; what counts as approval; how to ask, answer and record. | 27 |
| [Diagnosis and root cause](diagnosis.md) | Reproducing the reported problem, finding the cause before fixing, probes with a question, timeouts and retries. | 28 |
| [Verification and evidence](verification.md) | What a check proves, verifying on the real path, never weakening a check, sizing verification to the change. | 27 |
| [Claims and status reports](claims-and-status.md) | Writing status that leads with what is missing, labelling claims by evidence, never claiming acceptance for the owner. | 20 |
| [Delivery, handover and showing work](delivery.md) | The first working end-to-end slice, inspecting output yourself, showing the owner one finished candidate, handing over. | 31 |
| [Preserving work](preserving-work.md) | Never losing or overwriting work, approved parts staying untouched, asking before deleting what the owner touched. | 25 |
| [Iteration after rejection](iteration.md) | What to do when work is rejected or a fix keeps failing: change the cause, not the constants, and keep going. | 12 |
| [Review and critique](review.md) | Independent reviewers, blind review, judging against the brief, not anchoring a reviewer on your own conclusion. | 19 |
| [Delegation and subagents](delegation.md) | Briefing subagents, checking what they return, keeping responsibility for delegated work. | 14 |
| [Reuse, dependencies and boundaries](reuse-and-dependencies.md) | Finding and reusing what exists, treating dependencies and other people's code as read-only, porting faithfully. | 28 |
| [Git, repo hygiene and the owner's machine](git-and-machine.md) | Branches, staging, commits and PRs; shared checkouts; processes, disk and the owner's desktop. | 18 |

## Craft themes

Technique for particular kinds of work.

| Theme | Covers | Lessons |
| --- | --- | --- |
| [Shells, scripts and builds](tooling.md) | Shell and scripting traps, scripted edits, builds and caches, cross-platform scripts. | 27 |
| [Tests and automation](testing.md) | Writing tests that can fail, oracles, controls and fixtures, driving automation through the real input path. | 36 |
| [Performance measurement and optimisation](performance.md) | Reproducing a slowdown, measuring on matched workloads in the right build, ranking costs, judging an optimisation. | 34 |
| [Data import, conversion and pipelines](data-pipelines.md) | Auditing sources, piloting before bulk runs, verifying the produced file, provenance and reproducible generation. | 25 |
| [State ownership, concurrency and protocols](state-and-protocols.md) | One owner per piece of state, exactly-once outcomes, transactions, bounded queues, wire protocols and lifecycles. | 18 |
| [Logging, telemetry and observability](observability.md) | Always-on telemetry and its cost, observers that only read, auditing raw invariants instead of summary counters. | 11 |
| [User interface and interaction](ui-and-ux.md) | UI built from the questions its users ask, visible decision information, input that survives mode changes. | 14 |
