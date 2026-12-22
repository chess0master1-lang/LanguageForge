import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { COURSES } from '../js/data/courses/index.js';
import { CATALOG, TIERS, searchCatalog } from '../js/data/catalog.js';
import { PAIRS } from '../js/data/comparisons.js';
import { METHODS, REFS } from '../js/data/science.js';
import { tl, esc, html } from '../js/lib/dom.js';
import { candoSkills } from '../js/data/cando.js';
import { levelTimeline, fmtDays } from '../js/core/curriculum.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const walk = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });

test('offline: service worker precaches every app file', () => {
  const sw = readFileSync(join(root, 'sw.js'), 'utf8');
  const files = [...walk(join(root, 'js')), join(root, 'css', 'app.css'), join(root, 'index.html')].map(p => relative(root, p).replace(/\\/g, '/'));
  // Course files are the exception since 22 December 2026: listing all of them made every phone download 32 MB of other
  // languages before the first lesson. They are cached when a course is opened (the COURSE rule), which this still checks.
  const rule = new RegExp(sw.match(/const COURSE = \/(.+?)\/, OWN/)[1]);
  for (const f of files) assert.ok(sw.includes(`'${f}'`) || rule.test(`/${f}`), `sw.js neither precaches ${f} nor keeps it with its course`);
  for (const m of sw.matchAll(/'((?:js|css|assets)\/[^']+)'/g)) assert.ok(existsSync(join(root, m[1])), `precached file does not exist: ${m[1]}`);
});

test('PWA: manifest is valid and icons exist; index links manifest and apple icon', () => {
  const man = JSON.parse(readFileSync(join(root, 'manifest.webmanifest'), 'utf8'));
  assert.equal(man.display, 'standalone');
  for (const i of man.icons) assert.ok(existsSync(join(root, i.src)), i.src);
  const idx = readFileSync(join(root, 'index.html'), 'utf8');
  assert.ok(idx.includes('rel="manifest"') && idx.includes('apple-touch-icon') && idx.includes('viewport-fit=cover'));
});

test('router: every view module referenced in main.js exists', () => {
  const main = readFileSync(join(root, 'js', 'main.js'), 'utf8');
  for (const m of main.matchAll(/import\('\.\/(views\/[^']+)'\)/g)) assert.ok(existsSync(join(root, 'js', m[1])), m[1]);
});

test('RTL: right-to-left scripts are marked rtl and rendered with dir/lang isolation', () => {
  for (const c of Object.values(COURSES)) {
    const rtl = ['arabic', 'syriac', 'hebrew'].includes(c.script);
    assert.equal(c.dir, rtl ? 'rtl' : 'ltr', `${c.id} direction`);
    const out = tl('test', c).toString();
    assert.ok(out.includes(`dir="${c.dir}"`) && out.includes('<bdi'), `${c.id}: target text isolated`);
  }
  const mixed = html`English ${tl('مرحبا', COURSES.arb)} English`.toString();
  assert.match(mixed, /<bdi[^>]+dir="rtl"[^>]*>مرحبا<\/bdi>/);
});

test('security: template helper escapes interpolated content', () => {
  assert.equal(esc('<img src=x onerror=alert(1)>'), '&lt;img src=x onerror=alert(1)&gt;');
  assert.ok(!html`${'<script>'}`.toString().includes('<script>'));
});

test('honesty: catalog tiers match real content; no course without content claims a course tier', () => {
  for (const l of CATALOG) {
    if (l.tier === 'catalog') { assert.ok(!l.course, `${l.id}: catalog-only entry must not reference a course`); continue; }
    if (l.via) { assert.ok(CATALOG.some(t => (t.course || t.id) === l.course && !t.via), `${l.id}: via target exists`); continue; }
    if (l.tier === 'corpus') { assert.ok(l.pack && existsSync(join(root, 'data', 'packs', `${l.pack}.json`)), `${l.id}: sentence course needs its pack`); continue; }
    const c = COURSES[l.course];
    assert.ok(c, `${l.id}: tier ${l.tier} but no course module`);
    if (l.tier === 'structured') assert.ok(c.units.length >= 5 && c.grammar.length >= 5 && c.vocab.length >= 45 && (c.dialogues.length + c.texts.length) >= 2, `${l.id}: structured course is too thin`);
    if (l.tier === 'starter') assert.ok(c.vocab.length >= 20 && c.grammar.length >= 1, `${l.id}: starter course too thin`);
  }
  assert.ok(CATALOG.length > 260, 'catalog breadth');
  assert.ok(CATALOG.filter(l => l.tier !== 'catalog').length > 200, 'over 200 studiable languages');
  assert.deepEqual(Object.keys(TIERS), ['structured', 'starter', 'corpus', 'catalog'], 'no experimental tier');
  assert.ok(!JSON.stringify(TIERS).toLowerCase().includes('experimental'));
  assert.ok(searchCatalog({ q: 'coptic' }).length >= 6);
  assert.ok(searchCatalog({ q: 'arz' }).some(l => l.id === 'arz'), 'search by ISO code');
});

test('content provenance: every text declares source and licence', () => {
  for (const c of Object.values(COURSES)) for (const t of c.texts) assert.ok(t.source && t.license, `${c.id}/${t.title}`);
});

test('comparisons: pairs reference real courses and produce vocabulary rows', () => {
  for (const p of PAIRS) {
    assert.ok(COURSES[p.a], p.id);
    if (p.b) assert.ok(COURSES[p.b], p.id);
    assert.ok(Array.isArray(p.vocab()));
  }
  assert.ok(PAIRS.find(p => p.id === 'arz-arb').vocab().length >= 25);
  assert.ok(PAIRS.find(p => p.id === 'boh-sah').vocab().length >= 25);
});

test('learning science: every cited reference exists', () => {
  for (const m of METHODS) for (const r of m.refs) assert.ok(REFS[r], `${m.id} cites missing ${r}`);
});

test('every language offers an optional diagnostic', () => {
  for (const l of CATALOG) {
    const c = COURSES[l.course || l.alias];
    const sk = candoSkills(l, c);
    assert.ok(sk.length >= 3 && sk.every(([, list]) => list.length === 6), `${l.id}: self-assessment`);
  }
});

test('next-level timeline: plain days per level, harder languages take longer', () => {
  const es = levelTimeline('es', 1, 30), ar = levelTimeline('arz', 1, 30);
  assert.equal(es[0].from, 1); assert.equal(es[0].to, 2); assert.equal(es.length, 5);
  assert.ok(ar[0].days > es[0].days);
  assert.ok(levelTimeline('es', 1, 60)[0].days < es[0].days, 'more minutes → fewer days');
  assert.ok(levelTimeline('es', 1.5, 30)[0].partial);
  assert.equal(fmtDays(30), '30 days'); assert.match(fmtDays(200), /months/);
});

import { makeCTest, scoreCTest, wikiCode } from '../js/core/web.js';
test('C-test: first sentence intact, every second word half-deleted, scoring exact', () => {
  const t = 'El sol sale por el este. Los niños juegan en el parque cada tarde con sus amigos del barrio.';
  const { parts, blanks } = makeCTest(t);
  assert.equal(parts[0].text, 'El sol sale por el este.');
  assert.ok(blanks >= 4);
  for (const p of parts) if (p.answer != null) assert.ok(p.keep.length >= p.answer.length && p.answer.length >= 1);
  const ans = Object.fromEntries(parts.map((p, i) => [i, p.answer]).filter(([, a]) => a != null));
  assert.equal(scoreCTest(parts, ans).pct, 1);
  assert.equal(scoreCTest(parts, {}).pct, 0);
});
test('Wikipedia codes resolve for major languages and are null where no Wikipedia exists', () => {
  assert.equal(wikiCode(COURSES.es), 'es');
  assert.equal(wikiCode(COURSES.arz), 'arz');
  assert.equal(wikiCode(COURSES.arb), 'ar');
  assert.equal(wikiCode(COURSES['cop-boh']), null);
});

test('content ceiling: honest highest level with graded material', async () => {
  const { contentCeiling } = await import('../js/app.js');
  const { byId } = await import('../js/data/catalog.js');
  assert.equal(contentCeiling(byId.es), 'C2');
  assert.ok(['C1', 'C2'].includes(contentCeiling(byId.fr)));
  assert.equal(contentCeiling({ id: 'nonexistent' }), null);
});

test('C1 readiness is honest: authored courses complete, big corpora self-study, small ones partial', async () => {
  const { c1Readiness } = await import('../js/app.js');
  const { byId } = await import('../js/data/catalog.js');
  assert.equal(c1Readiness(byId.es).verdict, 'full');
  assert.equal(c1Readiness(byId.de).verdict, 'full');
  assert.equal(c1Readiness(byId.nl).verdict, 'full');
  assert.equal(c1Readiness(byId.ru).verdict, 'full');
  assert.equal(c1Readiness(byId.arz).verdict, 'full');
  assert.equal(c1Readiness(byId.el).verdict, 'full');
  assert.equal(c1Readiness(byId.pl).verdict, 'full');
  assert.equal(c1Readiness(byId.ina).verdict, 'full'); // written A1–C1 course since 30 November
  assert.equal(c1Readiness(byId.shi).verdict, 'selfstudy');
  const small = Object.values(byId).find(l => l.pack && l.tier === 'corpus' && c1Readiness(l).bands.C1 === 0);
  assert.equal(c1Readiness(small).verdict, 'partial');
});

test('scripts: every non-Latin course has a letter module, and glyphs are drill-safe', async () => {
  const { SCRIPTS, drillGlyph } = await import('../js/data/scripts.js');
  const exempt = new Set(['latin', 'han']); // Chinese characters are taught through vocabulary, not an alphabet module
  for (const c of Object.values(COURSES)) {
    if (exempt.has(c.script)) continue;
    assert.ok(SCRIPTS[c.script]?.letters.length, `${c.id}: no letter module for script ${c.script}`);
  }
  for (const [id, sc] of Object.entries(SCRIPTS)) for (const L of sc.letters) {
    assert.ok(L.g && L.t, `${id}: letter without glyph or value`);
    const d = drillGlyph(L);
    assert.ok(d && !/^\p{M}/u.test(d), `${id}: drill glyph ${L.g} starts with a combining mark`);
  }
});

test('C2 courses are complete: grammar with drills, dialogue, role-play, two readings, two writing tasks', () => {
  const c2 = Object.values(COURSES).filter(c => c.units.some(u => u.level === 'C2' && u.n < 100));
  assert.ok(c2.length >= 60, `C2 courses: ${c2.length}`);
  for (const c of c2) {
    const lv = x => x.level === 'C2';
    const g = c.grammar.filter(lv);
    assert.ok(g.length >= 2 && g.every(x => (x.drills || []).length && (x.mistakes || []).length), `${c.id}: C2 grammar with drills and mistakes`);
    assert.ok(c.dialogues.some(lv), `${c.id}: C2 dialogue`);
    assert.ok((c.scenarios || []).some(lv), `${c.id}: C2 role-play`);
    assert.ok((c.texts || []).filter(lv).length >= 2, `${c.id}: two C2 readings`);
    assert.ok((c.writing || []).filter(lv).length >= 2, `${c.id}: two C2 writing tasks`);
    assert.ok(c.vocab.filter(v => v.lvl === 'C2').length >= 10, `${c.id}: C2 vocabulary`);
  }
});

test('C2 classics: public-domain texts carry a source, a licence and questions', () => {
  for (const c of Object.values(COURSES)) for (const t of c.texts || []) {
    if (!/public domain/i.test(t.license || '')) continue;
    assert.ok((t.source || '').length > 10, `${c.id} ${t.title}: source names the work`);
    if (t.level === 'C2') assert.ok((t.qs || []).length >= 3, `${c.id} ${t.title}: questions`);
    assert.ok(t.paras.every(p => p.length >= 2 && p[0] && p[p.length - 1]), `${c.id} ${t.title}: every line has a translation`);
  }
});

test('language registry: every catalogue language audited, honest statuses, storage under the ceiling', async () => {
  const { readFileSync, existsSync } = await import('node:fs');
  const p = new URL('../data/registry.json', import.meta.url);
  assert.ok(existsSync(p), 'data/registry.json exists (node scripts/report/registry.mjs)');
  const reg = JSON.parse(readFileSync(p, 'utf8'));
  const { CATALOG } = await import('../js/data/catalog.js');
  assert.equal(reg.languages.length, CATALOG.length, 'one row per catalogue entry');
  assert.ok(reg.summary.languages >= 200, 'registry covers at least 200 languages');
  assert.equal(reg.summary.byStatus['linguistically reviewed'], 0, 'software never grants human validation');
  assert.equal(reg.summary.byStatus['educationally validated'], 0);
  assert.ok(reg.summary.storageMB < 150000, 'under the 150 GB ceiling');
  for (const l of reg.languages) if (l.status !== 'via') assert.ok(Array.isArray(l.gaps) && typeof l.status === 'string', l.id);
});
