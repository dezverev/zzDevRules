// One-time import: merge the adaptation groups' output (tools/ADAPT.md) into src/lessons.json and src/coverage.json.
// Usage: node tools/import-groups.mjs <dir with A.json … I.json> [path/to/zzRules]
//
// Resolves 'merged-elsewhere' dispositions to the zzDevRules lesson their target became, adds their sources and
// examples there, and derives each lesson's related list from the zzRules related links of its sources.
// After the import, src/ is the source of truth: edit it and run tools/build.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [dir, zzArg] = process.argv.slice(2);
if (!dir) { console.error('usage: node tools/import-groups.mjs <groups dir> [zzRules dir]'); process.exit(2); }
const zz = zzArg || path.resolve(ROOT, '../zzRules');
const src = JSON.parse(fs.readFileSync(path.join(zz, 'lessons/lessons.json'), 'utf8')).lessons;
const zzById = new Map(src.map((l) => [l.id, l]));
const themes = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/themes.json'), 'utf8')).themes;
const themeOrder = new Map(themes.map((t, i) => [t.id, i]));

const problems = [];
const lessons = new Map();
const disp = new Map();
for (const f of fs.readdirSync(dir).filter((f) => /^[A-I]\.json$/.test(f)).sort()) {
  const g = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  for (const l of g.lessons) {
    if (lessons.has(l.id)) problems.push(`lesson id ${l.id} written by groups ${lessons.get(l.id).group} and ${g.group}`);
    lessons.set(l.id, { ...l, group: g.group, sources: [...l.adapted_from], merged_examples: [] });
  }
  for (const d of g.dispositions) {
    if (disp.has(d.from)) problems.push(`two dispositions for ${d.from}`);
    disp.set(d.from, { ...d, group: g.group });
  }
}
for (const l of src) if (!disp.has(l.id)) problems.push(`no disposition for zzRules lesson ${l.id}`);

// Which zzDevRules lesson a zzRules lesson ended up in, if any.
function resolve(id, seen = new Set()) {
  const d = disp.get(id);
  if (!d || seen.has(id)) return null;
  seen.add(id);
  if (d.action === 'adapted') return lessons.has(d.into) ? d.into : null;
  if (d.action === 'merged-elsewhere') return resolve(d.into_zzrules, seen);
  return null;
}

for (const d of disp.values()) {
  if (d.action !== 'merged-elsewhere') continue;
  const target = resolve(d.from);
  if (!target) { problems.push(`${d.from} merged into ${d.into_zzrules}, which was not adapted`); continue; }
  const t = lessons.get(target);
  if (!t.sources.includes(d.from)) t.sources.push(d.from);
  if (d.example) t.merged_examples.push(d.example);
}

for (const l of lessons.values()) {
  const rel = [];
  const add = (id) => { const r = resolve(id); if (r && r !== l.id && !rel.includes(r)) rel.push(r); };
  for (const o of l.overlaps || []) add(o);
  for (const s of l.sources) for (const r of zzById.get(s)?.related || []) add(r.id);
  l.related = rel.slice(0, 8);
  const ex = [...l.examples];
  for (const m of l.merged_examples) if (ex.length < 3 && !ex.includes(m)) ex.push(m);
  l.examples = ex;
}

const ordered = [...lessons.values()].sort((a, b) =>
  (themeOrder.get(a.theme) - themeOrder.get(b.theme)) || a.id.localeCompare(b.id));
const out = ordered.map((l) => ({
  id: l.id, theme: l.theme, rule: l.rule, why: l.why, check: l.check, limits: l.limits ?? null, when: l.when ?? null,
  triggers: l.triggers, examples: l.examples, strength: l.strength, related: l.related, sources: l.sources,
}));
fs.writeFileSync(path.join(ROOT, 'src/lessons.json'), JSON.stringify({
  note: 'Source of truth for lessons/ and index/. Edit here, then run: node tools/build.mjs',
  lessons: out,
}, null, 2) + '\n');

const coverage = src.map((l) => {
  const d = disp.get(l.id) || {};
  return {
    from: l.id, zzrules_theme: l.theme, zzrules_scope: l.scope, action: d.action || null,
    into: resolve(l.id), reason: d.action === 'dropped' ? d.reason : null,
  };
});
fs.writeFileSync(path.join(ROOT, 'src/coverage.json'), JSON.stringify({
  note: 'Where each zzRules lesson went: adapted or merged into a zzDevRules lesson (into), or dropped (reason).',
  lessons: coverage,
}, null, 2) + '\n');

const tally = {};
for (const c of coverage) tally[c.action] = (tally[c.action] || 0) + 1;
console.log(`${out.length} lessons; zzRules dispositions ${JSON.stringify(tally)}`);
for (const p of problems) console.log(`PROBLEM: ${p}`);
process.exit(problems.length ? 1 : 0);
