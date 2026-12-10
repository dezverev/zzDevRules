// Build the readable library from src/.
//
//   node tools/build.mjs          # writes RULES.md, lessons/, index/, provenance/zzrules.md
//   node tools/build.mjs --check  # writes nothing; exits 1 if any generated file is out of date or a check fails
//
// Inputs:  src/themes.json, src/lessons.json, src/rules.json, src/coverage.json
// Never hand-edit the outputs: change src/ and rebuild.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');
const read = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const one = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();

const themes = read('src/themes.json').themes;
const lessons = read('src/lessons.json').lessons;
const rules = read('src/rules.json');
const coverage = fs.existsSync(path.join(ROOT, 'src/coverage.json')) ? read('src/coverage.json').lessons : [];

const errors = [];
const themeById = new Map(themes.map((t) => [t.id, t]));
const byId = new Map();
for (const l of lessons) {
  if (byId.has(l.id)) errors.push(`duplicate lesson id ${l.id}`);
  byId.set(l.id, l);
  if (!themeById.has(l.theme)) errors.push(`${l.id}: unknown theme ${l.theme}`);
  for (const f of ['rule', 'why', 'check']) if (!one(l[f])) errors.push(`${l.id}: empty ${f}`);
}
for (const l of lessons) for (const r of l.related || []) if (!byId.has(r)) errors.push(`${l.id}: related ${r} does not exist`);
for (const s of rules.sections) for (const r of s.rules) if (!byId.has(r.id)) errors.push(`RULES.md: ${r.id} does not exist`);

const STRENGTH = {
  'incident-backed': 'incident-backed',
  'owner-stated': 'owner-stated',
  advice: 'advice',
};
const lessonPath = (l) => `lessons/${l.theme}/${l.id}.md`;
const files = new Map(); // relative path -> content

// lessons/<theme>/<id>.md
for (const l of lessons) {
  const t = themeById.get(l.theme);
  const out = [`# ${l.id}`, '', `**Rule:** ${one(l.rule)}`, '', `**Why:** ${one(l.why)}`, '', `**Check:** ${one(l.check)}`, ''];
  if (one(l.limits)) out.push(`**Limits:** ${one(l.limits)}`, '');
  if (one(l.when)) out.push(`**When:** ${one(l.when)}`, '');
  out.push(`**Triggers:** ${l.triggers.map(one).join('; ')}`, '');
  const rel = (l.related || []).map((r) => byId.get(r)).filter(Boolean);
  if (rel.length) out.push(`**Related:** ${rel.map((r) => `[${r.id}](../${r.theme}/${r.id}.md)`).join(', ')}`, '');
  out.push(`**Theme:** [${t.title}](../../index/${t.id}.md) · **Kind:** ${t.kind} · **Strength:** ${STRENGTH[l.strength] || l.strength}`, '');
  if (l.examples?.length) {
    out.push('## What happened', '');
    for (const e of l.examples) out.push(`- ${one(e)}`);
    out.push('');
  }
  files.set(lessonPath(l), out.join('\n'));
}

// index/<theme>.md
const inTheme = (t) => lessons.filter((l) => l.theme === t.id).sort((a, b) => a.id.localeCompare(b.id));
for (const t of themes) {
  const ls = inTheme(t);
  const out = [`# ${t.title}`, '', `${t.kind} · ${ls.length} lessons · [all themes](README.md)`, '', t.covers, ''];
  for (const l of ls) {
    const when = one(l.when) ? ` _When: ${one(l.when)}_` : '';
    out.push(`- [**${l.id}**](../${lessonPath(l)}) — ${one(l.rule)}${when}`);
    out.push(`  - triggers: ${l.triggers.map(one).join('; ')}`);
  }
  out.push('');
  files.set(`index/${t.id}.md`, out.join('\n'));
}

// index/README.md
{
  const row = (t) => `| [${t.title}](${t.id}.md) | ${t.covers} | ${inTheme(t).length} |`;
  const out = [
    '# Finding the lessons for a task',
    '',
    '`RULES.md` at the root is the short set to load every session. This index covers every lesson. Everything is plain',
    'markdown with relative links, so it reads the same from wherever the repo is cloned.',
    '',
    '## How to look something up',
    '',
    '1. **Pick themes.** The kind of work picks the craft themes (tests, performance, data pipelines, state and protocols,',
    '   tooling, UI); the moments the task will hit pick the conduct themes (a decision for the owner, touching accepted',
    '   work, a diagnosis, delegating, showing a result, reporting status). "It is slow" means performance and diagnosis;',
    '   "bring it over from X" means reuse and preserving behaviour; "is it done?" means verification and claims.',
    '2. **Scan the theme file.** One entry per lesson: its rule, its When condition, and its triggers (the moments in a',
    '   task where it matters). Match the triggers against the task.',
    '3. **Open the lesson file** for the full rule, why it exists, how to check it, its limits and what happened.',
    '',
    'Searching works too: every lesson file has `**Rule:**`, `**Triggers:**` and `**Theme:**` lines, so a grep of',
    '`lessons/` for a word finds the lessons that mention it.',
    '',
    '## Conduct themes',
    '',
    'How to work: grounding, scope, decisions, verification, reporting.',
    '',
    '| Theme | Covers | Lessons |',
    '| --- | --- | --- |',
    ...themes.filter((t) => t.kind === 'conduct').map(row),
    '',
    '## Craft themes',
    '',
    'Technique for particular kinds of work.',
    '',
    '| Theme | Covers | Lessons |',
    '| --- | --- | --- |',
    ...themes.filter((t) => t.kind === 'craft').map(row),
    '',
  ];
  files.set('index/README.md', out.join('\n'));
}

// RULES.md
{
  const n = rules.sections.reduce((a, s) => a + s.rules.length, 0);
  const out = ['# RULES', '', ...rules.intro.map((p) => p.replace('{count}', n)), ''];
  for (const s of rules.sections) {
    out.push(`## ${s.title}`, '');
    for (const r of s.rules) {
      const l = byId.get(r.id);
      if (l) out.push(`- ${one(r.text)} [${l.id}](${lessonPath(l)})`);
    }
    out.push('');
  }
  files.set('RULES.md', out.join('\n'));
}

// provenance/zzrules.md
if (coverage.length) {
  const tally = {};
  for (const c of coverage) tally[c.action] = (tally[c.action] || 0) + 1;
  const out = [
    '# Where the lessons came from',
    '',
    'zzDevRules was adapted from zzRules, a library of lessons learned from mistakes AI agents made while building games,',
    'a game engine and 3D assets. Each zzRules lesson was adapted into a lesson here, merged into one that teaches the',
    'same thing, or dropped because it only makes sense in its domain. Generated from `src/coverage.json`.',
    '',
    `zzRules lessons: ${coverage.length} — adapted ${tally.adapted || 0}, merged into another lesson ${tally['merged-elsewhere'] || 0}, dropped ${tally.dropped || 0}.`,
    '',
    '## By zzDevRules lesson',
    '',
    '| Lesson | Adapted from (zzRules ids) |',
    '| --- | --- |',
  ];
  for (const l of [...lessons].sort((a, b) => a.id.localeCompare(b.id))) {
    out.push(`| [${l.id}](../${lessonPath(l)}) | ${(l.sources || []).join(', ')} |`);
  }
  out.push('', '## Dropped zzRules lessons', '', '| zzRules theme | zzRules lesson | Why it was dropped |', '| --- | --- | --- |');
  for (const c of coverage.filter((c) => c.action === 'dropped').sort((a, b) =>
    a.zzrules_theme.localeCompare(b.zzrules_theme) || a.from.localeCompare(b.from))) {
    out.push(`| ${c.zzrules_theme} | ${c.from} | ${one(c.reason).replace(/\|/g, '\\|')} |`);
  }
  out.push('');
  files.set('provenance/zzrules.md', out.join('\n'));
}

// Checks on what readers see: no studio details in rules, lessons or index.
const FORBIDDEN = [/\bzz[A-Za-z0-9]/i, /retard/i, /\bmechcrafter\b/i, /\b[A-Z]:\\/, /\b20\d\d-\d\d-\d\d\b/];
for (const [rel, content] of files) {
  if (rel.startsWith('provenance/')) continue;
  for (const re of FORBIDDEN) if (re.test(content)) errors.push(`${rel}: contains ${re}`);
}
// Language-agnostic: a language, toolchain or shell may appear in a lesson's rule, When or triggers only inside
// parentheses, as an example; never in its id. Why, Check, Limits and the incidents may name the real tool.
const TOOLCHAIN = /\b(cargo|crates?|rust|rustc|rustfmt|clippy|serde|include_str|include_bytes|python3?|cpython|pycache|pythonoptimize|pip|npm|yarn|pnpm|gradle|maven|msbuild|dotnet|powershell|bash|zsh|set-content|wgsl|wgpu|blender|unity|pillow|playwright)\b/i;
const outsideParens = (s) => { let t = String(s ?? ''), prev; do { prev = t; t = t.replace(/\([^()]*\)/g, ''); } while (t !== prev); return t; };
for (const l of lessons) {
  if (TOOLCHAIN.test(l.id.replace(/-/g, ' '))) errors.push(`${l.id}: id names a language or tool`);
  for (const [f, v] of [['rule', l.rule], ['when', l.when], ...l.triggers.map((t) => ['trigger', t])]) {
    const m = outsideParens(v).match(TOOLCHAIN);
    if (m) errors.push(`${l.id}: ${f} names '${m[0]}' outside parentheses: ${one(v)}`);
  }
}

// Every relative link in generated files resolves.
for (const [rel, content] of files) {
  for (const m of content.matchAll(/\]\(([^)#\s]+)\)/g)) {
    if (/^[a-z]+:/.test(m[1])) continue;
    const target = path.posix.normalize(path.posix.join(path.posix.dirname(rel), m[1]));
    if (!files.has(target) && !fs.existsSync(path.join(ROOT, target))) errors.push(`${rel}: broken link ${m[1]}`);
  }
}

if (errors.length) {
  for (const e of errors) console.log(`ERROR: ${e}`);
  process.exit(1);
}

const GENERATED_DIRS = ['lessons', 'index', 'provenance'];
const existing = new Set();
for (const d of GENERATED_DIRS) {
  const walk = (p) => { if (!fs.existsSync(p)) return; for (const e of fs.readdirSync(p, { withFileTypes: true })) {
    const full = path.join(p, e.name); if (e.isDirectory()) walk(full); else existing.add(path.relative(ROOT, full).split(path.sep).join('/'));
  } };
  walk(path.join(ROOT, d));
}
existing.add('RULES.md');

if (CHECK) {
  const stale = [];
  for (const [rel, content] of files) {
    const p = path.join(ROOT, rel);
    if (!fs.existsSync(p) || fs.readFileSync(p, 'utf8') !== content) stale.push(rel);
  }
  for (const rel of existing) if (!files.has(rel) && rel !== 'RULES.md') stale.push(`${rel} (should not exist)`);
  if (stale.length) { for (const s of stale) console.log(`STALE: ${s}`); process.exit(1); }
  console.log(`up to date: ${files.size} files, ${lessons.length} lessons`);
} else {
  for (const rel of existing) if (!files.has(rel)) fs.rmSync(path.join(ROOT, rel));
  for (const [rel, content] of files) {
    fs.mkdirSync(path.dirname(path.join(ROOT, rel)), { recursive: true });
    fs.writeFileSync(path.join(ROOT, rel), content);
  }
  console.log(`wrote ${files.size} files: ${lessons.length} lessons in ${themes.length} themes, RULES.md with ` +
    `${rules.sections.reduce((a, s) => a + s.rules.length, 0)} rules`);
}
