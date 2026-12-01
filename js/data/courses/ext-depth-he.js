import { V } from './_make.js';

// Hebrew B2 → C1 depth: reported speech, connectors, argument structure, hedging and polite disagreement, with a C1
// opinion text. Authored for LanguageForge (original examples); awaiting native-speaker review.
export const EXT_DEPTH_HE = {
  he: {
    units: [
      { n: 24, level: 'B2', title: 'הוא אמר ש…: reported speech', goal: 'Report statements and questions.', can: ['Use she- after amar, hisbir', 'Report yes/no questions with im'] },
      { n: 25, level: 'B2', title: 'למרות, כדי, לכן: connectors', goal: 'Link ideas: concession, purpose and contrast.', can: ['Use lamrot she- and lamrot + noun', 'Use kedei for purpose', 'Use lakhen, le’umat zot, benosaf'] },
      { n: 26, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use mi-tsad ekhad … mi-tsad sheni', 'Use le-da’ati, lakhen, le-sikum'] },
      { n: 27, level: 'C1', title: 'כנראה, נראה ש, משערים: hedging', goal: 'Express degrees of certainty.', can: ['Use kanir’e, ulay, nir’e she-', 'Use mesha’arim she- and lefi ha-ha’arakhot'] },
      { n: 28, level: 'C1', title: 'אני לא לגמרי מסכים: disagreeing politely', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with nakhon she- … aval', 'Disagree with ani lo legamrei maskim'] },
    ],
    vocab: [
      V('שאל', 'asked', 'v', 'essentials', 24, { tr: 'sha’al' }), V('הסביר', 'explained', 'v', 'academic', 24, { tr: 'hisbir' }), V('חדשות', 'news', 'n', 'academic', 24, { tr: 'khadashot' }),
      V('למרות', 'despite; although', 'prep', 'academic', 25, { tr: 'lamrot' }), V('כדי', 'in order to', 'conj', 'academic', 25, { tr: 'kedei' }), V('לכן', 'therefore', 'adv', 'academic', 25, { tr: 'lakhen' }), V('לעומת זאת', 'in contrast', 'phrase', 'academic', 25, { tr: 'le’umat zot' }), V('בנוסף', 'in addition', 'adv', 'academic', 25, { tr: 'benosaf' }),
      V('מצד אחד', 'on the one hand', 'phrase', 'academic', 26, { tr: 'mi-tsad ekhad' }), V('מצד שני', 'on the other hand', 'phrase', 'academic', 26, { tr: 'mi-tsad sheni' }), V('לדעתי', 'in my opinion', 'adv', 'academic', 26, { tr: 'le-da’ati' }), V('לסיכום', 'to sum up', 'adv', 'academic', 26, { tr: 'le-sikum' }),
      V('כנראה', 'probably; apparently', 'adv', 'academic', 27, { tr: 'kanir’e' }), V('אולי', 'perhaps', 'adv', 'academic', 27, { tr: 'ulay' }), V('משערים', 'it is estimated; people assume', 'v', 'academic', 27, { tr: 'mesha’arim' }),
      V('מסכים', 'agree (m.)', 'v', 'academic', 28, { tr: 'maskim' }), V('התנגדות', 'objection; opposition', 'n', 'academic', 28, { tr: 'hitnagdut' }),
    ],
    grammar: [
      { id: 'he-depth-reported', u: 24, level: 'B2', title: 'Reported speech with ש- and אם', summary: 'הוא אמר שהוא יבוא מחר (he said he would come tomorrow); היא שאלה אם אני מדבר עברית (she asked whether I speak Hebrew).',
        body: ['**ש-** introduces statements: *הוא אמר ש…*, *היא הסבירה ש…*.', '**No tense shift**: Hebrew keeps the tense of the original words: “I will come” → *הוא אמר שהוא יבוא*.', '**Yes/no questions** take *אם*; question words stay: *אני לא יודע איפה הוא גר*.'],
        examples: [['הוא אמר שהוא יבוא מחר.', 'hu amar she-hu yavo makhar. — He said that he would come tomorrow.'], ['היא שאלה אם אני מדבר עברית.', 'hi sha’ala im ani medaber ivrit. — She asked whether I speak Hebrew.'], ['אני לא יודע איפה הוא גר.', 'ani lo yode’a eifo hu gar. — I don’t know where he lives.']],
        drills: [{ p: 'whether: ___', a: ['אם', 'im'] }, { p: 'He said that he…: הוא אמר ___הוא', a: ['ש', 'she'] }],
        mistakes: [{ wrong: 'היא שאלה שאני מדבר עברית.', right: 'היא שאלה אם אני מדבר עברית.', why: 'Reported yes/no questions use אם, not ש-.' }] },
      { id: 'he-depth-connectors', u: 25, level: 'B2', title: 'Concession, purpose and contrast', summary: 'למרות שירד גשם, יצאנו לטייל (although it rained, we went for a walk); למרות הגשם המשחק התקיים (despite the rain the match took place).',
        body: ['**Although**: *למרות ש- / אף על פי ש-* + clause; **despite**: *למרות* + noun (*למרות הגשם*).', '**Purpose**: *כדי* + infinitive (*כדי לא לאחר*) or *כדי ש-* + future (*כדי שלא נאחר*).', '**Linking**: *לכן* (therefore), *לעומת זאת* (in contrast), *בנוסף* (in addition).'],
        examples: [['למרות שירד גשם, יצאנו לטייל.', 'lamrot she-yarad geshem, yatsanu letayel. — Although it was raining, we went for a walk.'], ['למרות הגשם, המשחק התקיים.', 'lamrot ha-geshem, ha-miskhak hitkayem. — Despite the rain, the match took place.'], ['אני קם מוקדם כדי לא לאחר.', 'ani kam mukdam kedei lo le’akher. — I get up early so as not to be late.']],
        drills: [{ p: 'despite: ___', a: ['למרות', 'lamrot'] }, { p: 'in order to: ___', a: ['כדי', 'kedei'] }] },
      { id: 'he-depth-argument', u: 26, level: 'C1', title: 'Structuring an argument', summary: 'ראשית, שנית; מצד אחד … מצד שני; לדעתי; לכן; לסיכום.',
        body: ['**Ordering**: *ראשית, שנית, בנוסף, לבסוף* (finally).', '**Balancing**: *מצד אחד …, מצד שני …*.', '**Positioning**: *לדעתי* (in my opinion), *למשל* (for example), *לכן* (therefore), *לסיכום* (to sum up).'],
        examples: [['מצד אחד העיר הגדולה מציעה עבודה, מצד שני החיים שם יקרים.', 'mi-tsad ekhad ha-ir ha-gdola matsi’a avoda, mi-tsad sheni ha-khayim sham yekarim. — On the one hand the big city offers work; on the other, life there is expensive.'], ['לדעתי החינוך הוא הדבר החשוב ביותר.', 'le-da’ati ha-khinukh hu ha-davar ha-khashuv beyoter. — In my opinion, education is the most important thing.']],
        drills: [{ p: 'in my opinion: ___', a: ['לדעתי', 'le-da’ati', 'ledati', "le-da'ati"] }, { p: 'to sum up: ___', a: ['לסיכום', 'le-sikum', 'lesikum'] }] },
      { id: 'he-depth-hedging', u: 27, level: 'C1', title: 'Hedging and degrees of certainty', summary: 'כנראה (probably), אולי (perhaps), נראה ש… (it seems that …), משערים ש… (it is estimated that …).',
        body: ['**Probability**: *בטוח* (surely), *כנראה* (probably), *אולי* (perhaps), *ספק אם* (it is doubtful whether).', '**Seeming**: *נראה ש…*, *מסתבר ש…* (it turns out that).', '**Formal distance**: *משערים ש…* (it is estimated that), *לפי ההערכות* (according to estimates), *לפי הדיווחים* (according to reports).'],
        examples: [['נראה שהישיבה תידחה.', 'nir’e she-ha-yeshiva tidakhe. — It seems the meeting will be postponed.'], ['כנראה שהוא בבית.', 'kanir’e she-hu ba-bayit. — He’s probably at home.'], ['משערים שהבית הזה בן אלף שנה.', 'mesha’arim she-ha-bayit ha-ze ben elef shana. — This house is estimated to be a thousand years old.']],
        drills: [{ p: 'probably: ___', a: ['כנראה', 'kanir’e', 'kanire', "kanir'e"] }, { p: 'perhaps: ___', a: ['אולי', 'ulay', 'ulai'] }] },
      { id: 'he-depth-disagree', u: 28, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'נכון שזה יקר, אבל זה שווה את זה (it’s true it’s expensive, but it’s worth it); אני לא לגמרי מסכים איתך (I don’t entirely agree with you).',
        body: ['**Concede, then counter**: *נכון ש… אבל …*, *יש משהו במה שאתה אומר, אבל …* (there’s something in what you say, but …).', '**Disagree politely**: *אני לא לגמרי מסכים / מסכימה*, *אני רואה את זה קצת אחרת*.', '**Steer the discussion**: *בוא / בואי נחזור לעניין* (let’s get back to the point).'],
        examples: [['נכון שזה יקר, אבל זה שווה את זה.', 'nakhon she-ze yakar, aval ze shave et ze. — It’s true it’s expensive, but it’s worth it.'], ['אני לא לגמרי מסכים איתך.', 'ani lo legamrei maskim itkha. — I don’t entirely agree with you.']],
        drills: [{ p: 'agree (m.): ___', a: ['מסכים', 'maskim'] }, { p: 'it’s true that: ___ ש', a: ['נכון', 'nakhon'] }] },
    ],
    texts: [
      { title: 'למידה מרחוק: דעה', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['מצד אחד, הלמידה מרחוק פתחה לתלמידים בפריפריה גישה לחינוך, מצד שני, לא בכל בית יש אינטרנט טוב.', 'mi-tsad ekhad, ha-lemida me-rakhok patkha la-talmidim ba-periferya gisha la-khinukh, mi-tsad sheni, lo be-khol bayit yesh internet tov. — On the one hand, remote learning opened access to education for pupils in outlying areas; on the other, not every home has good internet.'], ['למרות שאפשר ללמוד הרבה מסרטונים, שום דבר לא מחליף מורה.', 'lamrot she-efshar lilmod harbe mi-sirtonim, shum davar lo makhlif more. — Although you can learn a lot from videos, nothing replaces a teacher.'], ['לכן, לדעתי, הכי טוב לשלב בין השניים.', 'lakhen, le-da’ati, hakhi tov leshalev bein ha-shnayim. — So, in my opinion, it is best to combine the two.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine the two', 'combining both', 'both', 'a mix'] }] },
    ],
  },
};
