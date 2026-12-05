// Culture and register: the gate anchors every point in the licensed source and every phrase in attested material;
// the builder yields instruction, practice and a held-back assessment task (scripts/curriculum/culture_attest.mjs, js/data/culture.js).
import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
const { COURSES } = await import('../js/data/courses/index.js');
const { validateCulture } = await import('../scripts/curriculum/culture_attest.mjs');
const { cultureUnits, cultureChecks, heldBackSituations } = await import('../js/data/culture.js');
const { freeWriteExercise } = await import('../js/core/exercises.js');

// test fixture: a source shaped like data/culture/<id>.json (the text is test data, never shipped)
const SRC = { id: 'fr', license: 'CC BY-SA 4.0 (Wikivoyage contributors)', countries: [{ name: 'Testland', url: 'https://en.wikivoyage.org/wiki/Testland', rev: 1,
  respect: ['When entering a small shop it is customary to greet the shopkeeper before asking for anything.', 'Addressing strangers by their first name is considered too familiar in most settings.', 'Punctuality matters for business meetings but less so for dinners at home.'],
  talk: ['The polite form of address is expected with people you do not know and with older people.'] }],
  phrasebook: { url: 'https://en.wikivoyage.org/wiki/French_phrasebook', rev: 2, pronunciation: [], register: [], phrases: [{ en: 'Hello', t: 'Bonjour', note: '' }, { en: 'Good evening', t: 'Bonsoir', note: '' }, { en: 'Thank you', t: 'Merci', note: '' }, { en: 'Goodbye', t: 'Au revoir', note: '' }] } };
const point = (text, quote) => ({ text, quote, src: SRC.countries[0].url });
const unit = (level, kind) => ({ level, kind, title: kind === 'register' ? 'Polite and familiar address' : 'Greeting in shops',
  points: [point('Greet the shopkeeper as you come into a small shop, before you ask for anything.', 'it is customary to greet the shopkeeper before asking for anything'),
    point('Using a stranger’s first name sounds too familiar in most situations.', 'Addressing strangers by their first name is considered too familiar'),
    point('Use the polite form with people you do not know and with older people.', 'The polite form of address is expected with people you do not know')],
  phrases: [['Bonjour', 'Hello'], ['Bonsoir', 'Good evening'], ['Merci', 'Thank you'], ['Au revoir', 'Goodbye']],
  tasks: [{ prompt: 'You walk into a small bakery in the morning. Say or write what you do and say first, and why.', criteria: ['Greets before asking', 'Uses a polite greeting'], quote: 'greet the shopkeeper before asking for anything', model: ['Bonjour', 'Hello'] },
    { prompt: 'An older neighbour you have just met asks you a question in the street. Answer appropriately and explain your choice of address.', criteria: ['Uses the polite form', 'Does not use a first name'], quote: 'expected with people you do not know and with older people' },
    { prompt: 'You are introduced to a colleague’s parents at a dinner. Say how you address them and greet them appropriately.', criteria: ['Uses the polite form with people just met', 'Opens with a greeting'], quote: 'The polite form of address is expected with people you do not know', model: ['Bonsoir', 'Good evening'] }],
  checks: [{ q: 'What do you do first in a small shop?', choices: ['Greet the shopkeeper', 'Ask for the price', 'Pick up the goods'], answer: 'Greet the shopkeeper', quote: 'customary to greet the shopkeeper before asking for anything' }] });

test('culture gate: quoted, attested units pass; invented claims, unattested phrases and A1 register fail', () => {
  const ok = validateCulture('fr', { units: [unit('A1', 'culture'), unit('A2', 'register')] }, SRC, COURSES.fr);
  assert.ok(ok.ok, ok.errors.join(' | '));
  const bad = { units: [unit('A1', 'register'), unit('B1', 'culture')] };
  bad.units[1].points[0].quote = 'People here always bow three times before entering any building.';
  bad.units[1].phrases.push(['Qzxvw blorptle', 'fabricated']);
  bad.units[1].tasks.pop();
  const r = validateCulture('fr', bad, SRC, COURSES.fr);
  assert.ok(!r.ok);
  for (const rx of [/register units start at A2/, /quote not found verbatim/, /not attested/, /≥3 situation tasks/]) assert.ok(r.errors.some(e => rx.test(e)), `${rx}: ${r.errors.join(' | ')}`);
});

test('culture units: instruction with sources, checks, phrases, practice task in the unit and a held-back exam task', () => {
  const data = { id: 'fr', license: SRC.license, units: [unit('A2', 'register')] };
  const cu = cultureUnits(data, 900);
  assert.equal(cu.units.length, 1); assert.match(cu.units[0].title, /^Register A2/);
  assert.ok(cu.grammar[0].intro && cu.grammar[0].body.every((b, i) => i === cu.grammar[0].body.length - 1 || /Source: “/.test(b)));
  assert.equal(cu.vocab.length, 4);
  assert.equal(cu.writing.filter(w => w.u === 901).length, 2);   // every task but the last is shown in the unit
  const held = cu.writing.filter(w => w.reserved);
  assert.equal(held.length, 1); assert.equal(held[0].u, -1);
  const course = { ...COURSES.fr, writing: [...(COURSES.fr.writing || []), ...cu.writing] };
  const own = (COURSES.fr.writing || []).filter(w => w.reserved && w.culture && w.level === 'A2').map(w => w.id);   // depth-block register tasks already in the course
  assert.deepEqual(heldBackSituations(course, 'A2').map(w => w.id), [...own, ...held.map(w => w.id)]);
  for (let i = 0; i < 40; i++) assert.notEqual(freeWriteExercise(course, 2, () => i / 40).prompt, held[0].prompt, 'held-back task never offered as practice');
  const ch = cultureChecks(course, cu.grammar[0], () => 0.3);
  assert.equal(ch.length, 1); assert.ok(ch[0].choices.includes(ch[0].answer[0]) && /Source/.test(ch[0].explain));
});

test('exam: a level with held-back culture/register situations gets production sections scored against criteria', async () => {
  const { buildExam, scoreExam } = await import('../js/core/exam.js');
  const cu = cultureUnits({ id: 'fr', license: SRC.license, units: [unit('A2', 'culture'), unit('A2', 'register')] }, 900);
  const P = await import('../js/data/packs.js'); const { readFileSync } = await import('node:fs');
  P.setPackFetcher(async p => JSON.parse(readFileSync(new URL(`../${p}`, import.meta.url), 'utf8')));
  const full = await P.ensureCourse('fr');
  const course = { ...full, writing: [...(full.writing || []).filter(w => !w.culture), ...cu.writing] };
  const e = buildExam(course, { courses: {} }, 'A2');
  for (const k of ['culture', 'register']) {
    const s = e.sections.find(x => x.skill === k);
    assert.ok(s && s.items.length === 1 && s.items[0].type === 'freewrite' && s.items[0].rubric.length >= 2, k);
    assert.ok(!cu.writing.some(w => !w.reserved && w.prompt === s.items[0].prompt), 'exam situation is not a practice task');
  }
  const r = scoreExam(e, e.items.map(ex => ({ ex, ok: true })));
  assert.ok(r.bySkill.culture.selfScored && r.passed);
});

test('culture gate: a point that says more than its quote (new facts, names) fails', () => {
  const u = unit('A1', 'culture');
  u.points[0] = point('Greet the shopkeeper in Paris with a kiss on both cheeks and bring flowers or chocolates as a small gift.', 'it is customary to greet the shopkeeper before asking for anything');
  const r = validateCulture('fr', { units: [u] }, SRC, COURSES.fr);
  assert.ok(r.errors.some(e => /names or terms not in its quote: Paris/.test(e)), r.errors.join(' | '));
  assert.ok(r.errors.some(e => /says more than its quote/.test(e)), r.errors.join(' | '));
});

test('culture gate: a register unit whose quotes say nothing about register fails and must be labelled culture', () => {
  const u = unit('A2', 'register');
  u.points = [u.points[0], point('Being on time matters for business meetings, less so for dinners at home.', 'Punctuality matters for business meetings but less so for dinners at home'), u.points[0]];
  const r = validateCulture('fr', { units: [u] }, SRC, COURSES.fr);
  assert.ok(r.errors.some(e => /no point quotes the source on register/.test(e)), r.errors.join(' | '));
  assert.ok(validateCulture('fr', { units: [unit('A2', 'register')] }, SRC, COURSES.fr).ok);
});

test('culture gate --merge: an already installed unit cannot be merged again; installed data is untouched', async () => {
  const { spawnSync } = await import('node:child_process');
  const { readFileSync, writeFileSync, mkdtempSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const inst = readFileSync('data/culture-units/fr.json', 'utf8');
  const file = `${mkdtempSync(`${tmpdir()}/lf-merge-`)}/culture.json`;
  writeFileSync(file, JSON.stringify({ units: [JSON.parse(inst).units[0]] }));
  const r = spawnSync(process.execPath, ['scripts/curriculum/culture_attest.mjs', 'fr', file, '--merge', '--install'], { encoding: 'utf8' });
  assert.equal(r.status, 1, r.stdout);
  assert.match(r.stdout, /already installed/);
  assert.equal(readFileSync('data/culture-units/fr.json', 'utf8'), inst);
});

test('phrasebook sign tables with swapped columns contribute the target, never the English word', async () => {
  const { phrasebookTargets } = await import('../scripts/curriculum/culture_attest.mjs');
  const src = { phrasebook: { phrases: [{ en: 'AUKI', t: 'Open' }, { en: 'OPEN', t: 'Foshlit' }, { en: 'Hello', t: 'Bonjour' }] } };
  assert.deepEqual(phrasebookTargets(src), ['AUKI', 'Foshlit', 'Bonjour']);
});
