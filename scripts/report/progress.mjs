// data/progress.json: one small machine-readable state of the project, from the audits already on disk (registry, depth).
// Coverage (structural) and depth (substantive) are separate counts; neither says that a learner reaches a level.
// Usage: node scripts/report/progress.mjs   (scripts/dev/refresh.mjs runs it last)
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
const root = new URL('../../', import.meta.url), json = p => JSON.parse(readFileSync(new URL(p, root), 'utf8'));
const reg = json('data/registry.json'), depth = json('data/depth.json');
const deepRows = Array.isArray(depth.languages) ? depth.languages : Object.values(depth.languages);
const gaps = l => Object.entries(l.matrix?.cells || {}).flatMap(([L, c]) => Object.entries(c).filter(([, x]) => !x.ok).map(([s, x]) => `${L} ${s}: ${[!x.i && 'instruction', !x.p && 'practice', !x.a && 'assessment'].filter(Boolean).join(', ')}`));
const bytes = d => { const u = new URL(d, root); return existsSync(u) ? readdirSync(u, { withFileTypes: true }).reduce((s, e) => s + (e.isDirectory() ? bytes(`${d}${e.name}/`) : statSync(new URL(e.name, u)).size), 0) : 0; };
const open = reg.languages.filter(l => l.matrix?.cells && !l.matrix.complete).map(l => ({ id: l.id, gaps: gaps(l) })).sort((a, b) => a.gaps.length - b.gaps.length || a.id.localeCompare(b.id));
const deep = deepRows.filter(l => l.deep).map(l => l.id), complete = reg.languages.filter(l => l.matrix?.complete).map(l => l.id);
const byGap = {}; for (const l of open) for (const g of l.gaps) { const k = g.replace(/:.*/, ''); byGap[k] = (byGap[k] || 0) + 1; }
const out = {
  generated: new Date().toISOString().slice(0, 10),
  basedOnCommit: execFileSync('git', ['rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim(),
  version: readFileSync(new URL('sw.js', root), 'utf8').match(/lf-v[\d.]+/)?.[0] || null,
  counts: { catalogue: reg.summary.languages, withCourse: reg.summary.target200.withCourse, writtenToC1: reg.summary.target200.writtenToC1, structurallyComplete: complete.length, deep: deep.length, nativeReviewed: reg.summary.byStatus['linguistically reviewed'], learnerValidated: reg.summary.byStatus['educationally validated'] },
  structurallyComplete: complete, deep,
  writingModels: Object.fromEntries(['writing', 'fullModels'].map(k => [k === 'writing' ? 'all' : 'fullLength', deepRows.filter(l => l.levels).reduce((n, l) => n + Object.values(l.levels).reduce((m, x) => m + (x[k] || 0), 0), 0)])),
  depthGaps: Object.fromEntries(deepRows.filter(l => !l.deep).map(l => [l.id, Object.fromEntries(Object.entries(l.levels || {}).filter(([, x]) => x.thin?.length).map(([L, x]) => [L, x.thin]))])),
  nearest: open.slice(0, 60), commonestGaps: Object.fromEntries(Object.entries(byGap).sort((a, b) => b[1] - a[1]).slice(0, 15)),
  storageMB: { appData: Math.round(bytes('data/') / 1e6), recordings: Math.round(bytes('data/audio/') / 1e6), ceiling: 200000 },
  blockers: 'docs/BLOCKERS.md', tests: 'scripts/dev/ship.mjs commits only when the full suite passes',
};
writeFileSync(new URL('data/progress.json', root), JSON.stringify(out, null, 1) + '\n');
console.log(`progress: ${complete.length} structurally complete, ${deep.length} deep, ${out.storageMB.appData} MB`);
