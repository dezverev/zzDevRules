// Validate one adaptation group's output against tools/ADAPT.md.
// Usage: node tools/validate-group.mjs <group-letter> <group.json> [path/to/zzRules]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const [group, file, zzArg] = process.argv.slice(2);
if (!group || !file) {
  console.error('usage: node tools/validate-group.mjs <group-letter> <group.json> [zzRules dir]');
  process.exit(2);
}
const zz = zzArg || path.resolve(here, '../../zzRules');

const GROUPS = {
  A: ['claims-and-status', 'showing-work'],
  B: ['verification', 'automation-testing'],
  C: ['diagnosis', 'performance'],
  D: ['owner-decisions', 'product-direction', 'iteration-and-rejection'],
  E: ['scope', 'delivery', 'grounding'],
  F: ['preserving-work', 'repo-and-machine', 'tooling-builds-repo'],
  G: ['engine', 'delegation', 'critic-and-review'],
  H: ['simulation-netcode', 'asset-pipeline', 'ai-bots-telemetry', 'ui-input-vr-audio'],
  I: ['wgpu-engine', 'physics-collision', 'rendering-lookdev', 'characters-rigging-animation',
      'hands-and-grips', 'hard-surface-environment', 'modelling-process', 'blender-scripting'],
};
const THEMES = ['grounding', 'scope', 'decisions', 'diagnosis', 'verification', 'claims-and-status', 'delivery',
  'preserving-work', 'iteration', 'review', 'delegation', 'reuse-and-dependencies', 'git-and-machine',
  'tooling', 'testing', 'performance', 'data-pipelines', 'state-and-protocols', 'observability', 'ui-and-ux'];
const STRENGTHS = ['incident-backed', 'owner-stated', 'advice'];
const ACTIONS = ['adapted', 'merged-elsewhere', 'dropped'];

const errors = [];
const warn = [];
const err = (m) => errors.push(m);

if (!GROUPS[group]) { console.error(`unknown group ${group}`); process.exit(2); }
const src = JSON.parse(fs.readFileSync(path.join(zz, 'lessons/lessons.json'), 'utf8')).lessons;
const byId = new Map(src.map((l) => [l.id, l]));
const mine = src.filter((l) => GROUPS[group].includes(l.theme));
const mineIds = new Set(mine.map((l) => l.id));

let out;
try { out = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { console.error(`does not parse: ${e.message}`); process.exit(1); }
const lessons = out.lessons || [];
const disp = out.dispositions || [];
const newIds = new Set();

// Studio details that must not leak into general lessons.
const FORBIDDEN = [/\bzz[A-Za-z0-9]/i, /retard/i, /\]\(/, /\.\.\/\.\.\//, /\bmechcrafter\b/i, /\bF:\\/i, /\bC:\\zzs/i,
  /\bsession [0-9a-f]{6,}/i, /\b20\d\d-\d\d-\d\d\b/];

for (const l of lessons) {
  const where = `lesson ${l.id || '(no id)'}`;
  if (!l.id || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(l.id)) err(`${where}: id must be kebab-case`);
  else if (l.id.length > 60) err(`${where}: id longer than 60 characters`);
  if (newIds.has(l.id)) err(`${where}: duplicate id`);
  newIds.add(l.id);
  if (!THEMES.includes(l.theme)) err(`${where}: theme '${l.theme}' is not a zzDevRules theme`);
  for (const f of ['rule', 'why', 'check']) if (!l[f] || typeof l[f] !== 'string') err(`${where}: missing ${f}`);
  for (const f of ['limits', 'when']) if (!(f in l)) err(`${where}: field ${f} must be present (null if none)`);
  if (!Array.isArray(l.triggers) || l.triggers.length < 3 || l.triggers.length > 8) err(`${where}: needs 3-8 triggers`);
  if (!Array.isArray(l.examples) || l.examples.length > 3) err(`${where}: examples must be an array of at most 3`);
  if (!STRENGTHS.includes(l.strength)) err(`${where}: strength '${l.strength}'`);
  if (!Array.isArray(l.adapted_from) || !l.adapted_from.length) err(`${where}: adapted_from is empty`);
  for (const a of l.adapted_from || []) {
    if (!byId.has(a)) err(`${where}: adapted_from '${a}' is not a zzRules lesson`);
    else if (!mineIds.has(a)) warn.push(`${where}: adapted_from '${a}' belongs to another group`);
  }
  if (!Array.isArray(l.overlaps)) err(`${where}: overlaps must be an array`);
  for (const o of l.overlaps || []) if (!byId.has(o)) err(`${where}: overlaps '${o}' is not a zzRules lesson`);
  const words = (l.rule || '').split(/\s+/).length;
  if (words > 60) warn.push(`${where}: rule is ${words} words`);
  const text = [l.rule, l.why, l.check, l.limits, l.when, ...(l.triggers || []), ...(l.examples || [])].filter(Boolean).join('\n');
  for (const re of FORBIDDEN) if (re.test(text)) err(`${where}: contains studio detail matching ${re}`);
  if (l.strength === 'advice' && (l.examples || []).length) warn.push(`${where}: advice lesson has examples; check they are real incidents`);
}

const seen = new Map();
for (const d of disp) {
  const where = `disposition ${d.from}`;
  if (!mineIds.has(d.from)) { err(`${where}: not a lesson in group ${group}'s themes`); continue; }
  seen.set(d.from, (seen.get(d.from) || 0) + 1);
  if (!ACTIONS.includes(d.action)) err(`${where}: action '${d.action}'`);
  if (d.action === 'adapted') {
    if (!newIds.has(d.into)) err(`${where}: into '${d.into}' is not a lesson in this file`);
    else if (!lessons.find((l) => l.id === d.into).adapted_from.includes(d.from)) err(`${where}: '${d.into}' does not list it in adapted_from`);
  }
  if (d.action === 'merged-elsewhere') {
    const t = byId.get(d.into_zzrules);
    if (!t) err(`${where}: into_zzrules '${d.into_zzrules}' is not a zzRules lesson`);
    else {
      if (mineIds.has(d.into_zzrules)) err(`${where}: into_zzrules is in this group; adapt both into one lesson instead`);
      if (t.scope !== 'universal' || t.kind !== 'conduct') err(`${where}: into_zzrules '${d.into_zzrules}' is not a universal conduct lesson`);
    }
    const src0 = byId.get(d.from);
    if (src0.scope === 'universal' && src0.kind === 'conduct') err(`${where}: universal conduct lessons are adapted, not merged elsewhere`);
    if (d.example) for (const re of FORBIDDEN) if (re.test(d.example)) err(`${where}: example contains studio detail matching ${re}`);
  }
  if (d.action === 'dropped' && !d.reason) err(`${where}: dropped without a reason`);
}
for (const id of mineIds) {
  const n = seen.get(id) || 0;
  if (n !== 1) err(`source lesson ${id}: ${n} dispositions (need exactly 1)`);
}
for (const l of lessons) for (const a of l.adapted_from || []) {
  if (mineIds.has(a)) {
    const d = disp.find((x) => x.from === a);
    if (d && d.action !== 'adapted') err(`lesson ${l.id}: adapted_from '${a}' but its disposition is ${d.action}`);
    if (d && d.action === 'adapted' && d.into !== l.id) warn.push(`lesson ${l.id}: '${a}' also feeds '${d.into}'`);
  }
}

const counts = {};
for (const d of disp) counts[d.action] = (counts[d.action] || 0) + 1;
console.log(`group ${group}: ${mine.length} source lessons, ${lessons.length} new lessons, dispositions ${JSON.stringify(counts)}`);
for (const w of warn) console.log(`warn: ${w}`);
for (const e of errors) console.log(`ERROR: ${e}`);
process.exit(errors.length ? 1 : 0);
