// Reading Cyrillic in a course taught in Latin letters. Serbian is written in both alphabets, letter for letter; signs, newspapers and official texts are often in Cyrillic.
// Five steps: letters that look and sound the same, letters that look familiar but sound different, then the new shapes. Every word to read uses only letters already met.
import { latinOf } from './forms.js';

export const CYRILLIC = ['sr'];   // courses with this module
const PAIRS = new Map([['lj', 'љ'], ['nj', 'њ'], ['dž', 'џ'], ...[...'abvgdđežzijklmnoprstćufhcčš'].map((l, i) => [l, [...'абвгдђежзијклмнопрстћуфхцчш'][i]])]);
// d + ž and n + j meet at a seam and stay two letters: nadživeti надживети, injekcija инјекција
const SEAM = /^(?:(?:naj)?(?:nad|od|pod|pred)(?=ž)|in(?=j)|kon(?=ju[gnk])|van(?=j)|tan(?=jug))/i;
/** Serbian in Latin letters → Cyrillic. Letters that Serbian does not have (w, x, y, q) stay as they are. */
export function cyrillicOf(s) {
  return String(s ?? '').normalize('NFC').replace(/\p{L}+/gu, w => {
    if (/[wxyq]/i.test(w) || /^(?=[IVXLCDM]{2,}$)/.test(w)) return w;   // foreign names, Roman numerals
    const seam = SEAM.exec(w)?.[0].length || 0; let out = '';
    for (let i = 0; i < w.length; i++) {
      const two = i + 1 === seam ? null : PAIRS.get(w.slice(i, i + 2).toLowerCase()), c = two || PAIRS.get(w[i].toLowerCase()) || w[i];
      out += w[i] !== w[i].toLowerCase() ? c.toUpperCase() : c; if (two) i++;
    }
    return out;
  });
}

/** The steps: `letters` as [Cyrillic, Latin, how it sounds]. */
export const CYRILLIC_STEPS = [
  { title: 'Seven you can read already', note: 'These look like Latin letters and sound the same.', letters: [['а', 'a', 'a in father'], ['е', 'e', 'e in bed'], ['ј', 'j', 'y in yes'], ['к', 'k', 'k in skip'], ['м', 'm', 'm in man'], ['о', 'o', 'o in more, short'], ['т', 't', 't in stop']] },
  { title: 'Familiar shapes, other sounds', note: 'The ones that mislead: в is v, н is n, р is r, с is s, у is u, х is h.', letters: [['в', 'v', 'v in van'], ['н', 'n', 'n in no'], ['р', 'r', 'a rolled r'], ['с', 's', 's in sun'], ['у', 'u', 'oo in boot'], ['х', 'h', 'h in hat, a little rougher']] },
  { title: 'New shapes, part one', note: '', letters: [['б', 'b', 'b in bed'], ['г', 'g', 'g in go'], ['д', 'd', 'd in day'], ['и', 'i', 'ee in see'], ['л', 'l', 'l in full'], ['п', 'p', 'p in spin'], ['з', 'z', 'z in zoo']] },
  { title: 'New shapes, part two', note: '', letters: [['ж', 'ž', 's in pleasure'], ['ц', 'c', 'ts in cats'], ['ч', 'č', 'a hard ch, as in chalk'], ['ш', 'š', 'sh in shoe'], ['ф', 'f', 'f in fun']] },
  { title: 'One letter where Latin needs two or a mark', note: 'љ, њ and џ are single letters for lj, nj and dž.', letters: [['ђ', 'đ', 'a soft j, near jeans'], ['ћ', 'ć', 'a soft ch, near cheese'], ['љ', 'lj', 'lli in million'], ['њ', 'nj', 'ny in canyon'], ['џ', 'dž', 'j in jam']] },
];

const mix = (a, rnd) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/** Exercises for step n (from 0), or for n = 5: whole sentences. Letters first, then words of the course to read; the answer is typed in Latin letters. */
export function cyrillicSession(course, n, rnd = Math.random) {
  const base = { courseId: course.id, skill: 'script', skill2: 'reading', level: 1, promptTl: true }, bare = t => t.normalize('NFC').replace(/[^\p{L}\s]/gu, '').replace(/\s+/g, ' ').trim(), sure = t => latinOf(course.id, cyrillicOf(t)) === t;
  const read = (t, g, say) => ({ ...base, type: 'cyrillic', input: 'text', mode: 'target', prompt: cyrillicOf(t), sub: g ? `Meaning: ${g}` : '', instruction: 'Read it, and write it in Latin letters', answer: [t], audioAfter: say || t });
  if (n >= CYRILLIC_STEPS.length) return mix(course.vocab.filter(v => v.sentence && !v.reserved && ['A1', 'A2'].includes(v.lvl) && v.t.length >= 14 && v.t.length <= 45 && !/[\dwxyqWXYQ"„(]/.test(v.t) && sure(v.t)), rnd).slice(0, 10).map(v => read(v.t, String(v.g).split(';')[0]));
  const known = new Set(CYRILLIC_STEPS.slice(0, n + 1).flatMap(s => s.letters.map(l => l[0]))), step = CYRILLIC_STEPS[n], all = CYRILLIC_STEPS.flatMap(s => s.letters), fresh = new Set(step.letters.map(l => l[0]));
  const letters = mix(step.letters, rnd).map(([c, l]) => ({ ...base, type: 'cyrillic', input: 'choice', prompt: `${c.toUpperCase()} ${c}`, choices: mix([l, ...mix(all.filter(x => x[1] !== l), rnd).slice(0, 3).map(x => x[1])], rnd), answer: [l], instruction: 'Which Latin letter is this?' }));
  const rank = { A1: 0, A2: 1, B1: 2, B2: 3 }, seen = new Set(), words = mix(course.vocab.filter(v => !v.sentence && v.lvl in rank && sure(v.t)), rnd).sort((a, b) => rank[a.lvl] - rank[b.lvl])
    .map(v => ({ v, t: bare(v.t), c: cyrillicOf(bare(v.t)) })).filter(x => !/\s/.test(x.t) && x.t.length >= 2 && x.t.length <= 11 && !seen.has(x.t) && seen.add(x.t) && [...x.c.toLowerCase()].every(c => known.has(c)));
  // every new letter is met in a word first; the rest are the most basic words
  const pick = []; for (const c of fresh) { const w = words.find(x => !pick.includes(x) && x.c.toLowerCase().includes(c)); if (w) pick.push(w); }
  for (const w of words) if (pick.length < 10 && !pick.includes(w) && [...w.c.toLowerCase()].some(c => fresh.has(c))) pick.push(w);
  return [...letters, ...mix(pick, rnd).map(x => read(x.t, String(x.v.g).split(';')[0]))];
}
