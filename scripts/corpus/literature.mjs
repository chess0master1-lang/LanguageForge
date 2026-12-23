// Public-domain stories with a LibriVox reading, chosen and prepared for C1 readers → data/literature/<id>.json.
//   node scripts/corpus/literature.mjs brief <id> <candidates.json> <dir> <words wanted>   → <dir>/PROMPT.md, <dir>/texts/<n>.txt
//   node scripts/corpus/literature.mjs check|install <id> <candidates.json> <dir/picks.json> [words wanted]
// The text is the book's own, paragraph by paragraph, never rewritten; the audio is streamed from the Internet Archive.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const count = (t, id) => ['zh', 'ja', 'yue'].includes(id) ? Math.round([...t.replace(/[\s\p{P}]/gu, '')].length / 1.7) : t.split(/\s+/).filter(Boolean).length;
/** → { texts, errors } */
export function build(id, cand, picks) {
  const errors = [], texts = [], seen = new Set();
  for (const p of picks) {
    const c = cand[p.n], E = m => errors.push(`${p.n} ${p.title || ''}: ${m}`); if (!c) { E('no such candidate'); continue; } if (seen.has(p.n)) E('chosen twice'); seen.add(p.n);
    const src = [...c.paras];   // fix: scanning misprints, [paragraph, wrong words, corrected words]; the wrong words must stand there exactly once
    for (const [i, from, to] of p.fix || []) { if (!from || typeof to !== 'string' || src[i]?.split(from).length !== 2) E(`misprint “${from}” is not once in paragraph ${i}`); else src[i] = src[i].replace(from, () => to); }
    const skip = new Set(p.skip || []), paras = src.filter((_, i) => !skip.has(i)).map(x => x.replace(/ ?-{2,} ?/g, m => m.replace(/-+/, '—')).replace(/=([^=]+)=/g, '$1').replace(/\+([^+]+)\+/g, '$1')), all = paras.join(' '), kept = all.length / c.paras.join(' ').length;
    if (kept < 0.95) E('more than 5% of the text skipped'); if (!p.title || !p.intro || p.intro.length > 400) E('title and an intro of up to 400 characters are needed');
    if (!['B2', 'C1'].includes(p.level)) E('level must be B2 or C1');
    if (!(p.words?.length >= 8)) E('at least 8 words'); for (const w of p.words || []) if (w.length !== 2 || !all.toLowerCase().includes(w[0].toLowerCase())) E(`“${w[0]}” is not in the text as written`);
    if (!(p.qs?.length >= 5)) E('at least 5 questions'); for (const q of p.qs || []) if (!q.q || q.options?.length !== 4 || new Set(q.options).size !== 4 || !(q.a >= 0 && q.a < 4)) E(`question “${q.q}” needs 4 different options and a (0–3)`);
    if (new Set((p.qs || []).map(q => q.a)).size < 3) E('vary the position of the right answer');
    if (!(p.talk?.length >= 3)) E('at least 3 questions to talk about');
    texts.push({ id: `lit${c.ws ? 'w' : c.pg}-${p.n}`, title: p.title, name: c.title.replace(/^\d+\s*[-–.:]+\s*/, ''), level: p.level, kind: 'Literature', author: c.author, words: count(all, id), intro: p.intro, notes: p.words, qs: p.qs, talk: p.talk, paras,
      audio: { url: c.url, sec: c.sec, by: c.by || 'a LibriVox volunteer' }, source: `${c.author}, ${c.book}`, text: c.ws || `https://www.gutenberg.org/ebooks/${c.pg}`, page: `https://archive.org/details/${c.ia}`, license: c.ws ? 'Public domain' : 'Public domain in the United States (Project Gutenberg, LibriVox)' });
  }
  return { texts, errors };
}
if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const [cmd, id, candFile, dir, want = 0] = process.argv.slice(2), cand = JSON.parse(readFileSync(candFile, 'utf8'));
  if (cmd === 'brief') {
    mkdirSync(`${dir}/texts`, { recursive: true });
    const list = cand.map((c, n) => ({ c, n })).filter(x => x.c.words >= 900 && x.c.words <= 6000).sort((a, b) => b.c.known - a.c.known).slice(0, 45);
    for (const { c, n } of list) writeFileSync(`${dir}/texts/${n}.txt`, c.paras.map((p, i) => `[${i}] ${p}`).join('\n'));
    writeFileSync(`${dir}/PROMPT.md`, `# Literature for advanced learners (${id})

Choose public-domain stories for C1 learners and prepare each one. Write \`picks.json\` in this folder. Total wanted: at least ${want} words, at least 5 works, from at least 2 authors where possible.

Candidates (text in \`texts/<n>.txt\`, paragraphs numbered). "known" is the share of words that occur in modern sources: higher is easier and more modern.

${list.map(({ c, n }) => `- ${n}: ${c.title} | ${c.author}, ${c.book} | ${c.words} words, ${Math.round(c.sec / 60)} min audio, known ${c.known}`).join('\n')}

Choose whole works: a short story, an essay, a complete tale, or an act or chapter that can be read alone. Prefer a good plot, living dialogue and modern spelling. Leave out texts that demean a people, a religion, women or disabled people, sexual content, cruelty for its own sake, and old spelling that would teach wrong forms. Read every text you choose to its end, and make sure that the paragraphs belong to it (title and text match, nothing from the next story).

Format, an array of:
\`\`\`json
{"n": 12, "title": "English title", "level": "C1", "intro": "Two or three sentences in English: who wrote it, when, and what to expect. No spoilers.",
 "skip": [0], "words": [["word exactly as in the text", "meaning here, in English; say (old) or (regional) when it is"]],
 "qs": [{"q": "question in the language", "options": ["four", "answers", "in the", "language"], "a": 2}],
 "talk": ["open question in the language that a reader can discuss for two minutes"]}
\`\`\`
- skip: paragraph numbers that are not part of the work (repeated headings, footnotes, editor's notes); usually empty.
- words: 10 to 15 that a C1 reader would stumble on, old and regional ones first.
- qs: 6, in order of the story, on motives, implications and tone as well as events; not answerable without reading. Wrong answers must be plausible. Vary the position of the right one.
- talk: 3, about ideas and the reader's own life. Modern, natural ${id}, correct accents.
- Facts in the intro only if you are sure of them. Your questions are marked "awaiting native-speaker review".

Check: \`node scripts/corpus/literature.mjs check ${id} ${candFile} ${dir}/picks.json ${want}\` (in C:/Users/chess/LanguageForge) must print PASS.
`); console.log('wrote', list.length, 'candidates');
  } else {
    const picks = JSON.parse(readFileSync(dir, 'utf8')), { texts, errors } = build(id, cand, picks), total = texts.reduce((n, t) => n + t.words, 0);
    if (total < +want) errors.push(`${total} of ${want} words`);
    console.log(errors.length ? 'FAIL' : 'PASS', texts.length, 'works', total, 'words', Math.round(texts.reduce((n, t) => n + t.audio.sec, 0) / 60), 'minutes'); errors.forEach(e => console.log(' -', e));
    if (cmd === 'install' && !errors.length) { mkdirSync(new URL('../../data/literature/', import.meta.url), { recursive: true }); writeFileSync(new URL(`../../data/literature/${id}.json`, import.meta.url), JSON.stringify({ id, review: 'Questions and notes awaiting native-speaker review', texts })); console.log('installed'); }
    process.exit(errors.length ? 1 : 0);
  }
}
