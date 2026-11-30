// Sahidic and Bohairic Coptic unit 15: the particles that link sentences (ϫⲉ, ⲇⲉ, ⲅⲁⲣ, ⲁⲗⲗⲁ, ⲙⲉⲛ … ⲇⲉ, and “if”).
// Original example sentences, not quotations. Transliteration follows each course’s existing style. Authored for
// LanguageForge; pending review by a Coptic specialist.
import { V } from './_make.js';

const sah = {
  units: [{ n: 15, level: 'B1', title: 'ϫⲉ, ⲇⲉ, ⲅⲁⲣ, ⲁⲗⲗⲁ: linking sentences', goal: 'Read and use the small words that join Coptic sentences.', can: ['Use ϫⲉ for “that”, “because” and before quoted speech', 'Place the Greek particles ⲇⲉ and ⲅⲁⲣ second in the clause', 'Use ⲁⲗⲗⲁ (but), ⲙⲉⲛ … ⲇⲉ and ⲉϣϫⲉ (if)'] }],
  vocab: [
    V('ϫⲉ', 'that; because; (before speech) saying', 'conj', 'grammar', 15, { tr: 'je' }), V('ⲇⲉ', 'and; but (second word)', 'part', 'grammar', 15, { tr: 'de' }), V('ⲅⲁⲣ', 'for (second word)', 'part', 'grammar', 15, { tr: 'gar' }),
    V('ⲁⲗⲗⲁ', 'but, rather', 'conj', 'grammar', 15, { tr: 'alla' }), V('ⲙⲉⲛ', 'on the one hand (… ⲇⲉ)', 'part', 'grammar', 15, { tr: 'men' }), V('ⲉϣϫⲉ', 'if (indeed); since', 'conj', 'grammar', 15, { tr: 'eshje' }),
    V('ⲡⲉϫⲁϥ', 'he said', 'v', 'grammar', 15, { tr: 'pejaf' }),
  ],
  grammar: [
    { id: 'sah-particles', u: 15, level: 'B1', title: 'Linking particles', summary: 'ϫⲉ = that / because, and introduces speech (ⲡⲉϫⲁϥ ϫⲉ …); the Greek particles ⲇⲉ (and, but) and ⲅⲁⲣ (for) stand second in their clause; ⲁⲗⲗⲁ (but rather) stands first; ⲙⲉⲛ … ⲇⲉ contrasts two clauses; ⲉϣϫⲉ = if (indeed).',
      body: ['**ϫⲉ** is the native linking word: “that” after verbs of saying, knowing and thinking (*ϯⲥⲟⲟⲩⲛ ϫⲉ …*, I know that …), “because”, and the mark that introduces quoted speech: *ⲡⲉϫⲁϥ ϫⲉ …* (he said: “…”).', 'Coptic borrowed many Greek particles. **ⲇⲉ** (and, but, now) and **ⲅⲁⲣ** (for) are **postpositive**: they come second in their clause, after the first word or phrase: *ⲛⲧⲟϥ ⲇⲉ …* (but he …).', '**ⲁⲗⲗⲁ** (but, rather) stands first, often after a negative: *not this, ⲁⲗⲗⲁ that*. **ⲙⲉⲛ … ⲇⲉ** sets two clauses against each other (on the one hand … on the other).', '**ⲉϣϫⲉ** means “if (indeed)” or “since”; note that the Greek particle *ⲟⲩⲛ* (therefore) looks the same as native *ⲟⲩⲛ* (there is): the position tells them apart.'],
      examples: [['ⲡⲉϫⲁϥ ⲇⲉ ϫⲉ ⲁⲙⲟⲩ', 'pejaf de je amou — And he said: “Come!”'], ['ϯⲥⲟⲟⲩⲛ ϫⲉ ⲛⲧⲟⲕ ⲡⲉ', 'tisooun je ntok pe — I know that it is you.'], ['ⲛⲧⲟϥ ⲇⲉ ⲁϥⲃⲱⲕ', 'ntof de afbōk — But he went away.']],
      mistakes: [{ wrong: 'ⲇⲉ ⲛⲧⲟϥ ⲁϥⲃⲱⲕ', right: 'ⲛⲧⲟϥ ⲇⲉ ⲁϥⲃⲱⲕ', why: 'ⲇⲉ and ⲅⲁⲣ never start a clause: they come second.' }],
      drills: [{ p: 'He said: “…” — ⲡⲉϫⲁϥ ___ …', a: ['ϫⲉ', 'je'] }, { p: 'but (second word): ⲛⲧⲟϥ ___ ⲁϥⲃⲱⲕ', a: ['ⲇⲉ', 'de'] }, { p: 'for (second word): ___', a: ['ⲅⲁⲣ', 'gar'] }, { p: 'but, rather (first word): ___', a: ['ⲁⲗⲗⲁ', 'alla'] }] },
  ],
  dialogues: [],
};

const boh = {
  units: [{ n: 15, level: 'B1', title: 'ϫⲉ, ⲇⲉ, ⲅⲁⲣ, ⲁⲗⲗⲁ: linking sentences', goal: 'Read and use the small words that join Coptic sentences.', can: ['Use ϫⲉ for “that”, “because” and before quoted speech', 'Place the Greek particles ⲇⲉ and ⲅⲁⲣ second in the clause', 'Use ⲁⲗⲗⲁ (but), ⲙⲉⲛ … ⲇⲉ and ⲓⲥϫⲉ (if)'] }],
  vocab: [
    V('ϫⲉ', 'that; because; (before speech) saying', 'conj', 'grammar', 15, { tr: 'je' }), V('ⲇⲉ', 'and; but (second word)', 'part', 'grammar', 15, { tr: 'de' }), V('ⲅⲁⲣ', 'for (second word)', 'part', 'grammar', 15, { tr: 'gar' }),
    V('ⲁⲗⲗⲁ', 'but, rather', 'conj', 'grammar', 15, { tr: 'alla' }), V('ⲙⲉⲛ', 'on the one hand (… ⲇⲉ)', 'part', 'grammar', 15, { tr: 'men' }), V('ⲓⲥϫⲉ', 'if (indeed); since', 'conj', 'grammar', 15, { tr: 'isje' }),
    V('ⲡⲉϫⲁϥ', 'he said', 'v', 'grammar', 15, { tr: 'pejaf' }),
  ],
  grammar: [
    { id: 'boh-particles', u: 15, level: 'B1', title: 'Linking particles', summary: 'ϫⲉ = that / because, and introduces speech (ⲡⲉϫⲁϥ ϫⲉ …); the Greek particles ⲇⲉ (and, but) and ⲅⲁⲣ (for) stand second in their clause; ⲁⲗⲗⲁ (but rather) stands first; ⲙⲉⲛ … ⲇⲉ contrasts two clauses; ⲓⲥϫⲉ = if (indeed).',
      body: ['**ϫⲉ** is the native linking word: “that” after verbs of saying, knowing and thinking (*ϯⲉⲙⲓ ϫⲉ …*, I know that …), “because”, and the mark that introduces quoted speech: *ⲡⲉϫⲁϥ ϫⲉ …* (he said: “…”).', 'Coptic borrowed many Greek particles. **ⲇⲉ** (and, but, now) and **ⲅⲁⲣ** (for) are **postpositive**: they come second in their clause: *ⲛ̀ⲑⲟϥ ⲇⲉ …* (but he …).', '**ⲁⲗⲗⲁ** (but, rather) stands first, often after a negative. **ⲙⲉⲛ … ⲇⲉ** sets two clauses against each other.', '**ⲓⲥϫⲉ** means “if (indeed)” or “since”; you will meet all of these on every page of the liturgy and the Gospels.'],
      examples: [['ⲡⲉϫⲁϥ ⲇⲉ ϫⲉ ⲁ̀ⲙⲟⲩ', 'pejaf de je amou — And he said: “Come!”'], ['ϯⲉⲙⲓ ϫⲉ ⲛ̀ⲑⲟⲕ ⲡⲉ', 'tiemi je enthok pe — I know that it is you.'], ['ⲛ̀ⲑⲟϥ ⲇⲉ ⲁϥϣⲉ ⲛⲁϥ', 'enthof de afshe naf — But he went away.']],
      mistakes: [{ wrong: 'ⲇⲉ ⲛ̀ⲑⲟϥ ⲁϥϣⲉ ⲛⲁϥ', right: 'ⲛ̀ⲑⲟϥ ⲇⲉ ⲁϥϣⲉ ⲛⲁϥ', why: 'ⲇⲉ and ⲅⲁⲣ never start a clause: they come second.' }],
      drills: [{ p: 'He said: “…” — ⲡⲉϫⲁϥ ___ …', a: ['ϫⲉ', 'je'] }, { p: 'but (second word): ⲛ̀ⲑⲟϥ ___ ⲁϥϣⲉ ⲛⲁϥ', a: ['ⲇⲉ', 'de'] }, { p: 'for (second word): ___', a: ['ⲅⲁⲣ', 'gar'] }, { p: 'but, rather (first word): ___', a: ['ⲁⲗⲗⲁ', 'alla'] }] },
  ],
  dialogues: [],
};

export const EXT_COP_MORE3 = { 'cop-sah': sah, 'cop-boh': boh };
