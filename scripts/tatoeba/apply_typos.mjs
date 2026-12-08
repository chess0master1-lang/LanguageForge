// Corrects reviewed typing errors in example sentences wherever the sentence stands (packs, alternatives, course files).
//   node scripts/tatoeba/apply_typos.mjs <id> <fix.tsv> [--write]     lines: sentence id, wrong word, right word (or: id, DROP, reported only)
// Sentence ids stay, so saved progress keeps its place. The reviewed lists are kept in scripts/tatoeba/typos/ for rebuilds.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
const [id, list, flag] = process.argv.slice(2), root = new URL('../../', import.meta.url), P = await import(new URL('js/data/packs.js', root)); P.setPackFetcher(async p => JSON.parse(readFileSync(new URL(p, root), 'utf8')));
const by = new Map((await P.ensureCourse(id)).vocab.map(v => [v.id, v])), fixes = new Map(), drops = [];
for (const l of readFileSync(list, 'utf8').split(/\r?\n/).filter(Boolean)) { const [s, a, b] = l.split('\t'); if (a === 'DROP') { drops.push(s); continue; } const v = by.get(s), t = fixes.get(s)?.[1] ?? v?.t; if (!v || !b) { console.log('unknown', l); continue; } const n = /^[\p{L}\p{M}]+$/u.test(a) ? t.replace(/[\p{L}\p{M}]+/gu, w => w === a ? b : w) : t.replace(a, () => b); if (n === t) console.log('not in the sentence', l); else fixes.set(s, [v.t, n]); }
const files = new Map(); let done = 0;
for (const [s, [a, b]] of fixes) {
  const q = JSON.stringify(a).slice(1, -1); let hit = [];
  try { hit = execFileSync('git', ['-c', 'core.quotepath=off', 'grep', '-lF', '--untracked', '-e', q, '--', 'data', 'js/data/courses'], { cwd: root, encoding: 'utf8', maxBuffer: 1e8 }).split('\n').filter(Boolean); } catch {}
  if (!hit.length) { console.log('not found in the files', s, a); continue; }
  done++; for (const f of hit) files.set(f, (files.get(f) ?? readFileSync(new URL(f, root), 'utf8')).replaceAll(q, () => JSON.stringify(b).slice(1, -1)));
}
console.log(id, 'sentences corrected', done, 'of', fixes.size, 'files', [...files.keys()].join(' '), 'to drop', drops.length);
if (flag === '--write') { for (const [f, t] of files) writeFileSync(new URL(f, root), t); mkdirSync(new URL('scripts/tatoeba/typos/', root), { recursive: true }); writeFileSync(new URL(`scripts/tatoeba/typos/${id}.tsv`, root), readFileSync(list)); }
