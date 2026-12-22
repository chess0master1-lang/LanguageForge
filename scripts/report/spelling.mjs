// How far the spelling questions under free writing (js/core/writing.js) can be trusted, per language, measured on text the check has not seen:
//   false alarms: questioned words in the course's professional reading passages, per 1,000 words, with the passages taken out of the word list
//   found / right: single slips put into common words that are questioned, and for which the word meant is suggested
//   real: typing errors that people made in community sentences (build data outside the repository), corrected as an editor did
// A language keeps its word list (data/words) only with at most LIMIT false alarms per 1,000 words.   node scripts/report/spelling.mjs [--prune] [ids…]
import { readFileSync, existsSync, readdirSync, unlinkSync } from 'node:fs';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
const root = new URL('../../', import.meta.url), at = p => new URL(p, root), J = p => JSON.parse(readFileSync(at(p), 'utf8')), LIMIT = 1, TYPOS = 'C:/Users/chess/LanguageForge-data/typos';
const P = await import(at('js/data/packs.js')), W = await import(at('js/core/writing.js')), O = await import(at('js/core/own.js'));
P.setPackFetcher(async p => { if (!existsSync(at(p))) throw Object.assign(new Error(p), { status: 404 }); return J(p); });
const args = process.argv.slice(2), prune = args.includes('--prune'), ids = args.filter(x => !x.startsWith('-'));
export async function measure(id) {
  const full = await P.ensureCourse(id), src = await W.writingSources(full), f = `data/belebele/${id}.json`;
  if (!src.words || !W.spellable(full) || !existsSync(at(f))) return null;
  // the course teaches sentences of these passages too: they leave the word list with the passages, or the check would be measured on its own source
  const all = J(f).passages.map(p => p.text).join('\n'), course = { ...full, texts: [], vocab: full.vocab.filter(v => !/belebele|flores/i.test(`${v.src} ${v.source} ${v.id}`) && !(v.sentence && all.includes(v.t))) };
  let seed = 7, words = 0, alarms = 0, found = 0, right = 0, n = 0, real = 0, reals = 0, caps = 0; const rnd = k => (seed = (seed * 16807) % 2147483647) % k, seen = [];
  for (const { text } of J(f).passages.slice(0, 120)) { const m = W.mechanics(course, text), r = W.spelling(course, text, src).slips; words += m.words; alarms += r.length; caps += m.small.length + m.doubled.length; seen.push(...r.map(x => `${x.word}>${x.to}`), ...m.small.map(x => `^${x}`), ...m.doubled.map(x => `${x} ${x}`)); }
  const lex = W.lexicon(course), common = [...lex.n].filter(x => x[1] >= 8 && [...x[0]].length >= 5).map(x => x[0]);
  for (let i = 0; i < 300; i++) {
    const was = common[rnd(common.length)], w = [...was], j = 1 + rnd(w.length - 1), kind = rnd(4);
    if (kind === 0) w.splice(j, 1); else if (kind === 1) w.splice(j, 0, w[j]); else if (kind === 2) w[j] = lex.abc[rnd(lex.abc.length)]; else if (j < w.length - 1) [w[j], w[j + 1]] = [w[j + 1], w[j]];
    if (w.join('') === was) continue; n++; const r = W.spelling(course, w.join(''), src).slips[0]; if (r) { found++; if (r.to === was) right++; }
  }
  if (existsSync(`${TYPOS}/${id}.fix.tsv`)) for (const l of readFileSync(`${TYPOS}/${id}.fix.tsv`, 'utf8').split(/\r?\n/)) { const [, a, b] = l.split('\t'); if (!a || !b || /\s/.test(a + b)) continue; reals++; if (W.spelling(course, a, src).slips[0]?.to === b) real++; }
  return { id, words, alarms: 1000 * alarms / words, caps: 1000 * caps / words, found: found / n, right: right / n, real, reals, seen };
}
for (const id of ids.length ? ids : readdirSync(at('data/words')).map(f => f.replace('.json', ''))) {
  const r = await measure(id), keep = r && r.alarms <= LIMIT;
  console.log(r ? [id, `${r.alarms.toFixed(1)} false alarms`, `${r.caps.toFixed(1)} capitals/doubles`, `found ${Math.round(100 * r.found)} %`, `right ${Math.round(100 * r.right)} %`, `real ${r.real}/${r.reals}`, keep ? '' : 'OVER THE LIMIT', r.seen.slice(0, 6).join(' ')].join('\t') : `${id}\tnot measured`);
  if (prune && !keep && existsSync(at(`data/words/${id}.json`))) unlinkSync(at(`data/words/${id}.json`));
}
