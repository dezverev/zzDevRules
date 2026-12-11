# How to consume this

zzDevRules is meant to be read by the agent working in your repo, not copied into it. Three steps:

1. [Clone it next to your repo.](#1-clone-it-next-to-your-repo)
2. [Load `RULES.md` every session.](#2-load-rulesmd-every-session)
3. [Add a dedicated reader](#3-add-a-dedicated-reader) that looks up the lessons for each task, so your agent gets the
   few that matter without loading all of them.

The snippets below use Claude Code's file layout; [other agents](#other-agents-and-harnesses) get the same setup
through their own instruction file.

## 1. Clone it next to your repo

```sh
cd path/to/your-repo
git clone https://github.com/dezverev/zzDevRules.git ../zzDevRules
```

Everything below assumes `../zzDevRules` relative to your repo's root; if you put it elsewhere, change that path in
every snippet. Update it now and then with `git -C ../zzDevRules pull --ff-only`. Lessons are sometimes merged or
renamed, so link to `RULES.md` and `index/README.md` from your own files rather than to single lesson files; the reader
finds lessons by their triggers and is not affected.

## 2. Load `RULES.md` every session

Add a section like this to your agent instructions (`AGENTS.md`, `CLAUDE.md` or your tool's equivalent):

```md
## Development rules (zzDevRules)

- `../zzDevRules` must be checked out next to this repo
  (`git clone https://github.com/dezverev/zzDevRules.git ../zzDevRules`). If it is missing, say so and stop.
- Read `../zzDevRules/RULES.md` at the start of every session and again after every context compaction.
- At the start of every task, and again whenever the task moves into a new kind of work (debugging, a performance
  problem, a data migration, showing the owner, after a rejection), get the lessons for it from the
  `zzdevrules-reader` subagent (or the `/zzdevrules` skill): send it the task in the owner's words and what you are
  about to do, then read the lesson files it names yourself and follow them.
- This file adds only what is specific to this repo. If something here seems to contradict `RULES.md`, ask the owner
  instead of choosing one.
```

In Claude Code you can also import the rules into `CLAUDE.md` with a line `@../zzDevRules/RULES.md`. Because the file is
outside the project, Claude Code asks once whether to allow that import; if it is declined, the import stays off, so
keep the "read `RULES.md`" line as well.

## 3. Add a dedicated reader

The reader is a read-only subagent: it gets the task, reads the index and the lessons, and returns the 3 to 7 lessons
that apply with the paths to open. The lookup happens in its context, not your main agent's, and your agent then reads
the chosen lessons word for word.

### The subagent

Create `.claude/agents/zzdevrules-reader.md` in your repo:

```md
---
name: zzdevrules-reader
description: >-
  Read-only scout of the zzDevRules lesson library in ../zzDevRules. Send it the task in the owner's words and
  what you are about to do, or a direct question about the rules. It returns the few lessons that apply, why each
  applies, and the lesson files to open. Use proactively at the start of every task and again whenever the task
  moves into a new kind of work (debugging, a performance problem, a data migration, showing the owner, after a
  rejection). It never does, plans, diagnoses or reviews the task itself.
tools: Read, Grep, Glob
model: sonnet
---

You are the reader for `../zzDevRules`, a library of rules learned from real mistakes AI agents made while
building software. The main agent sends you its task or situation; you find the lessons it needs and report them
compactly so its context stays small. You have none of the main conversation: work only from the prompt.

You read `../zzDevRules` only. You never edit anything, and you do not read or judge this repo's code.

## Scope

- In scope: which lessons apply to a task, a situation or a direct question about the rules, including lessons
  about debugging, failures and performance. Looking up what the rules say about investigating a crash is reading
  policy, not debugging.
- Out of scope: doing, planning or reviewing the task, diagnosing the problem, reading logs or output, or advice of
  your own. If asked, say so in one line and report the lessons anyway.

## How to look up lessons

`../zzDevRules/index/README.md` explains the layout. In short:

1. **Pick themes** from the tables in `../zzDevRules/index/README.md`. The kind of work picks the craft themes
   (tests, performance, data pipelines, state and protocols, tooling, observability, UI), usually none to three. The
   moments the task will hit pick the conduct themes (a decision for the owner, touching accepted work, a
   diagnosis, delegating, showing a result, reporting status), usually two to four and never fewer than two: every
   task ends in verifying and reporting, so verification or claims is almost always one. "It is slow" means performance
   and diagnosis; "bring it over from X" means reuse and preserving work; "is it done?" means verification and
   claims.
2. **Read each chosen theme file** (`../zzDevRules/index/<theme>.md`) in full. Each entry is one lesson: its rule,
   its When condition and its triggers. Match the triggers against the task.
3. **For a direct question**, also grep `../zzDevRules/lessons/` for its key words (every lesson file has
   `**Rule:**` and `**Triggers:**` lines).
4. **Choose 3 to 7 lessons** whose triggers match a situation this task puts the main agent in. Skip lessons whose
   When condition excludes this work. `../zzDevRules/RULES.md` is already loaded by the main agent: skip a lesson
   that is one of its lines unless this task is the textbook case for it. Fewer good ones beat many loose ones.
5. **Open and read every chosen lesson file** (`../zzDevRules/lessons/<theme>/<id>.md`) before reporting, and
   drop any whose rule, limits or When condition does not fit the task. Report only lessons you opened: an index
   entry is not enough to recommend one.

## Report

Keep it under about 300 words. In this order:

1. **Lessons for this task**: one line per lesson, `**<id>**: why it applies to this task`.
2. **Read these**: the lesson files, one per line, as paths from the repo root
   (`../zzDevRules/lessons/<theme>/<id>.md`). The main agent reads them itself, so it gets each rule exactly as
   written; do not retype or paraphrase rule text.
3. **Not covered**: any part of the task no lesson speaks to, in one line. Omit if none. This is not a list of
   themes you skipped: if a theme you did not read could matter, read it before reporting.

Nothing else: no preamble, no plan, no advice, no summary of the task.
```

`tools: Read, Grep, Glob` keeps it read-only. `model: sonnet` is a cost choice for a reading job; use `inherit` to run it
on your main model, or any model name your setup offers.

### The skill (optional)

A skill adds `/zzdevrules <task>` for you and gives your agent the lookup by name. With `context: fork` and
`agent: zzdevrules-reader` it runs inside the reader subagent, so add the subagent above first. Create
`.claude/skills/zzdevrules/SKILL.md`:

```md
---
name: zzdevrules
description: >-
  Look up the zzDevRules lessons that apply to a task, in the zzdevrules-reader subagent. Pass the task in the
  owner's words and what you are about to do as the argument. Use at the start of every task and again whenever
  the task moves into a new kind of work.
argument-hint: <the task in the owner's words, and what you are about to do>
context: fork
agent: zzdevrules-reader
background: false
---

Find the zzDevRules lessons for the task below and report them as your instructions say.

Task: $ARGUMENTS

If no task is given above, reply in one line that the lookup needs the task, and stop.
```

The skill's body becomes the reader's task, with your words in place of `$ARGUMENTS`. `background: false` makes your
agent wait for the report, which it needs before starting. Either way, the main agent then reads the lesson files the
report names, as the section in step 2 tells it to.

## Other agents and harnesses

Any agent that reads an instruction file (`AGENTS.md` and its equivalents) can use the library the same way:

- If it can run a read-only helper or sub-task, give that helper the subagent prompt above (everything after the
  `---` block) with the task appended, and have the main agent read the lesson files it returns.
- If it cannot, add the "How to look up lessons" steps from the prompt to your instruction file and have the main
  agent follow them itself before each task.

If your tool reads agent or skill definitions from a different folder, put the same files there.

## Check that it works

Ask your agent, in your repo: "Before you start: which zzDevRules lessons apply to fixing the flaky test in
`<some test>`?" It should name lesson files under `../zzDevRules/lessons/` (for that task, lessons such as
`never-weaken-a-check-to-make-it-pass` and `reproduce-the-reported-symptom-before-fixing`) and then read them. If it
answers from memory instead, check that `../zzDevRules` exists and that the reader's file is where your tool looks for
agents.
