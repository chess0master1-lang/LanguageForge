// The most frequent words show their everyday meaning first (scripts/vocab/fix_han_glosses.py, apply_overrides.py).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const root = new URL('../', import.meta.url), words = id => JSON.parse(readFileSync(new URL(`data/vocab/${id}.json`, root), 'utf8')).words;

test('frequent words open with their usual meaning, not a rare or archaic one', () => {
  const want = { zh: { 太: /^too/, 喝: /drink/, 每: /every|each/, 听: /listen/, 日: /day|sun/, 四: /four/ },
    yue: { 日: /^day/, 來: /come/, 四: /four/, 每: /every|each/, 世界: /world/, 搵: /look for/, 唔: /^not/ },
    it: { dei: /^of the/, alla: /^to the|^at the/ }, ja: { どこ: /^where/ }, es: { es: /\bis\b/ }, fr: { suis: /^I am/ } };
  for (const [id, m] of Object.entries(want)) {
    const g = new Map(words(id).map(w => [w[0], w[1]]));
    for (const [w, rx] of Object.entries(m)) if (g.has(w)) assert.match(g.get(w), rx, `${id} ${w}`);
  }
});

test('every reviewed meaning is the one installed', () => {
  const dir = new URL('scripts/vocab/authored/', root), off = [];
  for (const id of ['zh', 'yue', 'it', 'es', 'ja', 'fr', 'pt', 'de', 'ru', 'nl', 'pl', 'arb', 'tr', 'cs', 'hu', 'ca', 'fi', 'bn', 'hy', 'gl', 'mr', 'th', 'my', 'jv', 'da', 'nb', 'uk', 'is', 'sv', 'vi', 'lb', 'ko']) {
    assert.ok(readdirSync(dir).includes(`${id}.override.tsv`));
    const g = new Map(words(id).map(w => [w[0], w[1]]));
    const last = new Map(readFileSync(new URL(`${id}.override.tsv`, dir), 'utf8').split(/\r?\n/).filter(l => l && l[0] !== '#').map(l => l.split('\t')).map(p => [p[0], p[2]]));
    for (const [w, t] of last) if (t === '-' ? g.has(w) : g.has(w) && g.get(w) !== t) off.push(`${id} ${w}: ${g.get(w)}`);
  }
  assert.deepEqual(off, []);
});

test('no core-word list opens a word with an obscenity or a slur (scripts/vocab/strip_vulgar.py)', () => {
  const off = [];
  for (const e of JSON.parse(readFileSync(new URL('data/vocab/index.json', root), 'utf8')))
    for (const w of words(e.id)) if (/^(to )?(fuck|cunt|twat|nigger|faggot|motherfuck|shit\b|whore|slut)/i.test(w[1] || '')) off.push(`${e.id} ${w[0]}: ${w[1]}`);
  assert.deepEqual(off, []);
});
