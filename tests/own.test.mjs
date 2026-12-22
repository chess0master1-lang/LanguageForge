// The learner's own texts and subtitles.
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseOwn, pieces, coverage } from '../js/core/own.js';
import { cardId } from '../js/core/learner.js';
import { defaultState } from '../js/core/store.js';
import { loadCourse } from '../js/data/courses/registry.js';

test('subtitles keep their times, lose their markup, and rolling repeats appear once', () => {
  const srt = '\uFEFF1\r\n00:00:01,500 --> 00:00:03,000\r\n<i>Hola,</i>\r\n¿qué tal?\r\n\r\n2\r\n00:00:03,000 --> 00:00:04,000\r\nHola, ¿qué tal?\r\n\r\n3\r\n01:00:04,250 --> 01:00:05,000\r\n{\\an8}Bien.\r\n';
  assert.deepEqual(parseOwn(srt), [{ t: 'Hola, ¿qué tal?', start: 1.5, end: 3 }, { t: 'Bien.', start: 3604.25, end: 3605 }]);
  assert.deepEqual(parseOwn('WEBVTT\n\n00:01.000 --> 00:02.500 align:start\nUno\n'), [{ t: 'Uno', start: 1, end: 2.5 }]);
});

test('plain text becomes paragraphs; nothing is lost from a very long one', () => {
  assert.deepEqual(parseOwn('Uno\ndos\n\nTres'), [{ t: 'Uno dos' }, { t: 'Tres' }]);
  assert.deepEqual(parseOwn('Uno\nDos').map(x => x.t), ['Uno', 'Dos']); assert.deepEqual(parseOwn(' \n '), []);
  for (const long of ['Una frase corta. '.repeat(400).trim(), 'a'.repeat(5000)]) { const p = parseOwn(long); assert.ok(p.every(x => x.t.length <= 1200)); assert.equal(p.map(x => x.t).join('').replace(/\s/g, ''), long.replace(/\s/g, '')); }
});

test('words are split without losing a character, also where no spaces are written', async () => {
  for (const [id, t] of [['es', '—¡Hola!, dijo: «vamos» 3 veces.'], ['fr', 'L’homme d’aujourd’hui'], ['ja', '私は学生です。'], ['zh', '我是学生。'], ['arb', 'أنا طالبٌ، شكرًا.'], ['hi', 'मैं छात्र हूँ।']]) {
    const p = pieces(await loadCourse(id), t); assert.equal(p.map(x => x.s).join(''), t, id); assert.ok(p.filter(x => x.word).length >= 2, id);
  }
});

test('the share of learned words counts only what was learned', async () => {
  const es = await loadCourse('es'), s = defaultState(), cues = [{ t: 'Hola. Hola, xyzzyq.' }];
  assert.deepEqual(coverage(s, es, cues), { words: 3, known: 0, explained: 2 });
  const v = es.vocab.find(x => x.t === 'hola'); s.cards[cardId('es', 'v', v.id)] = { state: 'review', s: 30, reps: 5, d: 5 };
  assert.equal(coverage(s, es, cues).known, 2);
});

// ---- base words, word sets and books ----
const { readFileSync } = await import('node:fs'), { deflateRawSync, crc32 } = await import('node:zlib');
const { explainWord, newWords, meaningOf, wordSources } = await import('../js/core/own.js'), { readEpub, htmlText } = await import('../js/core/epub.js'), { personalExercise } = await import('../js/core/exercises.js');
const data = p => JSON.parse(readFileSync(new URL('../data/' + p, import.meta.url), 'utf8'));

test('an unknown form is explained through its base word, and a page gives each new word once with its sentence', async () => {
  const it = await loadCourse('it'), src = { dict: data('dict/it.json'), forms: data('forms/it.json') }, s = defaultState();
  const [x, ...no] = explainWord(it, 'piacquero', src).bases; assert.equal(x.base, 'piacere'); assert.equal(no.length, 0); assert.ok(!x.v, 'the course has only the noun'); assert.ok(x.hits.some(h => /like|please/.test(h.en)) && x.hits.every(h => h.pos === 'verb')); assert.equal(explainWord(it, 'xyzzyq', src), null);
  const cues = [{ t: 'Ieri piacquero a tutti. Quei film piacquero molto, disse Xyzzyq.' }], r = newWords(s, it, cues, src), w = r.words.find(w => w.t === 'piacere');
  assert.equal(w.n, 2); assert.equal(w.form, 'piacquero'); assert.equal(w.ctx, 'Ieri piacquero a tutti.'); assert.ok(r.unknown >= 1); assert.equal(new Set(r.words.map(w => w.t)).size, r.words.length); assert.ok(r.words.every(w => w.g));
  if (w.v) s.cards[cardId('it', 'v', w.v.id)] = { state: 'new' }; else (s.custom['it:words'] ||= []).push({ t: w.t, form: w.form, g: w.g });
  assert.ok(!newWords(s, it, cues, src).words.some(w => w.t === 'piacere'), 'saved words do not come again');
  assert.equal(newWords(defaultState(), it, cues, src, 2).words.length, 2); assert.deepEqual(newWords(defaultState(), it, cues, {}).words.every(w => w.v), true);
});

test('the gap in a sentence from a text is the word itself, not the same letters inside another word', async () => {
  const it = await loadCourse('it'), gap = (t, ctx) => personalExercise(it, { t, form: t, g: 'x', ctx }, 'cloze').prompt;
  assert.equal(gap('a', 'Vada a casa.'), 'Vada _____ casa.'); assert.equal(gap('è', 'È vero che è qui.'), 'È vero che _____ qui.');
  assert.notEqual(personalExercise(it, { t: 'cas', form: 'cas', g: 'x', ctx: 'La casa.' }, 'cloze').type, 'cloze');
});

function zip(files, flags = 0) {
  const enc = new TextEncoder(), parts = [], dir = []; let at = 0;
  for (const [name, body, store] of files) {
    const n = enc.encode(name), raw = Buffer.from(enc.encode(body)), z = store ? raw : deflateRawSync(raw), h = Buffer.alloc(30), c = Buffer.alloc(46);
    h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(store ? 0 : 8, 8); h.writeUInt16LE(n.length, 26);
    c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(flags, 8); c.writeUInt16LE(store ? 0 : 8, 10); c.writeUInt32LE(crc32(raw), 16); c.writeUInt32LE(z.length, 20); c.writeUInt32LE(raw.length, 24); c.writeUInt16LE(n.length, 28); c.writeUInt32LE(at, 42);
    parts.push(h, n, z); dir.push(c, n); at += 30 + n.length + z.length;
  }
  const d = Buffer.concat(dir), e = Buffer.alloc(22); e.writeUInt32LE(0x06054b50, 0); e.writeUInt16LE(files.length, 10); e.writeUInt32LE(d.length, 12); e.writeUInt32LE(at, 16);
  return new Uint8Array(Buffer.concat([...parts, d, e]));
}
const BOOK = [['mimetype', 'application/epub+zip', true], ['META-INF/container.xml', '<container><rootfiles><rootfile full-path="OEBPS/book.opf" media-type="x"/></rootfiles></container>'],
  ['OEBPS/book.opf', '<package><metadata><dc:title id="t">Il gatto &amp; io</dc:title></metadata><manifest><item id="n" href="nav.xhtml" properties="nav" media-type="application/xhtml+xml"/><item id="b" href="text/due%20.xhtml" media-type="application/xhtml+xml"/><item href="text/uno.xhtml" id="a" media-type="application/xhtml+xml"/><item id="i" href="a.png" media-type="image/png"/></manifest><spine><itemref idref="n"/><itemref idref="a"/><itemref idref="b"/></spine></package>'],
  ['OEBPS/nav.xhtml', '<html><body>Indice</body></html>'], ['OEBPS/text/due .xhtml', '<html><body><p>Fine.</p></body></html>'],
  ['OEBPS/text/uno.xhtml', `<html><head><title>no</title><style>p{}</style></head><body><h1>Capitolo&nbsp;1</h1><p>C&#8217;era <b>una</b>\n volta<br/>un <ruby>re<rt>x</rt></ruby>.</p><p>${'Parola. '.repeat(500)}</p></body></html>`]];

test('an EPUB opens in the order of its spine, without markup; protected or damaged files are refused with a reason', async () => {
  const b = await readEpub(zip(BOOK)); assert.equal(b.title, 'Il gatto & io'); assert.ok(b.text.startsWith('Capitolo 1\n\nC’era una volta un re.\n\nParola. Parola.')); assert.ok(b.text.endsWith('\n\nFine.')); assert.ok(!/Indice|<|no\n/.test(b.text));
  assert.equal(parseOwn(b.text)[1].t, 'C’era una volta un re.');
  const lock = uri => ['META-INF/encryption.xml', `<encryption><EncryptedData><CipherData><CipherReference URI="${uri}"/></CipherData></EncryptedData></encryption>`];
  await assert.rejects(readEpub(zip([...BOOK, lock('OEBPS/text/uno.xhtml')])), e => /copy-protected/.test(e.say)); assert.ok((await readEpub(zip([...BOOK, lock('OEBPS/fonts/a.otf')]))).text, 'a scrambled font is no protection');
  await assert.rejects(readEpub(zip(BOOK, 1)), e => /copy-protected/.test(e.say)); await assert.rejects(readEpub(new Uint8Array(100)), e => /not an EPUB/.test(e.say)); await assert.rejects(readEpub(zip(BOOK.slice(0, 1))), e => /not an EPUB/.test(e.say));
  assert.equal(htmlText('<p>a &lt;b&gt; &amp;amp;</p>'), 'a <b> &amp;');
});

const sources = id => ({ dict: data(`dict/${id}.json`), forms: data(`forms/${id}.json`) }), basesOf = (c, w, src) => explainWord(c, w, src)?.bases?.map(b => b.v?.t || b.base) || [];

test('a form of several words is never given one meaning as a fact, and stays out of the word set', async () => {
  const arb = await loadCourse('arb'), src = sources('arb'), all = basesOf(arb, 'يجب', src); assert.ok(all.length > 1, all.join());
  const r = newWords(defaultState(), arb, [{ t: 'يجب' }], src); assert.equal(r.words.length, 0); assert.equal(r.unsure, 1); assert.equal(r.unknown, 0);
});

test('elided articles, footnote numbers, soft hyphens and apostrophe letters do not hide or break a word', async () => {
  const fr = await loadCourse('fr'), f = sources('fr'), it = await loadCourse('it'), i = sources('it');
  assert.match(basesOf(fr, "L'homme", f)[0], /homme/); assert.equal(explainWord(fr, 'n’est', f).bases.length, 1); assert.match(meaningOf(explainWord(it, "dell'acqua", i).bases[0]), /water/); assert.ok(!explainWord(fr, "d'accord", f).bases, 'whole entries first');
  assert.ok(explainWord(it, 'casa1', i).v); assert.deepEqual(parseOwn('Schiff\u00ADfahrt'), [{ t: 'Schifffahrt' }]);
  const words = (c, t) => pieces(c, t).filter(x => x.word).map(x => x.s); assert.deepEqual(words(it, 'ko‘p go‘zal col·legi ‘casa’'), ['ko‘p', 'go‘zal', 'col·legi', 'casa']);
  const fa = await loadCourse('fa'); assert.deepEqual(words(fa, 'می\u200Cخواهم بروم'), ['می\u200Cخواهم', 'بروم']);
});

test('Turkish capitals, and Cyrillic text in a course taught in Latin letters', async () => {
  const tr = await loadCourse('tr'), t = { ...sources('tr') }; for (const w of ['İki', 'İçin', 'İnsan']) assert.ok(explainWord(tr, w, t), w);
  const P = await import('../js/data/packs.js'); P.setPackFetcher(async p => data(p.slice(5)));
  const sr = await P.ensureCourse('sr'), s = sources('sr'), cues = [{ t: 'Књига је на столу. Ово је запуштен.' }], w = newWords(defaultState(), sr, cues, s).words.find(x => /zapušten/.test(x.t));
  assert.ok(coverage(defaultState(), sr, cues).explained >= 3); assert.ok(w); assert.equal(w.form, 'запуштен');
  const ex = personalExercise(sr, w, 'recall'); assert.equal(ex.answer[0], 'zapušten'); assert.ok(ex.answer.includes('запуштен')); assert.equal(ex.hint[0], 'z');
});

test('without a connection the word sources say so, and are asked for again', async () => {
  const P = await import('../js/data/packs.js'), c = { id: 'zz-test' }; let up = false, status;
  P.setPackFetcher(async p => { if (!up) throw Object.assign(new Error('x'), { status }); return { id: p, words: [], en: {} }; });
  assert.equal((await wordSources(c)).offline, true); up = true; const s = await wordSources(c); assert.equal(s.offline, false); assert.ok(s.dict && s.forms);
  up = false; status = 404; assert.equal((await wordSources({ id: 'zz-none' })).offline, false, 'a file that does not exist is not a lost connection');
});

test('note numbers are left out of a book, and broken markup cannot hang the page', () => {
  assert.equal(htmlText('<p>La casa<sup><a href="#n1">1</a></sup> e il cane<a href="#n2">[2]</a>, 10 m<sup>quadri</sup> <a href="x">qui</a>.</p>'), 'La casa e il cane, 10 mquadri qui.');
  const t = performance.now(); for (const s of ['<!--', '<p ', '<', '<sup>', '<style>', '<a>1']) htmlText(s.repeat(200000)); assert.ok(performance.now() - t < 6000, `${performance.now() - t} ms`);
});
