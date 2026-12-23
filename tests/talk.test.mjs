// Branching conversations and the oral examination (js/core/talk.js, js/data/oral.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
const { answerTo, dangerFor, helpNode, saysDanger, matchReply, talkErrors, turnsOf, pathsOf, talkUnits } = await import('../js/core/talk.js');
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
test('a danger phrase comes before everything else, and a denied one does not', () => {
  const d = { t: 'Me duele el pecho.', en: 'My chest hurts.', say: '¡Llamo a una ambulancia!', sayEn: 'I am calling an ambulance!', kw: ['duele el pecho', 'no puedo respirar'], not: ['no me duele el pecho'] };
  assert.equal(answerTo(T.nodes.a, 'Sí, claro, pero me duele el pecho', es, d).reply.to, '!', 'more ordinary words do not outweigh it');
  assert.equal(answerTo(T.nodes.a, 'No, no me duele el pecho', es, d).reply.to, 'c');
  assert.equal(answerTo(T.nodes.a, 'No me duele el pecho, pero no puedo respirar', es, d).reply.to, '!');
  assert.equal(answerTo(T.nodes.a, 'No, me duele el pecho', es, { ...d, not: ['no me duele el pecho'] }).reply.to, '!', 'a no before the comma does not deny what follows');
  assert.ok(saysDanger({ kw: ['duele el pecho', 'no me duele el pecho poco'], not: ['no me duele el pecho'] }, 'No me duele el pecho poco', es), 'a trigger that contains a denial');
  assert.equal(answerTo(T.nodes.a, 'claro que sí', es, undefined).reply.to, 'b');
  const ru = { kw: ['болит грудь'], not: [], med: { kw: ['болит сердце'], not: ['не болит сердце'] } }, cy = { script: 'cyrillic' };
  assert.ok(saysDanger(dangerFor(ru, { title: 'At the clinic', setting: '' }), 'У меня болит сердце', cy)); assert.ok(!saysDanger(dangerFor(ru, { title: 'Farewell', setting: '' }), 'У меня болит сердце', cy));
  assert.ok(!saysDanger(dangerFor(ru, { title: 'At the clinic', setting: '' }), 'Нет, не болит сердце', cy));
  const own = { replies: [{ t: 'Desde ayer.', en: '', kw: ['desde ayer'], to: 'b' }, { t: 'Me duele el pecho.', en: '', kw: ['pecho', 'duele el pecho'], to: 'x' }] };
  assert.equal(answerTo(own, 'Desde ayer, desde ayer por la noche, y me duele el pecho', es, d).reply.to, 'x', 'the story’s own emergency path');
  for (const [said, k] of [['আমি চা চাই।', 'চাই'], ['میں ٹھیک ہوں۔', 'ہوں'], ['ես լավ եմ։', 'եմ'], ['እኔ ደህና ነኝ።', 'ነኝ']]) assert.ok(matchReply({ replies: [{ t: 'x', kw: [k], to: 'q' }] }, said, { script: '' }), `the full stop in ${said} is not part of the word`);
  assert.equal(helpNode(d).say, d.say); assert.ok(!helpNode(d).replies);
  assert.ok(saysDanger({ kw: ['胸が痛い'], not: ['胸が痛いわけではない'] }, '昨日から 胸が痛いです', { script: 'japanese' }));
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
test('every conversation course hears a danger phrase, and not its denials', async () => {
  const P = await import('../js/data/packs.js'), { CATALOG } = await import('../js/data/catalog.js'), dir = new URL('../data/talk/', import.meta.url); P.setPackFetcher(async p => JSON.parse(readFileSync(new URL(`../${p}`, import.meta.url), 'utf8')));
  for (const f of readdirSync(dir)) {
    const { danger: d } = JSON.parse(readFileSync(new URL(f, dir), 'utf8')), l = CATALOG.find(x => x.id === f.slice(0, -5)); assert.ok(d?.say && d.sayEn && d.t, `${f} has danger phrases`);
    const course = await P.ensureCourse(l.course || l.id), node = { replies: [{ t: d.not[0], en: '', kw: [d.not[0]], to: 'b' }] };
    assert.equal(answerTo(node, d.t, course, d).reply.to, '!', f);
    for (const k of d.kw) assert.ok(saysDanger(d, k.replace(/\*$/, ''), course), `${f}: ${k}`);
    for (const k of d.not) assert.ok(!saysDanger(d, k, course), `${f}: ${k}`);
  }
});

test('key words before a recording are few, explained and really said in it', () => {
  const dir = new URL('../data/speech/', import.meta.url), bare = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  for (const f of readdirSync(dir)) for (const v of JSON.parse(readFileSync(new URL(f, dir), 'utf8')).items) if (v.words) {
    assert.ok(v.words.length <= 12, `${f} ${v.title}`); const text = bare(v.script.map(s => s[1]).join(' '));
    for (const [w, en] of v.words) { assert.ok(w && en && en.length <= 60, `${f} ${v.title}: ${w}`); assert.ok(bare(w).split(/\s+/).some(x => text.includes(x.slice(0, Math.max(3, Math.ceil(x.length * 0.45))))), `${f} ${v.title}: ${w} is not said`); }
  }
});
test('no recording is shown whose transcript nobody has read', () => {
  const unread = readFileSync(new URL('../scripts/speech/picks.tsv', import.meta.url), 'utf8').split(/\r?\n/).map(l => l.split('\t')).filter(c => c[4] === 'unread');
  for (const [id, , , title] of unread) { const f = new URL(`../data/speech/${id}.json`, import.meta.url); if (existsSync(f)) assert.ok(!JSON.parse(readFileSync(f, 'utf8')).items.some(x => x.title === title), `${id}: ${title}`); }
});
