// Attestation for languages that build words by adding endings (Korean, Turkish, Standard Arabic, Swahili): a form is also accepted when it is a
// dictionary stem plus an ending that the sources use with at least MIN other stems. Nothing about endings is written by
// hand except Korean vowel contractions and the closed list of conversational endings (KO_END). Stems: lexicon/<id>.txt ("v" verb or adjective, "n" other; Wiktionary, CC BY-SA 4.0).
// Calibration: node scripts/curriculum/affix.mjs <id>: real forms seen only once, judged without themselves, and the same
// forms with one syllable or letter changed, which should be caught.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const root = new URL('../../', import.meta.url);
export const AFFIX = { ko: 3, tr: 5, arb: 1, sw: 1 };
const form = (id, w) => (id === 'ko' ? w.normalize('NFD') : w.normalize('NFC'));
// Standard Arabic: vowel marks are ignored; a form is accepted when it is a listed or attested word with the particles,
// article, verb prefixes and pronouns that are written onto it (closed sets), so لكتابك and وسيتكلمون need no source of their own.
const bare = w => w.normalize('NFC').replace(/[\u064B-\u0652\u0670\u0640]/g, '');
function arabicCheck(id, set) {
  const n = new Set(), v = new Set(), seen = new Set([...set].map(bare));
  for (const line of readFileSync(new URL(`scripts/curriculum/lexicon/${id}.txt`, root), 'utf8').split('\n')) { const [k, w] = line.split(' '); if (w) (k === 'v' ? v : n).add(w); }
  const PRO = /^(ني|ي|ك|ه|ها|نا|كم|كن|هم|هن|كما|هما)$/, NOUN = ['', 'ا', 'ة', 'ات', 'ون', 'ين', 'ان', 'ي', 'ية', 'يا'], PAST = ['', 'ت', 'نا', 'تم', 'تن', 'وا', 'ا', 'تا', 'ن', 'تما'], PRES = ['', 'ون', 'وا', 'ين', 'ي', 'ان', 'ا', 'ن'];
  const noun = w => w.length >= 2 && (n.has(w) || seen.has(w) || NOUN.some(e => e && w.endsWith(e) && w.length - e.length >= 3 && n.has(w.slice(0, -e.length))) || (w.endsWith('ات') && n.has(w.slice(0, -2) + 'ة')) || (/تي?ن$|تان$/.test(w) && n.has(w.replace(/(تين|تان|تن)$/, 'ة'))) || (/[يء]$/.test(w) && false));
  // weak and doubled verbs change inside: the listed past gives the written stems of the other forms
  const pasts = new Set(), press = new Set();
  for (const w of v) {
    if (w.length < 2) continue;
    const c = [...w], drop = w.replace(/^[اأإ](?=..)/, ''), hollow = c.length >= 3 && c.at(-2) === 'ا';
    pasts.add(w); if (hollow) pasts.add(w.slice(0, -2) + w.at(-1)); if (/[ىا]$/.test(w)) { pasts.add(w.slice(0, -1)); pasts.add(w.slice(0, -1) + 'ي'); pasts.add(w.slice(0, -1) + 'و'); }
    for (const b of new Set([w.startsWith('ا') || w.startsWith('أ') || w.startsWith('إ') ? drop : w, w])) { press.add(b); if (hollow) for (const m of ['ي', 'و', '']) press.add(b.slice(0, -2) + m + b.at(-1)); if (/[ىا]$/.test(b)) for (const m of ['ي', 'و', '']) press.add(b.slice(0, -1) + m); if (/^و/.test(b) && b.length === 3) press.add(b.slice(1)); }
  }
  const verb = w => PAST.some(e => w.endsWith(e) && w.length - e.length >= 2 && pasts.has(w.slice(0, w.length - e.length))) || (/^س?[يتنأا]/.test(w) && [w, w.replace(/^س/, '')].some(x => /^[يتنأا]/.test(x) && PRES.some(e => x.endsWith(e) && x.length - e.length >= 3 && press.has(x.slice(1, x.length - e.length)))));
  const core = (w, art) => noun(w) || (!art && verb(w)), opened = w => (w.endsWith('ت') ? [w, w.slice(0, -1) + 'ة'] : /[ؤئ]$/.test(w) ? [w, w.slice(0, -1) + 'ء'] : w.endsWith('ا') ? [w, w.slice(0, -1) + 'ى', w + 'ء'] : w.endsWith('و') ? [w, w + 'ا', w + 'ن'] : [w]);
  const whole = (w, art) => core(w, art) || (!art && [1, 2, 3].some(k => w.length - k >= 3 && PRO.test(w.slice(-k)) && opened(w.slice(0, -k)).some(x => core(x, false))));
  const ok = raw => { const w = bare(raw); if (seen.has(w)) return true; for (const m of ['', 'و', 'ف', 'أ']) { if (!w.startsWith(m)) continue; const a = w.slice(m.length); for (const p of ['', 'ب', 'ل', 'ك']) { if (!a.startsWith(p)) continue; const b = a.slice(p.length); if (b.length < 2) continue; if (seen.has(b) && b.length >= 3) return true; if (b.startsWith('ال') ? whole(b.slice(2), true) : whole(b, false)) return true; if (p === 'ل' && b.startsWith('ل') && whole(b.slice(1), true)) return true; } } return false; };
  return { ok };
}
// Swahili: a verb is a closed row of prefixes before a listed stem (tu-li-m-sikia, a-ta-kaye-poteza, ha-ku-kuja, u-si-po-pata), with the regular endings of the
// passive, applicative, causative, reciprocal and stative and the final -e or -i that belong to certain rows. A noun takes the plural of its class and -ni.
function swahiliCheck(id, set) {
  const v = new Set(), n = new Set();
  for (const line of readFileSync(new URL(`scripts/curriculum/lexicon/${id}.txt`, root), 'utf8').split('\n')) { const [k, w] = line.split(' '); if (w) (k === 'v' ? v : n).add(w); }
  const S = 'ni|u|a|tu|m|mw|wa|i|li|ya|ki|vi|zi|ku|pa', O = 'ni|ku|m|mw|mu|wa|tu|u|i|li|ya|ki|vi|zi|pa|ji', REL = 'ye|o|cho|vyo|lo|yo|zo|po|ko|mo', N = 'si|hu|ha|hatu|ham|hawa|hau|hai|hali|haya|haki|havi|hazi|haku|hapa';
  const rows = [   // [prefixes, last vowel]
    [`(?:${S})(?:na|li|ta|me|mesha|nge|ngali|ka|ja|ki)`, 'a'], [`(?:n|w|y|vy|z|ch|ly|p|kw|tw|mw)a`, 'a'], [`(?:${S})(?:na|li|si)(?:${REL})`, 'a'], [`(?:${S})(?:taka)(?:${REL})`, 'a'], [`(?:${S})sipo`, 'a'],
    [`(?:${N})(?:ta|ku|ja|nge|ngali|jawahi)`, 'a'], [`(?:${N})`, 'i'], [`(?:${S})`, 'e'], [`(?:${S})(?:si|ka)`, 'e'], ['hu', 'a'], ['(?:ku|kuto|kutoku)', 'a'], ['', 'a'], ['', 'e'], ['', 'eni'], ['', 'ni']].map(([p, e]) => [new RegExp(`^${p}(?:${O})?$`), new RegExp(`^${p}$`), e]);
  const stem = s => {   // the stem as listed (ends in -a, or a borrowed one in -i, -u, -e), or listed after a regular ending is taken off
    if (v.has(s)) return true;
    for (const [e, back] of [['liwa', ['a', 'lia', 'wa']], ['lewa', ['a', 'lea']], ['iwa', ['a', 'i', 'ia', 'u']], ['ewa', ['a', 'e', 'ea']], ['wa', ['a', 'wa']], ['lia', ['a']], ['lea', ['a']], ['ia', ['a', 'i', 'u']], ['ea', ['a', 'e']], ['isha', ['a', 'i', 'ika', 'u']], ['esha', ['a', 'e', 'eka']], ['za', ['a', 'ya', 'la']], ['sha', ['ka', 'a']], ['ana', ['a']], ['iana', ['a']], ['eana', ['a']], ['ika', ['a', 'i']], ['eka', ['a', 'e']], ['kana', ['a', 'na']]])
      if (s.endsWith(e) && s.length - e.length >= 2) for (const b of back) if (v.has(s.slice(0, -e.length) + b)) return true;
    return false;
  };
  const verb = w => { for (let i = 0; i <= w.length - 2; i++) { const p = w.slice(0, i), s = w.slice(i); for (const [withO, bare, e] of rows) { if (!withO.test(p) && !bare.test(p)) continue;
    if (e === 'eni' || e === 'ni') { if (s.endsWith(e) && stem(e === 'eni' ? s.slice(0, -3) + 'a' : s.slice(0, -2))) return true; continue; }
    if (/[aeiu]$/.test(s) && (e !== 'a' && s.endsWith(e) && s.length > 2 && stem(s.slice(0, -1) + 'a') || e === 'a' && stem(s) || e !== 'a' && !s.endsWith('a') && stem(s) || (s.length <= 3 && /(?:na|li|ta|me|nge|po|ye|o|cho|vyo|lo|yo|zo|ko|mo)$/.test(p) && s.startsWith('ku') && stem(s.slice(2))))) return true;
  } } return false; };
  const PL = [['wa', ['m', 'mw']], ['wa', ['']], ['mi', ['m', 'mu']], ['vi', ['ki']], ['vy', ['ch']], ['ma', ['', 'ji', 'u']], ['me', ['ji', 'j']], ['ny', ['u']], ['n', ['u']], ['m', ['u']], ['', ['u']]], noun = w => n.has(w) || PL.some(([p, sg]) => w.startsWith(p) && w.length - p.length >= 3 && sg.some(x => x !== p && n.has(x + w.slice(p.length))));
  const ok = w => set.has(w) || noun(w) || (w.endsWith('ni') && w.length > 5 && noun(w.slice(0, -2))) || verb(w);
  return { ok };
}
const LONG = { ko: 4, tr: 3 };
/** Stem variants: [written form, class]. */
function variants(id, kind, w) {
  if (id === 'tr') {
    if (kind === 'v') { const s = w.replace(/m[ae]k$/, ''); return [[s, 'v'], ...(/[ae]$/.test(s) ? [[s.slice(0, -1), 'v-']] : []), ...(/t$/.test(s) ? [[s.slice(0, -1) + 'd', 'vd']] : [])]; }
    const soft = { p: 'b', ç: 'c', t: 'd', k: 'ğ' }[w.at(-1)]; return [[w, 'n'], ...(soft && w.length > 3 ? [[w.slice(0, -1) + soft, 'ns']] : [])];
  }
  const s = form(id, kind === 'v' ? w.slice(0, -1) : w); if (kind !== 'v') return [[s, 'n']];
  const out = [[s, 'v']], cut = n => s.slice(0, -n), end = re => re.test(s);
  if (end(/\u1112\u1161$/)) out.push([cut(1) + '\u1162', 'ae']);            // 하 → 해
  if (end(/\u1175$/)) out.push([cut(1) + '\u1167', 'yeo']);                   // 마시 → 마셔
  if (end(/\u1169$/)) out.push([cut(1) + '\u116A', 'wa']);                    // 보 → 봐
  if (end(/\u116E$/)) out.push([cut(1) + '\u116F', 'wo']);                    // 주 → 줘
  if (end(/\u1105\u1173$/)) out.push([cut(2) + '\u11AF\u1105', 'reu']);       // 모르 → 몰라
  else if (end(/\u1173$/)) out.push([cut(1), 'eu']);                          // 쓰 → 써
  if (end(/\u11B8$/)) out.push([cut(1), 'b']);                                // 춥 → 추워
  if (end(/\u11AF$/)) out.push([cut(1), 'l']);                                // 살 → 사는
  if (end(/\u11AE$/)) out.push([cut(1) + '\u11AF', 'd']);                     // 듣 → 들어
  if (end(/\u11C2$/)) out.push([cut(1), 'h'], [s.slice(0, -2) + '\u1162', 'hae']);   // 그렇 → 그런, 그래
  return out;
}
// Korean endings of ordinary conversation that a sentence corpus shows with too few stems: a closed list, for verb and adjective stems only
const KO_END = '거든 거든요 잖아 잖아요 더라 더라고 더라고요 던데 던데요 더라도 네 네요 군요 는군요 구나 는구나 니까 니까요 으니까 으니까요 는데 는데요 는데도 은데 은데요 지만 지만요 든지 자마자 려고 려고요 으려고 으려고요 길래 다면 는다면 다면서 다면서요 다고 다고요 는다고 는다고요 고요 면서 으면서 면서도 으면서도 도록 기는 기는요 기도 는지 은지 을지 을지도 을수록 을까요 을게요 을래요 을걸요 ㄴ데 ㄴ데요 ㄴ지 ㄴ다면 ㄴ다고 ㄹ지 ㄹ지도 ㄹ수록 ㄹ까요 ㄹ게요 ㄹ래요 ㄹ걸요 시네요 시거든요 시잖아요 시더라고요 시니까요 시는데 시는군요'
  .split(' ').map(e => e.replace(/^ㄴ/, 'ᆫ').replace(/^ㄹ/, 'ᆯ').normalize('NFD'));
// after the past marker only the endings that can follow it
const KO_PAST = '거든 거든요 잖아 잖아요 더라 더라고 더라고요 던데 던데요 더라도 네 네요 군요 구나 으니까 으니까요 는데 는데요 는데도 지만 지만요 든지 길래 다면 다면서 다면서요 다고 다고요 고요 으면서도 는지 을지 을지도 을까요 을걸요'.split(' ').map(e => e.normalize('NFD'));
const koEnds = new Set([...KO_END.map(e => `v|${e}`), ...KO_PAST.flatMap(e => [...['ae', 'yeo', 'wa', 'wo', 'hae', 'v'].map(c => `${c}|ᆻ${e}`), ...['었', '았'].flatMap(m => ['v', 'd'].map(c => `${c}|${m.normalize('NFD')}${e}`)), `b|${'웠'.normalize('NFD')}${e}`])]);
export function affixCheck(id, set) {
  if (id === 'arb') return arabicCheck(id, set);
  if (id === 'sw') return swahiliCheck(id, set);
  const stems = new Map(), ends = new Map();
  for (const line of readFileSync(new URL(`scripts/curriculum/lexicon/${id}.txt`, root), 'utf8').split('\n')) { const [k, w] = line.split(' '); if (w) for (const [s, c] of variants(id, k, w)) if (s.length >= (k === 'v' ? 2 : id === 'ko' ? 2 : 3)) { if (!stems.has(s)) stems.set(s, new Set()); stems.get(s).add(c); } }
  const splits = w => { const f = form(id, w), out = []; for (let i = 2; i <= f.length; i++) for (const c of stems.get(f.slice(0, i)) || []) out.push([f.slice(0, i), `${c}|${f.slice(i)}`]); return out; };
  // an ending is credited to the longest stem only, so that chance prefixes don't invent endings
  for (const w of set) { const s = splits(w), top = s.at(-1)?.[0].length, r = s.filter(x => x[0].length === top || x[0].length >= LONG[id]); for (const [p, e] of r) { if (!ends.has(e)) ends.set(e, new Set()); ends.get(e).add(p); } }
  const ok = (w, own = false) => splits(w).some(([p, e]) => { const n = ends.get(e); return (id === 'ko' && koEnds.has(e)) || n && n.size - (own && n.has(p) ? 1 : 0) >= AFFIX[id] && (p.length >= 3 || n.size >= 12); });
  return { ok };
}
if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
  const id = process.argv[2], P = await import(new URL('js/data/packs.js', root)); P.setPackFetcher(async p => JSON.parse(readFileSync(new URL(p, root), 'utf8')));
  const { corpusTokens } = await import('./attest.mjs').catch(() => ({})), course = await P.ensureCourse(id), n = new Map();
  for (const v of course.vocab) if (v.sentence) for (const w of new Set(v.t.toLowerCase().match(/[\p{L}\p{M}]+/gu))) n.set(w, (n.get(w) || 0) + 1);
  const set = new Set([...n.keys()]), one0 = new Set([...n].filter(x => x[1] === 1).map(x => x[0]).filter((_, i) => i % 3 === 0)), a = affixCheck(id, ['arb', 'sw'].includes(id) ? new Set([...set].filter(w => !one0.has(w))) : set), one = ['arb', 'sw'].includes(id) ? [...one0].filter(w => w.length > 2) : [...n].filter(x => x[1] === 1 && x[0].length > 2).map(x => x[0]).filter((_, i) => i % 3 === 0);
  const bits = [...set].flatMap(w => [...w]); let seed = 7; const rnd = k => (seed = (seed * 48271) % 2147483647) % k, fake = one.map(w => { const c = [...w], i = rnd(Math.min(c.length, id === 'ko' ? 2 : 4)); c[i] = bits[rnd(bits.length)]; return c.join(''); }).filter(w => !set.has(w));
  console.log(id, 'forms', set.size, 'real forms accepted', (one.filter(w => a.ok(w, true)).length / one.length).toFixed(3), 'of', one.length, '| changed forms accepted', (fake.filter(w => a.ok(w)).length / fake.length).toFixed(3));
  console.log('rejected', one.filter(w => !a.ok(w, true)).slice(0, 40).join(' ')); console.log('wrongly accepted', fake.filter(w => a.ok(w)).slice(0, 40).join(' '));
}
