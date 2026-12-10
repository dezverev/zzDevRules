# Adapting zzRules lessons into zzDevRules

zzDevRules is built from the lessons in zzRules (a sibling clone, `../zzRules`), the studio's library of rules
learned from real mistakes AI agents made while building games, a game engine and 3D assets. zzRules is written for
that studio. zzDevRules says the same things for anyone doing software work: an AI coding agent, the people
directing one, or a developer. This file is the brief an adaptation pass works from.

## The source

- `../zzRules/index/<theme>.md` lists each lesson in a theme: rule, When condition, triggers.
- `../zzRules/lessons/<theme>/<id>.md` is one lesson: Rule, Why, Check, Not this, Triggers, Related, Scope
  (`universal`, `game-dev-general`, `engine`, `repo-specific`), Strength, and **What happened** (the incidents, with
  quotes). Lessons marked RETIRED are history only.
- `../zzRules/lessons/lessons.json` has the same data as JSON (`lessons[]`, fields `id`, `theme`, `rule`, `why`,
  `check`, `not_this`, `applies_when`, `triggers`, `scope`, `strength`, `incidents[]`, `related[]`).

## What to produce for each source lesson

Every zzRules lesson in the themes you are given gets exactly one **disposition**:

- **adapted** — it is a source of a zzDevRules lesson you write (`into` names it). Several source lessons may feed
  one new lesson when they teach the same thing; each still gets its own disposition pointing at it.
- **merged-elsewhere** — its general principle is the same as a zzRules lesson in another group's themes that is
  scope `universal` in a conduct theme (see the group list at the end); `into_zzrules` names that lesson, and
  `example` may carry one anonymized incident from this lesson to add as an extra illustration there. Use this only
  toward universal conduct lessons. Never mark a universal conduct lesson merged-elsewhere: adapt it, and if you saw
  that it overlaps one in another group, list that id in the new lesson's `overlaps`.
- **dropped** — no general lesson worth keeping: the action only makes sense in its domain (shaders, GPU passes,
  rigging, physics solvers, Blender, VR comfort, audio synthesis, 3D modelling), it is about one studio repo or
  tool, or the general version would be a platitude ("test your code"). Give a one-line `reason`.

A lesson from a game or graphics theme is worth adapting when its principle holds in ordinary software work and stays
concrete there: "verify the exported file, not the preview" becomes a data-pipeline lesson; "one authoritative owner
per piece of state" holds for any system. If the honest general version is vague, drop it.

## How to write a zzDevRules lesson

Keep what makes zzRules lessons useful: imperative, specific, checkable, with the concrete lists of what counts and what
does not. Change only what ties them to games and this studio.

- **Owner.** Keep "the owner" for the person who asked for the work and decides what is accepted (the user directing
  an agent, a maintainer, a product owner). Do not switch to "the user": that reads as the software's end users.
- **General nouns.** The real app, window or game → the real product on the path people use (the running app, the
  deployed service, the CLI as installed, the page in a browser). Engine or sibling repos → shared libraries,
  frameworks and upstream dependencies. Crate → package or module. Frame time → latency, throughput or the relevant
  cost. Playable → usable ("NOT PLAYABLE YET" → "NOT WORKING YET"). Visual critic → reviewer. Renders, captures →
  output (screens, pages, generated files, responses), keeping "visual" where the lesson really is about something
  people look at. Git is the one tool named freely: the git lessons are about git itself.
- **Language-agnostic.** State the rule for any language, toolchain and shell. A specific tool (Cargo, rustfmt,
  Python, PowerShell, npm) appears in the rule, When or triggers only in parentheses as an example, ideally beside the
  general term ("the project's shared build directory (in Cargo, the one target directory)"), and never in the id.
  Why, Check, Limits and the incidents may name the real tool: that is what happened. A lesson that is only one
  tool's trap is rewritten around the principle it shows, or dropped if there is none. `tools/build.mjs --check`
  enforces the rule, When, triggers and id part.
- **Agent-specific lessons stay.** Compaction, subagents, handoffs and an agent driving the owner's machine are normal
  in development now; keep them, worded for any agent and harness.
- **No studio details.** No repo or project names (anything `zz…`, game or character names), people, session ids,
  dates, studio paths, links into zzRules, or internal tool names. Never use the word "retard".
- **Examples are real.** `examples` paraphrase what the source lesson's "What happened" says, anonymized, one to three
  sentences each, at most three per lesson. Keep the numbers that make the point ("646 passing tests", "18 minutes").
  Keep the game context when it is the true story ("in a game prototype, ..."). Never invent an incident; a lesson
  with no incident (strength `advice`, or only preventive quotes) gets no examples.
- **Strength** stays the source's: `incident-backed`, `owner-stated` (the owner set it as a rule) or `advice`. When
  sources differ, use the strongest.
- **Fields.**
  - `id`: kebab-case, at most 60 characters. Keep the zzRules id when it is still accurate; rename when it names a
    domain thing (`judge-assets-in-the-consuming-apps-own-captures` → `judge-output-where-it-is-consumed`).
  - `theme`: one of the themes below. A craft lesson may land in a conduct theme when that fits better.
  - `rule`: one imperative sentence, at most about 45 words.
  - `why`: one or two sentences, the real reason; may point at the example.
  - `check`: what someone can look at to see the rule was followed.
  - `limits`: what the rule does not ask (from "Not this"), or null.
  - `when`: the condition it applies under (from the When line), or null.
  - `triggers`: four to eight task situations it matters in, phrased as moments in work ("about to raise a timeout",
    "a test fails after your change").
  - `examples`, `strength`, `adapted_from` (zzRules ids), `overlaps` (zzRules ids, may be empty).

## Themes

Conduct:

| id | title |
| --- | --- |
| grounding | Grounding: read the code and the brief before acting |
| scope | Scope and initiative |
| decisions | Owner decisions and communication |
| diagnosis | Diagnosis and root cause |
| verification | Verification and evidence |
| claims-and-status | Claims and status reports |
| delivery | Delivery, handover and showing work |
| preserving-work | Preserving work |
| iteration | Iteration after rejection |
| review | Review and critique |
| delegation | Delegation and subagents |
| reuse-and-dependencies | Reuse, dependencies and boundaries |
| git-and-machine | Git, repo hygiene and the owner's machine |

Craft:

| id | title |
| --- | --- |
| tooling | Shells, scripts and builds |
| testing | Tests and automation |
| performance | Performance measurement and optimisation |
| data-pipelines | Data import, conversion and pipelines |
| state-and-protocols | State ownership, concurrency and protocols |
| observability | Logging, telemetry and observability |
| ui-and-ux | User interface and interaction |

## Output

One JSON file per group:

```json
{
  "group": "B",
  "lessons": [
    {
      "id": "verify-a-fix-under-the-original-reproduction",
      "theme": "verification",
      "rule": "...", "why": "...", "check": "...", "limits": null, "when": null,
      "triggers": ["..."],
      "examples": ["..."],
      "strength": "incident-backed",
      "adapted_from": ["verify-a-fix-under-the-original-reproduction"],
      "overlaps": []
    }
  ],
  "dispositions": [
    { "from": "verify-a-fix-under-the-original-reproduction", "action": "adapted", "into": "verify-a-fix-under-the-original-reproduction" },
    { "from": "verify-motion-in-motion", "action": "merged-elsewhere", "into_zzrules": "watch-long-enough-for-the-failure", "example": "..." },
    { "from": "wgsl-select-evaluates-both-branches", "action": "dropped", "reason": "WGSL shader semantics" }
  ]
}
```

It must parse (`node -e "JSON.parse(require('fs').readFileSync(process.argv[1],'utf8'))" <file>`), give every source
lesson in the group's themes exactly one disposition, and every `adapted` disposition's `into` must be a lesson in the
same file.

## Groups

| Group | zzRules themes |
| --- | --- |
| A | claims-and-status, showing-work |
| B | verification, automation-testing |
| C | diagnosis, performance |
| D | owner-decisions, product-direction, iteration-and-rejection |
| E | scope, delivery, grounding |
| F | preserving-work, repo-and-machine, tooling-builds-repo |
| G | engine, delegation, critic-and-review |
| H | simulation-netcode, asset-pipeline, ai-bots-telemetry, ui-input-vr-audio |
| I | wgpu-engine, physics-collision, rendering-lookdev, characters-rigging-animation, hands-and-grips, hard-surface-environment, modelling-process, blender-scripting |
