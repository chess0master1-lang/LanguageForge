// Word-form drills built from Wiktionary inflection tables: what a dictionary prints is not always what people write, and
// not every cell of a table makes a fair question. Tables keep the dictionary's stress marks; answers don't need them.

/** A form as it is written in ordinary text: without the stress and tone marks that only dictionaries print. */
export function plainForm(id, s) {
  let x = String(s).normalize('NFD').replace(/([аеиоуыэюяіїєѣѫ]\u0308?)[\u0300\u0301]/giu, (m, v) => (s.length === 1 ? m : v));   // Cyrillic stress; Macedonian ѓ ќ are consonants, ѝ stands alone
  if (id === 'it') x = x.replace(/([aeiou])[\u0300\u0301\u0302](?=\p{L})/giu, '$1');   // Italian writes an accent on the last letter only
  if (id === 'lt') x = x.replace(/i\u0307/g, 'i').replace(/[\u0300\u0301\u0303]/g, '');
  if (['sl', 'hr', 'sr', 'bos'].includes(id)) x = x.replace(/([aeiour]\u0323?)[\u0300\u0301\u0302\u0304\u030F\u0311]+/giu, '$1').replace(/([aeiou])\u0323/giu, '$1');
  return x.normalize('NFC');
}

const letters = (from, to) => { const m = new Map(), b = to.split(' '); [...from].forEach((c, i) => m.set(c, b[i] === '_' ? '' : b[i])); return m; };
const SR = letters('абвгдђежзијклљмнњопрстћуфхцчџш', 'a b v g d đ e ž z i j k l lj m n nj o p r s t ć u f h c č dž š');
const UZ = letters('абвгдеёжзийклмнопрстуфхцчшъыьэюяўӯқғҳ', "a b v g d e yo j z i y k l m n o p r s t u f x s ch sh ' i _ e yu ya o' o' q g' h");
/** Serbian or Uzbek in Cyrillic → the Latin letters of the course, by the official letter rules (Uzbek: the alphabet of 1995). Everything else is unchanged. */
export function latinOf(id, s) {
  const map = id === 'sr' ? SR : id === 'uz' ? UZ : null, text = String(s ?? ''); if (!map || !/[\u0400-\u04FF]/.test(text)) return text;
  const src = [...(id === 'uz' ? text.replace(/([сС]ент|[оО]кт)ябр(?=[ьа-яўқғҳ]|(?!\p{L}))/gu, '$1абр') : text).normalize('NFC')], up = c => !!c && c !== c.toLowerCase();
  return src.map((c, i) => {
    const l = c.toLowerCase(), before = (src[i - 1] || '').toLowerCase(); let x = map.get(l); if (x === undefined) return c;
    if (id === 'uz' && l === 'е' && (!/\p{L}/u.test(before) || /[аеёиоуэюяўӯыъь]/.test(before))) x = 'ye';
    if (id === 'uz' && l === 'ц' && /[аеёиоуэюяўӯы]/.test(before)) x = 'ts';
    return !up(c) ? x : up(src[i + 1]) || (up(src[i - 1]) && !/\p{L}/u.test(src[i + 1] || '')) ? x.toUpperCase() : x.charAt(0).toUpperCase() + x.slice(1);
  }).join('');
}

/** Small letters; Turkish, Azerbaijani, Crimean Tatar and Gagauz pair İ with i and I with ı. */
export const small = (id, s) => (['tr', 'az', 'crh', 'gag'].includes(id) ? s.replace(/İ/g, 'i').replace(/I/g, 'ı') : s).toLowerCase();
/** One spelling for looking a word up: small letters, and none of the marks that dictionaries print and texts leave out (stress, Arabic and Hebrew vowels, Latin length). */
export function wordKey(id, s) {
  let x = small(id, plainForm(id, latinOf(id, String(s ?? '').trim()))).replace(/[\u064B-\u0652\u0670\u0640\u0591-\u05BD\u05BF-\u05C7]/g, '');
  if (id === 'lat' || id === 'la') x = x.normalize('NFD').replace(/[\u0304\u0306]/g, '').normalize('NFC');
  return x.replace(/[’ʼ‘ʻ]/g, "'").normalize('NFC');
}
const formIndex = new WeakMap();
/** An inflected form → [{ base, pos }] from data/forms/<id>.json (scripts/vocab/build_forms.mjs), as the dictionary's tables record it, frequent base words first. */
export function baseOf(data, word, max = 6) {
  if (!data?.words) return [];
  // searched as one text: an index of 250,000 forms would take some 80 MB on a phone, this takes the size of the file
  if (!formIndex.has(data)) formIndex.set(data, `${data.words.map((w, n) => `\n${n} ${w[2]} `).join('')}\n`);
  const all = formIndex.get(data), k = wordKey(data.id, word), out = []; if (!k || /\s/.test(k)) return out;
  for (let i = all.indexOf(` ${k} `); i >= 0 && out.length < max; i = all.indexOf(` ${k} `, i + 1)) {
    const w = data.words[Number.parseInt(all.slice(all.lastIndexOf('\n', i) + 1, i), 10)]; out.push({ base: w[0], pos: w[1] });
  }
  return out;
}
const ELIDE = /^(?:l|d|qu|n|j|s|m|t|c|v|jusqu|lorsqu|puisqu|quoiqu|presqu|quelqu|dell|all|nell|dall|sull|coll|un|nessun|ciascun|quest|quell|bell|sant|anch|com|dov|cos|gl)['’](.{2,})$/iu;
/** The word inside a written unit: after an elided article or pronoun (l'homme), after the Hebrew and Arabic particles written together with it, before an
 * Arabic attached pronoun. `sure`: the apostrophe shows the seam; the others are possibilities only. */
export function insideOf(id, word) {
  if (['fr', 'it', 'ca', 'oc', 'scn', 'vec', 'fur', 'lij', 'cos', 'wln', 'pms', 'lmo'].includes(id)) { const m = ELIDE.exec(word); return { sure: true, parts: m ? [m[1]] : [] }; }
  const k = wordKey(id, word), parts = [];
  if (id === 'he') for (let i = 1; i <= 3 && /^[והשבלמכ]$/u.test(k[i - 1] || '') && k.length - i >= 2; i++) parts.push(k.slice(i));
  if (['arb', 'ar', 'arz', 'apc', 'ary'].includes(id)) {
    const heads = [k], p = /^(?:[وف])?(?:[بلك])?(?:ال)?/u.exec(k)[0]; for (let i = 1; i <= p.length; i++) if (k.length - i >= 2) heads.push(k.slice(i)); if (/^لل./u.test(k)) heads.push(k.slice(2));
    for (const h of heads) { if (h !== k) parts.push(h); const m = /^(.{2,}?)(?:هما|هم|هن|ها|ه|كما|كم|كن|ك|نا|ي)$/u.exec(h); if (m) parts.push(m[1]); }
  }
  return { sure: false, parts: [...new Set(parts)] };
}

const KO = { 'infinitive': 'the form before 요', 'formal indicative': 'plain written style, present', 'indicative informal': 'casual speech, present', 'indicative informal polite': 'everyday polite speech (해요 style)', 'formal indicative polite': 'formal polite speech (합니다 style)', 'formal indicative past': 'plain written style, past' };
/** The label as a learner should read it, or null when the table cell is wrong or not worth asking. */
export function formLabel(id, pos, lab, forms) {
  if (['uk', 'be', 'ru', 'rue'].includes(id) && pos === 'verb' && /^(participle )?(past|present)$/.test(lab) && forms.some(f => /(в|ши|шы|чи|чы|чись|вшись|а|я|ясь|ась)$/u.test(plainForm(id, f))))
    return /past/.test(lab) ? 'adverbial participle, past (“having done”)' : 'adverbial participle, present (“while doing”)';
  if (id === 'ko') return /^(있|.*[있없]는다$)/u.test(forms[0]) && /^formal indicative$/.test(lab) ? null : KO[lab] || lab;
  if (id === 'ja' && /stem|attributive/.test(lab)) return null;
  if ((['de', 'cs', 'el', 'sv', 'arb'].includes(id) && /informal/.test(lab)) || /colloquial|dialectal|archaic|obsolete|nonstandard|proscribed/.test(lab)) return null;   // schwomm is not what a learner of schwimmen should be asked for
  if (id === 'nl' && pos === 'verb' && /gerund/.test(lab)) return null;
  if (id === 'nl' && pos === 'noun' && lab === 'neuter') return 'diminutive';
  return lab;
}
// not words for a general course
const SKIP = { ja: ['パン', '原因'], ko: ['불륜하다', '바람피우다'] };

/** { forms, drills } of one word: the table with readable labels, and up to `max` questions whose answer is not the headword itself. */
export function wordForms(id, pos, w, max = 6) {
  if (SKIP[id]?.includes(w.w)) return null;
  const forms = w.forms.map(([lab, all]) => [lab, all.map(f => f.replace(/^[a-z]+: /, '')).filter(f => id !== 'ja' || !(/[ゐゑ]|けり$/.test(f) || (/past/.test(lab) && !/[ただ]$/.test(f))))]).filter(x => x[1].length).map(([lab, fs]) => [formLabel(id, pos, lab, fs), fs]).filter(x => x[0]), head = plainForm(id, w.w).toLowerCase(), drills = [];
  for (const [lab, fs] of forms) {
    let a = [...new Set([...fs, ...fs.map(f => plainForm(id, f))])];
    if (id === 'ja' && w.w === 'ある' && lab === 'negative') a.unshift('ない');
    if (id === 'ja' && lab === 'imperative') for (const f of fs) if (/よ$/.test(f)) a.unshift(/せよ$/.test(f) && !/せる$/.test(w.w) ? f.slice(0, -2) + 'しろ' : f.slice(0, -1) + 'ろ');   // 食べろ, 運動しろ: what people say; せよ and よ are written style
    a = [...new Set(a)];
    if (a.some(f => plainForm(id, f).toLowerCase() === head)) continue;
    drills.push({ p: `${pos === 'pron' && /person/.test(lab) ? 'Pronouns' : w.w} — ${lab} → ?`, a, x: `${lab}: ${fs.join(' / ')}` });
    if (drills.length === max) break;
  }
  return { forms, drills };
}
