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
