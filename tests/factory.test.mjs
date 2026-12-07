// Curriculum factory: briefs, the attestation gate and the depth-block builder (scripts/curriculum, js/data/courses/_adv.js).
import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
const { COURSES } = await import('../js/data/courses/index.js');
const { buildBrief, promptFor, gapsFor } = await import('../scripts/curriculum/brief.mjs');
const { validate, corpusTokens, attestString } = await import('../scripts/curriculum/attest.mjs');
const { advBlock } = await import('../js/data/courses/_adv.js');

let wk = 0;   // running word offset so no two test sections share words
const section = (level, b, i) => {
  const pick = (L, n) => b.sentences[L].slice(i * n, i * n + n);
  const ex = pick(level, 4), dl = pick(level, 6);
  const words = b.words.slice(wk, wk + 10).map(w => [w[0], w[1], w[2]]); wk += 10;
  return { level, title: `Test unit ${i + 1}`, goal: 'Test goal for the gate.', can: ['Do one thing', 'Do another'], words,
    grammar: { title: `Test topic ${i + 1}`, summary: `${ex[0][0]} — ${ex[0][1]}`, body: ['One.', 'Two.', 'Three.'], ex: ex.map(([t, e]) => [t, e]), drills: ex.map(([t, e]) => [`Say: ${e}`, [t]]) },
    dialogue: { title: 'Test dialogue', lines: dl.map(([t, e], k) => [k % 2 ? 'B' : 'A', t, e]), qs: [{ q: 'Who speaks first?', a: ['A'] }] } };
};

test('brief: measured gaps, attested material and a prompt that forbids invention', () => {
  for (const id of ['sw', 'hi', 'zh']) {
    const b = buildBrief(id);
    assert.ok(b.first > 10 && b.first < 100, `${id}: first unit ${b.first}`);
    assert.ok(b.sections.every(s => ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(s.level) && s.units > 0));
    // every planned level gets its own attested material, and only planned levels are listed (prompt tokens)
    const planned = [...new Set(b.sections.map(x => x.level === 'C2' ? 'C1' : x.level))];
    assert.deepEqual(Object.keys(b.sentences).sort(), [...planned].sort(), `${id}: sentence bands follow the plan`);
    for (const L of planned) assert.ok(b.sentences[L].length >= 20, `${id}: attested sentences at ${L}`);
    const p = promptFor(b);
    assert.ok(/No invented language/.test(p) && /sections\.json/.test(p) && (!planned.length || p.includes(b.sentences[planned[0]][0][0])));
    const full = buildBrief(id, { bands: ['B1', 'B2', 'C1'] });
    assert.ok(full.sentences.B1.length >= 20 && full.sentences.B2.length >= 20, `${id}: attested sentences on request`);
    const g = gapsFor(COURSES[id], id);
    assert.ok(g.B1 && g.B2 && g.C1);
  }
});

test('gate: attested sections pass, fabricated words and unplanned levels fail, taught words are dropped', () => {
  // Zulu since 7 December 2026: the Swahili course now teaches so many of its corpus words that too few are left for a test block
  const id = 'zu', c = COURSES[id], b = buildBrief(id, { bands: ['A1', 'A2', 'B1', 'B2', 'C1'] });
  if (!b.sections.length) b.sections = [{ level: 'B2', units: 1, rolePlay: false, text: true }, { level: 'C1', units: 1, rolePlay: false, text: false }];   // the course may already be deep enough; the gate still needs a plan
  const secs = b.sections.flatMap(s => Array.from({ length: s.units }, (_, i) => section(s.level, b, i)));
  for (const p of b.sections) { const first = secs.find(s => s.level === p.level); if (p.text) first.text = { title: 'T', paras: b.sentences[p.level].slice(20, 23).map(([t, e]) => [t, e]), qs: [{ q: 'q', a: ['a'] }] };
    if (p.writing) first.writing = { prompt: 'Write a short message about your week and your plans.', sub: 'Past and future', use: [first.words[0][0]], model: [`${first.words[0][0]} ${b.sentences[p.level].slice(30, 42).map(x => x[0]).join(' ')}`, 'note'] };
    if (p.register) { first.title = 'Formal and informal address';
      const [a, z] = first.grammar.ex;
      first.situations = [{ prompt: 'You greet an older neighbour in the morning.', criteria: ['Uses the respectful form', 'Greets first'], model: a, evidence: a },
        { prompt: 'You thank a shop assistant you do not know.', criteria: ['Uses the polite form', 'Says thank you'], model: z, evidence: z }]; } }
  const r = validate(id, JSON.parse(JSON.stringify(secs)), c, b);
  assert.ok(r.ok, `attested block should pass: ${r.errors.join(' | ')}`);
  assert.ok(r.attested >= 0.95);
  const bad = JSON.parse(JSON.stringify(secs));
  bad[0].words.push(['qzxvw-notaword', 'fabricated', 'n']);
  bad[0].grammar.ex.push(['Qzxvw blorptle wandiflux gromble.', 'fabricated sentence']);
  const r2 = validate(id, bad, c, b);
  assert.ok(!r2.ok && r2.errors.some(e => /not attested/.test(e)) && r2.errors.some(e => /attestation:/.test(e)), r2.errors.join(' | '));
  const dup = JSON.parse(JSON.stringify(secs));
  dup[0].words.push([c.vocab.find(v => !v.sentence).t, 'already taught', 'n']);
  const r3 = validate(id, dup, c, b);
  assert.ok(r3.dropped.length >= 1, 'taught word dropped');
  // plan cells the block must fill: a writing task with a model answer, a unit named as teaching register
  const noCells = JSON.parse(JSON.stringify(secs)); noCells.forEach(x => { delete x.writing; x.title = 'Plain unit'; });
  b.sections[0].writing = true; b.sections[0].register = true;
  const r4 = validate(id, noCells, c, b);
  assert.ok(r4.errors.some(e => /needs a writing task/.test(e)) && r4.errors.some(e => /needs a unit teaching register/.test(e)), r4.errors.join(' | '));
  const wrongLevel = JSON.parse(JSON.stringify(secs)); wrongLevel[0].level = 'A1';
  assert.ok(!validate(id, wrongLevel, c, b).ok);
});

test('gate: corpus tokens cover the course’s own sentences; unspaced scripts use character bigrams', () => {
  const sw = corpusTokens('sw', COURSES.sw);
  assert.equal(attestString(COURSES.sw.dialogues[0].lines[0][1], sw).share, 1);
  const zh = corpusTokens('zh', COURSES.zh);
  assert.ok(zh.chars && attestString(COURSES.zh.dialogues[0].lines[0][1], zh).share >= 0.9);
});

test('builder: a depth block yields units, words, grammar with drills, dialogues, texts and writing tied to units', () => {
  const b = buildBrief('sw', { bands: ['B2', 'C1'] });
  const secs = [section('B2', b, 0), section('C1', b, 1)];
  secs[0].text = { title: 'T', paras: b.sentences.B2.slice(10, 13).map(([t, e]) => [t, e]), qs: [{ q: 'q', a: ['a'] }] };
  secs[1].writing = { prompt: 'Write about something you did last year and what you learned.', sub: 'Past tense and reasons', use: [secs[1].words[0][0]], model: [`${secs[1].words[0][0]} ${b.sentences.C1.slice(0, 4).map(x => x[0]).join(' ')}`, 'note'] };
  const block = advBlock('sw', 60, secs).sw;
  assert.deepEqual(block.units.map(u => u.n), [60, 61]);
  assert.ok(block.units.every(u => u.authoring === 'model-assisted'));
  assert.equal(block.vocab.filter(v => v.u === 60).length, 10);
  assert.equal(block.grammar.length, 2); assert.ok(block.grammar[0].drills.length >= 4 && block.grammar[0].id === 'sw-adv-60');
  assert.equal(block.dialogues.length, 2); assert.equal(block.dialogues[1].u, 61);
  assert.equal(block.texts.length, 1); assert.ok(block.texts[0].source && block.texts[0].license);
  assert.equal(block.writing.length, 1); assert.equal(block.writing[0].u, 61);
});

test('register deferral: a course listed in data/register-deferred.json gets no register plan, others keep it', async () => {
  const { REGISTER_DEFERRED } = await import('../scripts/curriculum/brief.mjs');
  for (const id of Object.keys(REGISTER_DEFERRED)) {
    const d = REGISTER_DEFERRED[id], reason = typeof d === 'string' ? d : d.reason;
    assert.ok(reason?.length > 20, `${id}: deferral needs a recorded reason`);
    if (COURSES[id]) for (const [L, g] of Object.entries(gapsFor(COURSES[id], id))) if (typeof d === 'string' || d.levels.includes(L)) assert.equal(g.need.register, false, `${id} ${L}`);
  }
});

test('transliterations: a Wiktionary transliteration replaces the author-written one; unknown words are counted', async () => {
  const { dictTranslit } = await import('../scripts/curriculum/attest.mjs');
  const sections = [{ words: [['אײַך', 'you', 'pron', 'ayekh'], ['קלוג', 'clever', 'adj', 'klug'], ['נײַ', 'new', 'adj', 'nay']] }];
  const r = dictTranslit(sections, { en: { you: [['אײַך', 'pron', '', 'aykh']], clever: [['קלוג', 'adj', '', 'klug']] } });
  assert.deepEqual(r, { fromDict: 2, changed: 1, unverified: 1 });
  assert.equal(sections[0].words[0][3], 'aykh');
});

test('register situations: the gate checks them, the builder holds the last one back, the exam sets it', async () => {
  const { checkSituations } = await import('../scripts/curriculum/attest.mjs');
  const good = { situations: [
    { prompt: 'You greet your teacher in the corridor before class.', criteria: ['Uses the polite form', 'Greets before asking'], model: ['Bonjour, madame.', 'Hello, madam.'], evidence: ['Bonjour, madame.', 'Hello, madam.'] },
    { prompt: 'A stranger in the street asks you for directions.', criteria: ['Uses vous', 'Answers the question'], model: ['Vous tournez à gauche.', 'You turn left.'], evidence: ['Vous tournez ici.', 'You turn here.'] }] };
  let errors = [], strings = [];
  checkSituations(good, 'u', errors, strings);
  assert.deepEqual(errors, []);
  assert.equal(strings.length, 4, 'model and evidence are attested like every target string');
  for (const bad of [{ situations: [good.situations[0]] }, { situations: [good.situations[0], { ...good.situations[1], criteria: ['x'] }] }, { situations: [good.situations[0], good.situations[0]] }]) {
    errors = []; checkSituations(bad, 'u', errors, []); assert.ok(errors.length, JSON.stringify(bad).slice(0, 80));
  }
  const s = { level: 'B1', title: 'Formal and informal address', goal: 'g', can: ['a', 'b'], words: [], situations: good.situations };
  const w = advBlock('xx', 40, [s]).xx.writing;
  assert.equal(w.length, 2);
  assert.ok(!w[0].reserved && w[0].u === 40 && w[0].culture === 'register', 'first task is practised in the unit');
  assert.ok(w[1].reserved && w[1].u === -1 && w[1].culture === 'register' && w[1].level === 'B1', 'last task is held back');
  assert.match(w[1].explain, /Taught in “Formal and informal address”: Vous tournez ici./);
  const { heldBackSituations } = await import('../js/data/culture.js');
  assert.deepEqual(heldBackSituations({ writing: w }, 'B1').map(x => x.id), ['xx-adv-40-s2']);
});
