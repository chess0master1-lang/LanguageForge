// Speaking-first readiness gate (owner, 7 December 2026: docs/MISSION.md, "Educational re-evaluation") → docs/READINESS.md,
// data/readiness.json.   Usage: node scripts/report/readiness.mjs [covered|id,id]
// The matrix asks "is the cell filled?" and the depth report "is there a minimum amount?". This gate asks whether a person
// who uses nothing else could learn to speak, understand, read and write. Each skill passes on its own; nothing compensates.
// Thresholds are the project's own teaching judgement, not a CEFR measurement. "ready" would still not be evidence that
// anyone became fluent: that needs learners and native-speaking examiners.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const root = new URL('../../', import.meta.url);
const { CATALOG } = await import(new URL('js/data/catalog.js', root));
const P = await import(new URL('js/data/packs.js', root));
const SP = await import(new URL('js/core/speaking.js', root));
const { modelLength } = await import('../curriculum/model_length.mjs');
P.setPackFetcher(async p => JSON.parse(readFileSync(new URL(p, root), 'utf8')));
const json = (p, d) => existsSync(new URL(p, root)) ? JSON.parse(readFileSync(new URL(p, root), 'utf8')) : d;
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
export const GATE = {
  // speaking
  talk: 12,            // taught conversation phrases at the level (opening, keeping going, repair, opinion …): data/talk/<id>.json
  scenarios: 5,        // conversations that react to the learner's own reply (dialogues to read aloud don't count)
  questions: 40,       // open questions to answer in one's own words
  heard: 10,           // … of which asked by a recorded native speaker
  dialogues: 8,        // model conversations
  oral: 6,             // unseen situations kept for the oral examination
  compareEasy: 40,     // of them at A1 and A2: added 8 December 2026, when the large courses turned out to have none below B1
  compare: 100,        // native sentences whose melody and rhythm the learner's recording can be laid beside
  // listening
  clips: 100,          // recorded sentences
  speech: { A1: 0, A2: 5, B1: 20, B2: 30, C1: 45 },   // minutes of connected natural native speech (conversation, talk, broadcast): data/speech/<id>.json
  // reading: running words to read at the level, and the longest single text
  running: { A1: 500, A2: 2000, B1: 8000, B2: 20000, C1: 40000 }, longest: { A1: 40, A2: 100, B1: 250, B2: 500, C1: 900 },
  models: 4,           // full-length model answers at the level
  words: { A1: 500, A2: 1200, B1: 2500, B2: 4500, C1: 7500 },   // words taught up to and including the level (course and core list)
};
const CHARS = new Set(['zh', 'yue', 'ja', 'th', 'my', 'km', 'lo']);
const count = (t, id) => CHARS.has(id) ? Math.round([...String(t || '').replace(/[\s\p{P}]/gu, '')].length / 1.7) : String(t || '').split(/\s+/).filter(Boolean).length;
const { partnersFor } = await import(new URL('js/core/localai.js', root));
const reg = json('data/registry.json'), support = json('data/speech-support.json', { languages: {} }).languages;
const arg = process.argv[2] || 'covered';
const ids = arg === 'covered' ? reg.languages.filter(l => l.matrix?.complete).map(l => l.id) : arg.split(',');
const { ORAL_TASKS = [] } = await import(new URL('js/data/oral.js', root)).catch(() => ({}));
const depth = Object.fromEntries((json('data/depth.json', { languages: [] }).languages || []).map(l => [l.id, l]));

const rows = [];
for (const id of ids) {
  const l = CATALOG.find(x => x.id === id), c = await P.ensureCourse(l?.course || id);
  if (!c) { console.error('no course', id); continue; }
  const unit = n => c.units.find(u => u.n === n)?.level, lv = x => x.level || unit(x.u);
  const bank = SP.questionBank(c), talk = json(`data/talk/${id}.json`, { levels: {} }).levels, speech = json(`data/speech/${id}.json`, { items: [] }).items, sup = support[id] || {}, lit = json(`data/literature/${id}.json`, { texts: [] }).texts;
  const vocab = json(`data/vocab/${id}.json`, { words: [] }).words, levels = {};
  const families = new Set(); let cumulative = 0;
  for (const L of LEVELS) {
    const texts = [...(c.texts || []).filter(t => lv(t) === L).map(t => count((t.paras || []).map(p => Array.isArray(p) ? p[0] : p).join(' '), id)), ...lit.filter(t => t.level === L).map(t => t.words), ...(c.comprehension || []).filter(t => !t.reserved && t.level === L).map(t => count(t.text, id))];
// word families, not forms: brindar and brindan are one (until 7 December 2026 every listed form counted)
    for (const v of c.vocab) if (!v.sentence && !v.reserved && !v.talk && (v.lvl === L || unit(v.u) === L)) families.add(String(v.lemma || v.t).toLowerCase());
    cumulative = families.size;
    const f = {
      talk: (talk[L]?.phrases || []).length, scenarios: (talk[L]?.talks || []).length, dialogues: [...(c.dialogues || []), ...(c.scenarios || [])].filter(d => d.level === L).length,
      questions: bank[L].length, heard: bank[L].filter(q => q.url).length, oral: ORAL_TASKS.filter(t => t.level === L).length,
      clips: depth[id]?.levels?.[L]?.listening ?? 0, speech: Math.round(speech.filter(s => s.level === L).reduce((n, s) => n + s.seconds, 0) / 60),
      running: texts.reduce((a, b) => a + b, 0), longest: Math.max(0, ...texts),
      models: (c.writing || []).filter(w => lv(w) === L && w.model && !w.culture && modelLength(w, L, c.charTokens || CHARS.has(id)).full).length, words: cumulative,
    };
    const need = (k, what) => { const n = GATE[k][L] ?? GATE[k]; return f[k] >= n ? null : `${what} ${f[k]}/${n}`; };
    levels[L] = { ...f, missing: {
      speaking: [need('talk', 'taught conversation phrases'), need('scenarios', 'reacting conversations'), need('dialogues', 'model conversations'), need('questions', 'open questions'), need('heard', 'questions asked by a native voice'), need('oral', 'unseen oral tasks')].filter(Boolean),
      listening: [need('clips', 'recorded sentences'), need('speech', 'minutes of natural speech')].filter(Boolean),
      reading: [need('running', 'running words to read'), need('longest', 'longest text, words'), need('words', 'words taught so far')].filter(Boolean),
      writing: [need('models', 'full model answers')].filter(Boolean),
    } };
  }
  // facts about the language rather than a level: measured, never assumed (data/speech-support.json holds the measurements)
  // Automatic scoring of single sounds was measured and rejected (docs/SPEAKING.md: two native readers disagree on 24% of sounds or more), so what counts is
  // a pronunciation unit at every level and enough native sentences to compare one's own recording with
  const partner = partnersFor(id).some(m => sup.partners?.[m.tested]?.pass === true),   // only a model that the app offers counts
     near = SP.comparable(c, json(`data/melody/${id}.json`, null)), pronunciation = near.length >= GATE.compare && near.filter(v => v.lvl === 'A1' || v.lvl === 'A2').length >= GATE.compareEasy && LEVELS.every(L => depth[id]?.levels?.[L]?.pronunciation);
  const passes = Object.fromEntries(['speaking', 'listening', 'reading', 'writing'].map(k => [k, LEVELS.filter(L => !levels[L].missing[k].length)]));
  const ok = k => passes[k].length === 5 && (k !== 'speaking' || (partner && pronunciation)) && (k !== 'writing' || partner);
  rows.push({ id, name: l.name, structural: !!reg.languages.find(x => x.id === id)?.matrix?.complete, deep: !!depth[id]?.deep, partner, pronunciation, passes, levels,
    ready: { speaking: ok('speaking'), listening: ok('listening'), reading: ok('reading'), writing: ok('writing') } });
}
for (const r of rows) r.comprehensive = Object.values(r.ready).every(Boolean);
const n = f => rows.filter(f).length;
const summary = { generated: new Date().toISOString().slice(0, 10), audited: rows.length, structural: n(r => r.structural), deep: n(r => r.deep), speaking: n(r => r.ready.speaking), listening: n(r => r.ready.listening), reading: n(r => r.ready.reading), writing: n(r => r.ready.writing), comprehensive: n(r => r.comprehensive), partner: n(r => r.partner), pronunciation: n(r => r.pronunciation), linguisticReview: 0, humanOutcomes: 0 };
console.log(JSON.stringify(summary));
if (arg !== 'covered') { for (const r of rows) for (const L of LEVELS) console.log(r.id, L, Object.entries(r.levels[L].missing).filter(([, m]) => m.length).map(([k, m]) => `${k}: ${m.join(', ')}`).join(' | ') || 'all met'); process.exit(0); }
writeFileSync(new URL('data/readiness.json', root), JSON.stringify({ summary, gate: GATE, languages: rows }));
const worst = k => LEVELS.map(L => `${L} ${n(r => !r.levels[L].missing[k].length)}`).join(' · ');
writeFileSync(new URL('docs/READINESS.md', root), [
  '# Readiness: could someone learn to speak from this alone?', '',
  `Generated ${summary.generated} by \`scripts/report/readiness.mjs\` for the ${rows.length} languages whose A0–C1 matrix is filled. Thresholds are the project's own teaching judgement (GATE in the script), not a CEFR measurement.`, '',
  '| Question | Languages |', '|---|---|',
  `| Structural coverage (matrix filled) | ${summary.structural} |`, `| Instructional depth (minimum quantities) | ${summary.deep} |`, `| **Speaking ready** | **${summary.speaking}** |`, `| Listening / reading / writing ready | ${summary.listening} / ${summary.reading} / ${summary.writing} |`, `| **Comprehensive (all four)** | **${summary.comprehensive}** |`,
  `| Free conversation partner measured good enough | ${summary.partner} |`, `| Pronunciation taught at every level, with 100+ native sentences to compare with (40+ at A1–A2) | ${summary.pronunciation} |`, '| Reviewed by native speakers | 0 |', '| Demonstrated with real learners | 0 |', '',
  'Levels that meet the material requirements (before partner and pronunciation):', ...['speaking', 'listening', 'reading', 'writing'].map(k => `- ${k}: ${worst(k)}`), '',
  '## Per language: levels met, then what is missing at the first level not met', '',
  '| Language | Speaking | Listening | Reading | Writing | First speaking gap | First listening gap | First reading gap |', '|---|---|---|---|---|---|---|---|',
  ...rows.map(r => { const first = k => { const L = LEVELS.find(x => r.levels[x].missing[k].length); return L ? `${L}: ${r.levels[L].missing[k].join(', ')}` : '—'; }; return `| ${r.name} (\`${r.id}\`) | ${['speaking', 'listening', 'reading', 'writing'].map(k => `${r.passes[k].length}/5`).join(' | ')} | ${first('speaking')} | ${first('listening')} | ${first('reading')} |`; }), '',
].join('\n'));
