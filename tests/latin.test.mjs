// Serbian and Uzbek are taught in Latin letters: Cyrillic sources are rewritten by rule (js/core/forms.js latinOf), and word forms lead to their base word.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { latinOf, wordKey, baseOf } from '../js/core/forms.js';
const read = p => JSON.parse(readFileSync(new URL('../' + p, import.meta.url), 'utf8'));

test('Cyrillic to Latin by the official letter rules, capitals kept, other languages untouched', () => {
  for (const [a, b] of [['Љубав и Његош', 'Ljubav i Njegoš'], ['ЏЕП', 'DŽEP'], ['ЉУБАВ', 'LJUBAV'], ['Ђорђе, ћерка и џак!', 'Đorđe, ćerka i džak!']]) assert.equal(latinOf('sr', a), b);
  for (const [a, b] of [['Ташқарига чиқмоқчи эмасман.', 'Tashqariga chiqmoqchi emasman.'], ['Елена ерда', 'Yelena yerda'], ['поезд', 'poyezd'], ['келдим', 'keldim'], ['лицей, цирк, концерт', 'litsey, sirk, konsert'], ['Ўзбек тоғи', "O'zbek tog'i"], ['сентябрь, Октябрь', 'sentabr, Oktabr'], ['маъно', "ma'no"], ['ШОҲ', 'SHOH']]) assert.equal(latinOf('uz', a), b);
  assert.equal(latinOf('ru', 'Любовь'), 'Любовь'); assert.equal(latinOf('sr', 'Beograd 2'), 'Beograd 2');
});

test('no Cyrillic in the passages, texts and sentences of the two courses', () => {
  const cyr = /[\u0400-\u04FF]/;
  for (const id of ['sr', 'uz']) for (const t of read(`data/belebele/${id}.json`).passages) assert.ok(!cyr.test(t.text + JSON.stringify(t.qs)), `${id} ${t.id}`);
  assert.ok(!cyr.test(JSON.stringify(read('data/texts/sr.json').texts ?? read('data/texts/sr.json')))); for (const r of read('data/packs/uzb.json').s) assert.ok(!cyr.test(r[1]), r[1]);
});

test('an inflected form leads to its base word; dictionary marks and Cyrillic do not stand in the way', () => {
  const base = (id, w) => baseOf(read(`data/forms/${id}.json`), w).map(x => x.base);
  assert.ok(base('it', 'piaccio').includes('piacere')); assert.ok(base('de', 'Ging').includes('gehen')); assert.ok(!base('nl', "m'n").includes('het')); assert.ok(base('ru', 'книгу').includes('книга')); assert.deepEqual(base('it', 'xyzzyq'), []); assert.deepEqual(baseOf(null, 'a'), []);
  assert.equal(wordKey('ru', 'кома́р'), 'комар'); assert.equal(wordKey('tr', 'Işık İçin'), 'ışık için'); assert.equal(wordKey('arb', 'كِتَاب'), 'كتاب'); assert.equal(wordKey('sr', 'Љубав'), 'ljubav'); assert.equal(wordKey('uz', 'O‘zbek'), "o'zbek");
  for (const f of readdirSync(new URL('../data/forms/', import.meta.url))) { const d = read('data/forms/' + f); assert.ok(d.license && d.words.length && d.words.every(w => w.length === 3 && w[2] && !/[:\s]{2}|:/.test(w[2])), f); }
});
