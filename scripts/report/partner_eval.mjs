// Is a free open model good enough to be a conversation partner in a language? Measures, never assumes.
//   node scripts/report/partner_eval.mjs <label> <http://localhost:port> <id,id|covered> [out.json]
// needs a running llama.cpp server. Per language: conversation replies (share of words attested in the course's licensed sources), grammar
// (the course's own gap and form drills), and false alarms (correct native sentences the model "corrects"). A partner that
// invents words or corrects what is right teaches mistakes, so all three must pass. Results → data/speech-support.json.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const root = new URL('../../', import.meta.url), [label, base, list] = process.argv.slice(2);
const { CATALOG } = await import(new URL('js/data/catalog.js', root));
const P = await import(new URL('js/data/packs.js', root));
const { questionBank } = await import(new URL('js/core/speaking.js', root));
const { grade } = await import(new URL('js/core/grading.js', root));
const { tokenCheck } = await import('../curriculum/talk.mjs');
P.setPackFetcher(async p => JSON.parse(readFileSync(new URL(p, root), 'utf8')));
export const PASS = { attested: 0.96, grammar: 0.8, falseAlarms: 0.1, caught: 0.8 };
const file = new URL('data/speech-support.json', root), db = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : { languages: {} };
db.partnerStandard = PASS;
const ask = async (system, user, n = 120) => {
  const r = await fetch(`${base}/v1/chat/completions`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages: [{ role: 'system', content: system }, { role: 'user', content: user }], max_tokens: n, temperature: 0, chat_template_kwargs: { enable_thinking: false } }) });
  const j = await r.json(); if (!j.choices) throw new Error(JSON.stringify(j).slice(0, 200)); return String(j.choices[0].message.content || '').replace(/<think>[\s\S]*?<\/think>/g, '').trim();
};
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const pick = (a, n) => a.map(x => [rnd(), x]).sort((p, q) => p[0] - q[0]).slice(0, n).map(x => x[1]);
const reg = JSON.parse(readFileSync(new URL('data/registry.json', root), 'utf8'));
const N = +process.env.DRILLS || 40;   // DRILLS=120 confirms a pass: with 40 questions the figure moves by several points by chance
const ids = list === 'covered' ? reg.languages.filter(l => l.matrix?.complete).map(l => l.id) : list.split(',');
for (const id of ids) {
  const l = CATALOG.find(x => x.id === id), c = await P.ensureCourse(l.course || id), tok = tokenCheck(id, c), bank = questionBank(c); seed = 7;
  const name = `${l.name}${c.variety ? ` (${c.variety})` : ''}`, qs = pick(Object.values(bank).flat(), 10);
  let size = 0, miss = 0; const odd = [];
  for (const q of qs) { const r = await ask(`You are a friendly native speaker of ${name}. Reply only in ${l.name}, in two or three short natural sentences, and end with a question.`, q.t); const m = tok.missing(r); size += tok.size(r); miss += m.length; odd.push(...m); }
  const drills = pick(c.grammar.filter(g => !g.intro).flatMap(g => (g.drills || []).filter(d => /___|→ \?/.test(d.p) && d.a[0].split(/\s+/).length < 4).map(d => ({ ...d, title: g.title }))), N);
  let right = 0; for (const d of drills) { const r = (await ask(`You are an expert in ${name}. Answer with only the missing ${l.name} word or form, nothing else.`, `${d.title}\n${d.p}`, 30)).split('\n')[0].replace(/^["“]|["”.]$/g, ''); if (grade(r, d.a, c)?.verdict === 'correct' || d.a.some(a => a.toLowerCase() === r.toLowerCase())) right++; }
  const good = pick(c.vocab.filter(v => v.sentence && !v.reserved && v.tatoeba && ['A1', 'A2', 'B1'].includes(v.lvl)), 25); let alarms = 0;
  for (const v of good) { const r = await ask(`You teach ${name}. Is the learner's sentence grammatical and natural? Answer only YES or NO.`, v.t, 8); if (!/^\W*yes/i.test(r)) alarms++; }
  const wrong = good.map(v => tok.chars ? v.t.match(/.{1,2}/gu) : v.t.replace(/[.?!¿¡。]/g, '').toLowerCase().split(/\s+/)).filter(w => w.length >= 5).map(w => pick(w, w.length).join(tok.chars ? '' : ' ')); let caught = 0;   // scrambled: a model that says yes to everything must not pass
  for (const t of wrong) if (/^\W*no/i.test(await ask(`You teach ${name}. Is the learner's sentence grammatical and natural? Answer only YES or NO.`, t, 8))) caught++;
  const res = { model: label, attested: +(1 - miss / Math.max(1, size)).toFixed(3), grammar: drills.length ? +(right / drills.length).toFixed(3) : null, falseAlarms: good.length >= 10 ? +(alarms / good.length).toFixed(3) : null, caught: wrong.length >= 8 ? +(caught / wrong.length).toFixed(3) : null, n: [qs.length, drills.length, good.length, wrong.length], date: new Date().toISOString().slice(0, 10) };
  res.pass = size > 60 && res.attested >= PASS.attested && res.grammar >= PASS.grammar && res.falseAlarms != null && res.falseAlarms <= PASS.falseAlarms && res.caught >= PASS.caught;
  const L = (db.languages[id] ||= {}); (L.partners ||= {})[label] = res; const best = Object.values(L.partners).find(x => x.pass); L.partner = best || res;
  writeFileSync(file, JSON.stringify(db, null, 1)); console.log(id, JSON.stringify(res), odd.slice(0, 6).join(' '));
}
