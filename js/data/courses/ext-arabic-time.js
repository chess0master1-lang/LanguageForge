// Telling the time in seven Arabic varieties: Iraqi, Moroccan, Tunisian, Gulf, Hijazi, Najdi and Sudanese.
// Transliteration follows each course’s existing style. Authored for LanguageForge (original examples); pending
// native-speaker review.
import { V } from './_make.js';

function course(n, o) {
  return {
    units: [{ n, level: 'A2', title: `${o.ask}: telling the time`, goal: 'Ask and tell the time and name the days.', can: [`Ask ${o.askTr}`, `Say ${o.halfTr} and ${o.toTr}`, `Say ${o.monTr} (Monday)`] }],
    vocab: o.vocab.map(([t, g, tr, pos]) => V(t, g, pos || 'phrase', 'time', n, { tr })),
    grammar: [{ id: o.id, u: n, level: 'A2', title: 'Telling the time', summary: o.summary, body: o.body, examples: o.examples, mistakes: o.mistakes, drills: o.drills }],
    dialogues: [],
  };
}

const acm = course(9, {
  id: 'acm-time', ask: 'الساعة بيش؟', askTr: 'is-sāʿa bēsh?', halfTr: 'thlātha w-nuṣṣ (3:30)', toTr: 'arbaʿa illa rubuʿ (3:45)', monTr: 'yōm il-ithnēn',
  vocab: [['الساعة بيش', 'what time is it?', 'is-sāʿa bēsh'], ['نص', 'half', 'nuṣṣ', 'n'], ['ربع', 'quarter', 'rubuʿ', 'n'], ['إلا', 'except; (with times) to', 'illa', 'part'], ['يوم الاثنين', 'Monday', 'yōm il-ithnēn', 'n']],
  summary: 'is-sāʿa bēsh? — is-sāʿa thlātha; w-rubuʿ (quarter past), w-nuṣṣ (half past), illa rubuʿ (quarter to): arbaʿa illa rubuʿ (3:45); iṣ-ṣubuḥ (morning), il-ʿaṣir (afternoon), il-lēl (night); days: yōm il-ithnēn (Monday).',
  body: ['**is-sāʿa bēsh?** (what time is it?) — *is-sāʿa thlātha* (it’s three).', 'Add *w-rubuʿ* (quarter past), *w-nuṣṣ* (half past), *w-ʿashra* (ten past); before the hour use **illa**: *arbaʿa illa rubuʿ* (3:45), *arbaʿa illa ʿashra* (3:50).', 'Part of the day follows: *ʿashra iṣ-ṣubuḥ* (10 a.m.), *thmānya bil-lēl* (8 p.m.).', '**Days**: *yōm il-aḥad* (Sunday), *yōm il-ithnēn* (Monday), *ith-thlāthāʾ, il-arbiʿāʾ, il-khamīs, ij-jumʿa, is-sabit*.'],
  examples: [['الساعة بيش؟ ثلاثة ونص.', 'is-sāʿa bēsh? thlātha w-nuṣṣ — What time is it? Half past three.'], ['الاجتماع يوم الاثنين الساعة عشرة الصبح.', 'il-ijtimāʿ yōm il-ithnēn is-sāʿa ʿashra iṣ-ṣubuḥ — The meeting is on Monday at ten in the morning.']],
  mistakes: [{ wrong: 'thlātha illa rubuʿ (meaning 3:45)', right: 'arbaʿa illa rubuʿ', why: 'Before the hour, name the coming hour.' }],
  drills: [{ p: 'What time is it? is-sāʿa ___?', a: ['bēsh', 'besh', 'بيش'] }, { p: '3:30: thlātha w-___', a: ['nuṣṣ', 'nuss', 'نص'] }, { p: '3:45: arbaʿa ___ rubuʿ', a: ['illa', 'إلا', 'الا'] }],
});

const ary = course(9, {
  id: 'ary-time', ask: 'شحال فالساعة؟', askTr: 'shḥal f-s-sāʿa?', halfTr: 't-tlāta u nəṣṣ (3:30)', toTr: 'r-rbʿa qəll rbəʿ (3:45)', monTr: 'nhār t-tnīn',
  vocab: [['شحال فالساعة', 'what time is it?', 'shḥal f-s-sāʿa'], ['نص', 'half', 'nəṣṣ', 'n'], ['ربع', 'quarter', 'rbəʿ', 'n'], ['قل', 'less; (with times) to', 'qəll', 'part'], ['قصم', 'five minutes (on the clock)', 'qəṣm', 'n'], ['نهار التنين', 'Monday', 'nhār t-tnīn', 'n']],
  summary: 'shḥal f-s-sāʿa? — t-tlāta; u rbəʿ (quarter past), u nəṣṣ (half past), qəll rbəʿ (quarter to): r-rbʿa qəll rbəʿ (3:45); minutes are often counted in five-minute qṣam: t-tlāta u qəṣmayn (3:10); days: nhār t-tnīn (Monday).',
  body: ['**shḥal f-s-sāʿa?** (what time is it?) — *t-tlāta* (it’s three).', 'Add *u rbəʿ* (quarter past), *u nəṣṣ* (half past); before the hour use **qəll** (less): *r-rbʿa qəll rbəʿ* (3:45).', 'Moroccans often count minutes in **qṣam** of five minutes: *t-tlāta u qəṣm* (3:05), *t-tlāta u qəṣmayn* (3:10).', '**Days**: *nhār l-ḥədd* (Sunday), *nhār t-tnīn* (Monday), *t-tlāt, l-ərbʿ, l-khmīs, j-jəmʿa, s-səbt*.'],
  examples: [['شحال فالساعة؟ التلاتة ونص.', 'shḥal f-s-sāʿa? t-tlāta u nəṣṣ — What time is it? Half past three.'], ['الاجتماع نهار التنين فالعشرة دالصباح.', 'l-ijtimāʿ nhār t-tnīn f-l-ʿashra d-ṣ-ṣbāḥ — The meeting is on Monday at ten in the morning.']],
  mistakes: [{ wrong: 't-tlāta qəll rbəʿ (meaning 3:45)', right: 'r-rbʿa qəll rbəʿ', why: 'Before the hour, name the coming hour.' }],
  drills: [{ p: '3:30: t-tlāta u ___', a: ['nəṣṣ', 'ness', 'nass', 'نص'] }, { p: '3:45: r-rbʿa ___ rbəʿ', a: ['qəll', 'qell', 'qall', 'قل'] }, { p: 'Monday: nhār ___', a: ['t-tnīn', 'ttnin', 'tnin', 'التنين'] }],
});

const aeb = course(9, {
  id: 'aeb-time', ask: 'قداش الوقت؟', askTr: 'qaddāsh il-waqt?', halfTr: 'it-thlātha w-nuṣṣ (3:30)', toTr: 'l-arbʿa ghīr rbuʿ (3:45)', monTr: 'nhār il-ithnīn',
  vocab: [['قداش الوقت', 'what time is it?', 'qaddāsh il-waqt'], ['نص', 'half', 'nuṣṣ', 'n'], ['ربع', 'quarter', 'rbuʿ', 'n'], ['غير', 'except; (with times) to', 'ghīr', 'part'], ['نهار الاثنين', 'Monday', 'nhār il-ithnīn', 'n']],
  summary: 'qaddāsh il-waqt? — it-thlātha; w-rbuʿ (quarter past), w-nuṣṣ (half past), ghīr rbuʿ (quarter to): l-arbʿa ghīr rbuʿ (3:45); mʿa = at, around (mʿa l-ʿashra); days: nhār il-ithnīn (Monday).',
  body: ['**qaddāsh il-waqt?** or *is-sāʿa qaddāsh?* — *it-thlātha* (it’s three).', 'Add *w-rbuʿ* (quarter past), *w-nuṣṣ* (half past); before the hour use **ghīr** (except): *l-arbʿa ghīr rbuʿ* (3:45).', '**At** a time: *mʿa* (with, around): *mʿa l-ʿashra mtāʿ iṣ-ṣbāḥ* (at ten in the morning).', '**Days**: *nhār il-aḥad* (Sunday), *nhār il-ithnīn* (Monday), *it-thlāthā, l-arbʿā, il-khmīs, ij-jumʿa, is-sibt*.'],
  examples: [['قداش الوقت؟ الثلاثة ونص.', 'qaddāsh il-waqt? it-thlātha w-nuṣṣ — What time is it? Half past three.'], ['الاجتماع نهار الاثنين مع العشرة متاع الصباح.', 'il-ijtimāʿ nhār il-ithnīn mʿa l-ʿashra mtāʿ iṣ-ṣbāḥ — The meeting is on Monday at ten in the morning.']],
  mistakes: [{ wrong: 'it-thlātha ghīr rbuʿ (meaning 3:45)', right: 'l-arbʿa ghīr rbuʿ', why: 'Before the hour, name the coming hour.' }],
  drills: [{ p: '3:30: it-thlātha w-___', a: ['nuṣṣ', 'nuss', 'نص'] }, { p: '3:45: l-arbʿa ___ rbuʿ', a: ['ghīr', 'ghir', 'غير'] }, { p: 'What time is it? ___ il-waqt?', a: ['qaddāsh', 'qaddash', 'قداش'] }],
});

const afb = course(9, {
  id: 'afb-time', ask: 'كم الساعة؟', askTr: 'kam is-sāʿa?', halfTr: 'thalāth w-nuṣṣ (3:30)', toTr: 'arbaʿ illa rubʿ (3:45)', monTr: 'yōm il-ithnēn',
  vocab: [['كم الساعة', 'what time is it?', 'kam is-sāʿa'], ['نص', 'half', 'nuṣṣ', 'n'], ['ربع', 'quarter', 'rubʿ', 'n'], ['إلا', 'except; (with times) to', 'illa', 'part'], ['يوم الاثنين', 'Monday', 'yōm il-ithnēn', 'n']],
  summary: 'kam is-sāʿa? — is-sāʿa thalāth; w-rubʿ (quarter past), w-nuṣṣ (half past), illa rubʿ (quarter to): arbaʿ illa rubʿ (3:45); iṣ-ṣubḥ, il-ʿaṣr, il-lēl; days: yōm il-ithnēn (Monday).',
  body: ['**kam is-sāʿa?** — *is-sāʿa thalāth* (it’s three).', 'Add *w-rubʿ* (quarter past), *w-nuṣṣ* (half past), *w-ʿashr* (ten past); before the hour use **illa**: *arbaʿ illa rubʿ* (3:45).', 'Part of the day follows: *ʿashr iṣ-ṣubḥ* (10 a.m.), *thamān bil-lēl* (8 p.m.).', '**Days**: *yōm il-aḥad* (Sunday), *yōm il-ithnēn* (Monday), *ith-thalāthāʾ, il-arbiʿāʾ, il-khamīs, il-jumʿa, is-sabt*.'],
  examples: [['كم الساعة؟ ثلاث ونص.', 'kam is-sāʿa? thalāth w-nuṣṣ — What time is it? Half past three.'], ['الاجتماع يوم الاثنين الساعة عشر الصبح.', 'il-ijtimāʿ yōm il-ithnēn is-sāʿa ʿashr iṣ-ṣubḥ — The meeting is on Monday at ten in the morning.']],
  mistakes: [{ wrong: 'thalāth illa rubʿ (meaning 3:45)', right: 'arbaʿ illa rubʿ', why: 'Before the hour, name the coming hour.' }],
  drills: [{ p: 'What time is it? ___ is-sāʿa?', a: ['kam', 'كم'] }, { p: '3:30: thalāth w-___', a: ['nuṣṣ', 'nuss', 'نص'] }, { p: '3:45: arbaʿ ___ rubʿ', a: ['illa', 'إلا', 'الا'] }],
});

const acw = course(6, {
  id: 'acw-time', ask: 'كم الساعة؟', askTr: 'kam as-sāʿa?', halfTr: 'thalātha w-nuṣṣ (3:30)', toTr: 'arbaʿa illa rubʿ (3:45)', monTr: 'yōm al-ithnēn',
  vocab: [['كم الساعة', 'what time is it?', 'kam as-sāʿa'], ['نص', 'half', 'nuṣṣ', 'n'], ['ربع', 'quarter', 'rubʿ', 'n'], ['إلا', 'except; (with times) to', 'illa', 'part'], ['يوم الاثنين', 'Monday', 'yōm al-ithnēn', 'n']],
  summary: 'kam as-sāʿa? — as-sāʿa thalātha; w-rubʿ (quarter past), w-nuṣṣ (half past), illa rubʿ (quarter to): arbaʿa illa rubʿ (3:45); aṣ-ṣabāḥ, al-ʿaṣr, al-lēl; days: yōm al-ithnēn (Monday).',
  body: ['**kam as-sāʿa?** — *as-sāʿa thalātha* (it’s three).', 'Add *w-rubʿ* (quarter past), *w-nuṣṣ* (half past); before the hour use **illa**: *arbaʿa illa rubʿ* (3:45).', 'Part of the day follows: *ʿashara aṣ-ṣabāḥ* (10 a.m.), *thamānya bil-lēl* (8 p.m.).', '**Days**: *yōm al-aḥad* (Sunday), *yōm al-ithnēn* (Monday), *ath-thalūth, al-arbaʿ, al-khamīs, al-jumʿa, as-sabt*.'],
  examples: [['كم الساعة؟ ثلاثة ونص.', 'kam as-sāʿa? thalātha w-nuṣṣ — What time is it? Half past three.'], ['الموعد يوم الاثنين الساعة عشرة الصباح.', 'al-mawʿid yōm al-ithnēn as-sāʿa ʿashara aṣ-ṣabāḥ — The appointment is on Monday at ten in the morning.']],
  mistakes: [{ wrong: 'thalātha illa rubʿ (meaning 3:45)', right: 'arbaʿa illa rubʿ', why: 'Before the hour, name the coming hour.' }],
  drills: [{ p: 'What time is it? ___ as-sāʿa?', a: ['kam', 'كم'] }, { p: '3:30: thalātha w-___', a: ['nuṣṣ', 'nuss', 'نص'] }, { p: '3:45: arbaʿa ___ rubʿ', a: ['illa', 'إلا', 'الا'] }],
});

const ars = course(6, {
  id: 'ars-time', ask: 'كم الساعة؟', askTr: 'kam as-sāʿa?', halfTr: 'thalāth w-nuṣṣ (3:30)', toTr: 'arbaʿ illa rubʿ (3:45)', monTr: 'yōm al-ithnēn',
  vocab: [['كم الساعة', 'what time is it?', 'kam as-sāʿa'], ['نص', 'half', 'nuṣṣ', 'n'], ['ربع', 'quarter', 'rubʿ', 'n'], ['إلا', 'except; (with times) to', 'illa', 'part'], ['يوم الاثنين', 'Monday', 'yōm al-ithnēn', 'n']],
  summary: 'kam as-sāʿa? — as-sāʿa thalāth; w-rubʿ (quarter past), w-nuṣṣ (half past), illa rubʿ (quarter to): arbaʿ illa rubʿ (3:45); aṣ-ṣubḥ, al-ʿaṣr, al-lēl; days: yōm al-ithnēn (Monday).',
  body: ['**kam as-sāʿa?** — *as-sāʿa thalāth* (it’s three).', 'Add *w-rubʿ* (quarter past), *w-nuṣṣ* (half past); before the hour use **illa**: *arbaʿ illa rubʿ* (3:45).', 'Part of the day follows: *ʿashr aṣ-ṣubḥ* (10 a.m.), *thamān bil-lēl* (8 p.m.).', '**Days**: *yōm al-aḥad* (Sunday), *yōm al-ithnēn* (Monday), *ath-thalāthāʾ, al-arbiʿāʾ, al-khamīs, al-jumʿah, as-sabt*.'],
  examples: [['كم الساعة؟ ثلاث ونص.', 'kam as-sāʿa? thalāth w-nuṣṣ — What time is it? Half past three.'], ['الموعد يوم الاثنين الساعة عشر الصبح.', 'al-mawʿid yōm al-ithnēn as-sāʿa ʿashr aṣ-ṣubḥ — The appointment is on Monday at ten in the morning.']],
  mistakes: [{ wrong: 'thalāth illa rubʿ (meaning 3:45)', right: 'arbaʿ illa rubʿ', why: 'Before the hour, name the coming hour.' }],
  drills: [{ p: 'What time is it? ___ as-sāʿa?', a: ['kam', 'كم'] }, { p: '3:30: thalāth w-___', a: ['nuṣṣ', 'nuss', 'نص'] }, { p: '3:45: arbaʿ ___ rubʿ', a: ['illa', 'إلا', 'الا'] }],
});

const apd = course(6, {
  id: 'apd-time', ask: 'الساعة كم؟', askTr: 'as-sāʿa kam?', halfTr: 'talāta w-nuṣṣ (3:30)', toTr: 'arbaʿa illa rubuʿ (3:45)', monTr: 'yōm al-itnēn',
  vocab: [['الساعة كم', 'what time is it?', 'as-sāʿa kam'], ['نص', 'half', 'nuṣṣ', 'n'], ['ربع', 'quarter', 'rubuʿ', 'n'], ['إلا', 'except; (with times) to', 'illa', 'part'], ['يوم الاتنين', 'Monday', 'yōm al-itnēn', 'n']],
  summary: 'as-sāʿa kam? — as-sāʿa talāta; w-rubuʿ (quarter past), w-nuṣṣ (half past), illa rubuʿ (quarter to): arbaʿa illa rubuʿ (3:45); aṣ-ṣabāḥ, al-ʿaṣur, al-lēl; days: yōm al-itnēn (Monday).',
  body: ['**as-sāʿa kam?** — *as-sāʿa talāta* (it’s three).', 'Add *w-rubuʿ* (quarter past), *w-nuṣṣ* (half past); before the hour use **illa**: *arbaʿa illa rubuʿ* (3:45).', 'Part of the day follows: *ʿashara aṣ-ṣabāḥ* (10 a.m.), *tamānya bil-lēl* (8 p.m.).', '**Days**: *yōm al-ḥadd* (Sunday), *yōm al-itnēn* (Monday), *at-talāta, al-arbaʿa, al-khamīs, al-jumʿa, as-sabit*.'],
  examples: [['الساعة كم؟ تلاتة ونص.', 'as-sāʿa kam? talāta w-nuṣṣ — What time is it? Half past three.'], ['الاجتماع يوم الاتنين الساعة عشرة الصباح.', 'al-ijtimāʿ yōm al-itnēn as-sāʿa ʿashara aṣ-ṣabāḥ — The meeting is on Monday at ten in the morning.']],
  mistakes: [{ wrong: 'talāta illa rubuʿ (meaning 3:45)', right: 'arbaʿa illa rubuʿ', why: 'Before the hour, name the coming hour.' }],
  drills: [{ p: 'What time is it? as-sāʿa ___?', a: ['kam', 'كم'] }, { p: '3:30: talāta w-___', a: ['nuṣṣ', 'nuss', 'نص'] }, { p: '3:45: arbaʿa ___ rubuʿ', a: ['illa', 'إلا', 'الا'] }],
});

export const EXT_ARABIC_TIME = { acm, ary, aeb, afb, acw, ars, apd };
