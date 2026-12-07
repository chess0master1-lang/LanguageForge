// “Pronunciation” units A2–C1 (word stress, questions and statements, shadowing) built from data/prosody/<id>.json
// (scripts/curriculum/build_prosody.mjs). Language-specific statements come only from that file: stress counts computed
// from English Wiktionary IPA, WALS/Grambank values as coded, recorded Tatoeba sentences. The general paragraphs are
// labelled as general phonetics and make no claim about the language.
const LEVELS = ['A2', 'B1', 'B2', 'C1'];
const ORD = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth'];
const SUF = n => (n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th');
const pct = (n, d) => `${Math.round((100 * n) / d)}%`;

/** One “which syllable is stressed?” drill from a stored row [word, shown IPA, syllables, stressed, full IPA, gloss]. */
export function stressDrill([w, shown, n, s, full, g]) {
  return { p: `${w} /${shown}/ (${n} syllables${g ? `, “${g}”` : ''}): which syllable carries the main stress? Type its number, 1 = first.`,
    a: [String(s), `${s}${SUF(s)}`, ORD[s] || String(s)], x: `${w} /${full}/: the main stress (${full.includes('ˈ') ? 'ˈ' : 'the vowel with the accent mark: ˆ falling, ˇ rising'}) is on the ${ORD[s] || `${s}${SUF(s)}`} syllable of ${n}, as English Wiktionary transcribes it.` };
}

const GENERAL = [
  '**General phonetics** (true of languages in general; not a claim about this language): in many languages one syllable of a word is more prominent than the others — its **stress** — and languages differ in how they make it prominent (loudness, length, pitch or vowel quality). In IPA the mark ˈ stands before the syllable with the main stress and ˌ before a syllable with secondary stress.',
  '**Intonation** is the melody of a whole sentence. Languages differ in how they mark a yes/no question: some mainly by intonation, others by a particle, by word order or by a verb form, and many combine these. Listen for it rather than assuming the pattern of your own language.',
  '**Shadowing**: play a native recording, then say it straight away, copying its rhythm, pauses and melody rather than word by word. Repeat until your version sounds like the model. In fluent speech words run together, so the recordings will not always sound like the dictionary forms of their words.',
];

function stressParagraphs(d) {
  const s = d.stress;
  if (!s) return [];
  const st = s.byStart, en = s.byEnd, N = s.analysed;
  const out = [`**What the data shows for ${d.name}** (computed, not a rule): of ${N} frequent ${d.name} words of two or more syllables whose English Wiktionary transcription marks one main stress, ${st[1]} (${pct(st[1], N)}) are stressed on the first syllable, ${st[2]} (${pct(st[2], N)}) on the second, ${st[3]} (${pct(st[3], N)}) on the third and ${st['4+']} (${pct(st['4+'], N)}) later. Counted from the end: last syllable ${pct(en.final, N)}, second-to-last ${pct(en.penultimate, N)}, third-to-last ${pct(en.antepenultimate, N)}, earlier ${pct(en.earlier, N)}.`];
  const dom = { first: 'the first syllable', second: 'the second syllable', final: 'the last syllable', penultimate: 'the second-to-last syllable', antepenultimate: 'the third-to-last syllable' }[s.dominant.position];
  out.push(`The most frequent position in this sample is ${dom} (${pct(s.dominant.n, N)}). ${s.dominant.share >= 0.95 ? 'Almost every analysed word follows it.' : 'Many words do not, so learn each word with its stress.'}`);
  if (s.pitch) out.push('In these transcriptions the accent is written on the stressed vowel and not with ˈ: ˆ (as in û) for a falling accent, ˇ (as in ǔ) for a rising one; ː marks a long vowel.');
  if (s.examples.length) out.push(`Examples: ${s.examples.map(([w, ipa]) => `**${w}** ${ipa}`).join(', ')}.`);
  if (s.exceptions.length) out.push(`Words stressed elsewhere: ${s.exceptions.map(([w, ipa]) => `**${w}** ${ipa}`).join(', ')}.`);
  return out;
}

function factParagraphs(d) {
  const out = d.facts.map(f => `**${f.feature}** (${f.ref ? f.ref.replace(/\s*\(.*\)$/, '') : f.src}): ${f.value}.`);
  const ws = d.facts.find(f => f.feature === 'Word stress'), s = d.stress;
  const key = { Initial: ['byStart', 1, 'first'], Second: ['byStart', 2, 'second'], Ultimate: ['byEnd', 'final', 'last'], Penultimate: ['byEnd', 'penultimate', 'second-to-last'], Antepenultimate: ['byEnd', 'antepenultimate', 'third-to-last'] }[ws?.value];
  if (key && s) out.push(`In the Wiktionary sample above, ${pct(s[key[0]][key[1]], s.analysed)} of analysed words are stressed on the ${key[2]} syllable.`);
  if (out.length) out.unshift(`Linguistic databases code ${d.name} as follows (values as WALS and Grambank record them, possibly for one variety):`);
  return out;
}

function sentenceParagraphs(d, lv) {
  const q = lv.questions?.length || 0, s = lv.statements?.length || 0;
  if (!q && !s) return [];
  const out = [`This unit's recordings: ${s} statement${s === 1 ? '' : 's'} and ${q} question${q === 1 ? '' : 's'} (a sentence counts as a question when it is written with a question mark and translated as one; where the script writes no sentence punctuation, its English translation decides). Shadow each recording; compare how questions and statements end.`];
  for (const x of d.questionFinal || []) out.push(`In the course's recorded sentences, **${x.w}** is the last word of ${x.questions} of ${x.of} questions and of ${x.statements} statements (an observation of these sentences, not a rule).`);
  return out;
}

/**
 * Units, explanation entries and shadowing sentences for one language. `course` (optional) guards against showing a
 * sentence the course holds back for examinations. Assessment drills ride on the unit as `assess` (reserved, u: -1).
 */
export function prosodyUnits(data, base, course = null) {
  const units = [], grammar = [], vocab = [];
  if (!data?.levels) return { units, grammar, vocab };
  const held = new Set((course?.vocab || []).filter(v => v.reserved).map(v => v.id));
  const credit = `Sources: ${data.attribution}. Generated from data; awaiting native-speaker review.`;
  LEVELS.filter(L => data.levels[L]).forEach((L, i) => {
    const lv = data.levels[L], n = base + units.length + 1;
    const free = r => !held.has(`s${r[0]}`);
    const st = (lv.statements || []).filter(free), qs = (lv.questions || []).filter(free);
    const mix = []; for (let k = 0; k < Math.max(st.length, qs.length); k++) { if (st[k]) mix.push([st[k], 'statement']); if (qs[k]) mix.push([qs[k], 'question']); }
    const words = lv.stress || [];
    const drills = words.length ? words.map(stressDrill)
      : data.facts.filter(f => f.src === 'WALS').map(f => ({ p: `${data.name}: ${f.feature.toLowerCase()}? (as WALS codes it)`, a: [f.value], x: `${f.feature}: ${f.value} (${f.ref || 'WALS'})` }));
    if (!drills.length) return;
    const topics = [words.length && 'word stress', mix.length && 'questions and statements', mix.length && 'shadowing'].filter(Boolean);
    const unit = { n, level: L, section: L, part: 'Pronunciation', k: i + 1, size: drills.length + mix.length, corpus: true, generated: true, prosody: L,
      title: `Pronunciation ${L} · ${topics.join(', ')}`,
      goal: `${words.length ? `Place the main stress in ${words.length} ${L}-level words from their IPA. ` : ''}${mix.length ? `Shadow ${mix.length} recorded sentences and compare questions with statements. ` : ''}Built from English Wiktionary transcriptions, WALS and native recordings (Tatoeba, FLEURS).`,
      can: [...(words.length ? ['Find the stressed syllable from an IPA transcription'] : []), ...(mix.length ? ['Repeat a recorded sentence with its rhythm and melody', 'Hear how questions and statements end'] : []), 'Know what the data and databases record about stress and intonation'],
      assess: (lv.reserved || []).map((r, j) => ({ id: `prosody-${data.id}-${L}-r${j}`, kind: 'stress', level: L, ...stressDrill(r), reserved: true, u: -1 })) };
    units.push(unit);
    grammar.push({ id: `prosody-${L}`, u: n, level: L, intro: true, title: `Pronunciation ${L}: ${(words.length ? topics : ['what the databases record', ...topics]).join(', ')}`,
      summary: `${words.length ? `Word stress from ${data.stress?.analysed || words.length} Wiktionary transcriptions` : 'Stress and intonation as WALS codes them'}${mix.length ? `; ${mix.length} recorded sentences to shadow` : ''}.`,
      body: [...GENERAL, ...stressParagraphs(data), ...factParagraphs(data), ...sentenceParagraphs(data, { statements: st, questions: qs }), credit],
      examples: mix.slice(0, 4).map(([r]) => [r[1], r[2][0]]), drills });
    for (const [[sid, t, en, audio, alts], kind] of mix)
      vocab.push({ id: `pr${L}${sid}`, t, g: en.join('; '), pos: 'sentence', cat: `pronunciation ${L}`, u: n, lvl: L, sentence: true, en, audio: audio || null, alts: alts || [], tatoeba: sid, morph: null, src: null, prosody: kind });
  });
  return { units, grammar, vocab };
}
