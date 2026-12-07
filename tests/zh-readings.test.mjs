// Mandarin data shows Mandarin: no Southern Min, Cantonese or Dungan rows from Wiktionary's "Chinese" tables (scripts/vocab/fix_zh_readings.py).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { setPackFetcher, ensureCourse } from '../js/data/packs.js';

const root = new URL('../', import.meta.url), json = p => JSON.parse(readFileSync(new URL(p, root), 'utf8'));
setPackFetcher(async p => json(p));
const han = /\p{Script=Han}/u;
const foreign = s => /[\u0302\u030d\u030b\u0358\u0303\u207f\d\u2070-\u209f\u00b9\u00b2\u00b3]|--/u.test(s.normalize('NFD')) || /(^|[^a-z])(chh|ph|th|kh)|[ptkh](?=[-,/ ]|$)/i.test(s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''));

test('Mandarin dictionary, topics and course words carry pinyin only', async () => {
  const bad = [];
  for (const [en, rows] of Object.entries(json('data/dict/zh.json').en)) for (const r of rows) if (!han.test(r[0]) || (r[3] && foreign(r[3]))) bad.push(`${en}: ${r[0]} ${r[3]}`);
  for (const u of json('data/topics/zh.json').units) for (const w of u.words) if (!han.test(w.t) || (w.tr && foreign(w.tr))) bad.push(`${u.id}: ${w.t} ${w.tr}`);
  for (const v of (await ensureCourse('zh')).vocab) if (v.tr && foreign(v.tr)) bad.push(`unit ${v.u}: ${v.t} ${v.tr}`);
  assert.deepEqual(bad, []);
  const one = json('data/topics/zh.json').units.find(u => u.id === 'numbers').words;
  assert.deepEqual(one.slice(0, 3).map(w => w.tr), ['yī', 'èr', 'sān']);
});

test('no language code is shown as a reading', () => {
  for (const p of ['data/dict/nan.json', 'data/topics/nan.json', 'data/vocab/nan.json']) assert.ok(!readFileSync(new URL(p, root), 'utf8').includes('"zh-min-nan"'), p);
});

// Serbian: the course is declared sr-Latn and its lessons are in Latin, so its lists are too (changed 7 Dec 2026; they were Cyrillic)
test('Croatian, Bosnian, Serbian and Western Punjabi words are in the script the course teaches', () => {
  for (const [id, wrong] of [['hr', /\p{Script=Cyrillic}/u], ['bos', /\p{Script=Cyrillic}/u], ['sr', /\p{Script=Cyrillic}/u], ['pnb', /\p{Script=Gurmukhi}/u]]) {
    assert.deepEqual(json(`data/topics/${id}.json`).units.flatMap(u => u.words.map(w => w.t)).filter(t => wrong.test(t)), [], id);
    assert.deepEqual(Object.values(json(`data/dict/${id}.json`).en).flat().map(r => r[0]).filter(t => wrong.test(t)), [], id);
  }
});
