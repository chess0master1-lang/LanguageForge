import { V } from './_make.js';

// Persian B2 → C1 depth: connectors, argument structure, hedging and polite disagreement, with a C1 opinion text.
// Authored for LanguageForge (original examples); awaiting native-speaker review.
export const EXT_DEPTH_FA = {
  fa: {
    units: [
      { n: 25, level: 'B2', title: 'اگرچه، با وجود، تا: connectors', goal: 'Link ideas: concession, purpose and contrast.', can: ['Use agarche and bâ vojud-e', 'Use tâ / barâye inke + subjunctive', 'Use dar hâli ke and banâbar-in'] },
      { n: 26, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use az yek taraf … az taraf-e digar', 'Use be nazar-e man, dar natije, kholâse'] },
      { n: 27, level: 'C1', title: 'احتمالاً، ظاهراً، گفته می‌شود: hedging', goal: 'Express degrees of certainty and report hearsay.', can: ['Use ehtemâlan, shâyad, be nazar miresad', 'Use zâheran and gofte mishavad'] },
      { n: 28, level: 'C1', title: 'با شما موافق نیستم: disagreeing politely', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with dorost ast ke … ammâ', 'Disagree politely and return to the point'] },
    ],
    vocab: [
      V('اگرچه', 'although', 'conj', 'academic', 25, { tr: 'agarche' }), V('در حالی که', 'whereas; while', 'conj', 'academic', 25, { tr: 'dar hâli ke' }),
      V('از یک طرف', 'on the one hand', 'phrase', 'academic', 26, { tr: 'az yek taraf' }), V('از طرف دیگر', 'on the other hand', 'phrase', 'academic', 26, { tr: 'az taraf-e digar' }), V('اولاً', 'firstly', 'adv', 'academic', 26, { tr: 'avvalan' }), V('در نتیجه', 'as a result', 'phrase', 'academic', 26, { tr: 'dar natije' }), V('خلاصه', 'in short', 'adv', 'academic', 26, { tr: 'kholâse' }),
      V('احتمالاً', 'probably', 'adv', 'academic', 27, { tr: 'ehtemâlan' }), V('ظاهراً', 'apparently', 'adv', 'academic', 27, { tr: 'zâheran' }), V('به نظر می‌رسد', 'it seems', 'phrase', 'academic', 27, { tr: 'be nazar miresad' }), V('گفته می‌شود', 'it is said', 'phrase', 'academic', 27, { tr: 'gofte mishavad' }),
      V('موافق', 'in agreement', 'adj', 'academic', 28, { tr: 'movâfeq' }), V('مخالف', 'opposed; against', 'adj', 'academic', 28, { tr: 'mokhâlef' }), V('اعتراض', 'objection', 'n', 'academic', 28, { tr: 'e’terâz' }),
    ],
    grammar: [
      { id: 'fa-depth-connectors', u: 25, level: 'B2', title: 'Concession, purpose and contrast', summary: 'اگرچه باران می‌بارید، به پیاده‌روی رفتیم (although it was raining, we went for a walk); زود بیدار می‌شوم تا دیر نکنم (I get up early so as not to be late).',
        body: ['**Although**: *اگرچه / با اینکه* + clause; **despite**: *با وجودِ* + noun.', '**Purpose**: *تا* or *برای اینکه* + subjunctive: *تا دیر نکنم*.', '**Contrast and result**: *در حالی که* (whereas), *بنابراین* (therefore), *ولی / اما* (but).'],
        examples: [['اگرچه باران می‌بارید، به پیاده‌روی رفتیم.', 'agarche bârân mibârid, be piâderavi raftim. — Although it was raining, we went for a walk.'], ['زود بیدار می‌شوم تا دیر نکنم.', 'zud bidâr mishavam tâ dir nakonam. — I get up early so as not to be late.'], ['با وجود باران، مسابقه برگزار شد.', 'bâ vojud-e bârân, mosâbeqe bargozâr shod. — Despite the rain, the match took place.']],
        drills: [{ p: 'although: ___', a: ['اگرچه', 'agarche', 'با اینکه'] }, { p: 'despite: ___ وجود', a: ['با', 'bâ', 'ba'] }],
        mistakes: [{ wrong: 'زود بیدار می‌شوم تا دیر نمی‌کنم.', right: 'زود بیدار می‌شوم تا دیر نکنم.', why: 'tâ in the sense “so that” takes the subjunctive: nakonam.' }] },
      { id: 'fa-depth-argument', u: 26, level: 'C1', title: 'Structuring an argument', summary: 'اولاً، ثانیاً؛ از یک طرف … از طرف دیگر؛ به نظر من؛ در نتیجه؛ خلاصه.',
        body: ['**Ordering**: *اولاً، ثانیاً، علاوه بر این* (besides), *در آخر* (finally).', '**Balancing**: *از یک طرف …، از طرف دیگر …*.', '**Positioning**: *به نظر من* (in my view), *مثلاً* (for example), *در نتیجه* (as a result), *خلاصه* (in short).'],
        examples: [['از یک طرف شهر بزرگ کار دارد، از طرف دیگر زندگی در آنجا گران است.', 'az yek taraf shahr-e bozorg kâr dârad, az taraf-e digar zendegi dar ânjâ gerân ast. — On the one hand the big city has work; on the other, life there is expensive.'], ['به نظر من آموزش از همه مهم‌تر است.', 'be nazar-e man âmuzesh az hame mohemtar ast. — In my view, education matters most.']],
        drills: [{ p: 'in my view: به ___ من', a: ['نظر', 'nazar'] }, { p: 'as a result: در ___', a: ['نتیجه', 'natije'] }] },
      { id: 'fa-depth-hedging', u: 27, level: 'C1', title: 'Hedging and hearsay', summary: 'احتمالاً (probably), شاید (perhaps), به نظر می‌رسد (it seems), ظاهراً (apparently), گفته می‌شود (it is said).',
        body: ['**Probability**: *حتماً* (surely), *احتمالاً* (probably), *شاید* + subjunctive (perhaps).', '**Seeming**: *به نظر می‌رسد* + subjunctive or indicative, *ظاهراً* (apparently).', '**Hearsay and distance**: *گفته می‌شود* (it is said), *می‌گویند* (they say).'],
        examples: [['به نظر می‌رسد جلسه به تعویق بیفتد.', 'be nazar miresad jalase be ta’viq biyoftad. — It seems the meeting may be postponed.'], ['گفته می‌شود این مسجد هزار سال قدمت دارد.', 'gofte mishavad in masjed hezâr sâl qedmat dârad. — This mosque is said to be a thousand years old.'], ['ظاهراً او خیلی ثروتمند است.', 'zâheran u kheyli servatmand ast. — Apparently he is very rich.']],
        drills: [{ p: 'probably: ___', a: ['احتمالاً', 'ehtemâlan', 'ehtemalan'] }, { p: 'apparently: ___', a: ['ظاهراً', 'zâheran', 'zaheran'] }] },
      { id: 'fa-depth-disagree', u: 28, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'درست است که گران است، اما ارزشش را دارد (it’s true it’s expensive, but it’s worth it); با شما کاملاً موافق نیستم (I don’t entirely agree with you).',
        body: ['**Concede, then counter**: *درست است که …، اما …*, *حق با شماست، ولی …* (you’re right, but …).', '**Disagree politely**: *با شما کاملاً موافق نیستم*, *من کمی متفاوت فکر می‌کنم*.', '**Steer the discussion**: *برگردیم سر اصل مطلب* (let’s get back to the main point).'],
        examples: [['درست است که گران است، اما ارزشش را دارد.', 'dorost ast ke gerân ast, ammâ arzeshash râ dârad. — It’s true it’s expensive, but it’s worth it.'], ['با شما کاملاً موافق نیستم.', 'bâ shomâ kâmelan movâfeq nistam. — I don’t entirely agree with you.']],
        drills: [{ p: 'in agreement: ___', a: ['موافق', 'movâfeq', 'movafeq'] }, { p: 'it’s true that: ___ است که', a: ['درست', 'dorost'] }] },
    ],
    texts: [
      { title: 'آموزش آنلاین: یک دیدگاه', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['از یک طرف، آموزش آنلاین برای دانش‌آموزان روستاها دسترسی به آموزش را ممکن کرد؛ از طرف دیگر، همهٔ خانه‌ها اینترنت خوبی ندارند.', 'az yek taraf, âmuzesh-e ânlâyn barâye dâneshâmuzân-e rustâhâ dastresi be âmuzesh râ momken kard; az taraf-e digar, hame-ye khânehâ internet-e khubi nadârand. — On the one hand, online teaching made education accessible for village pupils; on the other, not every home has good internet.'], ['اگرچه از ویدیوها می‌توان چیزهای زیادی یاد گرفت، هیچ چیز جای معلم را نمی‌گیرد.', 'agarche az videohâ mitavân chizhâ-ye ziâdi yâd gereft, hich chiz jâ-ye mo’allem râ nemigirad. — Although much can be learned from videos, nothing takes the place of a teacher.'], ['بنابراین به نظر من بهتر است هر دو را با هم ترکیب کنیم.', 'banâbar-in be nazar-e man behtar ast har do râ bâ ham tarkib konim. — So in my view it is better to combine both.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine both', 'combining both', 'both', 'a mix'] }] },
    ],
  },
};
