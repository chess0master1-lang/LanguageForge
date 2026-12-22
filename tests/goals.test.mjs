// Sound pairs, conversations and goals inside the course; letters at work; what the tutor remembers.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
const { COURSES } = await import('../js/data/courses/index.js');
const P = await import('../js/data/packs.js');
const L = await import('../js/core/lessons.js');
const X = await import('../js/core/exercises.js');
const G = await import('../js/core/goals.js');
const M = await import('../js/core/memory.js');
const N = await import('../js/core/next.js');
const { ensureCourse, recordAnswer } = await import('../js/core/learner.js');
const { buildDailyLesson, exerciseForCard } = await import('../js/core/session.js');
const { defaultState } = await import('../js/core/store.js');
const { strandMix } = await import('../js/core/curriculum.js');
const { learnerBrief } = await import('../js/core/tutor.js');
const { pathsOf } = await import('../js/core/talk.js');
const root = new URL('../', import.meta.url), read = p => JSON.parse(readFileSync(new URL(p, root), 'utf8'));
P.setPackFetcher(async p => read(p));
const seeded = (a = 7) => () => { a = (a * 16807) % 2147483647; return a / 2147483647; };

test('sound pairs: two different words, two meanings, two transcriptions, taken from the word list', () => {
  const files = readdirSync(new URL('data/pairs/', root)); assert.ok(files.length >= 130, `${files.length} languages`);
  for (const f of files) {
    const d = read(`data/pairs/${f}`), words = new Set(read(`data/vocab/${f}`).words.map(r => r[0])), keys = d.contrasts.map(c => c.key);
    assert.match(d.license, /CC BY-SA/); assert.equal(new Set(keys).size, keys.length, f);
    for (const c of d.contrasts) { assert.ok(c.pairs.length >= 2 && c.name); for (const [a, b, ga, gb, ia, ib] of c.pairs) assert.ok(words.has(a) && words.has(b) && a !== b && ga && gb && ga !== gb && ia && ib && ia !== ib, `${f} ${a}/${b}`); }
  }
});

test('a unit has a sound step and a conversation step; a finished unit stays finished without them', async () => {
  const c = await P.ensureCourse('ru'), st = defaultState(); ensureCourse(st, 'ru');
  const all = L.courseOutline(c).sections.flatMap(s => s.units.flatMap(u => u.lessons)), sounds = all.filter(l => l.kind === 'sounds'), talks = all.filter(l => l.kind === 'talk');
  assert.ok(sounds.length >= 4); assert.equal(talks.length, Object.values(c.talk.levels).flatMap(d => d.talks).length, 'every conversation is a step exactly once');
  assert.equal(new Set(talks.map(l => L.talkOf(c, l.id).talk)).size, talks.length);
  for (const l of talks) { const t = L.talkOf(c, l.id); assert.equal(c.units.find(u => u.n === l.unit).level, t.level); assert.ok(pathsOf(t.talk) > 1); assert.ok(L.lessonAfter(c, l.id)); }
  const b = L.buildUnitLesson(st, c, sounds[0].id, { tts: true }); assert.deepEqual(b.blocks.map(x => x.id), ['sounds', 'say']);
  const quiet = L.buildUnitLesson(st, c, sounds[0].id, { tts: false }).blocks[0].items[0]; assert.ok(quiet.prompt.startsWith('[') && !quiet.audio, 'without a voice the transcription is the question');
  const unit = c.units.find(u => u.n === talks[0].unit); for (const l of L.unitLessons(c, unit)) if (!l.extra) L.markLessonDone(st, 'ru', l.id, 0.7);
  assert.equal(L.unitComplete(st, c, unit), true);
});

test('a sound pair is scheduled, comes back in review, and only the exact word is right', async () => {
  const c = await P.ensureCourse('yo'), s = X.pairSounds(c)[0], e = X.minimalPairExercise(c, s, 0, seeded());
  assert.ok(e.choices.includes(e.answer[0]) && e.audio === e.answer[0]);
  const st = defaultState(); recordAnswer(st, e, { verdict: 'wrong', given: e.choices.find(x => x !== e.answer[0]) });
  const back = exerciseForCard(c, e.cardId, st.cards[e.cardId], { tts: true }); assert.deepEqual([...back.choices].sort(), [...e.choices].sort());
  assert.equal(X.minimalPairExercise(c, s, 99), null);
});

test('goals change words, situations and sound work, not only minutes', async () => {
  const c = await P.ensureCourse('es'), plan = goals => { const st = defaultState(); ensureCourse(st, 'es').goals = goals; return buildDailyLesson(st, c, 20, { tts: true, rnd: seeded() }); };
  const words = p => p.blocks.find(b => b.id === 'new').intro.items, fits = (p, g) => words(p).filter(v => G.fitsGoal([g], { cat: v.cat })).length;
  assert.ok(fits(plan(['travel']), 'travel') > fits(plan([]), 'travel'), 'travel words come first'); const has = (p, cat) => words(p).some(v => v.cat === cat); assert.ok(has(plan(['family']), 'family') && !has(plan(['travel']), 'family'), 'another goal, other words');
  const n = p => p.blocks.find(b => b.id === 'sounds')?.items.length || 0; assert.equal(n(plan([])), 3); assert.equal(n(plan(['pronunciation'])), 8);
  assert.deepEqual(G.goalsOf({ goals: ['travel'], path: { objectives: ['culture'] } }), ['travel']); assert.deepEqual(G.goalsOf({ path: { objectives: ['culture', 'gone'] } }), ['culture']);
  const one = strandMix(['conversational'], [], 3), two = strandMix(['conversational', 'travel'], [], 3); assert.ok(two.output > one.output, 'goals that agree add up');
  const list = [{ title: 'A poem' }, { title: 'At the hotel' }]; assert.equal(G.goalFirst(['travel'], list)[0].title, 'At the hotel'); assert.equal(G.goalFirst([], list), list);
});

test('a conversation is suggested when there has been none, and one that fits the goal', async () => {
  const c = await P.ensureCourse('es'), st = defaultState(), cs = ensureCourse(st, 'es'); cs.goals = ['travel'];
  assert.equal(N.talkDue(st, c), null, 'not before the first lessons');
  for (const u of L.orderedUnits(c).slice(0, 2)) for (const l of L.unitLessons(c, u).slice(0, 2)) L.markLessonDone(st, 'es', l.id, 1);
  const s = N.nextStep(st, c); assert.match(s.href, /^#\/talk\/es\/A1-\d$/); assert.match(s.why, /travel/);
  st.conversations.push({ t: Date.now(), courseId: 'es', scenario: 'x' }); assert.equal(N.talkDue(st, c), null, 'not again within three days');
});

test('letters: every letter of a word is known, the first letter is right, and the tiles make the word', async () => {
  for (const id of ['ru', 'ka', 'arz', 'el', 'he']) {
    const c = await P.ensureCourse(id), l = L.courseOutline(c).sections.flatMap(s => s.units.flatMap(u => u.lessons)).filter(x => x.kind === 'letters')[1];
    const b = L.buildUnitLesson(defaultState(), c, l.id, { tts: true }).blocks, w = b.find(x => x.id === 'letterwords').items;
    for (const x of b) assert.deepEqual(L.wordsMet(x), [], 'a letters block ends without a word list (every letters lesson stopped here until 0.10.1232)');
    assert.equal(b.find(x => x.id === 'trace').items.length, 6, id); assert.ok(w.some(e => e.type === 'spell') && w.some(e => e.type === 'letterhear'), id);
    for (const e of w) if (e.type === 'spell') { assert.deepEqual([...e.tokens].sort(), [...e.answer[0]].sort()); assert.notEqual(e.tokens.join(''), e.answer[0]); } else { assert.equal([...e.answer[0].normalize('NFC')].length, 1, `${id} ${e.audio}: one letter, not a combination (${e.answer[0]})`); assert.equal(e.answer[0].normalize('NFD')[0], e.audio.normalize('NFD')[0], `${id} ${e.audio}`); assert.equal(new Set(e.choices).size, 4); }
  }
});

test('the tutor remembers: corrections, topics and the chat, within limits, and forgets when asked', async () => {
  const c = await P.ensureCourse('es'), st = defaultState(); ensureCourse(st, 'es').goals = ['family'];
  const p = M.replyParts('¡Qué bien!\n✎ “soy cansado” → “estoy cansado”\nEN: How nice!'); assert.deepEqual(p, { main: '¡Qué bien!', fix: '“soy cansado” → “estoy cansado”', en: 'How nice!' });
  assert.equal(M.noteFix(st, 'es', 'Soy cansado', p.fix), true); for (const x of ['No errors.', 'No errors. Great job!', 'Perfect!', 'Your sentence is correct.', 'Nothing to correct.']) assert.equal(M.noteFix(st, 'es', 'Hola', x), false, x);
  { const t = defaultState(); ['Correct: “estoy cansado”', 'No article here', 'Nothing → nada', 'Great, but use “estoy”', 'Correct form is estoy'].forEach((x, i) => assert.equal(M.noteFix(t, 'es', `said ${i}`, x), true, `a real correction is kept: ${x}`)); }
  M.saveTalk(st, 'es', { topic: 'Ordering food', level: 'A2', msgs: [{ role: 'user', content: '(cue)', cue: true }, { role: 'assistant', content: 'Hola' }, { role: 'user', content: 'Soy cansado' }] });
  assert.equal(M.talksOf(st, 'es')[0].msgs.length, 2);
  { const t = defaultState(), m = [{ role: 'user', content: 'Hola' }]; M.saveTalk(t, 'es', { topic: 'x', msgs: m }, 5); m.push({ role: 'assistant', content: 'Hola' }); M.saveTalk(t, 'es', { topic: 'x', msgs: m }, 5); assert.equal(M.talksOf(t, 'es').length, 1, 'saved again, not twice'); assert.equal(M.talksOf(t, 'es')[0].msgs.length, 2); } assert.equal(M.saveTalk(st, 'es', { topic: 'x', msgs: [{ role: 'assistant', content: 'Hola' }] }), false, 'nothing said, nothing kept');
  const brief = learnerBrief(st, c); for (const x of ['Soy cansado', 'Ordering food', 'family', 'Current course unit']) assert.ok(brief.includes(x), x);
  M.saveTutorChat(st, 'es', Array.from({ length: 50 }, (_, i) => ({ role: i % 2 ? 'assistant' : 'user', content: 'a'.repeat(3000), failed: i === 49 })));
  assert.equal(M.tutorChat(st, 'es').length, M.LIMITS.chat); assert.equal(M.tutorChat(st, 'es')[0].content.length, 1500); assert.equal(M.forModel(M.tutorChat(st, 'es'))[0].role, 'user');
  M.forget(st, 'es', 'tutor'); assert.equal(M.tutorChat(st, 'es').length, 0);
  assert.ok(N.learnerFacts(st, c)[0].text.startsWith('Best next step'));
});

test('without a voice every sound lesson works from transcriptions or recordings', async () => {
  for (const id of ['es', 'fr', 'de', 'arb', 'arz', 'zh', 'el', 'hi', 'tr', 'bn']) {
    const c = await P.ensureCourse(id);
    for (const l of L.courseOutline(c).sections.flatMap(s => s.units.flatMap(u => u.lessons)).filter(x => x.kind === 'sounds')) {
      const items = L.buildUnitLesson(defaultState(), c, l.id, { tts: false }).blocks.flatMap(b => b.items); assert.ok(items.length, `${id} ${l.id}`);
      for (const e of items) assert.ok(e.prompt || e.audioUrl, `${id} ${l.id}: nothing to see or hear`);
    }
  }
});

test('a goal never crowds out the current unit, nor brings in texts above the level first', async () => {
  const c = await P.ensureCourse('es');
  for (const goal of ['family', 'travel']) for (const minutes of [5, 10, 30]) {
    const st = defaultState(), cs = ensureCourse(st, 'es'); cs.goals = [goal];
    st.log = Array.from({ length: 40 }, (_, i) => ({ c: 'es', t: Date.now() - 1000, ok: i % 5 < 3 }));
    const plan = buildDailyLesson(st, c, minutes, { tts: true }), fresh = plan.blocks.find(b => b.id === 'new')?.intro.items || [], input = plan.blocks.find(b => b.id === 'input');
    assert.ok(fresh.some(v => v.u === plan.unit.n), `${goal} ${minutes}: a word of the current unit`);
    if (input?.context) assert.ok(input.context.d.level.startsWith('A1'), `${goal} ${minutes}: ${input.context.d.level}`);
  }
});
