# zzDevRules

Rules for doing software work well, each one learned from a real mistake an AI agent made: claiming a fix that was
never run, weakening a test until it passed, building a sixth version of something that already existed five times,
deleting the work someone had saved. Each rule comes with why it exists, how to check you followed it, where it stops
applying, and what actually happened.

They are written for whoever does the work, whether that is an AI coding agent, a developer, or both. "The owner"
throughout is the person who asked for the work and decides what is accepted: the person directing an agent, a
maintainer, a product owner.

## Use it in your repo

Clone it next to the repo you work in:

```sh
git clone https://github.com/dezverev/zzDevRules.git ../zzDevRules
```

and point your agent instructions (`AGENTS.md`, `CLAUDE.md` or equivalent) at it, for example:

```md
Read ../zzDevRules/RULES.md at the start of every session and again after every context compaction.
Before each task, look up the lessons for it in ../zzDevRules/index/README.md and read the ones whose
triggers match the task; look again when the task moves into a new kind of work.
```

Everything is plain markdown with relative links, so a person, an agent or a read-only helper your repo sets up can
navigate it with nothing more than read and search. Rules that belong to your project stay in your own `AGENTS.md`.

## What is in it

- **[RULES.md](RULES.md)**: the short set to load every session, each rule linked to its full lesson.
- **[index/README.md](index/README.md)**: how to find the lessons for a task, and the theme map.
  `index/<theme>.md` lists every lesson in a theme with its rule, its When condition and its triggers.
- **`lessons/<theme>/<id>.md`**: one lesson per file.
- **[provenance/zzrules.md](provenance/zzrules.md)**: where each lesson came from.

A lesson file has these parts:

| Part | What it says |
| --- | --- |
| **Rule** | What to do, in one sentence. |
| **Why** | The reason, usually the failure it prevents. |
| **Check** | What you (or a reviewer) can look at to see the rule was followed. |
| **Limits** | What the rule does not ask, so it is not over-applied. |
| **When** | The condition it applies under, if it is not always. |
| **Triggers** | The moments in a task where it matters: match these against what you are about to do. |
| **Related** | Lessons that come before or after it, or cover a neighbouring case. |
| **Strength** | `incident-backed`: a specific incident produced it. `owner-stated`: the owner made it a standing rule after mistakes. `advice`: preventive guidance written alongside, with no single incident behind it. |
| **What happened** | The incidents, anonymized. |

## Where it comes from

zzDevRules is adapted from zzRules, a studio's library of lessons learned from mistakes AI agents made while building
games, a game engine and 3D assets. Most of those lessons were never really about games: reproducing a bug before
fixing it, counting a skipped test as a pass, asking before deleting someone's work. Each lesson here keeps the general
principle and the real incident behind it, without the game- and studio-specific detail. Lessons that only make sense
in their domain (shaders, rigging, physics solvers, 3D modelling) were left out.
[provenance/zzrules.md](provenance/zzrules.md) lists what every source lesson became.

## Maintaining it

`src/` is the source of truth; `RULES.md`, `lessons/`, `index/` and `provenance/` are generated from it.

- `src/lessons.json`: every lesson. `src/rules.json`: what goes in `RULES.md`. `src/themes.json`: the themes.
  `src/coverage.json`: what each zzRules lesson became.
- `node tools/build.mjs` (Node 18 or later) rebuilds `RULES.md`, `lessons/`, `index/` and `provenance/`;
  `node tools/build.mjs --check` writes nothing and fails if a generated file is out of date, a link is broken or a
  studio detail slipped into a lesson. Never hand-edit the generated files.
- `tools/ADAPT.md` is the brief the lessons were adapted from zzRules with; `tools/validate-group.mjs` and
  `tools/import-groups.mjs` are the steps that checked and merged that work, kept for when zzRules gains lessons.
