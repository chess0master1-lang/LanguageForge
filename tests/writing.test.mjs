// Feedback on free writing without AI: what is counted, and spelling questions only where they were measured to be right.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
const root = new URL('../', import.meta.url), P = await import('../js/data/packs.js'), W = await import('../js/core/writing.js');
P.setPackFetcher(async p => { if (!existsSync(new URL(p, root))) throw Object.assign(new Error(p), { status: 404 }); return JSON.parse(readFileSync(new URL(p, root), 'utf8')); });

test('a misspelled word is questioned with the word meant; right words, names and elided words are not', async () => {
  const it = await P.ensureCourse('it'), s = await W.writingSources(it), q = t => W.spelling(it, t, s).slips.map(x => `${x.word}>${x.to}`);
  assert.deepEqual(q('Ieri ho mangatо'.replace('о', 'o') + ' una pizza con la mia famigla.'), ['mangato>mangiato', 'famigla>famiglia']);
  assert.deepEqual(q("L'uomo cercò il cerco della ruota e i tasti. Vado con Tizianella dall'amico."), []);
  const es = await P.ensureCourse('es'), e = await W.writingSources(es), r = W.spelling(es, 'Mañana voy al jardin con mi familia.', e).slips; assert.deepEqual(r, [{ word: 'jardin', to: 'jardín', marks: true, known: false }]);
});

test('sentences, small letters and doubled words are counted, dates and abbreviations left alone', async () => {
  const de = await P.ensureCourse('de'), m = t => W.mechanics(de, t);
  assert.deepEqual(m('ich wohne hier. Das ist ist gut! wir essen am 5. august usw. und gehen.'), { words: 14, sentences: 3, small: ['ich', 'wir'], doubled: ['ist'] });
  assert.equal(m('Er wohnt hier').sentences, 1); assert.equal(m('').words, 0);
  const zh = await P.ensureCourse('zh'), z = W.mechanics(zh, '我喜欢学习中文。你呢？'); assert.equal(z.sentences, 2); assert.ok(z.words >= 5 && z.words <= 8, String(z.words)); assert.deepEqual(z.small, []);
});

test('without a word list nothing is questioned, and the app says why', async () => {
  const sw = await P.ensureCourse('sw'), s = await W.writingSources(sw); assert.equal(s.words, null); assert.equal(s.offline, false); assert.deepEqual(W.spelling(sw, 'Ninapenda kusomaa vitabuu', s).slips, []);
});

test('every word put into a list is found again, and few others', () => {
  const words = Array.from({ length: 4000 }, (_, i) => `w${(i * 7919).toString(36)}ñ`), m = Math.ceil(words.length * 7 / 8), b = new Uint8Array(m);
  for (const w of words) for (const i of W.bloomBits(w, m * 8, 5)) { assert.ok(i >= 0 && i < m * 8 && Number.isInteger(i)); b[i >> 3] |= 1 << (i & 7); }
  const data = { k: 5, bits: Buffer.from(b).toString('base64') }; assert.ok(words.every(w => W.inWords(data, w))); assert.ok(words.filter(w => W.inWords(data, `${w}x`)).length < 320);
  for (const f of readdirSync(new URL('data/words/', root))) { const d = JSON.parse(readFileSync(new URL(`data/words/${f}`, root), 'utf8')); assert.equal(`${d.id}.json`, f); assert.ok(d.license && d.source && d.n >= 20000 && d.bits.length < 420000, f); }
});

test('letters, direct speech, dots and addresses are not mistaken for sentences without a capital', async () => {
  const m = async (id, t) => { const x = W.mechanics(await P.ensureCourse(id), t); return [x.sentences, x.small]; };
  for (const [id, t, n] of [['de', 'Liebe Anna,\nwie geht es dir? Mir geht es gut.', 2], ['de', '- frische Milch\n- brot', 1], ['de', '„Komm her!“ rief er laut.', 1], ['cs', '„Pojď sem!“ řekl otec.', 1], ['fr', '« Viens ! » dit-il.', 1], ['es', '—¡Ven aquí! —dijo Juan.', 1],
    ['ru', '— Привет! — сказал он.', 1], ['pl', '– Chodź! – powiedział.', 1], ['de', 'Ich weiß nicht... vielleicht morgen.', 1], ['ru', 'Я не знаю… может быть.', 1], ['de', 'Meine Adresse ist www.beispiel.de und anna@example.com, bitte.', 1], ['el', 'Τι ώρα είναι; Πού είσαι; Θέλω νερό.', 3], ['my', 'ကျွန်တော် ကျောင်းသားပါ။ နေကောင်းလား။', 2]])
    assert.deepEqual(await m(id, t), [n, []], `${id}: ${t}`);
  assert.deepEqual(await m('de', 'Wir gehen! dann essen wir.'), [2, ['dann']]); assert.equal((await m('th', 'ผมชอบกินข้าว ผมไปตลาด'))[0], null);
  for (const [id, t] of [['vi', 'Trời xanh xanh.'], ['tl', 'Nag-aaral ako araw araw.'], ['it', 'Un caffè caldo caldo.'], ['hu', 'Már már kész.']]) assert.deepEqual(W.mechanics(await P.ensureCourse(id), t).doubled, [], t);
});

test('Greek accents, capitals, nouns, the alphabet of the writer, and words nobody knows', async () => {
  const go = async (id, t) => { const c = await P.ensureCourse(id), r = W.spelling(c, t, await W.writingSources(c)); return [r.slips.map(x => `${x.word}>${x.to}`), r.unknown]; };
  assert.deepEqual((await go('el', 'Ποιος είναι ο άνθρωπός σου; Το πρόβλημά μου είναι μεγάλο. ΚΑΛΗΜΕΡΑ ΦΙΛΟΙ ΜΟΥ. ΕΙΜΑΙ ΕΔΩ.'))[0], []);
  assert.deepEqual((await go('de', 'Das ist meine famlie und mein freunt.'))[0], ['famlie>Familie', 'freunt>Freund']);
  assert.deepEqual((await go('sr', 'Ја волим шкоклу.'))[0], ['шкоклу>школу']);
  assert.deepEqual(await go('de', 'asdfgh lkjhg'), [[], ['asdfgh', 'lkjhg']]);
  assert.ok((await go('it', 'La mia citta è bella e il caffe è buono.'))[0].includes('citta>città'));
  assert.deepEqual(await go('it', 'Scrivimi a maria.rossi@esempio.it, grazie.'), [[], []]);
});

test('sentence ends: Urdu marks, short last words, numbers; clipped words need no capital', async () => {
  const m = async (id, t) => { const x = W.mechanics(await P.ensureCourse(id), t); return [x.sentences, x.small]; };
  for (const [id, t, n, small] of [['ur', 'میں پاکستان سے ہوں۔ میں طالب علم ہوں۔ آپ کیسے ہیں؟', 3, []], ['nl', "'s Avonds kijk ik tv. 's Morgens drink ik koffie. ’t Is koud!", 3, []], ['af', "'n Man loop in die straat. 'n Vrou sing.", 2, []],
    ['de', 'Ich bin müde. ich gehe nach Haus. dann esse ich Brot. es ist gut.', 4, ['ich', 'dann', 'es']], ['it', 'Mi chiamo Anna. ho un cane. il cane è blu. mi piace.', 4, ['ho', 'il', 'mi']],
    ['es', 'Me llamo Ana. Tengo 20. Vivo en Madrid.', 3, []], ['fr', "Je suis né en 1995. J'habite à Paris. Je me lève à 7 h. Je mange.", 4, []], ['de', 'Ich bin 20. Ich wohne in Berlin.', 2, []],
    ['de', 'Wir essen am 5. August mit Dr. Weiß und A. Müller Brot, Käse usw. und gehen.', 1, []], ['cs', 'Přijedu 5. srpna v 8 hodin.', 1, []]]) assert.deepEqual(await m(id, t), [n, small], `${id}: ${t}`);
});

test('the commonest missing accents are found, and a word that exists is not called unknown', async () => {
  const go = async (id, t) => { const c = await P.ensureCourse(id); return W.spelling(c, t, await W.writingSources(c)).slips.map(x => `${x.word}>${x.to}${x.known ? ' known' : ''}`); };
  const es = await go('es', 'Aqui vivo yo. Yo tambien.'); assert.ok(es.some(x => x.startsWith('Aqui>Aquí')) && es.some(x => x.startsWith('tambien>también')), es.join());
  assert.ok((await go('pt', 'Eu tambem vou.')).some(x => x.startsWith('tambem>também'))); assert.deepEqual(await go('it', 'La mia citta è bella.'), ['citta>città known']); assert.deepEqual(await go('ru', 'Смелые воины защищали город.'), []);
  const it = await P.ensureCourse('it'); assert.ok(W.wordsOf(it, "la mia 'famigla' oggi").has('famigla')); assert.ok(W.wordsOf(await P.ensureCourse('ca'), 'una pel·licula').has('pel·licula'));
});
