// Egyptian Arabic units 42–44: active participles; counting (the dual, 3–10 + plural, 11+ singular); the passive with
// it- / in- and passive participles. Transliteration follows the course’s existing style. Authored for LanguageForge
// (original examples); pending native-speaker review.
import { V } from './_make.js';

const arz = {
  units: [
    { n: 42, level: 'A2', title: 'Rāyiḥ, ʿārif, sākin: active participles', goal: 'Say where you are going, what you know and where you live, the Egyptian way.', can: ['Use rāyiḥ / rayḥa / rayḥīn for “going”', 'Use ʿārif, sākin, shāyif, wākil for states and results', 'Recognise mi- participles: misāfir, mistanni, mitgawwiz'] },
    { n: 43, level: 'A2', title: 'Kitabēn, talat kutub, ḥidāshar kitāb: counting', goal: 'Count things correctly.', can: ['Use the dual -ēn: yomēn, saʿtēn', 'Use 3–10 with the plural: talat kutub, khamas sinīn', 'Use 11 and above with the singular: ʿishrīn sana'] },
    { n: 44, level: 'B1', title: 'Itsaraʾ, inkasar, maʾfūl: the passive', goal: 'Say what was done or happened without saying who did it.', can: ['Use it- for the passive: itsaraʾit, itʿamal', 'Use in- for things that “got” done: inkasar', 'Describe states with passive participles: maʾfūl, maktūb'] },
  ],
  vocab: [
    V('رايح', 'going (m)', 'adj', 'grammar', 42, { tr: 'rāyiḥ', forms: ['رايحة', 'رايحين'] }), V('ساكن', 'living, residing (m)', 'adj', 'home', 42, { tr: 'sākin', forms: ['ساكنة', 'ساكنين'] }),
    V('شايف', 'seeing; (I) see (m)', 'adj', 'grammar', 42, { tr: 'shāyif', forms: ['شايفة'] }), V('واكل', 'having eaten (m)', 'adj', 'food', 42, { tr: 'wākil', forms: ['واكلة'] }),
    V('نازل', 'going down; going out (m)', 'adj', 'grammar', 42, { tr: 'nāzil', forms: ['نازلة'] }), V('مسافر', 'travelling (m)', 'adj', 'travel', 42, { tr: 'misāfir', forms: ['مسافرة'] }), V('مستني', 'waiting (m)', 'adj', 'grammar', 42, { tr: 'mistanni', forms: ['مستنية'] }),
    V('يومين', 'two days', 'phrase', 'time', 43, { tr: 'yomēn' }), V('ساعتين', 'two hours', 'phrase', 'time', 43, { tr: 'saʿtēn' }), V('سنين', 'years (after 3–10)', 'n', 'time', 43, { tr: 'sinīn' }),
    V('دقايق', 'minutes', 'n', 'time', 43, { tr: 'daʾāyiʾ' }),
    V('اتسرق', 'was stolen', 'v', 'grammar', 44, { tr: 'itsaraʾ' }), V('انكسر', 'broke; got broken', 'v', 'grammar', 44, { tr: 'inkasar' }), V('اتعمل', 'was made; was done', 'v', 'grammar', 44, { tr: 'itʿamal' }),
    V('مقفول', 'closed', 'adj', 'grammar', 44, { tr: 'maʾfūl' }), V('مكتوب', 'written; (also) fate', 'adj', 'grammar', 44, { tr: 'maktūb' }),
  ],
  grammar: [
    { id: 'arz-active-participles', u: 42, level: 'A2', title: 'Active participles', summary: 'fāʿil participles describe a state or something under way and agree with the subject: ana rāyiḥ / hiyya rayḥa / iḥna rayḥīn; motion: rāyiḥ, gayy, nāzil; states: ʿārif, ʿāyiz, shāyif, sākin; results: wākil, nāyim; other verb forms use mi-: misāfir, mistanni, mitgawwiz.',
      body: ['**Participles** work like adjectives and agree with the subject: masculine *rāyiḥ*, feminine *rayḥa*, plural *rayḥīn*. No “to be” is needed: *ana rāyiḥ is-sūʾ* (I’m going to the market).', 'With verbs of **motion and position** they describe what is happening now or about to happen: *rāyiḥ* (going), *gayy* (coming), *nāzil* (going down, going out), *ʾāʿid* (sitting, staying), *wāʾif* (standing).', 'With verbs of **knowing, wanting and perceiving** they describe a state: *ʿārif* (know), *fākir* (remember), *ʿāyiz* (want), *shāyif* (see), *sākin* (live).', 'Some describe a **result** that still holds: *wākil* (have eaten), *shārib* (have drunk), *nāyim* (asleep). Verbs of other forms take **mi-**: *misāfir* (travelling), *mistanni* (waiting), *mitgawwiz* (married).'],
      examples: [['أنا رايح الشغل دلوقتي.', 'ana rāyiḥ ish-shughl dilwaʾti — I’m on my way to work now.'], ['إنت عارف هي ساكنة فين؟', 'inta ʿārif hiyya sakna fēn? — Do you know where she lives?'], ['لا شكرًا، أنا واكل.', 'la shukran, ana wākil — No thanks, I’ve eaten.']],
      mistakes: [{ wrong: 'hiyya rāyiḥ', right: 'hiyya rayḥa', why: 'Participles agree with the subject: feminine rayḥa.' }],
      drills: [{ p: 'I’m going (m): ana ___', a: ['rāyiḥ', 'rayih', 'rayeh', 'رايح'] }, { p: 'She lives in Giza: hiyya ___ fil-gīza', a: ['sakna', 'ساكنة'] }, { p: 'I’ve eaten (m): ana ___', a: ['wākil', 'wakil', 'واكل'] }, { p: 'Do you (m) know? inta ___?', a: ['ʿārif', 'arif', '3arif', 'عارف'] }] },
    { id: 'arz-counting', u: 43, level: 'A2', title: 'Counting: the dual, 3–10 and 11+', summary: 'Two = the dual -ēn on the noun, with no number (kitabēn, yomēn, saʿtēn, marritēn); 3–10 use a short number + plural (talat kutub, arbaʿ ayyām, khamas sinīn, ʿashar daʾāyiʾ); 11 and up + singular (ḥidāshar kitāb, ʿishrīn sana, miyya gnēh).',
      body: ['**Two**: add **-ēn** to the noun and drop the number: *kitāb → kitabēn* (two books), *yōm → yomēn*, *sāʿa → saʿtēn*, *sana → sanatēn*, *marra → marritēn* (twice).', '**Three to ten**: a short form of the number + the **plural**: *talat kutub* (three books), *arbaʿ ayyām* (four days), *khamas sinīn* (five years), *ʿashar daʾāyiʾ* (ten minutes). Short forms: *talat, arbaʿ, khamas, sitt, sabaʿ, taman, tisaʿ, ʿashar*.', '**Eleven and up**: number + **singular**: *ḥidāshar kitāb, ʿishrīn sana, miyya gnēh* (a hundred pounds).', 'Prices: *bi-kām?* — *bi-khamsa w-ʿishrīn gnēh* (25 pounds).'],
      examples: [['عندي أخين وأخت واحدة.', 'ʿandi akhēn w-ukht waḥda — I have two brothers and one sister.'], ['استنيتك ساعتين!', 'istannētak saʿtēn! — I waited for you for two hours!'], ['التذكرة بخمسة وعشرين جنيه.', 'it-tazkara bi-khamsa w-ʿishrīn gnēh — The ticket costs twenty-five pounds.']],
      mistakes: [{ wrong: 'itnēn kitāb', right: 'kitabēn', why: 'For two, use the dual ending -ēn on the noun instead of a number.' }, { wrong: 'ʿishrīn sinīn', right: 'ʿishrīn sana', why: 'From eleven up, the noun stays singular.' }],
      drills: [{ p: 'two days: ___', a: ['yomēn', 'yomen', 'يومين'] }, { p: 'three books: talat ___', a: ['kutub', 'كتب'] }, { p: 'twenty years: ʿishrīn ___', a: ['sana', 'سنة'] }, { p: 'two hours: ___', a: ['saʿtēn', 'saaten', 'saten', 'ساعتين'] }] },
    { id: 'arz-passive', u: 44, level: 'B1', title: 'The passive: it-, in- and passive participles', summary: 'it- makes a passive (itʿamal, itkatab, itsaraʾ; present yitʿimil); in- often means something “got” done or happened by itself (inkasar, inbasaṭ); for a resulting state use the passive participle maf ʿūl (maʾfūl, maktūb, maksūr).',
      body: ['**it-** + the verb gives the passive: *itʿamal* (was made / done), *itkatab* (was written), *itsaraʾ* (was stolen), *itfataḥ* (was opened). It conjugates like any verb: *il-ʿarabiyya itsaraʾit* (the car was stolen); present *yitʿimil* (is made).', '**in-** is common with verbs of breaking, cutting and feeling: *inkasar* (broke, got broken), *inʾaṭaʿ* (was cut off), *inbasaṭ* (was pleased).', 'Egyptian rarely names the doer in a passive; to name it, use an active sentence instead.', 'For the **resulting state**, use the passive participle (pattern *mafʿūl*): *maʾfūl* (closed), *maftūḥ* (open), *maktūb* (written), *maksūr* (broken): *il-maḥall maʾfūl* (the shop is closed).'],
      examples: [['العربية اتسرقت امبارح.', 'il-ʿarabiyya itsaraʾit imbāriḥ — The car was stolen yesterday.'], ['الكوباية وقعت وانكسرت.', 'il-kubbāya wiʾʿit w-inkasarit — The glass fell and broke.'], ['المحل مقفول النهارده.', 'il-maḥall maʾfūl in-naharda — The shop is closed today.']],
      mistakes: [{ wrong: 'il-bāb itʾafal (meaning “the door is closed”, a state)', right: 'il-bāb maʾfūl', why: 'For a state use the passive participle; it- reports the event of closing.' }],
      drills: [{ p: 'It (f) was stolen: ___', a: ['itsaraʾit', 'itsaraet', 'itsarait', 'اتسرقت'] }, { p: 'It (m) broke: ___', a: ['inkasar', 'انكسر'] }, { p: 'closed (m, a state): ___', a: ['maʾfūl', 'mafool', 'maafool', 'مقفول'] }, { p: 'written (m): ___', a: ['maktūb', 'maktoob', 'maktub', 'مكتوب'] }] },
  ],
  dialogues: [
    { u: 42, level: 'A2', title: 'Where are you off to?', lines: [['A', 'رايح فين؟', 'rāyiḥ fēn? — Where are you going?'], ['B', 'رايح الجامعة. وإنت؟', 'rāyiḥ ig-gamʿa. w-inta? — To the university. And you?'], ['A', 'أنا نازل وسط البلد، عايز أشتري هدوم.', 'ana nāzil wusṭ il-balad, ʿāyiz ashtiri hdūm — I’m going downtown, I want to buy clothes.']],
      qs: [{ q: 'Where is B going?', a: ['to the university', 'the university', 'university'] }, { q: 'Why is A going downtown?', a: ['to buy clothes', 'buy clothes', 'clothes', 'shopping'] }] },
    { u: 44, level: 'B1', title: 'What happened?', lines: [['A', 'إيه اللي حصل؟', 'ēh illi ḥaṣal? — What happened?'], ['B', 'الشباك اتكسر، والباب كان مفتوح.', 'ish-shubbāk itkasar, w-il-bāb kān maftūḥ — The window got broken, and the door was open.']],
      qs: [{ q: 'What happened to the window?', a: ['it got broken', 'it broke', 'broken', 'it was broken'] }, { q: 'Was the door open or closed?', a: ['open', 'it was open'] }] },
  ],
};

export const EXT_ARZ_MORE3 = { arz };
