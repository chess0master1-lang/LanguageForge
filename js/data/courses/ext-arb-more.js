// Modern Standard Arabic units 16–19: the moods of the present tense, object pronouns and the imperative,
// agreement with non-human plurals, and comparatives and superlatives (afʿal).
// Authored for LanguageForge (original examples); pending specialist review.
import { V } from './_make.js';

const arb = {
  units: [
    { n: 16, level: 'A2', title: 'The present tense and its moods', goal: 'Use the indicative, subjunctive and jussive.', can: ['Use yaktubu (indicative)', 'Use an / lan + subjunctive: lan aktuba', 'Use lam + jussive: lam aktub'] },
    { n: 17, level: 'A2', title: 'Object pronouns & the imperative', goal: 'Attach object pronouns and give commands.', can: ['Say raʾaytuhu, raʾaytuhā', 'Form uktub, iqraʾ, ijlis', 'Use lā + jussive for “don’t”'] },
    { n: 18, level: 'B1', title: 'Agreement with non-human plurals', goal: 'Make adjectives, verbs and pronouns agree with plural things.', can: ['Say al-kutub al-jadīda', 'Use hiya for plural things', 'Contrast al-ṭullāb al-judud'] },
    { n: 19, level: 'B1', title: 'Comparatives and superlatives', goal: 'Compare things with the afʿal pattern.', can: ['Say akbar min (bigger than)', 'Say akbar madīna (the biggest city)', 'Use akthar / ashadd + noun for long adjectives'] },
  ],
  vocab: [
    V('أن', 'that; to (+ subjunctive)', 'conj', 'grammar', 16, { tr: 'an' }), V('لن', 'will not (+ subjunctive)', 'part', 'grammar', 16, { tr: 'lan' }),
    V('لم', 'did not (+ jussive)', 'part', 'grammar', 16, { tr: 'lam' }), V('يجب أن', 'it is necessary that; must', 'phrase', 'grammar', 16, { tr: 'yajibu an' }),
    V('يستطيع', 'he can; is able', 'v', 'grammar', 16, { tr: 'yastaṭīʿu' }), V('حاول', 'he tried', 'v', 'essentials', 16, { tr: 'ḥāwala' }),
    V('رأى', 'he saw', 'v', 'essentials', 17, { tr: 'raʾā' }), V('اكتب', 'write! (m sg)', 'v', 'grammar', 17, { tr: 'uktub' }), V('اقرأ', 'read! (m sg)', 'v', 'grammar', 17, { tr: 'iqraʾ' }),
    V('اجلس', 'sit! (m sg)', 'v', 'grammar', 17, { tr: 'ijlis' }), V('افتح', 'open! (m sg)', 'v', 'grammar', 17, { tr: 'iftaḥ' }), V('لا تقلق', 'don’t worry (m sg)', 'phrase', 'emotions', 17, { tr: 'lā taqlaq' }),
    V('أعطى', 'he gave', 'v', 'essentials', 17, { tr: 'aʿṭā' }), V('الباب', 'the door', 'n', 'home', 17, { tr: 'al-bāb' }),
    V('كتب جديدة', 'new books', 'phrase', 'grammar', 18, { tr: 'kutub jadīda' }), V('طلاب', 'students', 'n', 'school', 18, { tr: 'ṭullāb' }), V('سيارات', 'cars', 'n', 'travel', 18, { tr: 'sayyārāt' }),
    V('غالية', 'expensive (f; also non-human plural)', 'adj', 'shopping', 18, { tr: 'ghāliya' }), V('مفيد', 'useful', 'adj', 'essentials', 18, { tr: 'mufīd', forms: ['مفيدة'] }),
    V('أكبر', 'bigger; biggest', 'adj', 'grammar', 19, { tr: 'akbar' }), V('أصغر', 'smaller; smallest', 'adj', 'grammar', 19, { tr: 'aṣghar' }), V('أحسن', 'better; best', 'adj', 'grammar', 19, { tr: 'aḥsan' }),
    V('أكثر', 'more; most', 'adj', 'grammar', 19, { tr: 'akthar' }), V('أقل', 'less; least', 'adj', 'grammar', 19, { tr: 'aqall' }), V('من', 'than (after a comparative)', 'prep', 'grammar', 19, { tr: 'min', id: 'min-than' }),
    V('أهم', 'more / most important', 'adj', 'grammar', 19, { tr: 'ahamm' }), V('العالم', 'the world', 'n', 'nature', 19, { tr: 'al-ʿālam' }),
  ],
  verbs: [
    { inf: 'كتب', tenses: { subjunctive: ['أكتبَ/aktuba', 'تكتبَ/taktuba', 'تكتبي/taktubī', 'يكتبَ/yaktuba', 'تكتبَ/taktuba', 'نكتبَ/naktuba', 'تكتبوا/taktubū', 'يكتبوا/yaktubū'], jussive: ['أكتبْ/aktub', 'تكتبْ/taktub', 'تكتبي/taktubī', 'يكتبْ/yaktub', 'تكتبْ/taktub', 'نكتبْ/naktub', 'تكتبوا/taktubū', 'يكتبوا/yaktubū'] } },
  ],
  grammar: [
    { id: 'arb-moods', u: 16, level: 'A2', title: 'Indicative, subjunctive and jussive', summary: 'yaktubu (indicative, -u); after an / lan / li / kay: yaktuba (subjunctive, -a); after lam / lā (prohibition) / li- (let): yaktub (jussive, no ending).',
      body: ['The present tense has three moods, marked by the final vowel (often unwritten) and by the -na of long forms.', '**Indicative** (*yaktubu*, *taktubūna*): the normal present and future.', '**Subjunctive** (*yaktuba*, *taktubū*) after **an** (that, to), **lan** (will not), **li / kay** (in order to): *urīdu an aktuba* (I want to write), *lan adhhaba* (I will not go).', '**Jussive** (*yaktub*, *taktubū*) after **lam** (did not): *lam aktub* (I didn’t write) — a past meaning — and after *lā* for prohibition: *lā taktub* (don’t write). Long forms drop -na: *taktubūna → lam taktubū*.'],
      verbTable: ['كتب'], tense: 'subjunctive',
      examples: [['أريد أن أسافر إلى القاهرة.', 'urīdu an usāfira ilā l-qāhira — I want to travel to Cairo.'], ['لم أفهم السؤال.', 'lam afham as-suʾāl — I didn’t understand the question.'], ['لن أنسى هذا اليوم.', 'lan ansā hādhā l-yawm — I will never forget this day.']],
      mistakes: [{ wrong: 'لم كتبتُ', right: 'لم أكتبْ', why: 'lam takes the jussive of the present, not the past tense.' }, { wrong: 'أريد أن أكتبُ', right: 'أريد أن أكتبَ', why: 'an takes the subjunctive (-a).' }],
      drills: [{ p: 'I didn’t write: ___ aktub', a: ['lam', 'لم'] }, { p: 'I will not go: ___ adhhaba', a: ['lan', 'لن'] }, { p: 'I want to write: urīdu an ___', a: ['aktuba', 'أكتب'] }] },
    { id: 'arb-object-imperative', u: 17, level: 'A2', title: 'Object pronouns and the imperative', summary: 'Object pronouns attach to the verb: raʾaytuhu (I saw him); -nī for “me”. Imperative from the jussive: taktub → uktub; negative lā taktub.',
      body: ['**Object suffixes** attach to verbs: *-nī* (me), *-ka / -ki* (you), *-hu* (him), *-hā* (her), *-nā* (us), *-kum* (you pl), *-hum* (them): *raʾaytuhu* (I saw him), *aʿṭānī* (he gave me), *nasaʾaluhum* (we ask them).', '**Imperative**: take the jussive “you” form, drop the prefix *ta-*, and add a helping vowel if needed: *taktub → uktub* (write!), *tajlis → ijlis* (sit!), *taqraʾ → iqraʾ* (read!), *tafṭaḥ → iftaḥ* (open!). Feminine adds -ī: *uktubī*; plural -ū: *uktubū*.', '**Negative command**: *lā* + jussive: *lā taktub* (don’t write), *lā taqlaq* (don’t worry).'],
      examples: [['رأيتها في المكتبة أمس.', 'raʾaytuhā fī l-maktaba ams — I saw her in the library yesterday.'], ['افتح الباب من فضلك.', 'iftaḥ al-bāb min faḍlik — Open the door, please.'], ['لا تقلق، كل شيء بخير.', 'lā taqlaq, kull shayʾ bi-khayr — Don’t worry, everything is fine.']],
      drills: [{ p: 'I saw him: raʾaytu___', a: ['hu', 'ه'] }, { p: 'He gave me: aʿṭā___', a: ['nī', 'ni', 'ني'] }, { p: 'Write! (m sg): ___', a: ['uktub', 'اكتب'] }, { p: 'Don’t worry (m sg): lā ___', a: ['taqlaq', 'تقلق'] }] },
    { id: 'arb-nonhuman-plural', u: 18, level: 'B1', title: 'Non-human plurals take feminine singular agreement', summary: 'al-kutub al-jadīda (the new books), as-sayyārāt ghāliya (the cars are expensive), hiya for “they” (things) — but al-ṭullāb al-judud for people.',
      body: ['Plurals of **things and animals** behave like a **feminine singular**: adjective *al-kutub al-jadīda* (the new books), predicate *as-sayyārāt ghāliya* (the cars are expensive), verb *taʿmalu l-ālāt* (the machines work), pronoun *hiya* (they).', 'Plurals of **people** take plural agreement: *aṭ-ṭullāb al-judud* (the new students), *hum* (they); feminine plural people take *-āt*: *aṭ-ṭālibāt al-jadīdāt*.', 'This rule is one of the most frequent sources of errors for learners of MSA.'],
      examples: [['هذه الكتب مفيدة جداً.', 'hādhihi l-kutub mufīda jiddan — These books are very useful.'], ['الطلاب الجدد في الصف.', 'aṭ-ṭullāb al-judud fī ṣ-ṣaff — The new students are in the classroom.']],
      mistakes: [{ wrong: 'هؤلاء الكتب', right: 'هذه الكتب', why: 'Non-human plurals take the feminine singular demonstrative hādhihi.' }, { wrong: 'السيارات غاليون', right: 'السيارات غالية', why: 'Cars are non-human: feminine singular agreement.' }],
      drills: [{ p: 'the new books: al-kutub al-___', a: ['jadīda', 'jadida', 'الجديدة'] }, { p: 'These books: ___ l-kutub', a: ['hādhihi', 'hadhihi', 'هذه'] }, { p: 'The cars are expensive: as-sayyārāt ___', a: ['ghāliya', 'ghaliya', 'غالية'] }] },
    { id: 'arb-elative', u: 19, level: 'B1', title: 'Comparatives and superlatives: afʿal', summary: 'kabīr → akbar: akbar min (bigger than); akbar madīna (the biggest city); al-akbar. For longer adjectives: akthar + noun (akthar ahammiyya).',
      body: ['Most simple adjectives form an **elative** on the pattern *afʿal*: *kabīr → akbar*, *ṣaghīr → aṣghar*, *jamīl → ajmal*, *qadīm → aqdam*; doubled roots: *muhimm → ahamm*, *qalīl → aqall*.', '**Comparative**: afʿal + **min**: *al-qāhira akbar min al-iskandariyya* (Cairo is bigger than Alexandria). The form does not change for gender.', '**Superlative**: afʿal + indefinite singular noun (*akbar madīna*, the biggest city), afʿal + definite plural (*akbar al-mudun*), or with *al-*: *al-akbar*.', 'Adjectives that cannot take the pattern use **akthar / ashadd / aqall** + a noun: *akthar ahammiyya* (more important), *ashadd ḥarāran* (hotter).'],
      examples: [['القاهرة أكبر مدينة في العالم العربي.', 'al-qāhira akbar madīna fī l-ʿālam al-ʿarabī — Cairo is the biggest city in the Arab world.'], ['الصحة أهم من المال.', 'aṣ-ṣiḥḥa ahamm min al-māl — Health is more important than money.']],
      mistakes: [{ wrong: 'أكبر في مدينة', right: 'أكبر مدينة', why: 'The superlative takes the noun directly (iḍāfa), without fī.' }],
      drills: [{ p: 'bigger than: ___ min', a: ['akbar', 'أكبر'] }, { p: 'more important than: ___ min', a: ['ahamm', 'أهم'] }, { p: 'the biggest city: akbar ___', a: ['madīna', 'madina', 'مدينة'] }] },
  ],
  dialogues: [
    { u: 16, level: 'A2', title: 'Did you finish?', lines: [['A', 'هل أنهيت الواجب؟', 'hal anhayta l-wājib? — Did you finish the homework?'], ['B', 'لا، لم أنهِه بعد. أريد أن أنهيه الليلة.', 'lā, lam unhihi baʿd. urīdu an unhiyahu l-layla — No, I haven’t finished it yet. I want to finish it tonight.'], ['A', 'لا تتأخر، الامتحان غداً.', 'lā tataʾakhkhar, al-imtiḥān ghadan — Don’t leave it late, the exam is tomorrow.']],
      qs: [{ q: 'When does B want to finish the homework?', a: ['tonight', 'this evening'] }, { q: 'When is the exam?', a: ['tomorrow'] }] },
    { u: 19, level: 'B1', title: 'Which city?', lines: [['A', 'أيهما أكبر: الرباط أم الدار البيضاء؟', 'ayyuhumā akbar: ar-ribāṭ am ad-dār al-bayḍāʾ? — Which is bigger, Rabat or Casablanca?'], ['B', 'الدار البيضاء أكبر بكثير، وهي أكبر مدينة في المغرب.', 'ad-dār al-bayḍāʾ akbar bi-kathīr, wa-hiya akbar madīna fī l-maghrib — Casablanca is much bigger; it is the biggest city in Morocco.'], ['A', 'لكن الرباط هي العاصمة.', 'lākinna r-ribāṭ hiya l-ʿāṣima — But Rabat is the capital.']],
      qs: [{ q: 'Which city is bigger?', a: ['casablanca'] }, { q: 'Which city is the capital?', a: ['rabat'] }] },
  ],
};

export const EXT_ARB_MORE = { arb };
