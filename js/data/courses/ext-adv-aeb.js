import { advBlock } from './_adv.js';

// Tunisian Arabic B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_AEB = advBlock('aeb', 24, [
 {
  "level": "B1",
  "title": "كي وصل: telling what happened, in order",
  "goal": "You can narrate a sequence of past events, linking them with when, while, before and after.",
  "can": [
   "Link two past events with كي (when) and وقت اللي (while, at the time that)",
   "Say what came before and after with قبل / قبل ما and بعد / بعد ما",
   "Move a story on with بعدها, ومبعد and فيسع"
  ],
  "words": [
   [
    "كي",
    "when (as soon as)",
    "conj",
    "ki"
   ],
   [
    "وقت اللي",
    "while, at the time that",
    "conj",
    "waqt illi"
   ],
   [
    "قبل ما",
    "before (+ verb)",
    "conj",
    "qbal ma"
   ],
   [
    "بعد ما",
    "after (+ verb)",
    "conj",
    "baʿd ma"
   ],
   [
    "بعدها",
    "afterwards, after that",
    "adv",
    "baʿdha"
   ],
   [
    "أولاً",
    "first, firstly",
    "adv",
    "awwalan"
   ],
   [
    "ومبعد",
    "and then, and afterwards",
    "adv",
    "w-mbaʿd"
   ],
   [
    "فيسع",
    "soon, quickly",
    "adv",
    "fīsaʿ"
   ],
   [
    "وصل",
    "he arrived",
    "v",
    "wṣel"
   ],
   [
    "صار",
    "it happened",
    "v",
    "ṣār"
   ],
   [
    "ظهر",
    "it appeared, it came out",
    "v",
    "ḏ̣har"
   ],
   [
    "بدات",
    "it (f.) started",
    "v",
    "bdāt"
   ],
   [
    "الحادث",
    "the accident, the incident",
    "n",
    "il-ḥādith"
   ],
   [
    "هربو",
    "they ran away, they fled",
    "v",
    "harbu"
   ]
  ],
  "grammar": {
   "title": "Time clauses: كي, وقت اللي, قبل, بعد",
   "summary": "A time clause pins one event to another, as in كي وصل المسؤول، البرتمان تفجّر (when the official arrived, the apartment exploded).",
   "body": [
    "The everyday word for \"when\" in a story is **كي** (ki). It sits in front of a past-tense verb, and the clause it opens usually comes first: **كي وصل المسؤول، البرتمان تفجّر** (when the official arrived, the apartment exploded). It can also follow the main clause: **كان قلم الرصاص صديق باهي لبرشا من الناس كي ظهر** (the pencil was a good friend to many people when it came out). The longer form **كيف** does the same job in **كيف تتصالك بشخص على بعد آلاف الأميال، فإنك تستخدم قمر صناعي**.",
    "For \"while\" or \"at the moment that\", Tounsi says **وقت اللي** (literally \"the time that\"): **شعلت النار في حبس أبو غريب بالعراق وقت اللي صارت أحداث شغب** (the prison was set on fire while a riot was happening). With كانت plus an active participle the second clause describes an action in progress: **كرهبة من كراهب الحماية اتقلبت وقت اللي كانت ماشية باش تطفي الحريق** (a fire vehicle rolled over while it was on its way to put out the fire). The compressed spelling **وقتلّي** appears in the same meaning.",
    "**قبل** (before) stands in front of a noun: **قبل \"ذا سيمبسونز\" خدم سايمون في برشا عروض** (before The Simpsons, Simon worked on many shows). In front of a verb it needs **ما**: **تنجم تشوف الأهرام في الظلام وفي صمت قبل ما يبدأ العرض** (before the show begins). The verb after قبل ما is in the present form (يبدأ), even when the whole story is in the past.",
    "**بعد** (after) works the same way: **بعد الحادث، \"جبسون\" هزّوه للصبيطار** (after the accident, Gibson was taken to the hospital) with a noun, and **بعد ما** with a verb: **فيسع بدات بريطانيا محاصرة ألمانيا من البحر بعد ما بدات المناوشات** (Britain started a naval blockade soon after the hostilities began). Here the verb after بعد ما is in the past (بدات), because the earlier event is finished.",
    "To keep a sequence moving you do not need a clause every time. **بعدها** (after that) carries the story on: **أما توفى بعدها بمدة قصيرة** (but he died a short time afterwards); **ومبعد** (and then) does the same in **ومبعد خدم مستشار للأمن القومي**; **أولاً** opens a list of steps (**أولاً، يلزم تطفي الضوْ**), and **فيسع** (soon, quickly) shows that the next step followed fast."
   ],
   "ex": [
    [
     "كي وصل المسؤول، البرتمان تفجّر.",
     "ki wṣel il-masʾūl, il-bartmān tfajjer — When the official arrived, the apartment exploded."
    ],
    [
     "كان قلم الرصاص صديق باهي لبرشا من الناس كي ظهر.",
     "kān qlam ir-rṣāṣ ṣdīq bāhi l-barsha min in-nās ki ḏ̣har — The pencil was a good friend to many people when it came out."
    ],
    [
     "أعلنت وسائل الإعلام المحلية أنو كرهبة من كراهب الحماية اتقلبت وقت اللي كانت ماشية باش تطفي الحريق.",
     "aʿlnit wasāʾil il-iʿlām il-maḥalliyya innu karhba min krāhib il-ḥimāya itqalbit waqt illi kānit māshya bāsh tṭaffi il-ḥrīq — Local media reported that a fire-service vehicle rolled over while it was on its way to put out the fire."
    ],
    [
     "تنجم تشوف الأهرام في الظلام وفي صمت قبل ما يبدأ العرض.",
     "tnajjem tshūf il-ahrām fiḏ̣-ḏ̣lām w-fi ṣamt qbal ma yibda il-ʿarḏ — You can see the pyramids in the dark and in silence before the show begins."
    ],
    [
     "فيسع بدات بريطانيا محاصرة ألمانيا من البحر بعد ما بدات المناوشات.",
     "fīsaʿ bdāt Briṭānya muḥāṣrat Almānya mil-bḥar baʿd ma bdāt il-munāwshāt — Soon after the hostilities began, Britain started a naval blockade of Germany."
    ],
    [
     "بعد الحادث، \"جبسون\" هزّوه للصبيطار، أما توفى بعدها بمدة قصيرة.",
     "baʿd il-ḥādith, Gibson hazzūh liṣ-ṣbīṭār, amma tweffa baʿdha b-mudda qṣīra — After the accident, Gibson was taken to the hospital, but he died shortly afterwards."
    ]
   ],
   "drills": [
    [
     "Say in Tunisian Arabic: When the official arrived, the apartment exploded.",
     [
      "كي وصل المسؤول، البرتمان تفجّر."
     ]
    ],
    [
     "Say in Tunisian Arabic: You can see the pyramids in the dark and in silence before the show begins.",
     [
      "تنجم تشوف الأهرام في الظلام وفي صمت قبل ما يبدأ العرض."
     ]
    ],
    [
     "Say in Tunisian Arabic: Soon after the hostilities began, Britain started a naval blockade of Germany.",
     [
      "فيسع بدات بريطانيا محاصرة ألمانيا من البحر بعد ما بدات المناوشات."
     ]
    ],
    [
     "Say in Tunisian Arabic: After the accident, Gibson was taken to the hospital, but he died shortly afterwards.",
     [
      "بعد الحادث، \"جبسون\" هزّوه للصبيطار، أما توفى بعدها بمدة قصيرة.",
      "بعد الحادث، جبسون هزّوه للصبيطار، أما توفى بعدها بمدة قصيرة."
     ]
    ],
    [
     "Say in Tunisian Arabic: Before The Simpsons, Simon worked on many shows and in various positions.",
     [
      "قبل \"ذا سيمبسونز\" خدم سايمون في برشا عروض وفي مناصب مختلفة.",
      "قبل ذا سيمبسونز خدم سايمون في برشا عروض وفي مناصب مختلفة."
     ]
    ],
    [
     "Say in Tunisian Arabic: The fire was set in Abu Ghraib prison in Iraq while a riot was happening.",
     [
      "شعلت النار في حبس أبو غريب بالعراق وقت اللي صارت أحداث شغب."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Did you hear what happened?",
   "lines": [
    [
     "A",
     "سمعت؟ كي وصل المسؤول، البرتمان تفجّر.",
     "smaʿt? ki wṣel il-masʾūl, il-bartmān tfajjer — Did you hear? When the official arrived, the apartment exploded."
    ],
    [
     "B",
     "بالحق؟ وقتاش صار هذا؟",
     "bil-ḥaqq? waqtāsh ṣār hādha? — Really? When did this happen?"
    ],
    [
     "A",
     "البارح في الليل. هربو كلهم مروحين من بقعة الحادثة.",
     "il-bāreḥ fil-līl. harbu kullhum mrawwḥīn min buqʿat il-ḥāditha — Last night. They all ran back home from the scene of the accident."
    ],
    [
     "B",
     "وبعد الحادث؟",
     "w-baʿd il-ḥādith? — And after the accident?"
    ],
    [
     "A",
     "بعد الحادث، \"جبسون\" هزّوه للصبيطار، أما توفى بعدها بمدة قصيرة.",
     "baʿd il-ḥādith, Gibson hazzūh liṣ-ṣbīṭār, amma tweffa baʿdha b-mudda qṣīra — After the accident, Gibson was taken to the hospital, but he died shortly afterwards."
    ],
    [
     "B",
     "شنوة قالت الشرطة؟",
     "shnuwwa qālit ish-shurṭa? — What did the police say?"
    ],
    [
     "A",
     "مكتب المحافظ قال أن 19 من الجرحى كانوا من ضباط الشرطة.",
     "maktab il-muḥāfiḏ̣ qāl anna 19 mil-jarḥa kānu min ḏubbāṭ ish-shurṭa — The governor's office said that nineteen of the injured were police officers."
    ],
    [
     "B",
     "والسلطات ماذكرتش رسمياً برشا حاجات بش يأكدو الاعتقال الي صار اليوم.",
     "wis-sulṭāt mādhakritsh rasmiyyan barsha ḥājāt bish yʾakkdu il-iʿtiqāl illi ṣār il-yūm — And the authorities said little officially beyond confirming today's arrest."
    ]
   ],
   "qs": [
    {
     "q": "When did the apartment explode?",
     "a": [
      "When the official arrived",
      "As the official arrived"
     ]
    },
    {
     "q": "What happened to Gibson after the accident?",
     "a": [
      "He was taken to hospital and died shortly afterwards",
      "He died shortly after being taken to hospital"
     ]
    },
    {
     "q": "Who were nineteen of the injured?",
     "a": [
      "Police officers",
      "Police"
     ]
    }
   ]
  },
  "text": {
   "title": "The night of the explosion",
   "kind": "Story",
   "paras": [
    [
     "كي وصل المسؤول، البرتمان تفجّر. هربو كلهم مروحين من بقعة الحادثة. مكتب المحافظ قال أن 19 من الجرحى كانوا من ضباط الشرطة.",
     "ki wṣel il-masʾūl, il-bartmān tfajjer. harbu kullhum mrawwḥīn min buqʿat il-ḥāditha. maktab il-muḥāfiḏ̣ qāl anna 19 mil-jarḥa kānu min ḏubbāṭ ish-shurṭa — When the official arrived, the apartment exploded. They all ran back from the scene of the accident. The governor's office said that nineteen of the injured were police officers."
    ],
    [
     "حلوا تحقيق للتقصي. والسلطات ماذكرتش رسمياً برشا حاجات بش يأكدو الاعتقال الي صار اليوم.",
     "ḥallu taḥqīq lit-taqaṣṣi. wis-sulṭāt mādhakritsh rasmiyyan barsha ḥājāt bish yʾakkdu il-iʿtiqāl illi ṣār il-yūm — An inquiry was opened to investigate. The authorities said little officially beyond confirming the arrest that happened today."
    ],
    [
     "بعد الحادث، \"جبسون\" هزّوه للصبيطار، أما توفى بعدها بمدة قصيرة. وزاد قال\"القضيّة هاذي خطيرة. وتأكدوا أن نظامنا يخدم كيما يلزم\".",
     "baʿd il-ḥādith, Gibson hazzūh liṣ-ṣbīṭār, amma tweffa baʿdha b-mudda qṣīra. w-zād qāl: il-qaḏiyya hādhi khaṭīra. w-taʾakkdu anna niḏ̣āmna yikhdim kīma yilzim — After the accident, Gibson was taken to the hospital, but he died shortly afterwards. He went on to say: This case is serious. Rest assured that our system is working as it should."
    ]
   ],
   "qs": [
    {
     "q": "What did people do right after the explosion?",
     "a": [
      "They all ran away from the scene",
      "They fled"
     ]
    },
    {
     "q": "What did the authorities confirm officially?",
     "a": [
      "Today's arrest",
      "The arrest"
     ]
    },
    {
     "q": "What did the speaker say about the case?",
     "a": [
      "It is serious",
      "That it is serious and the system is working as it should"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news-style account (80 to 150 words) of an incident you witnessed or read about. Tell it in order: what happened first, what people did, what happened afterwards, and what the authorities said. Use at least two time links from this unit.",
   "sub": "A good answer opens with a كي clause, uses بعد or بعدها to move to the next event, and ends with what an official source said.",
   "use": [
    "كي",
    "بعدها",
    "صار"
   ],
   "model": [
    "كي وصل المسؤول، البرتمان تفجّر. هربو كلهم مروحين من بقعة الحادثة. بعد الحادث، \"جبسون\" هزّوه للصبيطار، أما توفى بعدها بمدة قصيرة. حلوا تحقيق للتقصي. والسلطات ماذكرتش رسمياً برشا حاجات بش يأكدو الاعتقال الي صار اليوم.",
    "Opens with a كي time clause, moves on with بعد and بعدها, and closes with what the authorities said, so the order of events is never in doubt."
   ]
  }
 },
 {
  "level": "B1",
  "title": "اللي: the person who, the thing that",
  "goal": "You can describe people, places and things with a relative clause introduced by اللي.",
  "can": [
   "Add a relative clause to a definite noun with اللي / الي / إلّي",
   "Refer back inside the clause with a pronoun ending (منو, ماعندهمش)",
   "Say \"those who\" with الي and للي, and recognise formal الذي"
  ],
  "words": [
   [
    "الذي",
    "who, which (formal, written)",
    "particle",
    "illadhi"
   ],
   [
    "السياق",
    "the context",
    "n",
    "is-siyāq"
   ],
   [
    "المنظمة",
    "the organisation",
    "n",
    "il-munaḏ̣ḏ̣ama"
   ],
   [
    "كهف",
    "cave",
    "n",
    "kahf"
   ],
   [
    "القمة",
    "the summit, the top",
    "n",
    "il-qimma"
   ],
   [
    "واطي",
    "low",
    "adj",
    "wāṭi"
   ],
   [
    "القرية",
    "the village",
    "n",
    "il-qarya"
   ],
   [
    "الزوار",
    "the visitors",
    "n",
    "iz-zuwwār"
   ],
   [
    "بلاصة",
    "place",
    "n",
    "blāṣa"
   ],
   [
    "خلّى",
    "he let, he made (something happen)",
    "v",
    "khalla"
   ],
   [
    "يربح",
    "he wins",
    "v",
    "yirbaḥ"
   ],
   [
    "الكلمة",
    "the word",
    "n",
    "il-kilma"
   ],
   [
    "عضو",
    "member",
    "n",
    "ʿuḏw"
   ],
   [
    "فاتت",
    "it (f.) passed; last (of a period)",
    "v",
    "fātit"
   ]
  ],
  "grammar": {
   "title": "Relative clauses with اللي",
   "summary": "One unchanging word, اللي, turns a sentence into a description, as in المنظمة الي تتسمى اليوم الاتحاد الأوروبي (the organisation which is today called the European Union).",
   "body": [
    "After a definite noun (one with ال or a possessive), a describing clause is introduced by **اللي**. It never changes for gender or number: **السياق اللي خلّى التنظيم يتوجدْ** (the context that let the order come into being), **الزوار اللي ماعندهمش برشا وقت** (the visitors who do not have much time). You will see it spelt **الي**, **إلّي** or **إلي** in different texts; it is one word, pronounced illi.",
    "Inside the clause, the noun being described is picked up again by a pronoun ending where English would leave a gap. In **فما كهف صغير قريب من القمة لازم تتعذى منو** (there is a small cave near the top that you have to pass through) the ending **-و** on منو points back to the cave. In **الزوار اللي ماعندهمش برشا وقت** the ending **-هم** inside ماعندهمش points back to the visitors. Notice also that **كهف صغير** is indefinite, and the clause follows it with no اللي at all.",
    "When the noun is the subject of the clause, the verb simply agrees with it and nothing else is added: **المنظمة الي تتسمى اليوم الاتحاد الأوروبي** (the organisation which is today called the European Union), **اللي يراقبوا الطيور** (those who watch birds). The verb inside the clause can be present (تتسمى) or past: **في الثلاثين سنة الي فاتت** (in the last thirty years, literally the thirty years that passed).",
    "اللي can stand without a noun, meaning \"the one(s) who\" or \"what\": **وتتعارض النظرية هاذي مع الي يدّعِيوْ أنّو القمرة مافيهاش نشاط جيولوجي جملة** (this theory contradicts those who claim that the moon has no geological activity at all). With the preposition ل it fuses to **للي**: **أكثر البلايص شيوعًا للي يحبوا السياحة الترفيهية** (the most common places for those who like leisure tourism).",
    "In formal or written register you will also meet the Standard Arabic relative **الذي**: **اللاعب الذي يعمل أقل الضربات، والا التلويحات بالمضرب، باش يكمّل الدورة يربح** (the player who takes the fewest strokes to complete the course wins). Use اللي when you speak; recognise الذي when you read."
   ],
   "ex": [
    [
     "يلزمنا نفهموا السياق اللي خلّى التنظيم يتوجدْ، باش نستوعبوا فرسان المعبد.",
     "yilzimna nifhmu is-siyāq illi khalla it-tanḏ̣īm yitwajjed, bāsh nistawʿbu fursān il-maʿbad — We need to understand the context that let the order come into being, in order to understand the Templars."
    ],
    [
     "عام 1957 ولّات لوكسمبورغ عضو مؤسس في المنظمة الي تتسمى اليوم الاتحاد الأوروبي.",
     "ʿām 1957 wallāt Luxembourg ʿuḏw muʾassis fil-munaḏ̣ḏ̣ama illi titsamma il-yūm il-ittiḥād il-urubbi — In 1957 Luxembourg became a founding member of the organisation which is today called the European Union."
    ],
    [
     "فما كهف صغير قريب من القمة لازم تتعذى منو، هو واطي برشا وضيّق على الأخر.",
     "famma kahf ṣghīr qrīb mil-qimma lāzim titʿadda minnu, huwa wāṭi barsha w-ḏayyeq ʿal-ākhir — There is a small cave near the top that you have to pass through; it is very low and extremely narrow."
    ],
    [
     "وتتعارض النظرية هاذي مع الي يدّعِيوْ أنّو القمرة مافيهاش نشاط جيولوجي جملة.",
     "w-titʿāraḏ in-naḏ̣ariyya hādhi mʿa illi yiddaʿīw annu il-qamra māfīhāsh nashāṭ jiyūlūji jumla — This theory contradicts those who claim that the moon has no geological activity at all."
    ],
    [
     "اللاعب الذي يعمل أقل الضربات، والا التلويحات بالمضرب، باش يكمّل الدورة يربح.",
     "il-lāʿib illadhi yaʿmil aqall iḏ-ḏarabāt, walla it-talwīḥāt bil-miḏrab, bāsh ykammel id-dawra yirbaḥ — The player who takes the fewest strokes, or swings of the club, to complete the course wins."
    ],
    [
     "من المستحسن يعديو الزوار اللي ماعندهمش برشا وقت وقتهم في بلاصة أخرى.",
     "mil-mustaḥsan yʿaddīw iz-zuwwār illi māʿandhumsh barsha waqt waqthum fi blāṣa ukhra — Visitors who do not have much time would do better to spend their time somewhere else."
    ]
   ],
   "drills": [
    [
     "Say in Tunisian Arabic: In 1957 Luxembourg became a founding member of the organisation which is today called the European Union.",
     [
      "عام 1957 ولّات لوكسمبورغ عضو مؤسس في المنظمة الي تتسمى اليوم الاتحاد الأوروبي."
     ]
    ],
    [
     "Say in Tunisian Arabic: There is a small cave near the top that you have to pass through; it is very low and extremely narrow.",
     [
      "فما كهف صغير قريب من القمة لازم تتعذى منو، هو واطي برشا وضيّق على الأخر."
     ]
    ],
    [
     "Say in Tunisian Arabic: Visitors who do not have much time would do better to spend their time somewhere else.",
     [
      "من المستحسن يعديو الزوار اللي ماعندهمش برشا وقت وقتهم في بلاصة أخرى."
     ]
    ],
    [
     "Say in Tunisian Arabic: We need to understand the context that let the order come into being, in order to understand the Templars.",
     [
      "يلزمنا نفهموا السياق اللي خلّى التنظيم يتوجدْ، باش نستوعبوا فرسان المعبد."
     ]
    ],
    [
     "Say in Tunisian Arabic: The word cell comes from the Latin word cella, which means small room.",
     [
      "تجي كلمة الخليّة من الكلمة اللاتينية cella والي معناها بيت صغيرة."
     ]
    ],
    [
     "Say in Tunisian Arabic (formal register): The player who takes the fewest strokes, or swings of the club, to complete the course wins.",
     [
      "اللاعب الذي يعمل أقل الضربات، والا التلويحات بالمضرب، باش يكمّل الدورة يربح."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Planning the visit",
   "lines": [
    [
     "A",
     "فما كهف صغير قريب من القمة لازم تتعذى منو، هو واطي برشا وضيّق على الأخر.",
     "famma kahf ṣghīr qrīb mil-qimma lāzim titʿadda minnu, huwa wāṭi barsha w-ḏayyeq ʿal-ākhir — There is a small cave near the top that you have to pass through; it is very low and extremely narrow."
    ],
    [
     "B",
     "بالحق؟ الزوار اللي ماعندهمش برشا وقت؟",
     "bil-ḥaqq? iz-zuwwār illi māʿandhumsh barsha waqt? — Really? And the visitors who do not have much time?"
    ],
    [
     "A",
     "من المستحسن يعديو الزوار اللي ماعندهمش برشا وقت وقتهم في بلاصة أخرى.",
     "mil-mustaḥsan yʿaddīw iz-zuwwār illi māʿandhumsh barsha waqt waqthum fi blāṣa ukhra — Visitors who do not have much time would do better to spend their time somewhere else."
    ],
    [
     "B",
     "باهي. وفما بلاصة أخرى؟",
     "bāhi. w-famma blāṣa ukhra? — OK. And is there another place?"
    ],
    [
     "A",
     "تنجّم تجمع بين زيارة البلاصة بطريقة مناسبة مع رحلة بالفلوكة للبحيرة.",
     "tnajjem tijmaʿ bīn ziyārat il-blāṣa b-ṭarīqa munāsba mʿa riḥla bil-flūka lil-bḥīra — You can conveniently combine a visit to the site with a boat trip to the lake."
    ],
    [
     "B",
     "باهي، نمشي للبحيرة. يستحق الأمر؟",
     "bāhi, nimshi lil-bḥīra. yistaḥiqq il-amr? — OK, I will go to the lake. Is it worth it?"
    ],
    [
     "A",
     "يستحق الأمر نص ساعة من التحويس في القرية المهمة.",
     "yistaḥiqq il-amr nuṣṣ sāʿa mit-taḥwīs fil-qarya il-muhimma — It is worth half an hour of strolling about the interesting village."
    ]
   ],
   "qs": [
    {
     "q": "Why must you be careful at the cave near the top?",
     "a": [
      "It is very low and narrow",
      "It is low and a tight squeeze"
     ]
    },
    {
     "q": "What does A suggest for visitors with little time?",
     "a": [
      "Spend their time elsewhere",
      "Go somewhere else"
     ]
    },
    {
     "q": "What can the visit be combined with?",
     "a": [
      "A boat trip to the lake",
      "A boat trip"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a formal piece about golf for a magazine. Describe the player who wins as the one who takes the fewest strokes to complete the course.",
    "criteria": [
     "Uses the formal relative الذي, not اللي",
     "Describes the player as the one who takes the fewest strokes",
     "Says he wins"
    ],
    "model": [
     "اللاعب الذي يعمل أقل الضربات، والا التلويحات بالمضرب، باش يكمّل الدورة يربح.",
     "The player who takes the fewest strokes, or swings of the club, to complete the course wins."
    ],
    "evidence": [
     "اللاعب الذي يعمل أقل الضربات، والا التلويحات بالمضرب، باش يكمّل الدورة يربح.",
     "The player who takes the fewest strokes, or swings of the club, to complete the course wins."
    ]
   },
   {
    "prompt": "You are speaking to a tour group and want to say that visitors who do not have much time would do better to spend their time elsewhere.",
    "criteria": [
     "Uses spoken اللي, not الذي",
     "Refers to the visitors with a pronoun ending inside the clause",
     "Says they would do better to spend their time elsewhere"
    ],
    "model": [
     "من المستحسن يعديو الزوار اللي ماعندهمش برشا وقت وقتهم في بلاصة أخرى.",
     "Visitors who do not have much time would do better to spend their time somewhere else."
    ],
    "evidence": [
     "من المستحسن يعديو الزوار اللي ماعندهمش برشا وقت وقتهم في بلاصة أخرى.",
     "Visitors who do not have much time would do better to spend their time somewhere else."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "باش ... بسبب: what for and why",
  "goal": "You can say what something is for and why it happens, with باش, بسبب, لأن, لذا and هذاك علاش.",
  "can": [
   "Express purpose with باش + present verb",
   "Give a cause with بسبب + noun, من + noun, and لأن + clause",
   "Draw a consequence with لذا and هذاك علاش"
  ],
  "words": [
   [
    "بسبب",
    "because of",
    "prep",
    "bsabab"
   ],
   [
    "لأن",
    "because (formal)",
    "conj",
    "liʾann"
   ],
   [
    "لذا",
    "therefore, so",
    "conj",
    "lidha"
   ],
   [
    "هذاك علاش",
    "that is why",
    "phrase",
    "hādhāka ʿlāsh"
   ],
   [
    "مزال",
    "still",
    "adv",
    "mazāl"
   ],
   [
    "متاح",
    "available, possible",
    "adj",
    "mutāḥ"
   ],
   [
    "يوجهوهم",
    "they point them, they direct them",
    "v",
    "ywajjhūhum"
   ],
   [
    "السماء",
    "the sky",
    "n",
    "is-smā"
   ],
   [
    "الضوء",
    "the light",
    "n",
    "iḏ-ḏaw"
   ],
   [
    "تعوم",
    "it (f.) floats, swims",
    "v",
    "tʿūm"
   ],
   [
    "ساهل",
    "easy",
    "adj",
    "sāhil"
   ],
   [
    "بالضبط",
    "exactly",
    "adv",
    "biḏ-ḏabṭ"
   ],
   [
    "منطقي",
    "logical, sensible",
    "adj",
    "manṭiqi"
   ],
   [
    "متصلة",
    "connected (f.)",
    "adj",
    "muttaṣla"
   ]
  ],
  "grammar": {
   "title": "Purpose and reason: باش, بسبب, هذاك علاش",
   "summary": "باش before a verb says what something is for, as in ركبوا زوز أشعة متاع ضو باش يوجهوهم للسماء (they set up two beams of light to point them at the sky).",
   "body": [
    "You already know **باش** as the future marker. In front of a present-tense verb after a complete clause it means \"in order to\": **ركبوا زوز أشعة متاع ضو باش يوجهوهم للسماء في الليل** (they rigged up two beams of light so as to point them at the sky at night), **تحطت هالمتطلبات باش توفر تدفق هجرة مُنظم بين البلدين** (these requirements were put in place in order to provide an organised flow of migration). The purpose clause can also come first: **باش يرجعوا لمستوى الطاقة السابق، يلزم يتخلصوا من الطاقة الزايدة** (to return to their previous energy level, they must get rid of the extra energy).",
    "A cause expressed by a noun takes **بسبب** (because of): **الحوت قاعد يموت بشكل كبير بسبب التركيز العالي للسموم في الماء** (fish are dying in large numbers because of the high concentration of toxins in the water). The بسبب phrase can open the sentence: **بسبب نجاح الألمان في تصنيع الغواصات، ماكانوش محل ثقة** (because of the Germans' success with submarines, they were not trusted). A bare **من** can carry the same meaning: **الإبرة الفولاذيّة تعوم فوق الماء من التوتّر السطحي** (the steel needle floats on the water because of surface tension).",
    "A cause expressed by a whole clause takes **لأن** (because), often with a pronoun ending attached: **لأنك ما تحسش الأرض تتحرك** (because you do not feel the Earth moving); **دراسة حركة السير صعبة لأن ما يمكنش تتوقع سلوك السائق** (studying traffic is difficult because driver behaviour cannot be predicted). In relaxed speech the same job is done by **على خاطر**: **النطق في اللغة الإيطالية ساهل شوية على خاطر أغلبية الكلمات تتنطق كيما تتكتب بالضبط**.",
    "To present a consequence rather than a cause, start the second part with **لذا** (therefore): **لذا، فمن المرجح أنو تمت إضافة الرمز ببساطة كتسمية** (so it is likely that the symbol was simply added as a label). The colloquial equivalent is **هذاك علاش** (literally \"that is why\"): **بحيرة أونجا متصلة زادا بفولجا، هذاك علاش الوصول من بحر قزوين عبر روسيا مزال متاح** (Lake Onega is also connected to the Volga, which is why access from the Caspian Sea through Russia is still possible)."
   ],
   "ex": [
    [
     "تحطت هالمتطلبات باش توفر تدفق هجرة مُنظم بين البلدين.",
     "tḥaṭṭit hal-mutaṭallabāt bāsh twaffer tadaffuq hijra munaḏ̣ḏ̣am bīn il-bildīn — These requirements were put in place in order to provide an organised flow of migration between the two countries."
    ],
    [
     "ركبوا زوز أشعة متاع ضو باش يوجهوهم للسماء في الليل.",
     "rakkbu zūz ashiʿʿa mtāʿ ḏaw bāsh ywajjhūhum lis-smā fil-līl — They rigged up two beams of light so as to point them at the sky at night."
    ],
    [
     "الحوت قاعد يموت بشكل كبير بسبب التركيز العالي للسموم في الماء.",
     "il-ḥūt qāʿid ymūt b-shakl kbīr bsabab it-tarkīz il-ʿāli lis-sumūm fil-mā — Fish are dying in large numbers because of the high concentration of toxins in the water."
    ],
    [
     "الإبرة الفولاذيّة تعوم فوق الماء من التوتّر السطحي.",
     "il-ibra il-fūlādhiyya tʿūm fūq il-mā min it-tawattur is-saṭḥi — The steel needle floats on top of the water because of surface tension."
    ],
    [
     "كما أن بحيرة أونجا متصلة زادا بفولجا، هذاك علاش الوصول من بحر قزوين عبر روسيا مزال متاح.",
     "kama anna bḥīrat Onega muttaṣla zāda b-Volga, hādhāka ʿlāsh il-wuṣūl min bḥar Qazwīn ʿabr Rūsya mazāl mutāḥ — Lake Onega is also connected to the Volga, which is why access from the Caspian Sea through Russia is still possible."
    ],
    [
     "للأسف، دراسة حركة السير صعبة لأن ما يمكنش تتوقع سلوك السائق مائة في المئة.",
     "lil-asaf, dirāsat ḥarakat is-sīr ṣʿība liʾann ma yimkinsh titwaqqaʿ sulūk is-sāyiq mya fil-mya — Unfortunately, studying traffic flow is difficult because driver behaviour cannot be predicted one hundred percent."
    ]
   ],
   "drills": [
    [
     "Say in Tunisian Arabic: They rigged up two beams of light so as to point them at the sky at night.",
     [
      "ركبوا زوز أشعة متاع ضو باش يوجهوهم للسماء في الليل."
     ]
    ],
    [
     "Say in Tunisian Arabic: Fish are dying in large numbers because of the high concentration of toxins in the water.",
     [
      "الحوت قاعد يموت بشكل كبير بسبب التركيز العالي للسموم في الماء."
     ]
    ],
    [
     "Say in Tunisian Arabic: The steel needle floats on top of the water because of surface tension.",
     [
      "الإبرة الفولاذيّة تعوم فوق الماء من التوتّر السطحي."
     ]
    ],
    [
     "Say in Tunisian Arabic: This seems sensible, because you do not feel the Earth moving, do you?",
     [
      "الشيء هذا يبان منطقي، لأنك ما تحسش الأرض تتحرك، هكا ولا؟"
     ]
    ],
    [
     "Say in Tunisian Arabic: Lake Onega is also connected to the Volga, which is why access from the Caspian Sea through Russia is still possible.",
     [
      "كما أن بحيرة أونجا متصلة زادا بفولجا، هذاك علاش الوصول من بحر قزوين عبر روسيا مزال متاح."
     ]
    ],
    [
     "Say in Tunisian Arabic: So, it is likely that the symbol was simply added as a label.",
     [
      "لذا، فمن المرجح أنو تمت إضافة الرمز ببساطة كتسمية."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Why is that?",
   "lines": [
    [
     "A",
     "علاش الحوت قاعد يموت؟",
     "ʿlāsh il-ḥūt qāʿid ymūt? — Why are the fish dying?"
    ],
    [
     "B",
     "الحوت قاعد يموت بشكل كبير بسبب التركيز العالي للسموم في الماء.",
     "il-ḥūt qāʿid ymūt b-shakl kbīr bsabab it-tarkīz il-ʿāli lis-sumūm fil-mā — Fish are dying in large numbers because of the high concentration of toxins in the water."
    ],
    [
     "A",
     "وعلاش الإبرة تعوم فوق الماء؟",
     "w-ʿlāsh il-ibra tʿūm fūq il-mā? — And why does the needle float on the water?"
    ],
    [
     "B",
     "الإبرة الفولاذيّة تعوم فوق الماء من التوتّر السطحي.",
     "il-ibra il-fūlādhiyya tʿūm fūq il-mā min it-tawattur is-saṭḥi — The steel needle floats on the water because of surface tension."
    ],
    [
     "A",
     "وعلاش ركبوا زوز أشعة متاع ضو؟",
     "w-ʿlāsh rakkbu zūz ashiʿʿa mtāʿ ḏaw? — And why did they set up two beams of light?"
    ],
    [
     "B",
     "باش يوجهوهم للسماء في الليل.",
     "bāsh ywajjhūhum lis-smā fil-līl — To point them at the sky at night."
    ],
    [
     "A",
     "الشيء هذا يبان منطقي.",
     "ish-shayʾ hādha ybān manṭiqi — That seems sensible."
    ]
   ],
   "qs": [
    {
     "q": "Why are the fish dying?",
     "a": [
      "Because of the high concentration of toxins in the water",
      "Toxins in the water"
     ]
    },
    {
     "q": "Why does the steel needle float?",
     "a": [
      "Because of surface tension",
      "Surface tension"
     ]
    },
    {
     "q": "What were the two beams of light set up for?",
     "a": [
      "To point them at the sky at night",
      "To point at the sky"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "مازال، منذ، إلى الآن: still, since and so far",
  "goal": "You can talk about situations that continue, how long they have lasted, and results so far.",
  "can": [
   "Say that something is still the case with مازال / مازالت / مازالو",
   "Say since when or for how long with منذ, ماللي and من الوقت هذاك",
   "Report results so far with إلى الآن and حتى لتوّا"
  ],
  "words": [
   [
    "مازال",
    "still, not yet finished",
    "particle",
    "mazāl"
   ],
   [
    "منذ",
    "since, for (a period)",
    "prep",
    "mundhu"
   ],
   [
    "إلى الآن",
    "so far, until now",
    "adv",
    "ila l-ān"
   ],
   [
    "حتى لتوّا",
    "until now, even now",
    "adv",
    "ḥatta l-tawwa"
   ],
   [
    "إلى يومنا هذا",
    "to this day",
    "adv",
    "ila yawmna hādha"
   ],
   [
    "ماللي",
    "since (the time that)",
    "conj",
    "mallī"
   ],
   [
    "من الوقت هذاك",
    "since then",
    "adv",
    "min il-waqt hādhāk"
   ],
   [
    "الفترة",
    "the period",
    "n",
    "il-fitra"
   ],
   [
    "عانات",
    "it (f.) suffered",
    "v",
    "ʿānāt"
   ],
   [
    "تنقذوا",
    "they were rescued",
    "v",
    "tnaqdhu"
   ],
   [
    "على الأقل",
    "at least",
    "adv",
    "ʿala l-aqall"
   ],
   [
    "زار",
    "he visited",
    "v",
    "zār"
   ],
   [
    "يقعد",
    "he stays, he remains",
    "v",
    "yuqʿud"
   ],
   [
    "قايمة",
    "standing (f.)",
    "adj",
    "qāyma"
   ]
  ],
  "grammar": {
   "title": "Still, since and so far: مازال, منذ, إلى الآن",
   "summary": "مازال in front of a noun or verb means a state has not ended, as in مازال الطقس الخايب يعطل جهود الإنقاذ (the bad weather is still hampering rescue efforts).",
   "body": [
    "**مازال** (still) marks a state that began earlier and has not stopped. It is a verb-like word and agrees with its subject: **مازال الطقس الخايب يعطل جهود الإنقاذ** (the bad weather is still hampering rescue efforts) has masculine مازال; **العجائب السبعة الي مازالت قايمة إلى يومنا هذا** (the seven wonders that are still standing to this day) has feminine **مازالت**; **السلطات مازالو ماعرفوش اسمه** (the authorities still do not know his name) has plural **مازالو**. The short spelling **مزال** is the same word: **مزال متاح** (still available).",
    "To say how long something has gone on, use **منذ** with a length of time or a starting point: **كانو البشر يصنعو العدسات ويستخدموها للتكبير منذ آلاف وآلاف السنين** (humans have been making and using lenses for thousands and thousands of years). Notice the verb pattern: **كانو** plus a present-tense verb (**يصنعو**, **يستخدموها**) describes an activity that kept going over that whole period.",
    "A starting point can also be a whole event. **ماللي** (since the time that) introduces a clause: **ماللي حوّل للعاصمة الكتالونية، فيدال كوّر 49 ماتش في الايكيب** (since moving to the Catalan capital, Vidal has played 49 matches for the club). To point back to a time already mentioned, say **من الوقت هذاك** (since then): **ومن الوقت هذاك، تضاعف نمو حجم الاقتصاد الصيني 90 مرة** (since then, the size of the Chinese economy has grown ninety times over).",
    "Results reached so far are summed up with **إلى الآن** (up to now): **برشة رهائن تنقذوا وتأكد مقتل ستة على الأقل إلى الآن** (several hostages have been rescued and at least six have been confirmed dead so far). Spoken Tounsi prefers **حتى لتوّا**: **السلطات مازالو ماعرفوش اسمه حتى لتوّا** (the authorities still do not know his name even now). For a very long span, **إلى يومنا هذا** (to this day) closes the thought.",
    "A past event whose result matters now is often just a plain past tense: **المريض زار نيجيريا وتسجلت بعض حالات الإصابة بفيروس إيبولا** (the patient had been to Nigeria, where some Ebola cases had occurred); **مولدوفا جمهورية متعددة الأعراق عانات من صراع عرقي** (Moldova is a multi-ethnic republic that has suffered ethnic conflict). The verb **يقعد** (to stay, remain) expresses an unchanged position: **كيسلوسكي يقعد ديما بطل بطولة السائقين بعد السباق** (Keselowski remains the drivers' championship leader after the race)."
   ],
   "ex": [
    [
     "بخلاف الجليد المدمر، مازال الطقس الخايب يعطل جهود الإنقاذ.",
     "bkhilāf ij-jalīd il-mudammir, mazāl iṭ-ṭaqs il-khāyib yʿaṭṭel juhūd il-inqādh — Apart from the crushing ice, the bad weather is still hampering rescue efforts."
    ],
    [
     "الهرم الأكبر في محافظة \"الجيزة\" هو الوحيد من العجائب السبعة الي مازالت قايمة إلى يومنا هذا.",
     "il-haram il-akbar fi muḥāfaḏ̣at il-Jīza huwa il-waḥīd mil-ʿajāyib is-sabʿa illi mazālit qāyma ila yawmna hādha — The Great Pyramid at Giza is the only one of the seven wonders that is still standing to this day."
    ],
    [
     "كانو البشر يصنعو العدسات ويستخدموها للتكبير منذ آلاف وآلاف السنين.",
     "kānu il-bashar yiṣnaʿu il-ʿadasāt w-yistakhdmūha lit-takbīr mundhu ālāf w-ālāf is-snīn — Humans have been making and using lenses for magnification for thousands and thousands of years."
    ],
    [
     "ومن الوقت هذاك، تضاعف نمو حجم الاقتصاد الصيني 90 مرة.",
     "w-min il-waqt hādhāk, tḏāʿaf numū ḥajm il-iqtiṣād iṣ-ṣīni 90 marra — And since then, the size of the Chinese economy has grown ninety times over."
    ],
    [
     "برشة رهائن تنقذوا وتأكد مقتل ستة على الأقل إلى الآن.",
     "barsha rahāyin tnaqdhu w-taʾakkad maqtal sitta ʿala l-aqall ila l-ān — Several hostages have been rescued and at least six have been confirmed dead so far."
    ],
    [
     "ماللي حوّل للعاصمة الكتالونية، فيدال كوّر 49 ماتش في الايكيب.",
     "mallī ḥawwil lil-ʿāṣma il-katalūniyya, Vidal kawwar 49 match fil-ikīp — Since moving to the Catalan capital, Vidal has played 49 matches for the club."
    ]
   ],
   "drills": [
    [
     "Say in Tunisian Arabic: Apart from the crushing ice, the bad weather is still hampering rescue efforts.",
     [
      "بخلاف الجليد المدمر، مازال الطقس الخايب يعطل جهود الإنقاذ."
     ]
    ],
    [
     "Say in Tunisian Arabic: Several hostages have been rescued and at least six have been confirmed dead so far.",
     [
      "برشة رهائن تنقذوا وتأكد مقتل ستة على الأقل إلى الآن."
     ]
    ],
    [
     "Say in Tunisian Arabic: Humans have been making and using lenses for magnification for thousands and thousands of years.",
     [
      "كانو البشر يصنعو العدسات ويستخدموها للتكبير منذ آلاف وآلاف السنين."
     ]
    ],
    [
     "Say in Tunisian Arabic: And since then, the size of the Chinese economy has grown ninety times over.",
     [
      "ومن الوقت هذاك، تضاعف نمو حجم الاقتصاد الصيني 90 مرة."
     ]
    ],
    [
     "Say in Tunisian Arabic: Since moving to the Catalan capital, Vidal has played 49 matches for the club.",
     [
      "ماللي حوّل للعاصمة الكتالونية، فيدال كوّر 49 ماتش في الايكيب."
     ]
    ],
    [
     "Say in Tunisian Arabic: Moldova is a multi-ethnic republic that has suffered ethnic conflict.",
     [
      "مولدوفا جمهورية متعددة الأعراق عانات من صراع عرقي."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Any news from the rescue?",
   "lines": [
    [
     "A",
     "بخلاف الجليد المدمر، مازال الطقس الخايب يعطل جهود الإنقاذ.",
     "bkhilāf ij-jalīd il-mudammir, mazāl iṭ-ṭaqs il-khāyib yʿaṭṭel juhūd il-inqādh — Apart from the crushing ice, the bad weather is still hampering rescue efforts."
    ],
    [
     "B",
     "وبعد؟",
     "w-baʿd? — And then?"
    ],
    [
     "A",
     "برشة رهائن تنقذوا وتأكد مقتل ستة على الأقل إلى الآن.",
     "barsha rahāyin tnaqdhu w-taʾakkad maqtal sitta ʿala l-aqall ila l-ān — Several hostages have been rescued and at least six have been confirmed dead so far."
    ],
    [
     "B",
     "والسلطات؟",
     "wis-sulṭāt? — And the authorities?"
    ],
    [
     "A",
     "السلطات مازالو ماعرفوش اسمه حتى لتوّا ، بالرغم إلّي هوما يعرفو إلّي هو من فاصيلة الإيغور.",
     "is-sulṭāt mazālu māʿarfūsh ismu ḥatta l-tawwa, bir-raghm illi hūma yaʿrfu illi huwa min fāṣīlat il-Uyghur — The authorities still do not know his name even now, although they do know he is from the Uighur ethnic group."
    ],
    [
     "B",
     "المريض الي زار نيجيريا؟",
     "il-mrīḏ illi zār Nijīrya? — And the patient who visited Nigeria?"
    ],
    [
     "A",
     "المريض زار نيجيريا وتسجلت بعض حالات الإصابة بفيروس إيبولا.",
     "il-mrīḏ zār Nijīrya w-tsajlit baʿḏ ḥālāt il-iṣāba b-fīrūs Ebola — The patient had been to Nigeria, where some cases of Ebola had been recorded."
    ],
    [
     "B",
     "هاميلتون أكد أن مستشفى جامعة هوارد استقبل المريض في حالة مستقرة.",
     "Hamilton akkad anna mustashfa jāmiʿat Howard istaqbal il-mrīḏ fi ḥāla mustaqirra — Hamilton confirmed that Howard University Hospital admitted the patient in a stable condition."
    ]
   ],
   "qs": [
    {
     "q": "How many people have been confirmed dead so far?",
     "a": [
      "At least six",
      "Six at least"
     ]
    },
    {
     "q": "Do the authorities know the man's name yet?",
     "a": [
      "No, not yet",
      "No, they still do not know it"
     ]
    },
    {
     "q": "In what condition was the patient admitted?",
     "a": [
      "Stable",
      "In a stable condition"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "اتعملت، يتسمى: the passive and impersonal voice",
  "goal": "You can describe what is done, made or required without naming who does it.",
  "can": [
   "Form passives with the ات-/ت- prefix (اتعملت, اتعرفت, تحطت, تركبّت) and present يت- (يتشرب, تتسمى)",
   "Use an impersonal \"they\" (عطاوْ, حطو, يستخدموا) where English uses a passive",
   "Express what can or must be done with يمكن + verbal noun and يتطلب من"
  ],
  "words": [
   [
    "اتعملت",
    "they (f.) were made, built",
    "v",
    "itʿamlit"
   ],
   [
    "اتعرفت",
    "it (f.) was identified",
    "v",
    "itʿarfit"
   ],
   [
    "تحطت",
    "they were put in place",
    "v",
    "tḥaṭṭit"
   ],
   [
    "تركبّت",
    "they were installed",
    "v",
    "trakkbit"
   ],
   [
    "تتسمى",
    "it (f.) is called",
    "v",
    "titsamma"
   ],
   [
    "يتشرب",
    "it is drinkable, can be drunk",
    "v",
    "yitshrab"
   ],
   [
    "تطيب",
    "it (f.) is cooked",
    "v",
    "tṭīb"
   ],
   [
    "بواسطة",
    "by means of, by (agent)",
    "prep",
    "bi-wāsṭat"
   ],
   [
    "يتطلب",
    "it is required",
    "v",
    "yitṭallab"
   ],
   [
    "المحصل",
    "the conductor (on a train)",
    "n",
    "il-muḥaṣṣil"
   ],
   [
    "جوازات السفر",
    "passports",
    "n",
    "jawāzāt is-safar"
   ],
   [
    "سبب الوفاة",
    "the cause of death",
    "n",
    "sabab il-wafāt"
   ],
   [
    "الركبة",
    "the knee",
    "n",
    "ir-rukba"
   ],
   [
    "الجمهور",
    "the public, the audience",
    "n",
    "ij-jumhūr"
   ]
  ],
  "grammar": {
   "title": "Passive and impersonal: ات-/ت- verbs, يتسمى, يمكن + verbal noun",
   "summary": "A prefix ات- or ت- turns a verb passive, as in اتعملت كيّاسات الكرارط في إنجلترا (wagonways were built in England).",
   "body": [
    "The commonest passive adds **ات-** (or just **ت-**) to the front of the verb and drops the doer. Past tense: **اتعملت كيّاسات الكرارط في إنجلترا في القرن سطاش** (wagonways were built in England in the sixteenth century), **اتعرفت الهوية متاع البيلوت** (the pilot's identity was established), **تحطت هالمتطلبات** (these requirements were put in place), **تركبّت برشة تلافز كبار في بلايص مختلفة في روما** (many large screens were installed in various places in Rome). The verb agrees with the new subject, which is why these all end in feminine **-ت**.",
    "In the present the same prefix gives **يت-/تت-**: **ماء الصنبور المحلّي يتشرب** (the local tap water is drinkable), **الدم يبعد على القلب في عروق تتسمى الشرايين** (blood leaves the heart in vessels called arteries), **تطيب \"وجبة هانجي\" في حفرة سخونة في القاعة** (a hangi meal is cooked in a hot pit in the ground). **تتسمى** (is called) is the everyday way to name things: **أصغر عروق تتسمى الشعيرات الدموية** (the smallest vessels are called capillaries).",
    "Very often Tounsi simply uses a third-person plural verb with no subject, where English would use a passive: **عطاوْ للمسافرين الماء وقت الانتظار** (passengers were given water while they waited, literally \"they gave\"); **حطو أبو الهول كخلفيّة وراوي لقصّة طويلة** (the Sphinx is set as backdrop and narrator); **يستخدموا البي سي اليوم باش يعالجوا ملفات التصاور والفيديو** (computers are used today to edit photo and video files); **وقالو إلّي سبب الوفاة سرطان** (the cause of death was announced as cancer).",
    "What can be done to something is said with **يمكن** plus a verbal noun carrying a pronoun for the thing: **ويمكن سحبو في خيط رقيق** (it can be drawn into a thin wire), **يمكن طرقو ولا لفو على شكل أوراق** (it can be hammered or rolled into sheets). What must be done is said with **يتطلب من** (it is required of): **يتطلب من الرجال لبسان سراول تغطي الركبة** (men are required to wear trousers covering the knee). Negate يمكن with the usual **ما ... ش**: **ما يمكنش تتوقع سلوك السائق**.",
    "If you do want to name the doer of a passive, use **بواسطة** (by means of): **يمكن يتجمعو جوازات السفر بواسطة المحصل حتى مينقطعش نومك** (passports may be collected by the conductor so that your sleep is not interrupted). Here **يتجمعو** is the present passive of the plural subject جوازات."
   ],
   "ex": [
    [
     "اتعملت كيّاسات الكرارط في إنجلترا في القرن سطاش.",
     "itʿamlit kayyāsāt il-krāriṭ fi Ingiltra fil-qarn sṭāsh — Wagonways were built in England in the sixteenth century."
    ],
    [
     "اتعرفت الهوية متاع البيلوت وهو \"ديلوكريت باتافي\" قائد السرب متاع الطائرات.",
     "itʿarfit il-huwiyya mtāʿ il-pīlōt w-huwa Dilokrit Pattavee qāʾid is-sirb mtāʿ iṭ-ṭāyrāt — The pilot was identified as Squadron Leader Dilokrit Pattavee."
    ],
    [
     "الدم يبعد على القلب في عروق تتسمى الشرايين ويرجع للقلب في عروق تتسمى أوردة. أصغر عروق تتسمى الشعيرات الدموية .",
     "id-damm yibʿid ʿal-qalb fi ʿrūq titsamma ish-sharāyīn w-yirjaʿ lil-qalb fi ʿrūq titsamma awrida. aṣghar ʿrūq titsamma ish-shuʿayrāt id-damawiyya — Blood goes away from the heart in vessels called arteries and comes back to the heart in vessels called veins. The smallest vessels are called capillaries."
    ],
    [
     "عطاوْ للمسافرين الماء وقت الانتظار في درجة سخانة توصل ل90 درجة فهرنهايت.",
     "ʿṭāw lil-musāfrīn il-mā waqt il-intiḏ̣ār fi darajat skhāna tūṣel l-90 daraja Fahrenheit — Passengers were given water as they waited in heat reaching 90 degrees Fahrenheit."
    ],
    [
     "ويمكن سحبو في خيط رقيق يتلفّ ويتجدل. يمكن طرقو ولا لفو على شكل أوراق.",
     "w-yimkin saḥbu fi khīṭ rqīq yitlaff w-yitjaddal. yimkin ṭarqu walla laffu ʿala shakl awrāq — It can be pulled into a thin wire, which can be twisted and plaited. It can be hammered or rolled into sheets."
    ],
    [
     "في قطارات النوم الليلية، يمكن يتجمعو جوازات السفر بواسطة المحصل حتى مينقطعش نومك.",
     "fi qiṭārāt in-nawm il-layliyya, yimkin yitjamʿu jawāzāt is-safar bi-wāsṭat il-muḥaṣṣil ḥatta mā-yinqṭaʿsh nawmik — On night sleeper trains, passports may be collected by the conductor so that your sleep is not interrupted."
    ]
   ],
   "drills": [
    [
     "Say in Tunisian Arabic: Wagonways were built in England in the sixteenth century.",
     [
      "اتعملت كيّاسات الكرارط في إنجلترا في القرن سطاش."
     ]
    ],
    [
     "Say in Tunisian Arabic: Passengers were given water as they waited in heat reaching 90 degrees Fahrenheit.",
     [
      "عطاوْ للمسافرين الماء وقت الانتظار في درجة سخانة توصل ل90 درجة فهرنهايت.",
      "عطاو للمسافرين الماء وقت الانتظار في درجة سخانة توصل ل90 درجة فهرنهايت."
     ]
    ],
    [
     "Say in Tunisian Arabic: It can be hammered or rolled into sheets.",
     [
      "يمكن طرقو ولا لفو على شكل أوراق."
     ]
    ],
    [
     "Say in Tunisian Arabic: On night sleeper trains, passports may be collected by the conductor so that your sleep is not interrupted.",
     [
      "في قطارات النوم الليلية، يمكن يتجمعو جوازات السفر بواسطة المحصل حتى مينقطعش نومك."
     ]
    ],
    [
     "Say in Tunisian Arabic: Along the same lines, men are required to wear trousers covering the knee.",
     [
      "وبخلاف هذا، يتطلب من الرجال لبسان سراول تغطي الركبة"
     ]
    ],
    [
     "Say in Tunisian Arabic: A hangi meal is cooked in a hot pit in the ground.",
     [
      "تطيب \"وجبة هانجي\" في حفرة سخونة في القاعة.",
      "تطيب وجبة هانجي في حفرة سخونة في القاعة."
     ]
    ]
   ],
   "mistake": [
    "لأن ما يمكن تتوقع سلوك السائق",
    "لأن ما يمكنش تتوقع سلوك السائق",
    "When يمكن is negated it takes the full ما ... ش frame like any verb; the text reads ما يمكنش تتوقع سلوك السائق (driver behaviour cannot be predicted)."
   ]
  },
  "dialogue": {
   "title": "What is required of visitors",
   "lines": [
    [
     "A",
     "في قطارات النوم الليلية، يمكن يتجمعو جوازات السفر بواسطة المحصل حتى مينقطعش نومك.",
     "fi qiṭārāt in-nawm il-layliyya, yimkin yitjamʿu jawāzāt is-safar bi-wāsṭat il-muḥaṣṣil ḥatta mā-yinqṭaʿsh nawmik — On night sleeper trains, passports may be collected by the conductor so that your sleep is not interrupted."
    ],
    [
     "B",
     "باهي. والماء؟",
     "bāhi. wil-mā? — OK. And the water?"
    ],
    [
     "A",
     "ماء الصنبور المحلّي يتشرب، ولكن من الساهل تلقى دبابز ماء كانك متخوّف.",
     "mā iṣ-ṣunbūr il-maḥalli yitshrab, w-lākin mis-sāhil tilqa dbābiz mā kānik mtkhawwif — The local tap water is drinkable, but bottled water is easy to find if you are worried."
    ],
    [
     "B",
     "كي تزور الديار؟",
     "ki tzūr id-diyār? — And when you visit the monasteries?"
    ],
    [
     "A",
     "كي تزور الديار، يتطلب من النساء لبسان الجيبات اللي تغطي الركبة وويغطيو أكتافهم زادا.",
     "ki tzūr id-diyār, yitṭallab min in-nsā libsān ij-jībāt illi tghaṭṭi ir-rukba w-yghaṭṭīw aktāfhum zāda — When visiting the monasteries, women are required to wear skirts that cover the knee and to cover their shoulders too."
    ],
    [
     "B",
     "أما الرجال؟",
     "amma ir-rjāl? — And the men?"
    ],
    [
     "A",
     "وبخلاف هذا، يتطلب من الرجال لبسان سراول تغطي الركبة",
     "w-bkhilāf hādha, yitṭallab min ir-rjāl libsān srāwil tghaṭṭi ir-rukba — Along the same lines, men are required to wear trousers covering the knee."
    ],
    [
     "B",
     "باهي، مريقل.",
     "bāhi, mrīgil — Fine, all good."
    ]
   ],
   "qs": [
    {
     "q": "Who may collect the passports on night trains?",
     "a": [
      "The conductor",
      "The train conductor"
     ]
    },
    {
     "q": "Is the local tap water safe to drink?",
     "a": [
      "Yes",
      "Yes, but bottled water is easy to find"
     ]
    },
    {
     "q": "What must men wear when visiting the monasteries?",
     "a": [
      "Trousers covering the knee",
      "Trousers that cover the knees"
     ]
    }
   ]
  },
  "text": {
   "title": "Metals, matter and lenses",
   "kind": "Article",
   "paras": [
    [
     "ويمكن سحبو في خيط رقيق يتلفّ ويتجدل. يمكن طرقو ولا لفو على شكل أوراق.",
     "w-yimkin saḥbu fi khīṭ rqīq yitlaff w-yitjaddal. yimkin ṭarqu walla laffu ʿala shakl awrāq — It can be pulled into a thin wire, which can be twisted and plaited. It can be hammered or rolled into sheets."
    ],
    [
     "تنجم العناصر والمركبات تنتقل من حالة إلى أخرى مغير ما تتغير. يُمكن اعتبار الذرة واحدة من وحدات البناء الأساسية لكل المواد.",
     "tnajjem il-ʿanāṣir wil-murakkabāt tintqil min ḥāla ila ukhra mghīr ma titghayyar. yumkin iʿtibār idh-dharra waḥda min waḥadāt il-binā il-asāsiyya l-kull il-mawādd — Elements and compounds can move from one state to another without changing. The atom can be considered one of the fundamental building blocks of all matter."
    ],
    [
     "لكن أول تلسكوبات حقيقية نصُنعت في أوروبا في أواخر القرن الـ16. كانو البشر يصنعو العدسات ويستخدموها للتكبير منذ آلاف وآلاف السنين.",
     "lākin awwil tiliskūbāt ḥaqīqiyya nṣunʿit fi Urubba fi awākhir il-qarn 16. kānu il-bashar yiṣnaʿu il-ʿadasāt w-yistakhdmūha lit-takbīr mundhu ālāf w-ālāf is-snīn — However, the first true telescopes were made in Europe in the late sixteenth century. Humans have been making and using lenses for magnification for thousands and thousands of years."
    ]
   ],
   "qs": [
    {
     "q": "Name two things that can be done to the metal to shape it.",
     "a": [
      "It can be hammered or rolled into sheets",
      "Pulled into wire, hammered or rolled"
     ]
    },
    {
     "q": "What can the atom be considered?",
     "a": [
      "One of the fundamental building blocks of all matter",
      "A basic building block of matter"
     ]
    },
    {
     "q": "Where and when were the first true telescopes made?",
     "a": [
      "In Europe, in the late sixteenth century",
      "Europe, late 16th century"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "بالرغم ... أما: although and however",
  "goal": "You can concede a point and set it against another with بالرغم, مع هذا, لكن and في الوقت اللي.",
  "can": [
   "Concede with بالرغم (من أن / إلّي) and على الرغم من أن, and pick the main clause up with أما or إلا أنو",
   "Open a contrasting sentence with وبالرغم من هذا, مع هذا or لكن",
   "Contrast two facts with في الوقت اللي and على عكس"
  ],
  "words": [
   [
    "بالرغم",
    "although, despite",
    "conj",
    "bir-raghm"
   ],
   [
    "على الرغم من",
    "despite, in spite of",
    "prep",
    "ʿala r-raghm min"
   ],
   [
    "مع هذا",
    "even so, still",
    "adv",
    "mʿa hādha"
   ],
   [
    "إلا أن",
    "yet, except that",
    "conj",
    "illa anna"
   ],
   [
    "لكن",
    "but, however",
    "conj",
    "lākin"
   ],
   [
    "في الوقت اللي",
    "whereas, while",
    "conj",
    "fil-waqt illi"
   ],
   [
    "على عكس",
    "unlike",
    "prep",
    "ʿala ʿaks"
   ],
   [
    "شايعة",
    "widespread, common (f.)",
    "adj",
    "shāyʿa"
   ],
   [
    "صعب",
    "difficult",
    "adj",
    "ṣʿīb"
   ],
   [
    "منفصلة",
    "separate (f.)",
    "adj",
    "munfaṣla"
   ],
   [
    "عدواني",
    "aggressive",
    "adj",
    "ʿudwāni"
   ],
   [
    "يدافع",
    "he defends",
    "v",
    "ydāfaʿ"
   ],
   [
    "روحو",
    "himself",
    "n",
    "rūḥu"
   ],
   [
    "عادل",
    "fair, just",
    "adj",
    "ʿādil"
   ]
  ],
  "grammar": {
   "title": "Concession and contrast: بالرغم, مع هذا, لكن, في الوقت اللي",
   "summary": "بالرغم opens a concession that the main clause then overrides, as in بالرغم وينفري كانت متأثرة في توديعها، أما قالت لجمهورها إلّي هي بش ترجع (although Winfrey was tearful at her farewell, she told her fans she would be back).",
   "body": [
    "The basic concession word is **بالرغم** (although, despite). In speech it can sit directly in front of a clause: **بالرغم وينفري كانت متأثرة في توديعها، أما قالت لجمهورها إلّي هي بش ترجع** (although Winfrey was tearful at her farewell, she told her fans she would be back). It can also follow the main clause: **أسست الصين اقتصاد سوقي بالرغم مازالت رسمياً دولة شيوعية** (China built a market economy although it officially remains a communist state).",
    "In more careful style بالرغم takes a linking word before the clause: **بالرغم من أنهم يعترفوا بالجذور والتقاليد الهندوسية** (although they acknowledge the Hindu roots and traditions), **بالرغم إلّي هوما يعرفو إلّي هو من فاصيلة الإيغور** (although they know he is from the Uighur group), or the fuller **على الرغم من أن جميع الحيوانات معندهاش أدمغة** (although not all animals have brains). When the concession comes first, the main clause is often introduced by **أما** or **إلا أنو**: **بالرغم من أنك تنجم تلقى أنو ممكن تريزارفي أشكال أخرى من الإقامة ... إلا أنو غالباً ما يكون عند وكلاء السفر صفقات مع وتلا معينة**.",
    "To contrast a new sentence with everything said before, start it with a connector: **وبالرغم من هذا، اللغة الإسبانية شايعة في المواصلات العامة** (even so, Spanish is widely used on public transport); **مع هذا، اطلب النصائح من السلطات** (still, ask the authorities for advice); **لكن ثمة أدلة جديدة تشير لأنو الموريوري كانو مجموعة من بر ماوري الرئيسي** (however, new evidence suggests the Moriori were a group of mainland Maori). Inside one sentence, **إلا أن** does the same job: **الوقت شيء يحيط بنا ويؤثر على كلّ ما نقوم به، إلا أن فهمو صعب** (time surrounds us and affects everything we do, yet it is difficult to understand).",
    "A plain **أما** or **اما** after a comma sets up a mild contrast within a sentence: **حيوان الموظ موش عدواني بطبيعنه، اما باش يدافع على روحو إذا حس بالخطر** (the moose is not aggressive by nature, but it will defend itself if it feels threatened); **بوترو تلقى العلاج في كتفو في المرحلة هاذي أما نجّم يرجع للمباراة** (Potro received treatment on his shoulder at this point but managed to return to the match).",
    "To set two facts side by side rather than override one, use **في الوقت اللي** (whereas): **كارو تعني العزيز، في الوقت اللي كارّو تعني كريطة** (caro means dear, whereas carro means cart), or **على عكس** (unlike) before a noun: **على عكس الكراهب الكبار، يمكن تعرف تسوق كرهبتك وتعرف الحدود متاعها** (unlike large vehicles, you probably know how to drive your own car and know its limits)."
   ],
   "ex": [
    [
     "بالرغم وينفري كانت متأثرة في توديعها، أما قالت لجمهورها إلّي هي بش ترجع.",
     "bir-raghm Winfrey kānit mutaʾaththra fi tawdīʿha, amma qālit l-jumhūrha illi hiya bish tirjaʿ — Although Winfrey was tearful at her farewell, she told her fans that she would be back."
    ],
    [
     "في الثلاثين سنة الي فاتت، أسست الصين اقتصاد سوقي بالرغم مازالت رسمياً دولة شيوعية.",
     "fith-thlāthīn sna illi fātit, assasit iṣ-Ṣīn iqtiṣād sūqi bir-raghm mazālit rasmiyyan dawla shuyūʿiyya — In the last thirty years China has built a market economy, although it officially remains a communist state."
    ],
    [
     "وبالرغم من هذا،  اللغة الإسبانية شايعة في المواصلات العامة ومرافق أخرى.",
     "w-bir-raghm min hādha, il-lugha il-isbāniyya shāyʿa fil-muwāṣalāt il-ʿāmma w-marāfiq ukhra — Even so, Spanish is widely used on public transport and in other facilities."
    ],
    [
     "مع هذا، اطلب النصائح من السلطات، وتبّع الإشارات الكل، ورد بالك بالباهي لتحذيرات السلامة.",
     "mʿa hādha, uṭlub in-naṣāyiḥ mis-sulṭāt, w-tabbaʿ il-ishārāt il-kull, w-rudd bālik bil-bāhi l-taḥdhīrāt is-salāma — Still, ask the authorities for advice, obey all the signs, and pay close attention to safety warnings."
    ],
    [
     "الوقت شيء يحيط بنا ويؤثر على كلّ ما نقوم به، إلا أن فهمو صعب.",
     "il-waqt shayʾ yuḥīṭ bīna w-yuʾaththir ʿala kull ma nqūm bih, illa anna fahmu ṣʿīb — Time is something that surrounds us and affects everything we do, yet it is difficult to understand."
    ],
    [
     "حيوان الموظ (المعروف بالإلكة) موش عدواني بطبيعنه، اما باش يدافع على روحو إذا حس بالخطر.",
     "ḥayawān il-mūḏ̣ (il-maʿrūf bil-ilka) mūsh ʿudwāni b-ṭabīʿtu, amma bāsh ydāfaʿ ʿala rūḥu idha ḥass bil-khaṭar — The moose (also known as elk) is not aggressive by nature, but it will defend itself if it senses danger."
    ]
   ],
   "drills": [
    [
     "Say in Tunisian Arabic: Although Winfrey was tearful at her farewell, she told her fans that she would be back.",
     [
      "بالرغم وينفري كانت متأثرة في توديعها، أما قالت لجمهورها إلّي هي بش ترجع."
     ]
    ],
    [
     "Say in Tunisian Arabic: In the last thirty years China has built a market economy, although it officially remains a communist state.",
     [
      "في الثلاثين سنة الي فاتت، أسست الصين اقتصاد سوقي بالرغم مازالت رسمياً دولة شيوعية."
     ]
    ],
    [
     "Say in Tunisian Arabic: Even so, Spanish is widely used on public transport and in other facilities.",
     [
      "وبالرغم من هذا، اللغة الإسبانية شايعة في المواصلات العامة ومرافق أخرى."
     ]
    ],
    [
     "Say in Tunisian Arabic: Still, ask the authorities for advice, obey all the signs, and pay close attention to safety warnings.",
     [
      "مع هذا، اطلب النصائح من السلطات، وتبّع الإشارات الكل، ورد بالك بالباهي لتحذيرات السلامة."
     ]
    ],
    [
     "Say in Tunisian Arabic: Time is something that surrounds us and affects everything we do, yet it is difficult to understand.",
     [
      "الوقت شيء يحيط بنا ويؤثر على كلّ ما نقوم به، إلا أن فهمو صعب."
     ]
    ],
    [
     "Say in Tunisian Arabic: Unlike large vehicles, you probably know how to drive your own car and know its limits.",
     [
      "على عكس الكراهب الكبار، يمكن تعرف تسوق كرهبتك وتعرف الحدود متاعها."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Driving and wildlife in winter",
   "lines": [
    [
     "A",
     "على عكس الكراهب الكبار، يمكن تعرف تسوق كرهبتك وتعرف الحدود متاعها.",
     "ʿala ʿaks il-krāhib il-kbār, yimkin taʿrif tsūq karhbtik w-taʿrif il-ḥudūd mtāʿha — Unlike large vehicles, you probably know how to drive your own car and know its limits."
    ],
    [
     "B",
     "باهي، أما الطرق؟",
     "bāhi, amma iṭ-ṭuruq? — Fine, but the roads?"
    ],
    [
     "A",
     "السبب الأكثر شيوعاً للحوادث في الشتاء هو الطرق الزلقة والأرصفة (الأرضيات المرصوفة) والسلالم الخاصة.",
     "is-sabab il-akthar shuyūʿan lil-ḥawādith fish-shta huwa iṭ-ṭuruq iz-zalqa wil-arṣifa (il-arḏiyyāt il-marṣūfa) wis-salālim il-khāṣṣa — The most common cause of accidents in winter is slippery roads, pavements (paved surfaces) and especially steps."
    ],
    [
     "B",
     "حيوان الموظ موش عدواني؟",
     "ḥayawān il-mūḏ̣ mūsh ʿudwāni? — Is the moose not aggressive?"
    ],
    [
     "A",
     "حيوان الموظ (المعروف بالإلكة) موش عدواني بطبيعنه، اما باش يدافع على روحو إذا حس بالخطر.",
     "ḥayawān il-mūḏ̣ (il-maʿrūf bil-ilka) mūsh ʿudwāni b-ṭabīʿtu, amma bāsh ydāfaʿ ʿala rūḥu idha ḥass bil-khaṭar — The moose (also known as elk) is not aggressive by nature, but it will defend itself if it senses danger."
    ],
    [
     "B",
     "مع هذا، اطلب النصائح من السلطات، وتبّع الإشارات الكل، ورد بالك بالباهي لتحذيرات السلامة.",
     "mʿa hādha, uṭlub in-naṣāyiḥ mis-sulṭāt, w-tabbaʿ il-ishārāt il-kull, w-rudd bālik bil-bāhi l-taḥdhīrāt is-salāma — Still, ask the authorities for advice, obey all the signs, and pay close attention to safety warnings."
    ],
    [
     "A",
     "باهي. ممكن فمّا ناس ما يوافقونيش الراي أما مايهمّنيش.",
     "bāhi. mumkin famma nās ma ywāfqūnīsh ir-rāy amma māyhimmnīsh — OK. Some people may not agree with me, but I do not care."
    ]
   ],
   "qs": [
    {
     "q": "What is the most common cause of accidents in winter?",
     "a": [
      "Slippery roads, pavements and steps",
      "Slippery roads and steps"
     ]
    },
    {
     "q": "Is the moose aggressive by nature?",
     "a": [
      "No, but it will defend itself if it feels threatened",
      "No"
     ]
    },
    {
     "q": "What does B advise despite everything?",
     "a": [
      "Ask the authorities, obey the signs and heed safety warnings",
      "Follow the signs and safety warnings"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an opinion piece (80 to 150 words) about a country, place or practice you have mixed feelings about. State a fact, concede the other side with بالرغم, then give your contrasting judgement and say plainly whether you think it is fair.",
   "sub": "A good answer contains at least one بالرغم concession, one sentence-opening contrast (وبالرغم من هذا or مع هذا), and a clear verdict using منطقي or عادل.",
   "use": [
    "بالرغم",
    "عادل"
   ],
   "model": [
    "في الثلاثين سنة الي فاتت، أسست الصين اقتصاد سوقي بالرغم مازالت رسمياً دولة شيوعية. ومن الوقت هذاك، تضاعف نمو حجم الاقتصاد الصيني 90 مرة. وبالرغم من هاذا، الضرايب تتدفع على ثمانين بالمْيا من سلعتنا الي نصدّروها عبر تعريفات جمركية في دول أمريكا الوسطى. هاذا مش منطقي، و موش عادل زادا. ممكن فمّا ناس ما يوافقونيش الراي أما مايهمّنيش.",
    "Concedes with بالرغم inside the first sentence, opens the contrast with وبالرغم من هاذا, and ends with a blunt verdict (مش منطقي، و موش عادل) and an أما clause that anticipates disagreement."
   ]
  }
 },
 {
  "level": "C1",
  "title": "نظراً ل، الا أنو: building long sentences",
  "goal": "You can build and unpack long sentences that stack a reason, a concession, an aside and a consequence.",
  "can": [
   "Frame a cause with نظراً ل and carry its result with مما خلى or هذاك علاش",
   "Embed a concession inside an instruction with حط في بالك ... أنو على الرغم من أن ... الا أنو",
   "Insert asides and appositions, and attach a final event clause with وقت اللي / وقتلّي"
  ],
  "words": [
   [
    "نظراً ل",
    "given, owing to",
    "prep",
    "naḏ̣aran li"
   ],
   [
    "مما",
    "which (fact), a thing that",
    "conj",
    "mimma"
   ],
   [
    "حط في بالك",
    "bear in mind",
    "phrase",
    "ḥoṭṭ fi bālik"
   ],
   [
    "الا أنو",
    "nevertheless, the fact remains that",
    "conj",
    "illa annu"
   ],
   [
    "وقتلّي",
    "when, at the moment that",
    "conj",
    "waqtilli"
   ],
   [
    "حسب",
    "according to",
    "prep",
    "ḥasab"
   ],
   [
    "شهود عيان",
    "eyewitnesses",
    "n",
    "shhūd ʿiyān"
   ],
   [
    "زيادة على هذا",
    "in addition to this",
    "phrase",
    "ziyāda ʿala hādha"
   ],
   [
    "من حيث",
    "in terms of, as regards",
    "prep",
    "min ḥaythu"
   ],
   [
    "بقدر أقل",
    "to a lesser degree",
    "adv",
    "bi-qadr aqall"
   ],
   [
    "مؤقتا",
    "temporarily",
    "adv",
    "muʾaqqatan"
   ],
   [
    "حتى ولو",
    "even if",
    "conj",
    "ḥatta w-law"
   ],
   [
    "قاوم",
    "resist (imperative)",
    "v",
    "qāwim"
   ],
   [
    "يتنصحوا",
    "they are advised",
    "v",
    "yitnaṣḥu"
   ],
   [
    "تكلفة",
    "cost",
    "n",
    "taklifa"
   ],
   [
    "المسافرين",
    "the travellers",
    "n",
    "il-musāfrīn"
   ]
  ],
  "grammar": {
   "title": "Complex subordination: نظراً ل, مما خلى, حط في بالك أنو",
   "summary": "A reason phrase, a result clause and a time clause can all hang on one sentence, as in ونظراً لبعد المسافة عن القارة، متمكنتش الثدييات من القيام بالرحلة، مما خلى السلحفاة العملاقة حيوان الرعي الأساسي (owing to the distance from the continent, mammals could not make the journey, which left the giant tortoise as the main grazing animal).",
   "body": [
    "Formal explanation opens with **نظراً ل** (given, owing to) and a noun phrase, and the main clause follows after a comma: **نظراً للتّضاريس تحت الما، يتركّز التّدفق الراجع في شوية أقسام عميقة** (given the underwater terrain, the return flow is concentrated in a few deep sections). The result can be chained on with **و** plus **يمكن**: **ويمكن يتشكّل تيار قوي إلى الما العميق هناك** (and a strong current to deep water may form there). A further consequence of the whole clause is introduced by **مما خلى** (which left, which made): **متمكنتش الثدييات من القيام بالرحلة، مما خلى السلحفاة العملاقة حيوان الرعي الأساسي في جزر جالاباغوس**.",
    "The spoken way to draw a consequence from a long reason is **هذاك علاش** at the join: **تكون النباتات في أحسن أحوالها كي تقعد في بيئة طبيعية، هذاك علاش قاوم رغبتك باش تنحيها حتى ولو كانت عينة \"وحدة برك\"** (plants look their best when they stay in a natural environment, which is why you should resist the urge to remove them, even if it is just one specimen). Note the tail: **حتى ولو** (even if) adds a last concession after the instruction. The same join appears in **ما يجيبش مربوح اقتصادي، هذاك علاش يقع تطوير طرق جديدة باش يطيحوا تكلفة ملكية سيارة**, where **باش** then states the purpose of the new methods.",
    "An instruction can carry a whole concession inside it. **حط في بالك** (bear in mind) takes **أنو** (that), and inside that clause **على الرغم من أن ... الا أنو** frames the two sides: **حط في بالك وقت اللي تخطط أنو على الرغم من أن جنوب أفريقيا مستقرة، الا أنو موش كل البلدان اللي حذاها كيفها** (bear in mind while you plan that, although South Africa is stable, not all the countries next to it are the same). **وقت اللي تخطط** (while you plan) is slotted in before أنو, showing how a time clause can interrupt the main verb and its object.",
    "Long written sentences pause for an aside or an apposition. An aside sits between dashes: **مع 1:15 متاع الصباح نهار السبت - وحسب شهود عيان - الكار كانت متعدية في الضوء الأخضر** (at 1:15 on Saturday morning, and according to eyewitnesses, the bus was going through a green light). An apposition names a person again between commas: **اتقتل المارشال إيتالو بالبو، الحاكم العام لليبيا والوريث المحتمل لموسوليني، بنيران صديقة** (Marshal Italo Balbo, Governor-General of Libya and Mussolini's likely heir, was killed by friendly fire). In both, the event that completes the picture is attached at the very end with **وقتلّي** or **وقت اللي**: **وقتلّي دارت قدامها كرهبة** (when a car turned in front of it), **وقت اللي هبط في طبرق** (when he landed in Tobruk).",
    "To keep a run of advice coherent, each new sentence signals its link to the last. **زيادة على هذا** (in addition to this) adds a point: **زيادة على هذا، رد بالك على خاطر الروائح تجبد الدبب وحيوانات برية أخرى، لذا ما تهزّش وما طيّبش ماكلة بالريحة**, where **على خاطر** gives the reason and **لذا** draws the practical conclusion. **يتنصحوا المسافرين باش ...** (travellers are advised to ...) frames advice impersonally, and a following **على خاطرها** clause explains it. **معناها** can restate a figure in other words: **معناها الجاذبية تشدّك بقدر أقل** (in other words, gravity pulls you less)."
   ],
   "ex": [
    [
     "حط في بالك وقت اللي تخطط أنو على الرغم من أن جنوب أفريقيا مستقرة، الا أنو موش كل البلدان اللي حذاها كيفها.",
     "ḥoṭṭ fi bālik waqt illi tkhaṭṭaṭ annu ʿala r-raghm min anna janūb Afrīqya mustaqirra, illa annu mūsh kull il-buldān illi ḥdhāha kīfha — Bear in mind while you plan that, although South Africa is stable, not all the countries next to it are the same."
    ],
    [
     "نظراً للتّضاريس تحت الما، يتركّز التّدفق الراجع في شوية أقسام عميقة، ويمكن يتشكّل تيار قوي إلى الما العميق هناك.",
     "naḏ̣aran lit-taḏārīs taḥt il-mā, yitrakkez it-tadaffuq ir-rājiʿ fi shwayya aqsām ʿamīqa, w-yimkin yitshakkel tayyār qawi ila l-mā il-ʿamīq ghādi — Given the underwater terrain, the return flow is concentrated in a few deep sections, and a strong current to deep water may form there."
    ],
    [
     "ونظراً لبعد المسافة عن القارة، متمكنتش الثدييات من القيام بالرحلة، مما خلى السلحفاة العملاقة حيوان الرعي الأساسي في جزر جالاباغوس.",
     "w-naḏ̣aran l-buʿd il-masāfa ʿan il-qārra, ma-tmakknitsh ith-thadyiyyāt mil-qiyām bir-riḥla, mimma khalla is-sulaḥfāt il-ʿimlāqa ḥayawān ir-raʿy il-asāsi fi juzur Galápagos — Owing to the distance from the continent, mammals could not make the journey, which left the giant tortoise as the main grazing animal in the Galapagos."
    ],
    [
     "في 28 جوان، اتقتل المارشال إيتالو بالبو، الحاكم العام لليبيا والوريث المحتمل لموسوليني، بنيران صديقة وقت اللي هبط في طبرق.",
     "fi 28 jwān, itqtal il-māršāl Italo Balbo, il-ḥākim il-ʿāmm l-Lībya wil-warīth il-muḥtamal l-Mussolini, b-nīrān ṣadīqa waqt illi hbaṭ fi Ṭubruq — On 28 June, Marshal Italo Balbo, Governor-General of Libya and Mussolini's likely heir, was killed by friendly fire when he landed in Tobruk."
    ],
    [
     "مع 1:15 متاع الصباح نهار السبت - وحسب شهود عيان - الكار كانت متعدية في الضوء الأخضر وقتلّي دارت قدامها كرهبة.",
     "mʿa 1:15 mtāʿ iṣ-ṣbāḥ nhār is-sibt, w-ḥasab shhūd ʿiyān, il-kār kānit mitʿaddya fiḏ-ḏaw il-akhḏar waqtilli dārit quddāmha karhba — At 1:15 on Saturday morning, and according to eyewitnesses, the bus was going through a green light when a car turned in front of it."
    ],
    [
     "تكون النباتات في أحسن أحوالها كي تقعد في بيئة طبيعية، هذاك علاش  قاوم رغبتك باش تنحيها حتى ولو كانت عينة \"وحدة برك\".",
     "tkūn in-nabātāt fi aḥsan aḥwālha ki tuqʿud fi bīʾa ṭabīʿiyya, hādhāka ʿlāsh qāwim raghbtik bāsh tnaḥḥīha ḥatta w-law kānit ʿayyina waḥda bark — Plants look their best when they stay in a natural environment, which is why you should resist the urge to remove them, even if it is just one specimen."
    ]
   ],
   "drills": [
    [
     "Say in Tunisian Arabic: Bear in mind while you plan that, although South Africa is stable, not all the countries next to it are the same.",
     [
      "حط في بالك وقت اللي تخطط أنو على الرغم من أن جنوب أفريقيا مستقرة، الا أنو موش كل البلدان اللي حذاها كيفها."
     ]
    ],
    [
     "Say in Tunisian Arabic: Given the underwater terrain, the return flow is concentrated in a few deep sections, and a strong current to deep water may form there.",
     [
      "نظراً للتّضاريس تحت الما، يتركّز التّدفق الراجع في شوية أقسام عميقة، ويمكن يتشكّل تيار قوي إلى الما العميق هناك."
     ]
    ],
    [
     "Say in Tunisian Arabic: Owing to the distance from the continent, mammals could not make the journey, which left the giant tortoise as the main grazing animal in the Galapagos.",
     [
      "ونظراً لبعد المسافة عن القارة، متمكنتش الثدييات من القيام بالرحلة، مما خلى السلحفاة العملاقة حيوان الرعي الأساسي في جزر جالاباغوس."
     ]
    ],
    [
     "Say in Tunisian Arabic: At 1:15 on Saturday morning, and according to eyewitnesses, the bus was going through a green light when a car turned in front of it.",
     [
      "مع 1:15 متاع الصباح نهار السبت - وحسب شهود عيان - الكار كانت متعدية في الضوء الأخضر وقتلّي دارت قدامها كرهبة."
     ]
    ],
    [
     "Say in Tunisian Arabic: In addition, be aware that odours attract bears and other wild animals, so do not carry or cook smelly food, and keep the camp clean.",
     [
      "زيادة على هذا، رد بالك على خاطر الروائح تجبد الدبب وحيوانات برية أخرى، لذا ما تهزّش وما طيّبش ماكلة بالريحة وحافظ على النظافة متاع المخيم."
     ]
    ],
    [
     "Say in Tunisian Arabic: Travellers are advised to be aware of any risk of severe weather in the places they visit, because it can greatly affect their travel plans.",
     [
      "يتنصحوا المسافرين  باش يكون عندهم المام بأي خطر متاع طقس كاسح في البلايص الي يزوروها على خاطرها  تأثربرشا على خطط السفر متاعهم.",
      "يتنصحوا المسافرين باش يكون عندهم المام بأي خطر متاع طقس كاسح في البلايص الي يزوروها على خاطرها تأثربرشا على خطط السفر متاعهم."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Before the trip into the park",
   "lines": [
    [
     "A",
     "شنوة يلزم نعرف قبل الرحلة؟",
     "shnuwwa yilzim naʿrif qbal ir-riḥla? — What do I need to know before the trip?"
    ],
    [
     "B",
     "يتنصحوا المسافرين  باش يكون عندهم المام بأي خطر متاع طقس كاسح في البلايص الي يزوروها على خاطرها  تأثربرشا على خطط السفر متاعهم.",
     "yitnaṣḥu il-musāfrīn bāsh ykūn ʿandhum ilmām b-ayy khaṭar mtāʿ ṭaqs kāsiḥ fil-blāyiṣ illi yzūrūha ʿala khāṭirha tʾaththir barsha ʿala khuṭaṭ is-safar mtāʿhum — Travellers are advised to be aware of any risk of severe weather in the places they visit, because it can greatly affect their travel plans."
    ],
    [
     "A",
     "باهي. والماكلة؟",
     "bāhi. wil-mākla? — OK. And the food?"
    ],
    [
     "B",
     "زيادة على هذا، رد بالك على خاطر الروائح تجبد الدبب وحيوانات برية أخرى، لذا ما تهزّش وما طيّبش ماكلة بالريحة وحافظ على النظافة متاع المخيم.",
     "ziyāda ʿala hādha, rudd bālik ʿala khāṭir ir-rawāyiḥ tijbid id-dbab w-ḥayawānāt barriyya ukhra, lidha ma thizzish w-ma ṭayyibsh mākla bir-rīḥa w-ḥāfiḏ̣ ʿala in-naḏ̣āfa mtāʿ il-mukhayyam — In addition, be aware that odours attract bears and other wild animals, so do not carry or cook smelly food, and keep the camp clean."
    ],
    [
     "A",
     "والنباتات؟",
     "win-nabātāt? — And the plants?"
    ],
    [
     "B",
     "تكون النباتات في أحسن أحوالها كي تقعد في بيئة طبيعية، هذاك علاش  قاوم رغبتك باش تنحيها حتى ولو كانت عينة \"وحدة برك\".",
     "tkūn in-nabātāt fi aḥsan aḥwālha ki tuqʿud fi bīʾa ṭabīʿiyya, hādhāka ʿlāsh qāwim raghbtik bāsh tnaḥḥīha ḥatta w-law kānit ʿayyina waḥda bark — Plants look their best when they stay in a natural environment, which is why you should resist the urge to remove them, even if it is just one specimen."
    ],
    [
     "A",
     "باهي. وتنجم تخيم في الكرهبة؟",
     "bāhi. w-tnajjem tkhayyim fil-karhba? — OK. And can you camp in the car?"
    ],
    [
     "B",
     "تنجم تخيم في الكرهبة إذا عندك ميني فان كبيرة أو كرهبة  دفعٍ رباعي أو سيدان أو ستيشن واغن بكراسي تنجّم تطويها.",
     "tnajjem tkhayyim fil-karhba idha ʿandik mini-van kbīra aw karhba dafʿ rubāʿi aw sedan aw station wagon b-krāsi tnajjem tṭwīha — You can camp in the car if you have a large minivan, a four-wheel drive, a sedan or a station wagon with seats that fold down."
    ]
   ],
   "qs": [
    {
     "q": "Why should travellers keep an eye on severe weather?",
     "a": [
      "It can greatly affect their travel plans",
      "It affects travel plans"
     ]
    },
    {
     "q": "Why must you not carry or cook smelly food at the camp?",
     "a": [
      "Odours attract bears and other wild animals",
      "Because of bears and wild animals"
     ]
    },
    {
     "q": "When is car camping possible?",
     "a": [
      "If you have a large minivan, SUV, sedan or station wagon with seats that fold down",
      "If the car's seats fold down"
     ]
    }
   ]
  },
  "text": {
   "title": "The Peninsula and its mountains",
   "kind": "Article",
   "paras": [
    [
     "يقع الأرخبيل على بعد 120 كيلومتر من شمال شبه الجزيرة. جزيرة الملك جورج  هي الأكبر وفيها مستوطنة فيلا لاس إستريلاس. ومن جملة بلايص أخرى جزيرة ليفينغستون، وديسبشن وين توفر كالديرا، المغمورة ببركان مازال ناشط، وبرط طبيعي يهبّل.",
     "yqaʿ il-arkhabīl ʿala buʿd 120 kīlūmitr min shmāl shibh ij-jazīra. jazīrat il-malik George hiya il-akbar w-fīha mustawṭanat Villa Las Estrellas. w-min jumlat blāyiṣ ukhra jazīrat Livingston, w-Deception wīn twaffer kaldīra, il-maghmūra b-burkān mazāl nāshiṭ, w-barṭ ṭabīʿi yhabbil — The archipelago lies 120 km north of the Peninsula. King George Island is the largest and holds the settlement of Villa Las Estrellas. Other places include Livingston Island, and Deception, where a caldera flooded by a still-active volcano provides a stunning natural harbour."
    ],
    [
     "تعتبر أرض إلسوورث  المنطقة الواقعة جنوب بينينسولا، ويحدها بحر بلنغهاوزن. وتندمج جبال شبه الجزيرة في الهضبة، وبعد تعاود تظهر باش تشكل سلسلة جبال إلسورث، اللي تمتد لمسافة 360 كم، والي يقسمها نهر مينيسوتا جلاسير.",
     "tuʿtabar arḏ Ellsworth il-manṭiqa il-wāqʿa janūb Peninsula, w-yḥiddha bḥar Bellingshausen. w-tandamij jbāl shibh ij-jazīra fil-haḏaba, w-baʿd tʿāwid tiḏ̣har bāsh tshakkil silsilat jbāl Ellsworth, illi tamtadd l-masāfat 360 km, willi yiqsimha nahr Minnesota Glacier — Ellsworth Land is the region south of the Peninsula, bounded by the Bellingshausen Sea. The mountains of the Peninsula merge into the plateau, then re-emerge to form the Ellsworth Mountains chain, which stretches for 360 km and is bisected by the Minnesota Glacier."
    ],
    [
     "هذوكم مش خفاف برشا، المسار لازم ياخذ حركة مفاجئة وطويلة عالأجبال عبر القارة القطبية الجنوبية باش توصل للهضبة. نظراً للتّضاريس تحت الما، يتركّز التّدفق الراجع في شوية أقسام عميقة، ويمكن يتشكّل تيار قوي إلى الما العميق هناك.",
     "hādhūkum mish khfāf barsha, il-masār lāzim yākhidh ḥaraka mufājiʾa w-ṭwīla ʿal-ajbāl ʿabr il-qārra il-quṭbiyya ij-janūbiyya bāsh tūṣel lil-haḏaba. naḏ̣aran lit-taḏārīs taḥt il-mā, yitrakkez it-tadaffuq ir-rājiʿ fi shwayya aqsām ʿamīqa, w-yimkin yitshakkel tayyār qawi ila l-mā il-ʿamīq ghādi — These are not very nimble, so the trail has to take a long, sudden swerve around the Transantarctic Mountains to reach the plateau. Given the underwater terrain, the return flow is concentrated in a few deep sections, and a strong current to deep water may form there."
    ]
   ],
   "qs": [
    {
     "q": "How far north of the Peninsula does the archipelago lie?",
     "a": [
      "120 km",
      "120 kilometres"
     ]
    },
    {
     "q": "What bisects the Ellsworth Mountains?",
     "a": [
      "The Minnesota Glacier",
      "A glacier"
     ]
    },
    {
     "q": "Why does the trail take a long swerve around the mountains?",
     "a": [
      "Because the vehicles are not very nimble",
      "They are not nimble enough to cross directly"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a formal travel advisory (80 to 150 words) for visitors to a remote region. Give the reason behind each recommendation, embed one concession inside an instruction with حط في بالك ... أنو على الرغم من أن ... الا أنو, and finish with a consequence introduced by لذا.",
   "sub": "A good answer opens with حط في بالك and a built-in concession, adds a second point with زيادة على هذا, uses an impersonal يتنصحوا المسافرين, and lets every recommendation carry its own reason.",
   "use": [
    "حط في بالك",
    "زيادة على هذا",
    "يتنصحوا"
   ],
   "model": [
    "حط في بالك وقت اللي تخطط أنو على الرغم من أن جنوب أفريقيا مستقرة، الا أنو موش كل البلدان اللي حذاها كيفها. يتنصحوا المسافرين  باش يكون عندهم المام بأي خطر متاع طقس كاسح في البلايص الي يزوروها على خاطرها  تأثربرشا على خطط السفر متاعهم. زيادة على هذا، رد بالك على خاطر الروائح تجبد الدبب وحيوانات برية أخرى، لذا ما تهزّش وما طيّبش ماكلة بالريحة وحافظ على النظافة متاع المخيم. وخاصةً في أيامك الأولى، فكر تصرف برشا على الوتلا بالطراز الغربي وذات الجودة العالية والماكلة والخدمات باش تعاونك تتأقلم.",
    "Every sentence subordinates: a concession nested under حط في بالك, impersonal advice with its على خاطر reason, an added point with زيادة على هذا that ends in a لذا consequence, and a closing purpose clause with باش."
   ]
  }
 }
]);
