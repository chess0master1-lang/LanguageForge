// Classical Syriac units 12–13 (noun states; verb stems) and Coptic: Sahidic units 13–14 (Second tenses; temporal,
// conditional and causative) and Bohairic unit 14 (temporal, conditional and causative).
// Authored for LanguageForge following Thackston / Muraoka (Syriac), Lambdin (Sahidic) and Mallon (Bohairic);
// pending specialist review. Syriac examples are short phrases and formulas, not quotations.
import { V } from './_make.js';

const syc = {
  units: [
    { n: 12, level: 'B2', title: 'Noun states: emphatic, absolute, construct', goal: 'Recognise the three states of the noun.', can: ['Tell malkā, malk and malk- apart', 'Read construct chains: malk malkē', 'Know the plural endings -ē, -īn, -ay'] },
    { n: 13, level: 'B2', title: 'Verb stems: Peal, Pael, Aphel and the passives', goal: 'Recognise the main verb stems and their meanings.', can: ['Recognise Pael (doubled middle): mallel, qabbel', 'Recognise Aphel (ʾa-): ʾaqīm, ʾawdaʿ', 'Recognise Ethpeel / Ethpaal (ʾet-) and the passive participle ktīb'] },
  ],
  vocab: [
    V('ܡܠܟ ܡܠܟܐ', 'king of kings', 'phrase', 'religion', 12, { tr: 'malk malkē' }), V('ܒܝܬ ܨܠܘܬܐ', 'house of prayer', 'phrase', 'religion', 12, { tr: 'bēt ṣlōtā' }),
    V('ܡܠܟܐ', 'kings (emphatic plural)', 'n', 'history', 12, { tr: 'malkē', id: 'malke-pl' }), V('ܡܠܟܝܢ', 'kings (absolute plural)', 'n', 'history', 12, { tr: 'malkīn' }),
    V('ܛܒ', 'good (absolute: predicate)', 'adj', 'grammar', 12, { tr: 'ṭāb' }), V('ܒܪ', 'son of (construct)', 'n', 'family', 12, { tr: 'bar' }),
    V('ܡܠܠ', 'he spoke (Pael)', 'v', 'grammar', 13, { tr: 'mallel' }), V('ܩܒܠ', 'he received (Pael)', 'v', 'grammar', 13, { tr: 'qabbel' }),
    V('ܐܩܝܡ', 'he raised; he set up (Aphel)', 'v', 'grammar', 13, { tr: 'ʾaqīm' }), V('ܐܘܕܥ', 'he made known (Aphel)', 'v', 'grammar', 13, { tr: 'ʾawdaʿ' }),
    V('ܐܬܟܬܒ', 'it was written (Ethpeel)', 'v', 'grammar', 13, { tr: 'ʾetktheb' }), V('ܟܬܝܒ', 'written; it is written (passive participle)', 'v', 'grammar', 13, { tr: 'ktīb' }),
  ],
  grammar: [
    { id: 'syc-states', u: 12, level: 'B2', title: 'The three states of the noun', summary: 'Emphatic malkā (the normal citation form), absolute malk (predicates, after numbers, in set phrases), construct malk- (“king of”).',
      body: ['**Emphatic** (*-ā*, plural *-ē*): the ordinary form in Classical Syriac, no longer strictly “the”: *malkā, malkē*.', '**Absolute** (no ending, plural *-īn*, feminine *-ā*): used for predicate adjectives (*ṭāb*), after numbers and *kul* (*kul nāš* — everyone), and in fixed phrases: *malkīn* (kings).', '**Construct** (plural *-ay*, feminine *-at*): the first noun of a genitive chain: *malk malkē* (king of kings), *bēt ṣlōtā* (house of prayer), *bar nāšā* (son of man, a human being). Classical prose often prefers the d- construction instead: *malkā d-malkē*.'],
      table: { title: 'ܡܠܟܐ “king”', cols: ['', 'emphatic', 'absolute', 'construct'], rows: [['singular', 'malkā', 'malk', 'malk'], ['plural', 'malkē', 'malkīn', 'malkay']] },
      examples: [['ܡܠܟ ܡܠܟܐ', 'malk malkē — king of kings (a traditional title)'], ['ܒܝܬ ܨܠܘܬܐ', 'bēt ṣlōtā — house of prayer'], ['ܡܠܟܐ ܕܡܠܟܐ', 'malkā d-malkē — the king of kings (the same idea with d-)']],
      drills: [{ p: 'kings (emphatic): ___', a: ['malkē', 'malke', 'ܡܠܟܐ'] }, { p: 'king of kings: malk ___', a: ['malkē', 'malke', 'ܡܠܟܐ'] }, { p: 'kings (absolute): ___', a: ['malkīn', 'malkin', 'ܡܠܟܝܢ'] }] },
    { id: 'syc-stems', u: 13, level: 'B2', title: 'Verb stems and their passives', summary: 'Peal (ktab), Pael (doubled middle: mallel), Aphel (prefix ʾa-: ʾaqīm); passives with ʾet-: Ethpeel ʾetktheb, Ethpaal ʾetqabbal; passive participle ktīb.',
      body: ['**Peal** is the basic stem: *ktab* (wrote), *šmaʿ* (heard).', '**Pael** doubles the middle consonant, often intensive or factitive: *mallel* (spoke), *qabbel* (received), *šabbaḥ* (praised).', '**Aphel** prefixes *ʾa-*, usually causative: *qām* (rose) → *ʾaqīm* (raised); *ida(ʿ)* (knew) → *ʾawdaʿ* (made known).', 'Each has a passive / reflexive with **ʾet-**: Ethpeel *ʾetktheb* (was written), Ethpaal *ʾetqabbal* (was received), Ettaphal *ʾettaqqam* (was set up).', 'The Peal **passive participle** *ktīb* means “written” and is the formula of quotation: *ktīb gēr* — for it is written.'],
      examples: [['ܟܬܝܒ ܓܝܪ', 'ktīb gēr — for it is written (frequent formula)'], ['ܘܡܠܠ ܥܡܗܘܢ', 'w-mallel ʿamhōn — and he spoke with them']],
      drills: [{ p: 'he spoke (Pael): ___', a: ['mallel', 'ܡܠܠ'] }, { p: 'he raised (Aphel): ___', a: ['ʾaqīm', 'aqim', 'ܐܩܝܡ'] }, { p: 'it is written: ___', a: ['ktīb', 'ktib', 'ܟܬܝܒ'] }] },
  ],
};

const copSah = {
  units: [
    { n: 13, level: 'B2', title: 'Second tenses: focusing the question', goal: 'Recognise the Second Present, Second Perfect and Second Future.', can: ['Read ⲉϥⲥⲱⲧⲙ as a focusing Second Present', 'Read ⲛⲧⲁϥⲥⲱⲧⲙ with ⲉⲧⲃⲉ ⲟⲩ (why?)', 'Know that the focus is the adverb or question word'] },
    { n: 14, level: 'B2', title: 'When, if and causing: ⲛⲧⲉⲣⲉϥ-, ⲉϥϣⲁⲛ-, ⲧⲣⲉϥ-', goal: 'Read temporal, conditional and causative clauses.', can: ['Read the temporal ⲛⲧⲉⲣⲉϥⲥⲱⲧⲙ (when he had heard)', 'Read the conditional ⲉϥϣⲁⲛⲥⲱⲧⲙ (if he hears)', 'Read the causative infinitive ⲧⲣⲉϥⲥⲱⲧⲙ'] },
  ],
  vocab: [
    V('ⲉⲧⲃⲉ ⲟⲩ', 'why? (lit. because of what)', 'phrase', 'grammar', 13, { tr: 'etbe ou' }), V('ⲧⲱⲛ', 'where?', 'adv', 'grammar', 13, { tr: 'tōn' }),
    V('ⲛⲧⲉⲣⲉϥ-', 'when he (had) … (temporal)', 'part', 'grammar', 14, { tr: 'ntere-f' }), V('ⲉϥϣⲁⲛ-', 'if he … (conditional)', 'part', 'grammar', 14, { tr: 'efšan-' }),
    V('ⲧⲣⲉϥ-', 'to cause him to …; that he … (causative infinitive)', 'part', 'grammar', 14, { tr: 'tre-f' }), V('ⲙⲛⲛⲥⲁ', 'after', 'prep', 'grammar', 14, { tr: 'mnnsa' }),
  ],
  grammar: [
    { id: 'sah-second-tenses', u: 13, level: 'B2', title: 'Second tenses', summary: 'Second Present ⲉϥⲥⲱⲧⲙ, Second Perfect ⲛⲧⲁϥⲥⲱⲧⲙ, Second Future ⲉϥⲛⲁⲥⲱⲧⲙ: the verb is backgrounded and an adverb or question word carries the focus.',
      body: ['The **Second tenses** look like circumstantial or relative forms but are main-clause verbs whose information focus lies elsewhere — on an adverb, prepositional phrase or question word.', 'Forms: Second Present **ⲉϥ-** (ⲉⲓ-, ⲉⲕ-, ⲉⲣⲉ-, ⲉϥ-, ⲉⲥ-, ⲉⲛ-, ⲉⲧⲉⲧⲛ-, ⲉⲩ-), Second Perfect **ⲛⲧⲁϥ-** (ⲛⲧⲁⲓ-, ⲛⲧⲁⲕ-, …), Second Future **ⲉϥⲛⲁ-**.', 'Typical with questions: *ⲛⲧⲁⲕⲉⲓ ⲉⲧⲃⲉ ⲟⲩ* — why is it that you have come? *ⲉⲕⲛⲁⲃⲱⲕ ⲉⲧⲱⲛ* — where will you go?'],
      examples: [['ⲛⲧⲁⲕⲉⲓ ⲉⲧⲃⲉ ⲟⲩ', 'Why have you come? (focus on “why”)'], ['ⲉⲕⲛⲁⲃⲱⲕ ⲉⲧⲱⲛ', 'Where will you go? (focus on “where”)']],
      compare: { 'cop-boh': 'Bohairic uses the same idea; its Second Present is also ⲉϥ-.' },
      drills: [{ p: 'Second Perfect, “you (m) came”: ___ⲉⲓ', a: ['ⲛⲧⲁⲕ', 'ⲛⲧⲁⲕⲉⲓ'] }, { p: 'why?: ___', a: ['ⲉⲧⲃⲉ ⲟⲩ', 'ⲉⲧⲃⲉⲟⲩ'] }] },
    { id: 'sah-temporal-conditional-causative', u: 14, level: 'B2', title: 'Temporal, conditional and causative', summary: 'Temporal ⲛⲧⲉⲣⲉϥⲥⲱⲧⲙ “when he had heard”; conditional ⲉϥϣⲁⲛⲥⲱⲧⲙ “if he hears”; causative infinitive ⲧⲣⲉϥⲥⲱⲧⲙ “to make him hear / that he hear”.',
      body: ['**Temporal** (past “when”): ⲛⲧⲉⲣⲓ-, ⲛⲧⲉⲣⲉⲕ-, ⲛⲧⲉⲣⲉ-, ⲛⲧⲉⲣⲉϥ-, ⲛⲧⲉⲣⲉⲥ-, ⲛⲧⲉⲣⲛ-, ⲛⲧⲉⲣⲉⲧⲛ-, ⲛⲧⲉⲣⲟⲩ-: *ⲛⲧⲉⲣⲉϥⲥⲱⲧⲙ ⲁϥⲣⲁϣⲉ* — when he had heard, he rejoiced.', '**Conditional** (“if, when(ever)”): ⲉⲓϣⲁⲛ-, ⲉⲕϣⲁⲛ-, ⲉⲣϣⲁⲛ-, ⲉϥϣⲁⲛ-, ⲉⲥϣⲁⲛ-, ⲉⲛϣⲁⲛ-, ⲉⲧⲉⲧⲛϣⲁⲛ-, ⲉⲩϣⲁⲛ-: *ⲉϥϣⲁⲛⲥⲱⲧⲙ ϥⲛⲁⲱⲛϩ* — if he hears, he will live.', '**Causative infinitive** ⲧⲣⲉϥ- (ⲧⲣⲁ-, ⲧⲣⲉⲕ-, ⲧⲣⲉ-, ⲧⲣⲉϥ-, ⲧⲣⲉⲥ-, ⲧⲣⲉⲛ-, ⲧⲣⲉⲧⲛ-, ⲧⲣⲉⲩ-): “to cause … to”, and after prepositions a dependent clause: *ⲙⲛⲛⲥⲁ ⲧⲣⲉϥⲥⲱⲧⲙ* — after he heard.'],
      examples: [['ⲛⲧⲉⲣⲉϥⲥⲱⲧⲙ ⲁϥⲣⲁϣⲉ', 'When he had heard, he rejoiced.'], ['ⲉϥϣⲁⲛⲥⲱⲧⲙ ϥⲛⲁⲱⲛϩ', 'If he hears, he will live.']],
      compare: { 'cop-boh': 'Bohairic: temporal ⲉⲧⲁϥ-, conditional ⲁϥϣⲁⲛ-, causative ⲑⲣⲉϥ-.' },
      drills: [{ p: 'when he had heard: ___ⲥⲱⲧⲙ', a: ['ⲛⲧⲉⲣⲉϥ', 'ⲛⲧⲉⲣⲉϥⲥⲱⲧⲙ'] }, { p: 'if he hears: ___ⲥⲱⲧⲙ', a: ['ⲉϥϣⲁⲛ', 'ⲉϥϣⲁⲛⲥⲱⲧⲙ'] }, { p: 'after he heard: ⲙⲛⲛⲥⲁ ___ⲥⲱⲧⲙ', a: ['ⲧⲣⲉϥ', 'ⲧⲣⲉϥⲥⲱⲧⲙ'] }] },
  ],
};

const copBoh = {
  units: [
    { n: 14, level: 'B2', title: 'When, if and causing: ⲉⲧⲁϥ-, ⲁϥϣⲁⲛ-, ⲑⲣⲉϥ-', goal: 'Read temporal, conditional and causative clauses in Bohairic.', can: ['Read the temporal ⲉⲧⲁϥⲥⲱⲧⲉⲙ (when he had heard)', 'Read the conditional ⲁϥϣⲁⲛⲥⲱⲧⲉⲙ (if he hears)', 'Read the causative ⲑⲣⲉϥⲥⲱⲧⲉⲙ'] },
  ],
  vocab: [
    V('ⲉⲧⲁϥ-', 'when he (had) … (temporal)', 'part', 'grammar', 14, { tr: 'eta-f' }), V('ⲁϥϣⲁⲛ-', 'if he … (conditional)', 'part', 'grammar', 14, { tr: 'afšan-' }),
    V('ⲑⲣⲉϥ-', 'to cause him to …; that he … (causative infinitive)', 'part', 'grammar', 14, { tr: 'thre-f' }), V('ⲙⲉⲛⲉⲛⲥⲁ', 'after', 'prep', 'grammar', 14, { tr: 'menensa' }),
  ],
  grammar: [
    { id: 'boh-temporal-conditional-causative', u: 14, level: 'B2', title: 'Temporal, conditional and causative (Bohairic)', summary: 'Temporal ⲉⲧⲁϥⲥⲱⲧⲉⲙ “when he had heard”; conditional ⲁϥϣⲁⲛⲥⲱⲧⲉⲙ “if he hears”; causative ⲑⲣⲉϥⲥⲱⲧⲉⲙ.',
      body: ['**Temporal** (past “when”): ⲉⲧⲁⲓ-, ⲉⲧⲁⲕ-, ⲉⲧⲁⲣⲉ-, ⲉⲧⲁϥ-, ⲉⲧⲁⲥ-, ⲉⲧⲁⲛ-, ⲉⲧⲁⲣⲉⲧⲉⲛ-, ⲉⲧⲁⲩ-: *ⲉⲧⲁϥⲥⲱⲧⲉⲙ ⲁϥⲣⲁϣⲓ* — when he had heard, he rejoiced. The same form is also the perfect relative.', '**Conditional**: ⲁⲓϣⲁⲛ-, ⲁⲕϣⲁⲛ-, ⲁⲣⲉϣⲁⲛ-, ⲁϥϣⲁⲛ-, ⲁⲥϣⲁⲛ-, ⲁⲛϣⲁⲛ-, ⲁⲣⲉⲧⲉⲛϣⲁⲛ-, ⲁⲩϣⲁⲛ-: *ⲁϥϣⲁⲛⲥⲱⲧⲉⲙ ϥⲛⲁⲱⲛϧ* — if he hears, he will live.', '**Causative infinitive** ⲑⲣⲉϥ- (ⲑⲣⲓ-, ⲑⲣⲉⲕ-, ⲑⲣⲉ-, ⲑⲣⲉϥ-, ⲑⲣⲉⲥ-, ⲑⲣⲉⲛ-, ⲑⲣⲉⲧⲉⲛ-, ⲑⲣⲟⲩ-): *ⲙⲉⲛⲉⲛⲥⲁ ⲑⲣⲉϥⲥⲱⲧⲉⲙ* — after he heard.'],
      examples: [['ⲉⲧⲁϥⲥⲱⲧⲉⲙ ⲁϥⲣⲁϣⲓ', 'When he had heard, he rejoiced.'], ['ⲁϥϣⲁⲛⲥⲱⲧⲉⲙ ϥⲛⲁⲱⲛϧ', 'If he hears, he will live.']],
      compare: { 'cop-sah': 'Sahidic: temporal ⲛⲧⲉⲣⲉϥ-, conditional ⲉϥϣⲁⲛ-, causative ⲧⲣⲉϥ-.' },
      drills: [{ p: 'when he had heard: ___ⲥⲱⲧⲉⲙ', a: ['ⲉⲧⲁϥ', 'ⲉⲧⲁϥⲥⲱⲧⲉⲙ'] }, { p: 'if he hears: ___ⲥⲱⲧⲉⲙ', a: ['ⲁϥϣⲁⲛ', 'ⲁϥϣⲁⲛⲥⲱⲧⲉⲙ'] }, { p: 'after he heard: ⲙⲉⲛⲉⲛⲥⲁ ___ⲥⲱⲧⲉⲙ', a: ['ⲑⲣⲉϥ', 'ⲑⲣⲉϥⲥⲱⲧⲉⲙ'] }] },
  ],
};

export const EXT_SYC_COP_MORE2 = { syc, 'cop-sah': copSah, 'cop-boh': copBoh };
