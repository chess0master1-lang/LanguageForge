// Feedback on free writing without AI: what is counted, and spelling questions only where they were measured to be right.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
const root = new URL('../', import.meta.url), P = await import('../js/data/packs.js'), W = await import('../js/core/writing.js');
P.setPackFetcher(async p => { if (!existsSync(new URL(p, root))) throw Object.assign(new Error(p), { status: 404 }); return JSON.parse(readFileSync(new URL(p, root), 'utf8')); });

test('a misspelled word is questioned with the word meant; right words, names and elided words are not', async () => {
  const it = await P.ensureCourse('it'), s = await W.writingSources(it), q = t => W.spelling(it, t, s).map(x => `${x.word}>${x.to}`);
  assert.deepEqual(q('Ieri ho mangatо'.replace('о', 'o') + ' una pizza con la mia famigla.'), ['mangato>mangiato', 'famigla>famiglia']);
  assert.deepEqual(q("L'uomo cercò il cerco della ruota e i tasti. Vado con Tizianella dall'amico."), []);
  const es = await P.ensureCourse('es'), e = await W.writingSources(es), r = W.spelling(es, 'Mañana voy al jardin con mi familia.', e); assert.deepEqual(r, [{ word: 'jardin', to: 'jardín', marks: true }]);
});

test('sentences, small letters and doubled words are counted, dates and abbreviations left alone', async () => {
  const de = await P.ensureCourse('de'), m = t => W.mechanics(de, t);
  assert.deepEqual(m('ich wohne hier. Das ist ist gut! wir essen am 5. august usw. und gehen.'), { words: 14, sentences: 3, small: ['ich', 'wir'], doubled: ['ist'] });
  assert.equal(m('Er wohnt hier').sentences, 1); assert.equal(m('').words, 0);
  const zh = await P.ensureCourse('zh'), z = W.mechanics(zh, '我喜欢学习中文。你呢？'); assert.equal(z.sentences, 2); assert.ok(z.words >= 5 && z.words <= 8, String(z.words)); assert.deepEqual(z.small, []);
});

test('without a word list nothing is questioned, and the app says why', async () => {
  const sw = await P.ensureCourse('sw'), s = await W.writingSources(sw); assert.equal(s.words, null); assert.equal(s.offline, false); assert.deepEqual(W.spelling(sw, 'Ninapenda kusomaa vitabuu', s), []);
});

test('every word put into a list is found again, and few others', () => {
  const words = Array.from({ length: 4000 }, (_, i) => `w${(i * 7919).toString(36)}ñ`), m = Math.ceil(words.length * 7 / 8), b = new Uint8Array(m);
  for (const w of words) for (const i of W.bloomBits(w, m * 8, 5)) { assert.ok(i >= 0 && i < m * 8 && Number.isInteger(i)); b[i >> 3] |= 1 << (i & 7); }
  const data = { k: 5, bits: Buffer.from(b).toString('base64') }; assert.ok(words.every(w => W.inWords(data, w))); assert.ok(words.filter(w => W.inWords(data, `${w}x`)).length < 320);
  for (const f of readdirSync(new URL('data/words/', root))) { const d = JSON.parse(readFileSync(new URL(`data/words/${f}`, root), 'utf8')); assert.equal(`${d.id}.json`, f); assert.ok(d.license && d.source && d.n >= 20000 && d.bits.length < 420000, f); }
});
