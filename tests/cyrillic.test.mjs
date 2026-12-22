// Serbian Cyrillic: the letters convert both ways, and each step asks only for letters already met.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
const { cyrillicOf, cyrillicSession, CYRILLIC_STEPS } = await import('../js/core/cyrillic.js'), { latinOf } = await import('../js/core/forms.js'), { smartGrade } = await import('../js/core/checker.js');
const P = await import('../js/data/packs.js'); P.setPackFetcher(async p => JSON.parse(readFileSync(new URL(`../${p}`, import.meta.url), 'utf8')));

test('Latin to Cyrillic: digraphs, seams, capitals, Roman numerals and foreign names', () => {
  for (const [l, c] of [['Ljubav i konj', 'Љубав и коњ'], ['džep', 'џеп'], ['DŽEP', 'ЏЕП'], ['nadživeti', 'надживети'], ['injekcija', 'инјекција'], ['konjugacija', 'конјугација'], ['konju', 'коњу'], ['Đorđe, čaša!', 'Ђорђе, чаша!'], ['XIX vek', 'XIX век'], ['Washington', 'Washington']]) assert.equal(cyrillicOf(l), c, l);
});

test('the reading passages survive the way to Cyrillic and back', () => {
  const ps = JSON.parse(readFileSync(new URL('../data/belebele/sr.json', import.meta.url), 'utf8')).passages.map(p => p.text); let bad = 0, n = 0;
  for (const w of ps.join(' ').match(/\p{L}+/gu)) { n++; if (latinOf('sr', cyrillicOf(w)) !== w.normalize('NFC')) bad++; } assert.ok(n > 5000 && bad / n < 0.001, `${bad}/${n}`);
});

test('thirty letters once each; words use only letters met; the Latin answer is accepted', async () => {
  const all = CYRILLIC_STEPS.flatMap(s => s.letters.map(l => l[0])); assert.equal(all.length, 30); assert.equal(new Set(all).size, 30); for (const s of CYRILLIC_STEPS) for (const [c, l] of s.letters) { assert.equal(cyrillicOf(l), c); assert.equal(latinOf('sr', c), l); }
  const sr = await P.ensureCourse('sr'), met = new Set();
  for (let n = 0; n < 5; n++) {
    CYRILLIC_STEPS[n].letters.forEach(l => met.add(l[0])); const items = cyrillicSession(sr, n), words = items.filter(x => x.input === 'text'); assert.ok(words.length >= 6, `step ${n + 1}: ${words.length} words`);
    for (const x of words) { assert.ok([...x.prompt.toLowerCase()].every(c => met.has(c)), x.prompt); assert.equal(smartGrade(x.answer[0], x, sr).verdict, 'correct'); if (x.prompt.toLowerCase() !== x.answer[0]) assert.equal(smartGrade(x.prompt, x, sr).verdict, 'wrong', 'copying the prompt is no answer'); }
    for (const x of items.filter(x => x.input === 'choice')) { assert.equal(new Set(x.choices).size, 4); assert.ok(x.choices.includes(x.answer[0])); }
  }
  const s = cyrillicSession(sr, 5); assert.equal(s.length, 10); for (const x of s) { assert.ok(!/[a-zčćšžđ]/i.test(x.prompt), x.prompt); assert.equal(smartGrade(x.answer[0], x, sr).verdict, 'correct'); }
});

test('another letter is another answer; a plain keyboard and dj are accepted', () => {
  const g = (a, t) => smartGrade(t, { strict: 'letters', answer: [a], mode: 'target' }, { script: 'latin' }).verdict;
  assert.deepEqual([['kuća', 'kuća'], ['kuća', 'kuca'], ['kuća', 'kuča'], ['sutra', 'cutra'], ['vreme', 'breme'], ['među', 'medju'], ['Dođe.', 'dodje'], ['među', 'medu'], ['kuća', '']].map(x => g(...x)), ['correct', 'accent', 'wrong', 'wrong', 'wrong', 'correct', 'correct', 'accent', 'wrong']);
});

test('foreign names and abbreviations stay in Latin letters; meanings are whole and belong to the word', async () => {
  for (const [a, b] of [['Cirque du Soleil je cirkus', 'Cirque du Soleil је циркус'], ['u emisiji Shark Tank', 'у емисији Shark Tank'], ['Raju Xandelval', 'Raju Xandelval'], ['piše PECTOPAH', 'пише РЕСТОРАН'], ['DNK i SAD', 'ДНК и САД'], ['5 km', '5 km'], ['ip', 'ип']]) assert.equal(cyrillicOf(a), b);
  const sr = await P.ensureCourse('sr'), wrong = /Meaning: (girl|evening|month|finger|big|man|please|welcome)$/;
  for (let k = 0; k < 60; k++) for (const x of cyrillicSession(sr, k % 6)) { const s = x.sub || ''; assert.equal((s.match(/\(/g) || []).length, (s.match(/\)/g) || []).length, s); if (wrong.test(s)) assert.ok(!['treba', 'jesen', 'datum', 'opipati', 'bre', 'svideti', 'primiti'].includes(x.answer[0]), `${x.answer[0]} ${s}`); }
});

test('names before numerals and beside foreign names are converted; dj and missing marks go together', () => {
  for (const [a, b] of [['kralj Luj XVI', 'краљ Луј XVI'], ['Apolo X', 'Аполо X'], ['U New Yorku je hladno.', 'У New Yorku је хладно.'], ['Gospodin Wilson je ovde.', 'Господин Wilson је овде.']]) assert.equal(cyrillicOf(a), b);
  const g = (a, t) => smartGrade(t, { strict: 'letters', answer: [a], mode: 'target' }, { script: 'latin' }).verdict; assert.equal(g('rođače', 'rodjace'), 'accent'); assert.equal(g('Dođi u kuću.', 'dodji u kucu'), 'accent'); assert.equal(g('rođače', 'rodjaće'), 'wrong');
});
