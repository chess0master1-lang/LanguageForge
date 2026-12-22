// Language-comparison data. Vocabulary rows for dialect pairs are derived automatically from the
// `dial` fields of the verified course entries; the rest is curated here.
import { COURSES } from './courses/registry.js';

function fromDial(courseId, key) {
  const c = COURSES[courseId];   // empty until loadCourse has run (packs.js ensureCourse, views/compare.js)
  return c.vocab.filter(v => v.dial && v.dial[key]).map(v => ({ gloss: v.g, a: v.t, aTr: v.tr, b: v.dial[key] }));
}

export const PAIRS = [
  {
    id: 'arz-arb', a: 'arz', b: 'arb', title: 'Egyptian Arabic vs Modern Standard Arabic',
    vocab: () => fromDial('arz', 'MSA'),
    grammar: [
      ['Present tense', 'b- prefix: baktib “I write”', 'No prefix: aktubu'],
      ['Future', 'ḥa- prefix: ḥaktib', 'sa- / sawfa: sa-aktubu'],
      ['Negation (verbs)', 'ma-…-sh: ma-katabt-ish', 'lā / lam / mā / lan, by tense'],
      ['Negation (nouns/adj.)', 'mish', 'laysa (conjugated)'],
      ['Question words', 'Usually in situ: inta rāyiḥ fēn?', 'Fronted: ayna tadhhabu?'],
      ['Demonstratives', 'Follow the noun: il-bēt da', 'Precede: hādhā l-bayt'],
      ['Case endings', 'None', 'Three cases (-u, -a, -i), often dropped in speech'],
      ['Dual & gender in plural', 'Plural verbs/pronouns are gender-neutral (humma)', 'Distinct masculine/feminine plurals and dual forms'],
    ],
    pronunciation: [['ق', '[ʔ] glottal stop (ʾalb)', '[q] (qalb)'], ['ج', '[ɡ] (gamīl)', '[dʒ] (jamīl)'], ['ث', '[t] or [s]', '[θ]'], ['ذ', '[d] or [z]', '[ð]'], ['Diphthongs ay/aw', 'Monophthongs ē / ō (bēt, yōm)', 'ay / aw (bayt, yawm)']],
    writing: 'Both use Arabic script. Egyptian has no official orthography; writers mix MSA spellings with phonetic ones (e.g. هكتب for ḥaktib).',
    expressions: [['maʿlesh', 'never mind / sorry', 'لا بأس lā baʾs'], ['khalāṣ', "that's it / enough", 'انتهى intahā / كفى kafā'], ['izzayyak?', 'how are you?', 'kayfa ḥāluk?']],
    history: 'Egyptian Arabic developed from the Arabic brought to Egypt after the 7th-century conquest, with a Coptic substrate (e.g. some vocabulary and possibly features of syntax) and later Turkish, Italian, French and English loans. MSA is the modern descendant of Classical Arabic, standardised for writing and formal speech.',
    transfer: ['Arabic script and root system transfer completely.', 'Most core nouns share roots — learn the sound correspondences (ق→ʾ, ج→g, ث→t/s).', 'Expect to learn a new set of function words (fēn/ayna, ēh/mādhā).'],
    falseFriends: [['شمال shimāl', 'left (Egyptian)', 'north (MSA)'], ['عيش ʿēsh', 'bread (Egyptian)', 'life/living (MSA)']],
  },
  {
    id: 'arz-apc', a: 'arz', b: 'apc', title: 'Egyptian Arabic vs Levantine Arabic',
    vocab: () => fromDial('arz', 'Levantine'),
    grammar: [['Future', 'ḥa-: ḥaktib', 'raḥ + imperfect: raḥ ektob'], ['Want', 'ʿāyiz / ʿayza (participle)', 'biddi / biddak (bidd + suffix)'], ['Present', 'b- prefix', 'b- prefix (bektob / biktob)'], ['Negation', 'ma-…-sh common', 'mā without -sh in much of the Levant (Palestinian often uses -sh)']],
    pronunciation: [['ق', '[ʔ] in Cairo', '[ʔ] in cities; [q], [k] or [g] in rural/Bedouin speech'], ['ج', '[ɡ]', '[ʒ] (Syria/Lebanon) or [dʒ]'], ['Final -a', 'mostly -a', 'often raised to -e (zalame, ʾahwe)']],
    writing: 'Both written informally in Arabic script or Latin “Arabizi”; neither has an official orthography.',
    expressions: [['yalla', "let's go", 'yalla (same)'], ['ʾawi', 'very', 'ktīr'], ['kida', 'like this', 'hēk']],
    history: 'Both are urban colloquials that diverged from early Arabic varieties in their regions, with Aramaic substrate influence in the Levant and Coptic substrate in Egypt.',
    transfer: ['Mutually intelligible to a large degree, helped by Egyptian films and TV across the Arab world.', 'Verb morphology (b- present) is shared.'],
    falseFriends: [],
  },
  {
    id: 'boh-sah', a: 'cop-boh', b: 'cop-sah', title: 'Bohairic vs Sahidic Coptic',
    vocab: () => fromDial('cop-boh', 'Sahidic'),
    grammar: [['Definite article', 'Weak ⲡⲓ / ϯ / ⲛⲓ (default) + strong ⲡ/ⲫ, ⲧ/ⲑ, ⲛ', 'ⲡ / ⲧ / ⲛ (ⲡⲉ / ⲧⲉ / ⲛⲉ before clusters)'], ['Present I, 2sg m', 'ⲭ- (ⲭⲥⲱⲧⲉⲙ)', 'ⲕ- (ⲕⲥⲱⲧⲙ)'], ['First Perfect, 2pl', 'ⲁⲣⲉⲧⲉⲛ-', 'ⲁⲧⲉⲧⲛ-'], ['Possessive “their”', 'ⲡⲟⲩ-', 'ⲡⲉⲩ-'], ['“and” (clauses)', 'ⲟⲩⲟϩ', 'ⲁⲩⲱ'], ['“in”', 'ϧⲉⲛ', 'ϩⲛ']],
    pronunciation: [['ϧ', 'Distinct [x]', 'Absent — written ϩ'], ['ⲫ ⲑ ⲭ in native words', 'Aspirated stops (ⲫ = ⲡ+ϩ)', 'Not used for aspiration'], ['Final vowel', '-ⲓ (ⲣⲱⲙⲓ)', '-ⲉ (ⲣⲱⲙⲉ)'], ['Syllable marking', 'Jinkim ◌̀', 'Supralinear stroke ◌̄'], ['Living tradition', 'Yes — liturgical (Greco-Bohairic and older traditions)', 'No — reconstructed only']],
    writing: 'Same alphabet; Bohairic uses one extra Demotic letter (ϧ). Marking of syllabic consonants differs.',
    expressions: [['ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ ⲁϥⲧⲱⲛϥ', 'Christ is risen (Bohairic liturgy)', '—']],
    history: 'Sahidic was the main literary dialect from roughly the 4th to the 10th century (Shenoute, the Nag Hammadi codices are mostly Sahidic or Lycopolitan). Bohairic, from the western Delta and Wadi al-Natrun monasteries, replaced it from around the 11th century and became the liturgical standard of the Coptic Church.',
    transfer: ['Grammar is largely parallel — a learner of one can read the other with a conversion table.', 'Learn the regular correspondences: Boh -ⲓ = Sah -ⲉ; Boh ϧ = Sah ϩ; Boh ⲫ/ⲑ article = Sah ⲡ/ⲧ.'],
    falseFriends: [['ⲡⲉ', 'copula (both) / Sahidic “heaven” (ⲧⲡⲉ)', 'Context and article decide']],
  },
  {
    id: 'syc-neo', a: 'syc', b: null, bName: 'Neo-Aramaic (NENA, Turoyo)', title: 'Classical Syriac vs modern Aramaic varieties',
    vocab: () => [],
    grammar: [['Verbal system', 'Suffix (perfect) & prefix (imperfect) conjugations', 'Rebuilt on old participles; new tense prefixes (e.g. NENA k-/ki- present, bət- future)'], ['Definite article', 'Emphatic -ā (largely lost its definite meaning)', 'Varies: some varieties develop new articles or demonstrative-based marking'], ['Script', 'Syriac (Estrangela, Serto, Madnḥāyā)', 'Syriac script (often East Syriac style) or Latin; Turoyo also in Latin script']],
    pronunciation: [['ā', 'East Syriac ā, West Syriac o', 'Varies by variety']],
    writing: 'Classical Syriac is the liturgical language of several churches; modern varieties are mostly spoken, with literary standards (e.g. Assyrian) using Syriac script.',
    expressions: [],
    history: 'Classical Syriac is the Aramaic dialect of Edessa that became a major literary language from the 1st–2nd centuries CE. Modern North-Eastern Neo-Aramaic, Turoyo and Western Neo-Aramaic descend from other Aramaic dialects — they are relatives, not direct descendants, of Classical Syriac.',
    transfer: ['Classical Syriac script and many roots carry over.', 'The modern verbal systems must be learned afresh.'],
    falseFriends: [],
    note: 'Vocabulary comparisons are not shown until verified modern Aramaic sources are integrated.',
  },
  {
    id: 'es-it', a: 'es', b: 'it', title: 'Spanish vs Italian',
    vocab: () => [['house', 'la casa', 'la casa'], ['water', 'el agua', "l'acqua"], ['bread', 'el pan', 'il pane'], ['city', 'la ciudad', 'la città'], ['dinner', 'la cena', 'la cena'], ['thank you', 'gracias', 'grazie'], ['please', 'por favor', 'per favore'], ['mother', 'la madre', 'la madre'], ['brother', 'el hermano', 'il fratello'], ['sister', 'la hermana', 'la sorella']].map(([gloss, a, b]) => ({ gloss, a, b })),
    grammar: [['Plurals', 'Add -s / -es', 'Change final vowel: -o → -i, -a → -e'], ['Articles', 'el, la, los, las', 'il, lo, l’, la, i, gli, le'], ['Past (spoken)', 'Preterite common (hablé)', 'Passato prossimo common (ho parlato)'], ['“To be” (states/location)', 'ser vs estar', 'Mostly essere; stare is narrower']],
    pronunciation: [['Double consonants', 'Not contrastive (except rr)', 'Contrastive: pala / palla'], ['c before e/i', '[θ] or [s]', '[tʃ]'], ['z', '[θ] or [s]', '[ts] / [dz]']],
    writing: 'Both Latin script. Spanish marks stress with acute accents more systematically.',
    expressions: [['¡Buen provecho!', 'Enjoy your meal', 'Buon appetito!']],
    history: 'Both Romance languages descend from spoken Latin; Spanish shows Arabic loans from al-Andalus, Italian stays closest to Latin in many phonological respects.',
    transfer: ['Very high lexical overlap; reading comprehension transfers quickly.', 'Watch for false friends — they are frequent and high-frequency.'],
    falseFriends: [['burro', 'donkey (es)', 'butter (it)'], ['largo', 'long (es)', 'wide (it)'], ['caldo', 'broth (es)', 'hot (it)'], ['guardar / guardare', 'to keep (es)', 'to look (it)'], ['salir / salire', 'to go out (es)', 'to go up (it)'], ['topo', 'mole (es)', 'mouse (it)'], ['aceite / aceto', 'oil (es)', 'vinegar (it)']],
  },
  {
    id: 'pt-es', a: 'pt', b: 'es', title: 'Portuguese vs Spanish',
    vocab: () => [['house', 'a casa', 'la casa'], ['water', 'a água', 'el agua'], ['bread', 'o pão', 'el pan'], ['city', 'a cidade', 'la ciudad'], ['thank you', 'obrigado / obrigada', 'gracias'], ['mother', 'a mãe', 'la madre'], ['father', 'o pai', 'el padre'], ['bus', 'o ônibus (BR) / o autocarro (PT)', 'el autobús']].map(([gloss, a, b]) => ({ gloss, a, b })),
    grammar: [['Contractions', 'em+o = no, de+a = da…', 'only al, del'], ['Personal infinitive', 'Yes (para eles fazerem)', 'No'], ['Future subjunctive', 'In daily use (quando eu for)', 'Archaic'], ['“You”', 'você (BR), tu (PT and parts of BR)', 'tú / usted / vos']],
    pronunciation: [['Nasal vowels', 'Phonemic (pão, mãe)', 'None'], ['Vowel reduction', 'Strong, especially in European Portuguese', 'None — five full vowels'], ['s at syllable end', '[ʃ] in Rio and Portugal', '[s] (or aspirated)']],
    writing: 'Both Latin script; Portuguese uses ã, õ, ç and more accents.',
    expressions: [['Tudo bem?', "How's it going?", '¿Qué tal?']],
    history: 'Both evolved in the Iberian Peninsula from Latin; Galician-Portuguese and Castilian diverged in the Middle Ages.',
    transfer: ['Spanish speakers read Portuguese far better than they understand it spoken.', 'Prioritise listening and nasal vowels.'],
    falseFriends: [['polvo', 'octopus (pt)', 'dust (es)'], ['esquisito / exquisito', 'strange (pt)', 'delicious (es)'], ['oficina', 'workshop (pt)', 'office (es)'], ['rato', 'mouse (pt)', 'a while (es)'], ['salsa', 'parsley (pt)', 'sauce (es)'], ['apelido / apellido', 'nickname (BR), surname (PT)', 'surname (es)'], ['embaraçada / embarazada', 'embarrassed (pt)', 'pregnant (es)']],
  },
];

export const pairById = Object.fromEntries(PAIRS.map(p => [p.id, p]));
