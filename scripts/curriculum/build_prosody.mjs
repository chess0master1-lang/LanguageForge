// Prosody data beyond A1 (word stress, questions vs statements, shadowing): data/prosody/<id>.json.
//
// Usage: node scripts/curriculum/build_prosody.mjs <ipa_dir> [out_dir] [ids...]
//   <ipa_dir>: output of scripts/vocab/extract_ipa.py (<id>.jsonl lines {"w","ipa":[[ipa,tags]…],"audio":[…]}),
//   English Wiktionary IPA via kaikki.org (CC BY-SA 4.0 / GFDL).
// With SHADOWING=1 only the recorded sentences of existing files are chosen again (after the examination reserve changed).
//
// Everything language-specific is computed from shipped or extracted data, never written by hand or by a model:
//  (a) stress statistics: for each core word (data/vocab/<id>.json) whose Wiktionary transcription marks exactly one
//      primary stress (ˈ) and whose syllables can be counted unambiguously from the IPA, the stressed syllable's
//      position from the start and from the end; words whose vowel sequences cannot be split into syllables without
//      language knowledge (adjacent vowel symbols with no syllable mark, ̯ or tie bar) are left out and counted;
//  (b) WALS facts on stress, tone, yes/no questions and syllable structure, quoted from data/profile/<id>.json;
//  (c) per level A2–C1, words of that frequency band for "which syllable is stressed?" drills (answer from the IPA),
//      a reserved share held back for assessment;
//  (d) recorded sentences (Tatoeba audio) per band for shadowing, split into questions and statements only where the
//      writing marks it (final question mark) and the English translation agrees; exam-reserved rows are excluded;
//      words that end many recorded questions and almost no statements are reported as an observation of the data;
//  (e) attribution. What the data does not support is recorded under `skipped` with the reason.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { CATALOG } from '../../js/data/catalog.js';
import { pathToFileURL } from 'node:url';
import { chunkPack } from '../../js/data/packs.js';

const LEVELS = ['A2', 'B1', 'B2', 'C1'];
const MIN_STATS = 30, MIN_LEVEL_WORDS = 4, MAX_PRACTICE = 12, MAX_RESERVED = 6, MAX_STATEMENTS = 8, MAX_QUESTIONS = 6;
const readJson = p => JSON.parse(readFileSync(p, 'utf8'));

// ---- syllables from IPA ---------------------------------------------------------------------------------------------
const VOWELS = new Set([...'aeiouyɑɒæɐəɘɵɛɜɞɔɪʏʊɯɤʌøœɶɨʉɚɝᵻᵿɷ']);
const NONSYL = /[̯̑]/, SYLLABIC = /[̩̍]/, TIE = /[͜͡]/;
const BOUNDARY = new Set(['.', 'ˈ', 'ˌ', '‿', ' ', '-']);
/** Segments: a base character with its combining marks and length/modifier marks. */
function segments(s) {
  const out = [];
  for (const ch of s) {
    if (out.length && (/\p{M}/u.test(ch) || /[ːˑʰʲʷˠˤⁿˡʼ̚]/.test(ch))) out[out.length - 1] += ch;
    else out.push(ch);
  }
  return out;
}
/**
 * Analyse one transcription. Returns { n, stress (1-based), syllabified } or { bad: reason }.
 * Each syllabic vowel symbol (or syllabic consonant) is a nucleus; a vowel marked non-syllabic (̯) is a glide; vowels
 * joined by a tie bar are one nucleus. Two syllabic vowels in a row with no syllable mark between them are ambiguous
 * (diphthong or two syllables?) and the word is not used.
 */
export function analyseIpa(raw, pitch = false) {
  if (pitch) return analysePitch(raw);
  let s = String(raw).trim();
  if (!/^[/[]/.test(s)) return { bad: 'format' };
  s = s.replace(/^[/[]|[/\]]$/g, '');
  if (/[()⁽⁾]/.test(s)) return { bad: 'optional segments' };
  if (/\s/.test(s)) return { bad: 'several words' };
  if ((s.match(/ˈ/g) || []).length !== 1) return { bad: (s.includes('ˈ') ? 'several primary stresses' : 'no stress mark') };
  let n = 0, stress = 0, pending = false, prevVowel = false, tied = false;
  for (const seg of segments(s)) {
    const base = seg[0];
    if (BOUNDARY.has(base)) { if (base === 'ˈ') pending = true; prevVowel = false; continue; }
    if (VOWELS.has(base) && !NONSYL.test(seg)) {
      if (prevVowel && !tied) return { bad: 'ambiguous vowel sequence' };
      if (!tied) { n++; if (pending) { stress = n; pending = false; } }
      prevVowel = true; tied = TIE.test(seg);
      continue;
    }
    tied = false;
    if (VOWELS.has(base)) { prevVowel = false; continue; }   // non-syllabic vowel (glide)
    if (SYLLABIC.test(seg)) { n++; if (pending) { stress = n; pending = false; } prevVowel = false; continue; }
    prevVowel = false;
  }
  if (!stress) return { bad: 'stress not before a syllable' };
  // shown in drills: without stress marks; syllable dots only when the source divides every syllable
  const dotted = s.replace(/^[ˈˌ]/, '').replace(/[ˈˌ]/g, '.').replace(/\.{2,}/g, '.');
  const fully = (dotted.match(/\./g) || []).length === n - 1 && /\./.test(s.replace(/[ˈˌ]/g, ''));
  const shown = fully ? dotted : s.replace(/[ˈˌ]/g, '');
  return { n, stress, shown, full: s };
}

/**
 * Croatian, Bosnian and Serbian: Wiktionary writes the accent on the vowel itself (falling û, rising ǔ) and not with ˈ; the
 * marked vowel is the stressed one. These languages have no diphthongs in careful speech, so two vowels are two syllables.
 */
export const PITCH = new Set(['hr', 'sr', 'bos']);
function analysePitch(raw) {
  const s = String(raw).trim();
  if (!/^\//.test(s)) return { bad: 'format' };
  const t = s.replace(/^\/|\/$/g, '').normalize('NFD');
  if (/[()⁽⁾\sˈ]/.test(t)) return { bad: 'not one word with an accent mark' };
  let n = 0, stress = 0, marks = 0;
  for (const seg of segments(t)) {
    if (!VOWELS.has(seg[0]) && !SYLLABIC.test(seg)) continue;
    if (!VOWELS.has(seg[0]) && !/[rlʎ]/.test(seg[0])) return { bad: 'unusual syllabic consonant' };
    n++;
    if (/[\u0302\u030c]/.test(seg)) { stress = n; marks++; }
  }
  if (marks !== 1) return { bad: marks ? 'several accents' : 'no accent mark' };
  return { n, stress, shown: t.replace(/[\u0302\u030c]/g, '').normalize('NFC'), full: t.normalize('NFC') };
}

// ---- questions and statements ---------------------------------------------------------------------------------------
const CLOSE = /["'»”’)\]」』\s]+$/u;
const QMARK = /[?؟？;፧]$/u;   // ?, Arabic ؟, full-width ？, Greek question mark (U+037E), Ethiopic ፧
const STOP = /[.。।॥։۔።။]$/u;   // includes Burmese ။ (U+104B)
// Scripts that write no sentence punctuation (Thai, Lao, Khmer, Tibetan …): the kind is read from the English translation
const UNPUNCTUATED = /^[\p{L}\p{M}\p{N}\s]+$/u;
export function sentenceKind(t, en, code) {
  const tt = String(t).replace(CLOSE, ''), ee = String(en || '').replace(CLOSE, '');
  if (UNPUNCTUATED.test(tt) && ee) return /\?$/.test(ee) ? 'question' : /\.$/.test(ee) && !/[!?]/.test(ee) ? 'statement' : null;
  const q = QMARK.test(tt) || (code === 'ell' && /;$/.test(tt)) || /՞/.test(tt);
  if (q && /\?$/.test(ee)) return 'question';
  if (!q && STOP.test(tt) && /\.$/.test(ee) && !/[!?]/.test(tt)) return 'statement';
  return null;
}
const tokensOf = (text, chars) => chars ? [...text].filter(ch => /\p{L}/u.test(ch)) : (text.toLowerCase().match(/[\p{L}\p{M}'’-]+/gu) || []);
const spread = (arr, k) => arr.length <= k ? arr : Array.from({ length: k }, (_, i) => arr[Math.floor((i + 0.5) * arr.length / k)]);

// ---- per language ---------------------------------------------------------------------------------------------------
const ENGLISH_TAGS = /^(Received-Pronunciation|General-American|UK|US|Australia|General-Australian|Canada|New-Zealand)$/;
const WALS_KEEP = /^(Word stress|Tone|Yes\/no questions|Syllable structure)$|polar interrogation be marked by tone/;
function main() {
const [IPA, OUT = 'data/prosody', ...ONLY] = process.argv.slice(2);
if (!IPA || !existsSync(IPA)) { console.error('usage: node scripts/curriculum/build_prosody.mjs <ipa_dir> [out_dir] [ids...]'); process.exit(1); }
mkdirSync(OUT, { recursive: true });
const ipaFiles = new Set(readdirSync(IPA).filter(f => f.endsWith('.jsonl')).map(f => f.slice(0, -6)));
const ids = [...new Set(CATALOG.map(l => l.id))].filter(id => !ONLY.length || ONLY.includes(id));
const summary = {};
for (const id of ids) {
  const cat = CATALOG.find(l => l.id === id);
  const skipped = {};
  const out = { id, name: cat.name, levels: {}, skipped, sources: [] };
  // (a) + (c) stress
  const vp = `data/vocab/${id}.json`;
  let stress = null;
  const words = existsSync(vp) ? readJson(vp).words : [];
  if (!ipaFiles.has(id)) skipped.stress = 'no Wiktionary IPA extracted for this language';
  else if (!words.length) skipped.stress = 'no core-word list (data/vocab) to grade words by level';
  else {
    const band = new Map(), gloss = new Map(), rank = new Map();
    words.forEach((r, i) => { if (!band.has(r[0])) { band.set(r[0], r[3]); gloss.set(r[0], String(r[1] || '').split(';')[0].trim().slice(0, 70)); rank.set(r[0], i); } });
    const rows = [], why = {};
    let poly = 0, marked = 0, seen = new Set();
    // The extraction can attribute an English homograph's transcription to the language (an English entry whose
    // translation table names the language first). Such lines are dropped: those tagged with English accents, and
    // transcriptions using a symbol found in fewer than 1% (at least 3) of the language's transcriptions.
    const entries = readFileSync(`${IPA}/${id}.jsonl`, 'utf8').split('\n').filter(l => l.trim()).map(l => JSON.parse(l));
    const english = e => id !== 'en' && (e.ipa || []).some(([, t]) => (t || []).some(x => ENGLISH_TAGS.test(x)));
    const symLines = new Map();
    for (const e of entries) if (!english(e)) for (const c of new Set((e.ipa || []).flatMap(([i]) => segments(String(i)).map(g => g[0])))) symLines.set(c, (symLines.get(c) || 0) + 1);
    const rareLimit = Math.max(3, entries.length * 0.01);
    const rare = ipa => segments(ipa.replace(/^[/[]|[/\]]$/g, '')).some(g => !BOUNDARY.has(g[0]) && (symLines.get(g[0]) || 0) < rareLimit);
    const skip = k => { why[k] = (why[k] || 0) + 1; };
    for (const e of entries) {
      if (!band.has(e.w) || seen.has(e.w) || /\s/.test(e.w)) continue;
      if (english(e)) { skip('English-accent tags (likely an English homograph)'); continue; }
      const ipas = (e.ipa || []).map(x => x[0]).filter(Boolean);
      const pitch = PITCH.has(id);
      const pick = pitch ? ipas.find(i => !analyseIpa(i, true).bad) : ipas.find(i => /^\//.test(i) && i.includes('ˈ')) || ipas.find(i => i.includes('ˈ'));
      if (!pick) { skip('no stress mark'); continue; }
      if (rare(pick)) { skip('symbol rare in this language (possible homograph from another language)'); continue; }
      seen.add(e.w);
      marked++;
      const a = analyseIpa(pick, pitch);
      if (pitch && !a.bad && /ije/i.test(e.w) && !a.full.includes('ij')) { skip('written ije, transcribed as one syllable'); continue; }
      if (a.bad) { why[a.bad] = (why[a.bad] || 0) + 1; continue; }
      if (a.n < 2) continue;
      poly++;
      rows.push({ w: e.w, g: gloss.get(e.w), level: band.get(e.w), rank: rank.get(e.w), ...a });
    }
    rows.sort((x, y) => x.rank - y.rank);
    if (rows.length < MIN_STATS) skipped.stress = `only ${rows.length} polysyllabic words with one unambiguous stress mark (need ${MIN_STATS}); excluded: ${JSON.stringify(why)}`;
    else {
      const byStart = { 1: 0, 2: 0, 3: 0, '4+': 0 }, byEnd = { final: 0, penultimate: 0, antepenultimate: 0, earlier: 0 };
      const bySyll = {};
      for (const r of rows) {
        byStart[r.stress >= 4 ? '4+' : r.stress]++;
        const fe = r.n - r.stress;
        byEnd[fe === 0 ? 'final' : fe === 1 ? 'penultimate' : fe === 2 ? 'antepenultimate' : 'earlier']++;
        const k = r.n >= 5 ? '5+' : String(r.n);
        (bySyll[k] ||= {})[r.stress] = (bySyll[k][r.stress] || 0) + 1;
      }
      const cands = [['first', r => r.stress === 1, byStart[1]], ['second', r => r.stress === 2, byStart[2]], ['final', r => r.stress === r.n, byEnd.final],
        ['penultimate', r => r.n - r.stress === 1, byEnd.penultimate], ['antepenultimate', r => r.n - r.stress === 2, byEnd.antepenultimate]];
      const [dom, test, cnt] = cands.sort((a, b) => b[2] - a[2])[0];
      const ex = r => [r.w, r.full, r.n, r.stress, r.g];
      stress = { ...(PITCH.has(id) && { pitch: true }), analysed: rows.length, marked, excluded: why, byStart, byEnd, bySyllables: bySyll,
        dominant: { position: dom, n: cnt, share: +(cnt / rows.length).toFixed(3) },
        examples: rows.filter(test).slice(0, 6).map(ex), exceptions: rows.filter(r => !test(r)).slice(0, 8).map(ex) };
      for (const L of LEVELS) {
        const at = rows.filter(r => r.level === L);
        if (at.length < MIN_LEVEL_WORDS) { (skipped.levels ||= {})[L] = `${at.length} analysable stressed words in the ${L} frequency band (IPA was extracted for the 8,000 most frequent words and the taught words)`; continue; }
        // every fourth word is reserved for assessment (never shown in a lesson); the rest are practice
        const reserved = at.filter((_, i) => i % 4 === 3).slice(0, MAX_RESERVED), practice = at.filter((_, i) => i % 4 !== 3).slice(0, MAX_PRACTICE);
        const row = r => [r.w, r.shown, r.n, r.stress, r.full, r.g];
        out.levels[L] = { stress: practice.map(row), reserved: at.length >= 8 ? reserved.map(row) : [] };
        if (at.length < 8) out.levels[L].stress = at.slice(0, MAX_PRACTICE).map(row);
      }
    }
    if (stress) out.sources.push({ title: 'English Wiktionary IPA (via kaikki.org / wiktextract)', license: 'CC BY-SA 4.0 and GFDL', use: 'word transcriptions with stress marks' });
  }
  out.stress = stress;
  // (b) WALS
  const pp = `data/profile/${id}.json`;
  const prof = existsSync(pp) ? readJson(pp) : null;
  out.facts = (prof?.facts || []).filter(f => WALS_KEEP.test(f.feature)).map(f => ({ src: f.src, feature: f.feature, value: f.value, ref: f.ref || null }));
  if (out.facts.length) out.sources.push({ title: prof.source, license: prof.license, use: 'typological facts on stress, tone, questions and syllables' });
  else skipped.facts = prof ? 'WALS/Grambank record no stress, tone or question facts for this language' : 'no WALS/Grambank profile';
  // (d) recorded sentences
  const code = cat.pack;
  const packPath = code ? `data/packs/${code}.json` : null;
  if (!packPath || !existsSync(packPath)) skipped.sentences = 'no sentence pack';
  else {
    const pack = readJson(packPath);
    const reserved = new Set(chunkPack(pack).reserved.map(([r]) => r[0]));
    const rec = pack.s.filter(r => r[4] && !reserved.has(r[0]));
    // FLEURS listening clips (data/packs/lis_<id>.json): native readers of FLORES sentences at B1–C1. The sixth of the pack
    // that chunkPack reserves for examinations is excluded, so no shadowing sentence is also an exam item.
    const lp = `data/packs/lis_${id}.json`;
    let fleurs = [];
    if (existsSync(lp)) { const lis = readJson(lp); if (lis.s?.length && /fleurs/i.test(lis.source || '')) { const held = new Set(chunkPack(lis).reserved.map(([r]) => r[0])); fleurs = lis.s.filter(r => r[4] && !held.has(r[0])); } }
    if (!rec.length && !fleurs.length) skipped.sentences = 'the sentence pack has no recorded (audio) sentences';
    else {
      const all = [...rec.map(r => [r, sentenceKind(r[1], r[2]?.[0], code), 'tatoeba']), ...fleurs.map(r => [r, sentenceKind(r[1], r[2]?.[0], code), 'fleurs'])];
      // question-final words: an observation of the recorded sentences, not a grammatical claim
      if (!pack.charTokens) {
        const qf = {}, sf = {};
        let nq = 0;
        for (const [r, k, src] of all) { if (src !== 'tatoeba') continue; const ts = tokensOf(r[1]); const last = ts[ts.length - 1]; if (!last) continue; if (k === 'question') { nq++; qf[last] = (qf[last] || 0) + 1; } else if (k === 'statement') sf[last] = (sf[last] || 0) + 1; }
        out.questionFinal = nq >= 20 ? Object.entries(qf).filter(([w, c]) => c >= 5 && c / nq >= 0.1 && (sf[w] || 0) <= c * 0.05).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([w, c]) => ({ w, questions: c, of: nq, statements: sf[w] || 0 })) : [];
      }
      for (const L of LEVELS) {
        // FLORES sentences are long (news and encyclopaedic prose): accepted up to 40 tokens for shadowing at B1–C1
        const ok = ([r, , src]) => { const n = tokensOf(r[1], pack.charTokens).length; return r[3] === L && (src === 'fleurs' ? n >= 3 && n <= (pack.charTokens ? 120 : 40) : pack.charTokens ? n >= 4 && n <= 30 : n >= 3 && n <= 14); };
        const byLen = (a, b) => a[0][1].length - b[0][1].length || a[0][0] - b[0][0];
        const pick = (kind, k) => { const seenT = new Set(); return spread(all.filter(x => x[1] === kind && ok(x)).sort(byLen).filter(([r]) => !seenT.has(r[1]) && seenT.add(r[1])), k).map(([r]) => [r[0], r[1], r[2], r[4], r[5] || []]); };
        const statements = pick('statement', MAX_STATEMENTS), questions = pick('question', MAX_QUESTIONS);
        if (statements.length + questions.length < 4) { (skipped.sentencesByLevel ||= {})[L] = `${statements.length + questions.length} recorded ${L} sentences with a clear statement/question mark`; continue; }
        (out.levels[L] ||= {}).statements = statements;
        out.levels[L].questions = questions;
      }
      if (rec.length) out.sources.push({ title: 'Tatoeba sentences and recordings (tatoeba.org)', license: 'sentences CC BY 2.0 FR; each recording under the licence named with it', use: 'recorded sentences for shadowing' });
      if (fleurs.length) out.sources.push({ title: 'FLEURS (Google, 2022): native readers of FLORES-200 sentences', license: 'CC BY 4.0', use: 'recorded sentences for shadowing at B1–C1' });
    }
  }
  skipped.rhythm = 'no rhythm measure is computed: the data has no syllable timing or sentence-level transcriptions';
  skipped.connectedSpeech = 'not analysed: Wiktionary transcribes words in isolation; the recordings are used for shadowing only';
  if (!Object.keys(out.levels).length) { summary[id] = null; continue; }
  // a level is only taught when it has drills: stress words, or WALS facts to recall
  for (const L of Object.keys(out.levels)) if (!out.levels[L].stress?.length && !out.facts.length) { skipped[`level ${L}`] = 'recorded sentences only, with no stress data or WALS fact to teach'; delete out.levels[L]; }
  if (!Object.keys(out.levels).length) { summary[id] = null; continue; }
  out.attribution = out.sources.map(s => `${s.title} — ${s.license}`).join('; ');
  const file = `${OUT}/${id}.json`;
  if (process.env.SHADOWING) {
    if (!existsSync(file)) continue;
    const old = readJson(file);
    for (const L of Object.keys(old.levels)) { const n = out.levels[L]; for (const k of ['statements', 'questions']) { delete old.levels[L][k]; if (n?.[k]) old.levels[L][k] = n[k]; } }
    writeFileSync(file, JSON.stringify(old)); summary[id] = Object.keys(old.levels); continue;
  }
  writeFileSync(file, JSON.stringify(out));
  summary[id] = Object.keys(out.levels);
}
const covered = Object.entries(summary).filter(([, v]) => v);
console.log(`prosody files: ${covered.length}`);
for (const L of LEVELS) console.log(L, covered.filter(([, v]) => v.includes(L)).length);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
