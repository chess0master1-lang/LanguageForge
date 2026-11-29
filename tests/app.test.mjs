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
  for (const f of files) assert.ok(sw.includes(`'${f}'`), `sw.js PRECACHE is missing ${f}`);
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
    const c = COURSES[l.course];
    assert.ok(c, `${l.id}: tier ${l.tier} but no course module`);
    if (l.tier === 'structured') assert.ok(c.units.length >= 5 && c.grammar.length >= 5 && c.vocab.length >= 45 && (c.dialogues.length + c.texts.length) >= 2, `${l.id}: structured course is too thin`);
    if (l.tier === 'starter') assert.ok(c.vocab.length >= 20 && c.grammar.length >= 1, `${l.id}: starter course too thin`);
  }
  assert.ok(CATALOG.length > 150, 'catalog breadth');
  assert.deepEqual(Object.keys(TIERS), ['structured', 'starter', 'catalog'], 'no experimental tier');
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
