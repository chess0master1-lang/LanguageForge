// Durable, resumable task queue (owner directive, 5 December 2026) → data/tasks.json.
// Usage:
//   node scripts/dev/tasks.mjs                    derive tasks from data/registry.json (matrix gaps) and data/depth.json
//                                                 (depth shortfalls), keep the state of tasks that already exist, print
//                                                 the queue summary and the nearest languages
//   node scripts/dev/tasks.mjs set <task id|lang> <state> [worker] [next action...]
//   node scripts/dev/tasks.mjs list [state|lang]
// States: pending active interrupted awaiting-validation validation-failed blocked integrated completed.
// Ids are stable: <lang>:<level>:<skill>:<gap kind>, so re-deriving never duplicates a task. A task whose gap no longer
// appears in the audits is marked completed (with the date); a blocked task keeps its reason until the gap disappears.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const root = new URL('../../', import.meta.url);
const path = new URL('data/tasks.json', root);
const STATES = ['pending', 'active', 'interrupted', 'awaiting-validation', 'validation-failed', 'blocked', 'integrated', 'completed'];
const today = new Date().toISOString().slice(0, 10);
const load = () => existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : { updated: today, tasks: [] };
const save = q => { q.updated = today; writeFileSync(path, JSON.stringify(q, null, 0).replace(/},{/g, '},\n{')); };
const [cmd, ...rest] = process.argv.slice(2);

if (cmd === 'set') {
  const [key, state, worker, ...next] = rest;
  if (!STATES.includes(state)) { console.error(`state must be one of ${STATES.join(' ')}`); process.exit(1); }
  const q = load(); let n = 0;
  for (const t of q.tasks) if (t.id === key || (t.lang === key && !['completed', 'blocked'].includes(t.state))) {
    t.state = state; t.since = today; if (worker) t.worker = worker; if (next.length) t.next = next.join(' '); n++;
  }
  save(q); console.log(`${n} task(s) → ${state}`); process.exit(0);
}
if (cmd === 'list') {
  const q = load(); const f = rest[0];
  for (const t of q.tasks.filter(t => !f || t.state === f || t.lang === f)) console.log(`${t.id}  [${t.state}]  ${t.gap}${t.next ? `  → ${t.next}` : ''}`);
  process.exit(0);
}

// derive
const reg = JSON.parse(readFileSync(new URL('data/registry.json', root), 'utf8'));
const depth = existsSync(new URL('data/depth.json', root)) ? JSON.parse(readFileSync(new URL('data/depth.json', root), 'utf8')) : { languages: [] };
const deferred = existsSync(new URL('data/register-deferred.json', root)) ? JSON.parse(readFileSync(new URL('data/register-deferred.json', root), 'utf8')) : {};
const SOURCE = {   // the resource or factory step that resolves each kind of gap
  listening: 'recorded audio: Common Voice (owner download) / OpenSLR / FLEURS; reserved exam sixth needs ≥24 clips per band',
  reading: 'graded texts: factory depth block (text) or corpus sentences ≥100 per band',
  writing: 'factory depth block: writing tasks with model answers (brief.mjs)',
  speaking: 'factory depth block: dialogues / role-play scenarios',
  grammar: 'factory depth block: grammar topics with drills',
  vocabulary: 'core-word list (data/vocab) or factory words; reserved sentences for the exam',
  pronunciation: 'build_prosody.mjs (Wiktionary IPA, WALS, recordings) or sounds unit',
  culture: 'culture_brief.mjs → culture_attest.mjs (Wikivoyage, quote-anchored)',
  register: 'culture/register units or depth-block register situations',
  script: 'SCRIPTS letters (js/data/scripts.js) or an A0 writing-system unit',
  units: 'factory depth block', texts: 'factory depth block (text)', dialogues: 'factory depth block (dialogue)',
  words: 'factory depth block (12–16 words per unit from B1)', recordings: 'recorded audio sources',
  exam: 'reserved material for the missing exam section',
};
const derived = new Map();
const add = (lang, level, skill, kind, gap, nearness) => {
  const id = `${lang}:${level}:${skill}:${kind}`;
  derived.set(id, { id, lang, level, skill, kind, gap, sources: SOURCE[skill] || SOURCE[kind] || '', nearness });
};
for (const l of reg.languages) {
  if (!l.matrix || l.matrix.complete) continue;
  const n = l.matrix.missing.length;
  if (n > 12) continue;   // the queue holds the nearest languages; the rest stay in docs/REGISTRY.md
  for (const m of l.matrix.missing) {
    const [, level, skill, ipa] = m.match(/^(\S+) (\S+) \((\w+)\)/) || [];
    if (level) add(l.id, level, skill, 'matrix', `matrix cell ${level} ${skill} missing ${ipa.split('').map(x => ({ i: 'instruction', p: 'practice', a: 'assessment' })[x]).join(', ')}`, n);
  }
}
for (const r of depth.languages || []) {
  if (r.error) continue;
  const l = reg.languages.find(x => x.id === r.id); const n = l?.matrix?.missing?.length ?? 99;
  if (n > 12) continue;
  for (const [L, d] of Object.entries(r.levels)) for (const t of d.thin) {
    const kind = t.replace(/ [\d—a-z]+\/\d+.*$| \(.*$/, '').replace(/^no /, '').replace(/ /g, '-');
    const skill = /writing/.test(t) ? 'writing' : /culture/.test(t) ? 'culture' : /register/.test(t) ? 'register' : /grammar/.test(t) ? 'grammar' : /words/.test(t) ? 'vocabulary' : /texts/.test(t) ? 'reading' : /dialogues/.test(t) ? 'speaking' : /recordings/.test(t) ? 'listening' : /pronunciation/.test(t) ? 'pronunciation' : /exam/.test(t) ? 'exam' : 'units';
    add(r.id, L, skill, `depth-${kind}`, `depth: ${t}`, n);
  }
}
const q = load();
const byId = new Map(q.tasks.map(t => [t.id, t]));
for (const [id, d] of derived) {
  const old = byId.get(id);
  if (old) Object.assign(old, { gap: d.gap, sources: d.sources, nearness: d.nearness, ...(old.state === 'completed' ? { state: 'pending', since: today } : {}) });
  else {
    const reason = d.skill === 'register' && deferred[d.lang] && (typeof deferred[d.lang] === 'string' || (deferred[d.lang].levels || []).includes(d.level)) ? (deferred[d.lang].reason || deferred[d.lang]) : null;
    byId.set(id, { ...d, state: reason ? 'blocked' : 'pending', since: today, worker: null, next: reason ? `deferred: ${String(reason).slice(0, 140)}` : `author/fix via: ${d.sources}` });
  }
}
for (const t of byId.values()) if (!derived.has(t.id) && t.state !== 'completed') { t.state = 'completed'; t.since = today; t.next = null; }
q.tasks = [...byId.values()].sort((a, b) => a.nearness - b.nearness || a.lang.localeCompare(b.lang) || a.id.localeCompare(b.id));
save(q);
const open = q.tasks.filter(t => t.state !== 'completed');
const count = s => q.tasks.filter(t => t.state === s).length;
console.log(`${q.tasks.length} tasks: ${STATES.map(s => `${s} ${count(s)}`).join(', ')}`);
const langs = [...new Set(open.filter(t => t.kind === 'matrix').map(t => t.lang))].slice(0, 15);
console.log(`nearest by matrix gaps: ${langs.map(id => `${id}(${open.filter(t => t.lang === id && t.kind === 'matrix').length})`).join(' ')}`);
