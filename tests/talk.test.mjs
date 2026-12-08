// Branching conversations and the oral examination (js/core/talk.js, js/data/oral.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
const { matchReply, talkErrors, turnsOf, pathsOf, talkUnits } = await import('../js/core/talk.js');
const { ORAL_TASKS, ORAL_CRITERIA, oralResult, pickOral } = await import('../js/data/oral.js');
const es = { script: 'latin' };
const T = { title: 't', start: 'a', nodes: {
  a: { say: '¿Quieres café?', en: 'Coffee?', task: 'Answer', replies: [{ t: 'Sí, por favor.', en: 'yes', kw: ['sí', 'claro'], to: 'b' }, { t: 'No, esta noche no.', en: 'no', kw: ['no'], to: 'c' }], other: 'b' },
  b: { say: 'Aquí tienes.', en: 'Here.' }, c: { say: 'Bueno.', en: 'Fine.' } } };

test('a reply is matched on whole words, stems and unspaced scripts', () => {
  assert.equal(matchReply(T.nodes.a, 'claro que sí', es).reply.to, 'b');
  assert.equal(matchReply(T.nodes.a, 'No, gracias', es).reply.to, 'c');
  assert.equal(matchReply(T.nodes.a, 'Buenas noches', es), null, '“no” is not inside “noches”');
  assert.equal(matchReply({ replies: [{ t: 'x', kw: ['quier*'], to: 'q' }] }, 'yo quería, quiero', es).reply.to, 'q');
  assert.equal(matchReply({ replies: [{ t: 'x', kw: ['飲みます'], to: 'q' }] }, 'コーヒーを飲みます。', { script: 'japanese' }).reply.to, 'q');
});
test('broken talks are reported', () => {
  assert.deepEqual(talkErrors(T, es), []);
  assert.equal(turnsOf(T), 1); assert.equal(pathsOf(T), 2);
  const loop = structuredClone(T); loop.nodes.a.replies[0].to = 'a'; assert.ok(talkErrors(loop, es).some(e => /loop/.test(e)));
  const dead = structuredClone(T); dead.nodes.a.replies[0].to = 'z'; assert.ok(talkErrors(dead, es).some(e => /missing node/.test(e)));
  const mute = structuredClone(T); mute.nodes.a.replies[0].kw = ['té']; assert.ok(talkErrors(mute, es).some(e => /understood as/.test(e)));
});
test('installed conversation blocks are sound, marked for review and become units', async () => {
  globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
  const P = await import('../js/data/packs.js'); P.setPackFetcher(async p => JSON.parse(readFileSync(new URL(`../${p}`, import.meta.url), 'utf8')));
  const dir = new URL('../data/talk/', import.meta.url);
  for (const f of existsSync(dir) ? readdirSync(dir) : []) {
    const d = JSON.parse(readFileSync(new URL(f, dir), 'utf8')), course = await P.ensureCourse(d.id);
    assert.match(d.review, /awaiting native-speaker review/);
    assert.deepEqual(Object.values(d.levels).flatMap(x => x.talks.flatMap(t => talkErrors(t, course))), [], f);
    assert.equal(talkUnits(d, 0).units.length, 5); assert.ok(course.talk && course.units.filter(u => u.talk).length === 5, f);
    assert.equal(new Set(course.units.map(u => u.n)).size, course.units.length, `${f}: unit numbers collide`);
  }
});
test('the oral examination rotates unseen situations and needs every criterion', () => {
  for (const L of ['A1', 'A2', 'B1', 'B2', 'C1']) {
    const ids = ORAL_TASKS.filter(t => t.level === L).map(t => t.id); assert.ok(ids.length >= 6);
    const one = pickOral(L).map(t => t.id), two = pickOral(L, one).map(t => t.id); assert.ok(!two.some(x => one.includes(x)), 'a second attempt brings new situations');
  }
  const all = n => Object.fromEntries(ORAL_CRITERIA.map(([k]) => [k, n]));
  assert.equal(oralResult({ ...all(3), fluency: undefined }), null); assert.ok(oralResult(all(3)).passed); assert.ok(!oralResult({ ...all(4), grammar: 1 }).passed);
});
