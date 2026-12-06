// Recorded listening passages (scripts/listening/build_passages.py): FLEURS readings of Belebele passages.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { setPackFetcher, ensureCourse } from '../js/data/packs.js';
import { unitLessons, buildUnitLesson } from '../js/core/lessons.js';
import { buildExam } from '../js/core/exam.js';
import { defaultState } from '../js/core/store.js';
import { ensureCourse as ensureStudy } from '../js/core/learner.js';
import { mcqComprehension } from '../js/core/exercises.js';

const root = new URL('../', import.meta.url);
setPackFetcher(async p => JSON.parse(readFileSync(new URL(p, root), 'utf8')));

test('every listed passage recording exists and belongs to a Belebele passage of the same level', () => {
  const dir = new URL('data/belebele-audio/', root);
  if (!existsSync(dir)) return;
  for (const f of readdirSync(dir).filter(n => n.endsWith('.json')).map(n => n.slice(0, -5))) {
    const a = JSON.parse(readFileSync(new URL(`${f}.json`, dir), 'utf8'));
    const b = JSON.parse(readFileSync(new URL(`data/belebele/${f}.json`, root), 'utf8'));
    const byId = new Map(b.passages.map(p => [p.id, p]));
    assert.match(a.license, /CC BY 4\.0/);
    for (const [id, p] of Object.entries(a.passages)) {
      assert.ok(existsSync(new URL(p.audio, root)), p.audio);
      assert.equal(byId.get(id)?.level, p.level, id);
      assert.ok(p.secs > 3 && p.sentences >= 1, id);
    }
  }
});

test('recorded passages become listening units, never reading, and the transcript appears only after answering', async () => {
  const c = await ensureCourse('es');
  const heard = (c.comprehension || []).filter(t => t.audio);
  assert.ok(heard.length >= 20, `recorded passages ${heard.length}`);
  const units = c.units.filter(u => u.listening);
  assert.ok(units.length >= 5);
  // no passage is both read and heard
  const readIds = new Set(c.comprehension.filter(t => !t.audio).map(t => t.id));
  for (const t of heard) assert.ok(!readIds.has(t.id), t.id);
  const ex = mcqComprehension(c, heard[0]);
  for (const e of ex) {
    assert.equal(e.skill, 'listening');
    assert.ok(e.audioUrl && !e.context, 'audio without the text');
    assert.ok(e.explain.startsWith('Transcript: '));
    assert.ok(e.choices.includes(e.answer[0]));
  }
  const state = defaultState(); ensureStudy(state, c.id);
  const ls = unitLessons(c, units[0]);
  assert.equal(ls[0].kind, 'grammar', 'strategy before the first passage');
  const built = buildUnitLesson(state, c, ls.find(l => l.kind === 'read').id, { tts: false });
  assert.ok(built.blocks.flatMap(b => b.items).every(e => e.skill === 'listening' && e.audioUrl));
});

test('B1–C1 examinations include held-back recorded passages', async () => {
  const c = await ensureCourse('es');
  const state = defaultState(); ensureStudy(state, c.id);
  for (const L of ['B1', 'B2', 'C1']) {
    const ex = buildExam(c, state, L);
    const s = ex.sections.find(x => x.skill === 'listening comprehension');
    assert.ok(s && s.items.length >= 2, L);
    assert.ok(s.items.every(e => e.audioUrl && e.skill === 'listening'));
  }
});
