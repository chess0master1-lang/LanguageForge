// The app loads one course at a time (js/data/courses/registry.js); scripts and tests load all of them (index.js).
// Both must give the learner the same course, and a summary must say the same about a language as the full course.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url).href;
const run = code => JSON.parse(execFileSync(process.execPath, ['--no-warnings', '--input-type=module', '-e', `globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };\n${code}`], { encoding: 'utf8', maxBuffer: 1 << 28 }));
const digest = `const { createHash } = await import('node:crypto');
  const mark = c => createHash('sha1').update(JSON.stringify(c, (k, v) => (v instanceof Map ? [...v.keys()] : v))).digest('hex');`;
const about = `const { CATALOG } = await import('${root}js/data/catalog.js'); const { contentCeiling, c1Readiness } = await import('${root}js/app.js');
  const say = () => CATALOG.map(l => { const r = c1Readiness(l); return [l.id, contentCeiling(l), r.verdict, r.checks.map(c => c.ok + c.label).join()].join('|'); });`;

const lazy = run(`${digest}${about} const R = await import('${root}js/data/courses/registry.js'); const said = say(), stubs = Object.values(R.COURSES).every(c => c.stub), out = {};
  for (const id of Object.keys(R.COURSES)) out[id] = mark(await R.loadCourse(id)); console.log(JSON.stringify({ said, stubs, out }));`);
const full = run(`${digest}${about} const { COURSES } = await import('${root}js/data/courses/index.js'); console.log(JSON.stringify({ said: say(), out: Object.fromEntries(Object.entries(COURSES).map(([id, c]) => [id, mark(c)])) }));`);

test('a course loaded on its own is exactly the course scripts and tests see', () => {
  assert.ok(lazy.stubs, 'the app starts with summaries only');
  assert.ok(Object.keys(full.out).length > 150);
  assert.deepEqual(lazy.out, full.out);
});

test('the library says the same about a language from its summary as from the whole course', () => assert.deepEqual(lazy.said, full.said));

test('parts.js is current (node scripts/dev/course_parts.mjs)', async () => {
  const { build } = await import('../scripts/dev/course_parts.mjs');
  assert.ok(readFileSync(new URL('js/data/courses/parts.js', root), 'utf8').replace(/\r\n/g, '\n') === await build(), 'run node scripts/dev/course_parts.mjs');
});

test('opening the app fetches no course material', () => {
  const seen = new Set(), todo = ['js/main.js', 'js/views/today.js', 'js/views/welcome.js', 'js/views/lesson.js', 'js/data/packs.js'];
  while (todo.length) {
    const f = todo.pop(); if (seen.has(f)) continue; seen.add(f);
    for (const [, p] of readFileSync(new URL(f, root), 'utf8').matchAll(/^\s*(?:import|export)\s[^'"`;]*?from\s*'(\.[^']+)'/gm)) todo.push(new URL(p, root + f).href.slice(root.length));
  }
  const courses = [...seen].filter(f => f.startsWith('js/data/courses/')).map(f => f.split('/').pop()).sort();
  assert.deepEqual(courses, ['_make.js', 'parts.js', 'registry.js']);
  assert.ok(seen.size < 80, `${seen.size} files before the first lesson`);
});
