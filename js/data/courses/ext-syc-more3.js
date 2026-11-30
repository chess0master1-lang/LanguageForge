// Classical Syriac units 14–15: the imperative (and negative commands with lā + imperfect); the infinitive with l-.
// Original example phrases, not quotations. Transliteration follows the course’s existing style. Authored for
// LanguageForge; pending review by a Syriac specialist.
import { V } from './_make.js';

const syc = {
  units: [
    { n: 14, level: 'B1', title: 'The imperative: ktub, tā, zel', goal: 'Give commands and say “do not …”.', can: ['Form the Peal imperative: ktub, ktub(w)', 'Know the common irregulars tā, zel, qum, hab', 'Say “do not” with lā + imperfect: lā tedḥal'] },
    { n: 15, level: 'B1', title: 'The infinitive: lmektab', goal: 'Say “to do” after verbs of wanting, beginning and being able, and for purpose.', can: ['Form the Peal infinitive: (l)mektab, lmēzal, lmēmar', 'Use it for purpose: ʾetā lmeḥzā', 'Use it after ṣbā, šarrī and ʾeškaḥ'] },
  ],
  vocab: [
    V('ܟܬܘܒ', 'write! (to one man)', 'phrase', 'grammar', 14, { tr: 'ktub', forms: ['ܟܬܘܒܘ'] }), V('ܙܠ', 'go! (to one man)', 'phrase', 'grammar', 14, { tr: 'zel' }),
    V('ܩܘܡ', 'rise! get up! (to one man)', 'phrase', 'grammar', 14, { tr: 'qum' }), V('ܗܒ', 'give! (to one man)', 'phrase', 'grammar', 14, { tr: 'hab' }),
    V('ܠܐ ܬܕܚܠ', 'do not be afraid (to one man)', 'phrase', 'grammar', 14, { tr: 'lā tedḥal', forms: ['ܠܐ ܬܕܚܠܘܢ'] }), V('ܠܗܪܟܐ', 'here; hither', 'adv', 'grammar', 14, { tr: 'l-hārkā' }),
    V('ܠܡܟܬܒ', 'to write', 'v', 'grammar', 15, { tr: 'lmektab' }), V('ܠܡܐܙܠ', 'to go', 'v', 'grammar', 15, { tr: 'lmēzal' }), V('ܠܡܐܡܪ', 'to say', 'v', 'grammar', 15, { tr: 'lmēmar' }),
    V('ܠܡܥܒܕ', 'to do; to make', 'v', 'grammar', 15, { tr: 'lmeʿbad' }), V('ܨܒܐ', 'he wanted; he willed', 'v', 'grammar', 15, { tr: 'ṣbā' }), V('ܐܫܟܚ', 'he could; he found', 'v', 'grammar', 15, { tr: 'ʾeškaḥ' }),
  ],
  grammar: [
    { id: 'syc-imperative', u: 14, level: 'B1', title: 'The imperative and negative commands', summary: 'Peal imperative: ktub (m sg), ktub(w) (m pl, the final w written but silent in many traditions); common irregulars: tā (come), zel (go), qum (rise), hab (give), šmaʿ (hear); “do not” = lā + imperfect: lā tedḥal (do not fear), lā tedḥlūn (plural).',
      body: ['The **Peal imperative** is built on the imperfect stem without a prefix: *nektub* (he will write) → *ktub!* (write!, to one man); to several men *ktub(w)*.', 'Very common short forms: *tā* (come!, plural *taw*), *zel* (go!), *qum* (rise!, get up!), *hab* (give!), *šmaʿ* (hear!).', '**Do not**: Syriac does not negate the imperative. Use **lā** + the imperfect: *lā tedḥal* (do not fear, to one man), *lā tedḥlūn* (to several), *lā tektub* (do not write).', 'Wishes in the third person use the imperfect too: *nehwē* (let it be).'],
      examples: [['ܬܐ ܠܗܪܟܐ', 'tā l-hārkā — come here! (to one man)'], ['ܠܐ ܬܕܚܠ', 'lā tedḥal — do not be afraid (to one man)'], ['ܩܘܡ ܘܙܠ ܠܒܝܬܟ', 'qum w-zel l-baytāk — get up and go to your house']],
      mistakes: [{ wrong: 'lā ktub (meaning “do not write”)', right: 'lā tektub', why: 'Negative commands use lā + the imperfect, not the imperative.' }],
      drills: [{ p: 'write! (to one man): ___', a: ['ktub', 'ܟܬܘܒ'] }, { p: 'come! (to one man): ___', a: ['tā', 'ta', 'ܬܐ'] }, { p: 'do not fear (to one man): lā ___', a: ['tedḥal', 'tedhal', 'ܬܕܚܠ'] }, { p: 'go! (to one man): ___', a: ['zel', 'ܙܠ'] }] },
    { id: 'syc-infinitive', u: 15, level: 'B1', title: 'The infinitive with l-', summary: 'Peal infinitive: m- + root, usually with l-: lmektab (to write), lmēzal (to go), lmēmar (to say), lmeʿbad (to do); used for purpose (ʾetā lmeḥzā, he came to see) and after ṣbā (want), šarrī (begin), ʾeškaḥ (be able).',
      body: ['The **Peal infinitive** prefixes **m-** to the root and is nearly always preceded by **l-** (to): *lmektab* (to write), *lmeʿbad* (to do), *lmešmaʿ* (to hear); with weak first radicals: *lmēzal* (to go), *lmēmar* (to say), *lmētā* (to come).', '**Purpose**: *ʾetā lmeḥzā* (he came to see).', '**After verbs** of wanting, beginning and being able: *ṣbā lmēzal* (he wanted to go), *šarrī lmēmar* (he began to say), *lā ʾeškaḥ lmeʿbad* (he could not do).', 'The derived stems have their own infinitive patterns (Pael and Aphel infinitives end in *-ū*); you will meet them in reading.'],
      examples: [['ܐܬܐ ܠܡܚܙܐ', 'ʾetā lmeḥzā — he came to see'], ['ܨܒܐ ܐܢܐ ܠܡܐܙܠ', 'ṣābē ʾnā lmēzal — I want to go'], ['ܠܐ ܐܫܟܚ ܠܡܥܒܕ ܗܕܐ', 'lā ʾeškaḥ lmeʿbad hādē — he could not do this']],
      mistakes: [{ wrong: 'ṣbā ktab (meaning “he wanted to write”)', right: 'ṣbā lmektab', why: 'After verbs of wanting, beginning and being able, use l- + the infinitive.' }],
      drills: [{ p: 'to write: ___', a: ['lmektab', 'ܠܡܟܬܒ'] }, { p: 'to go: ___', a: ['lmēzal', 'lmezal', 'ܠܡܐܙܠ'] }, { p: 'he came to see: ʾetā ___', a: ['lmeḥzā', 'lmehza', 'ܠܡܚܙܐ'] }] },
  ],
  dialogues: [],
};

export const EXT_SYC_MORE3 = { syc };
