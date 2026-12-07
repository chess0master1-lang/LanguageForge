import { advBlock } from './_adv.js';

// Modern Standard Arabic B1–C2 depth block: 13 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ARB_4 = advBlock('arb', 41, [
 {
  "level": "A1",
  "title": "آكل، أشرب: eating, drinking and ordering",
  "goal": "Say what you eat and drink, say that you are hungry or thirsty, and ask for things at a table.",
  "can": [
   "Say أنا آكل تفاحةً and أنا أشرب الماء.",
   "Say what you do not drink: أنا لا أشرب الشاي.",
   "Ask for something with أعطني … من فضلك."
  ],
  "words": [
   [
    "آكل",
    "I eat, I am eating",
    "v",
    "ākul"
   ],
   [
    "أشرب",
    "I drink, I am drinking",
    "v",
    "ashrab"
   ],
   [
    "أنا أحب",
    "I like, I love",
    "phrase",
    "anā uḥibb"
   ],
   [
    "جائع",
    "hungry",
    "adj",
    "jāʔiʕ"
   ],
   [
    "عطشان",
    "thirsty",
    "adj",
    "ʿaṭshān"
   ],
   [
    "الحليب",
    "milk",
    "n",
    "al-ḥalīb"
   ],
   [
    "تفاحة",
    "an apple",
    "n",
    "tuffāḥa"
   ],
   [
    "السمك",
    "fish",
    "n",
    "as-samak"
   ],
   [
    "الملح",
    "salt",
    "n",
    "al-milḥ"
   ],
   [
    "العشاء",
    "dinner",
    "n",
    "al-ʿashāʾ"
   ],
   [
    "مطعم",
    "restaurant",
    "n",
    "maṭʿam"
   ],
   [
    "لذيذ",
    "delicious",
    "adj",
    "laḏīḏ"
   ],
   [
    "أعطني",
    "give me",
    "v",
    "aʿṭinī"
   ],
   [
    "الحساب",
    "the bill",
    "n",
    "al-ḥisāb"
   ]
  ],
  "grammar": {
   "title": "Saying what you eat and drink: آكل, أشرب and لا",
   "summary": "One word means “I eat” and one word means “I drink”: أنا أشرب الماء (“I drink the water”).",
   "body": [
    "**آكل** already means “I eat” and **أشرب** already means “I drink”. You can add **أنا** (“I”) in front: **أنا آكل تفاحةً** (“I’m eating an apple”), **أنا أشرب الماء** (“I drink the water”). The same form covers “I eat” and “I am eating”.",
    "To say that you do not eat or drink something, put **لا** straight before the verb: **أنا لا أشرب الشاي** (“I don’t drink tea”).",
    "“Hungry” and “thirsty” need no word for “am”: **أنا جائع قليلا** (“I’m a bit hungry”), **أنا عطشان** (“I’m thirsty”). These are the forms a man uses. A woman says **أنا جائعة** for “I am hungry”.",
    "To ask for something at the table, say **أعطني** (“give me”), the thing, and **من فضلك**: **أعطني الملح من فضلك** (“The salt, please”). You can also just name it: **بعض الماء، من فضلك** (“Some water, please”)."
   ],
   "ex": [
    [
     "أنا آكل تفاحةً.",
     "anā ākulu tuffāḥatan. — I’m eating an apple."
    ],
    [
     "أنا أشرب الماء.",
     "anā ashrabu l-māʾ. — I drink the water."
    ],
    [
     "أنا لا أشرب الشاي.",
     "anā lā ashrabu sh-shāy. — I don’t drink tea."
    ],
    [
     "أنا جائع قليلا.",
     "anā jāʾiʿun qalīlan. — I’m a bit hungry."
    ],
    [
     "أعطني الملح من فضلك.",
     "aʿṭinī l-milḥa min faḍlik. — The salt, please."
    ],
    [
     "هذا الخبز لذيذ.",
     "hādhā l-khubzu ladhīdh. — This bread is delicious."
    ]
   ],
   "drills": [
    [
     "Say in Arabic: I drink the water.",
     [
      "أنا أشرب الماء.",
      "أشرب الماء"
     ]
    ],
    [
     "Say in Arabic: I don’t drink tea.",
     [
      "أنا لا أشرب الشاي.",
      "لا أشرب الشاي"
     ]
    ],
    [
     "Say in Arabic, as a man: I’m thirsty.",
     [
      "أنا عطشان."
     ]
    ],
    [
     "Ask for the salt in Arabic, beginning with “give me”: Give me the salt, please.",
     [
      "أعطني الملح من فضلك."
     ]
    ],
    [
     "Say in Arabic: This bread is delicious.",
     [
      "هذا الخبز لذيذ."
     ]
    ],
    [
     "Say in Arabic: I love this restaurant.",
     [
      "أنا أحب هذا المطعم.",
      "أحب هذا المطعم"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "في المطعم — At the restaurant",
   "lines": [
    [
     "A",
     "هل أنت جائع؟",
     "hal anta jāʾiʿ? — Are you hungry?"
    ],
    [
     "B",
     "نعم، أنا جائع قليلا.",
     "naʿam, anā jāʾiʿun qalīlan. — Yes, I’m a bit hungry."
    ],
    [
     "A",
     "هل تريد عصير فاكهة؟",
     "hal turīdu ʿaṣīra fākiha? — Do you want fruit juice?"
    ],
    [
     "B",
     "لا، شكراً لك. بعض الماء، من فضلك.",
     "lā, shukran lak. baʿḍa l-māʾ, min faḍlik. — No, thank you. Some water, please."
    ],
    [
     "A",
     "هل السمك لذيذ؟",
     "hali s-samaku ladhīdh? — Is the fish delicious?"
    ],
    [
     "B",
     "نعم! أعطني الملح من فضلك.",
     "naʿam! aʿṭinī l-milḥa min faḍlik. — Yes! Give me the salt, please."
    ],
    [
     "A",
     "تفضل.",
     "tafaḍḍal. — Here you are."
    ],
    [
     "B",
     "شكرا! الحساب من فضلك.",
     "shukran! al-ḥisāba min faḍlik. — Thanks! The bill, please."
    ]
   ],
   "qs": [
    {
     "q": "What does B want to drink?",
     "a": [
      "water",
      "some water"
     ]
    },
    {
     "q": "What does B ask for with the fish?",
     "a": [
      "salt",
      "the salt"
     ]
    }
   ]
  },
  "text": {
   "title": "العشاء — Dinner",
   "kind": "Story",
   "paras": [
    [
     "اسمي سامي. أنا الآن في مطعم صغير. أنا جائع وأريد العشاء.",
     "ismī Sāmī. anā l-āna fī maṭʿamin ṣaghīr. anā jāʾiʿun wa-urīdu l-ʿashāʾ. — My name is Sami. I am in a small restaurant now. I am hungry and I want dinner."
    ],
    [
     "أنا آكل السمك مع الخبز. السمك لذيذ. أنا أشرب الماء.",
     "anā ākulu s-samaka maʿa l-khubz. as-samaku ladhīdh. anā ashrabu l-māʾ. — I am eating fish with bread. The fish is delicious. I am drinking water."
    ],
    [
     "أنا لا أشرب القهوة في المساء. أحب الشاي مع الحليب. أنا أحب هذا المطعم.",
     "anā lā ashrabu l-qahwata fī l-masāʾ. uḥibbu sh-shāya maʿa l-ḥalīb. anā uḥibbu hādhā l-maṭʿam. — I don’t drink coffee in the evening. I like tea with milk. I love this restaurant."
    ]
   ],
   "qs": [
    {
     "q": "What is Sami eating?",
     "a": [
      "fish with bread",
      "fish and bread",
      "fish"
     ]
    },
    {
     "q": "What does Sami not drink in the evening?",
     "a": [
      "coffee"
     ]
    },
    {
     "q": "How does Sami like his tea?",
     "a": [
      "with milk",
      "milk"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You are in a restaurant. Write four or five short Arabic sentences: say that you are hungry, what you are eating and drinking, what you do not drink, and how the food is.",
   "sub": "Uses آكل and أشرب for what you have, لا before the verb for what you do not have, and لذيذ for the food.",
   "use": [
    "جائع",
    "آكل",
    "لذيذ"
   ],
   "model": [
    "أنا في مطعم جميل. أنا جائع جدا. أنا آكل السمك مع الخبز. السمك لذيذ. أنا أشرب الماء وأنا لا أشرب القهوة. الحساب من فضلك!",
    "The model keeps each sentence short, puts لا directly before أشرب, and ends with a real request."
   ]
  }
 },
 {
  "level": "A2",
  "title": "غدا: plans and the future",
  "goal": "Say what you will and will not do tomorrow, next week and next month.",
  "can": [
   "Say سأذهب إلى الجزائر and سوف أذهب for what you will do.",
   "Say لن أذهب for what you will not do.",
   "Name a time with القادم: الخميس القادم, الشهر القادم."
  ],
  "words": [
   [
    "غدا",
    "tomorrow",
    "adv",
    "ḡadan"
   ],
   [
    "سوف",
    "will (before a verb)",
    "particle",
    "sawfa"
   ],
   [
    "القادم",
    "next, coming",
    "adj",
    "al-qādim"
   ],
   [
    "سأذهب",
    "I will go",
    "v",
    "sa-adhhab"
   ],
   [
    "سنذهب",
    "we will go",
    "v",
    "sa-nadhhab"
   ],
   [
    "سأكون",
    "I will be",
    "v",
    "sa-akūn"
   ],
   [
    "مشغولا",
    "busy (after “I will be”)",
    "adj",
    "mashghūlan"
   ],
   [
    "عطلة",
    "holiday, day off",
    "n",
    "ʕuṭla"
   ],
   [
    "خطط",
    "plans",
    "n",
    "khuṭaṭ"
   ],
   [
    "الشاطئ",
    "the beach",
    "n",
    "ash-shāṭiʾ"
   ],
   [
    "المتحف",
    "the museum",
    "n",
    "al-matḥaf"
   ],
   [
    "المكتبة",
    "the library",
    "n",
    "al-maktaba"
   ],
   [
    "لاحقا",
    "later",
    "adv",
    "lāḥiqan"
   ]
  ],
  "grammar": {
   "title": "The future with سـ, سوف and لن",
   "summary": "Put سـ or سوف before the present verb for “will”: سأذهب إلى الجزائر (“I will go to Algeria”).",
   "body": [
    "The future is the present verb with **سـ** joined to the front. **أذهب** becomes **سأذهب**: **سأذهب إلى الجزائر** (“I will go to Algeria”). The other persons work the same way: **سنذهب** (“We will go”).",
    "**سوف** does the same job but is a separate word: **سوف أذهب** (“I will go”), **سوف أقرأ كتابا** (“I’m going to read a book”). Use one or the other, never both together.",
    "For “will not”, use **لن** and drop سـ and سوف, because لن already points to the future: **لن أذهب إلى المستشفى** (“I won’t go to the hospital”).",
    "For “next”, put **القادم** after the time word: **الخميس القادم هو يوم عطلة** (“Next Thursday is a holiday”), **الشهر القادم** (“next month”). With **سأكون** (“I will be”) the describing word takes -an: **سأكون مشغولا غدا** (“I will be busy tomorrow”)."
   ],
   "ex": [
    [
     "سأذهب إلى الجزائر.",
     "sa-adhhabu ilā l-jazāʾir. — I will go to Algeria."
    ],
    [
     "سوف أقرأ كتابا.",
     "sawfa aqraʾu kitāban. — I’m going to read a book."
    ],
    [
     "لن أذهب إلى المستشفى.",
     "lan adhhaba ilā l-mustashfā. — I won’t go to the hospital."
    ],
    [
     "سأكون مشغولا غدا.",
     "sa-akūnu mashghūlan ghadan. — I will be busy tomorrow."
    ],
    [
     "الخميس القادم هو يوم عطلة.",
     "al-khamīsu l-qādimu huwa yawmu ʿuṭla. — Next Thursday is a holiday."
    ],
    [
     "سيذهب أستاذنا إلى الولايات المتحدة الشهر القادم.",
     "sa-yadhhabu ustādhunā ilā l-wilāyāti l-muttaḥidati sh-shahra l-qādim. — Our teacher will go to the USA next month."
    ]
   ],
   "drills": [
    [
     "Say in Arabic, using سـ: I will go to Algeria.",
     [
      "سأذهب إلى الجزائر."
     ]
    ],
    [
     "Say in Arabic, using سوف: I’m going to read a book.",
     [
      "سوف أقرأ كتابا."
     ]
    ],
    [
     "Say in Arabic: I won’t go to the hospital.",
     [
      "لن أذهب إلى المستشفى."
     ]
    ],
    [
     "Say in Arabic, as a man: I will be busy tomorrow.",
     [
      "سأكون مشغولا غدا."
     ]
    ],
    [
     "Say in Arabic: Next Thursday is a holiday.",
     [
      "الخميس القادم هو يوم عطلة."
     ]
    ],
    [
     "Ask in Arabic: Do you have any plans for today?",
     [
      "هل عندك خطط لليوم؟"
     ]
    ]
   ],
   "mistake": [
    "لن سأذهب إلى المستشفى.",
    "لن أذهب إلى المستشفى.",
    "لن already means “will not”, so the verb after it has no سـ."
   ]
  },
  "dialogue": {
   "title": "هل عندك خطط؟ — Do you have plans?",
   "lines": [
    [
     "A",
     "هل عندك خطط لليوم؟",
     "hal ʿindaka khuṭaṭun li-l-yawm? — Do you have any plans for today?"
    ],
    [
     "B",
     "نعم، سوف أقرأ كتابا.",
     "naʿam, sawfa aqraʾu kitāban. — Yes, I’m going to read a book."
    ],
    [
     "A",
     "هل ستذهب إلى الشاطئ غدا؟",
     "hal sa-tadhhabu ilā sh-shāṭiʾi ghadan? — Will you go to the beach tomorrow?"
    ],
    [
     "B",
     "لا، لن أذهب. سأكون مشغولا غدا.",
     "lā, lan adhhab. sa-akūnu mashghūlan ghadan. — No, I won’t go. I will be busy tomorrow."
    ],
    [
     "A",
     "الخميس القادم هو يوم عطلة.",
     "al-khamīsu l-qādimu huwa yawmu ʿuṭla. — Next Thursday is a holiday."
    ],
    [
     "B",
     "فكرة جيدة! سنذهب يوم الخميس.",
     "fikra jayyida! sa-nadhhabu yawma l-khamīs. — Good idea! We will go on Thursday."
    ],
    [
     "A",
     "سأتصل بك لاحقا.",
     "sa-attaṣilu bika lāḥiqan. — I’ll call you later."
    ]
   ],
   "qs": [
    {
     "q": "What is B going to do today?",
     "a": [
      "read a book",
      "read"
     ]
    },
    {
     "q": "When will they go to the beach?",
     "a": [
      "Thursday",
      "next Thursday",
      "on Thursday"
     ]
    }
   ]
  },
  "text": {
   "title": "رسالة من ليلى — A message from Layla",
   "kind": "Letter",
   "paras": [
    [
     "الأسبوع القادم عندي عطلة قصيرة. سأذهب مع أختي إلى القاهرة بالقطار. سنصل في المساء.",
     "al-usbūʿa l-qādima ʿindī ʿuṭlatun qaṣīra. sa-adhhabu maʿa ukhtī ilā l-qāhirati bi-l-qiṭār. sa-naṣilu fī l-masāʾ. — Next week I have a short holiday. I will go to Cairo by train with my sister. We will arrive in the evening."
    ],
    [
     "يوم السبت سوف نذهب إلى المتحف. يوم الأحد سنذهب إلى السوق. لن نذهب إلى الشاطئ لأن الجو بارد.",
     "yawma s-sabti sawfa nadhhabu ilā l-matḥaf. yawma l-aḥadi sa-nadhhabu ilā s-sūq. lan nadhhaba ilā sh-shāṭiʾi li-anna l-jawwa bārid. — On Saturday we will go to the museum. On Sunday we will go to the market. We won’t go to the beach because the weather is cold."
    ],
    [
     "سنعود يوم الاثنين. غدا سأكون في المكتبة. سأتصل بك لاحقا!",
     "sa-naʿūdu yawma l-ithnayn. ghadan sa-akūnu fī l-maktaba. sa-attaṣilu bika lāḥiqan! — We will come back on Monday. Tomorrow I will be at the library. I’ll call you later!"
    ]
   ],
   "qs": [
    {
     "q": "How will Layla travel to Cairo?",
     "a": [
      "by train",
      "train"
     ]
    },
    {
     "q": "Why won’t they go to the beach?",
     "a": [
      "the weather is cold",
      "it is cold",
      "cold weather"
     ]
    },
    {
     "q": "Where will Layla be tomorrow?",
     "a": [
      "at the library",
      "the library",
      "library"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "في البيت: rooms and where things are",
  "goal": "Describe a home and say where things are with تحت, بجانب, أمام and خلف.",
  "can": [
   "Say where something is: القط تحت المائدة, جلس بجانب النافذة.",
   "Say what there is with يوجد and توجد.",
   "Describe your room or flat in a few sentences."
  ],
  "words": [
   [
    "غرفة",
    "room",
    "n",
    "ḡurfa"
   ],
   [
    "المطبخ",
    "the kitchen",
    "n",
    "al-maṭbakh"
   ],
   [
    "شقة",
    "flat, apartment",
    "n",
    "šaqqa"
   ],
   [
    "السرير",
    "the bed",
    "n",
    "as-sarīr"
   ],
   [
    "الثلاجة",
    "the fridge",
    "n",
    "ath-thallāja"
   ],
   [
    "كرسي",
    "chair",
    "n",
    "kursī"
   ],
   [
    "القط",
    "the cat",
    "n",
    "al-qiṭṭ"
   ],
   [
    "تحت الطاولة",
    "under the table",
    "phrase",
    "taḥta ṭ-ṭāwila"
   ],
   [
    "بجانب",
    "beside, next to",
    "prep",
    "bi-jānibi"
   ],
   [
    "أمام",
    "in front of",
    "prep",
    "ʔamāma"
   ],
   [
    "خلف",
    "behind",
    "prep",
    "khalfa"
   ],
   [
    "يوجد",
    "there is (with a masculine word)",
    "v",
    "yūjad"
   ],
   [
    "توجد",
    "there is (with a feminine word)",
    "v",
    "tūjad"
   ],
   [
    "نظيفة",
    "clean (feminine)",
    "adj",
    "naẓīfa"
   ]
  ],
  "grammar": {
   "title": "Place words and “there is”: تحت, بجانب, يوجد / توجد",
   "summary": "A place word comes straight before the noun: القط تحت المائدة (“The cat is under the table”).",
   "body": [
    "The words **تحت** (“under”), **بجانب** (“beside”), **أمام** (“in front of”) and **خلف** (“behind”) stand straight before the noun: **القط تحت المائدة** (“The cat is under the table”), **جلس بجانب النافذة** (“He sat by the window”).",
    "They also follow a verb: **سأنتظرك أمام المدرسة** (“I will wait for you in front of the school”).",
    "For “there is”, use **يوجد** with a masculine noun and **توجد** with a feminine noun: **توجد سلة تحت الطاولة** (“There is a basket under the table”) has توجد because **سلة** ends in ة. In a question: **هل يوجد تلفاز في غرفة نومك؟** (“Is there a TV in your bedroom?”).",
    "For “there was”, use **كان هناك** or, with a feminine noun, **كانت هناك**: **كانت هناك غابة خلف ذلك المنزل** (“Behind that house was a forest”)."
   ],
   "ex": [
    [
     "القط تحت المائدة.",
     "al-qiṭṭu taḥta l-māʾida. — The cat is under the table."
    ],
    [
     "جلس بجانب النافذة.",
     "jalasa bi-jānibi n-nāfidha. — He sat by the window."
    ],
    [
     "سأنتظرك أمام المدرسة.",
     "sa-antaẓiruka amāma l-madrasa. — I will wait for you in front of the school."
    ],
    [
     "توجد سلة تحت الطاولة.",
     "tūjadu sallatun taḥta ṭ-ṭāwila. — There is a basket under the table."
    ],
    [
     "هل يوجد تلفاز في غرفة نومك؟",
     "hal yūjadu tilfāzun fī ghurfati nawmik? — Is there a TV in your bedroom?"
    ],
    [
     "كانت هناك غابة خلف ذلك المنزل.",
     "kānat hunāka ghābatun khalfa dhālika l-manzil. — Behind that house was a forest."
    ]
   ],
   "drills": [
    [
     "Say in Arabic, using القط and المائدة: The cat is under the table.",
     [
      "القط تحت المائدة."
     ]
    ],
    [
     "Say in Arabic: He sat by the window.",
     [
      "جلس بجانب النافذة."
     ]
    ],
    [
     "Say in Arabic, using سلة: There is a basket under the table.",
     [
      "توجد سلة تحت الطاولة."
     ]
    ],
    [
     "Say in Arabic: I will wait for you in front of the school.",
     [
      "سأنتظرك أمام المدرسة."
     ]
    ],
    [
     "Say in Arabic: My uncle lives in an apartment.",
     [
      "يسكن عمي في شقة.",
      "عمي يسكن في شقة"
     ]
    ],
    [
     "Say in Arabic: My room is always clean.",
     [
      "غرفتي دائما نظيفة.",
      "غرفتي نظيفة دائما"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "أين مفاتيحي؟ — Where are my keys?",
   "lines": [
    [
     "A",
     "أين المفاتيح؟",
     "ayna l-mafātīḥ? — Where are the keys?"
    ],
    [
     "B",
     "لا أعرف. هل هي على الطاولة؟",
     "lā aʿrif. hal hiya ʿalā ṭ-ṭāwila? — I don’t know. Are they on the table?"
    ],
    [
     "A",
     "لا. المال على الطاولة، لكن المفاتيح ليست هناك.",
     "lā. al-mālu ʿalā ṭ-ṭāwila, lākini l-mafātīḥu laysat hunāk. — No. The money is on the table, but the keys aren’t there."
    ],
    [
     "B",
     "توجد سلة تحت الطاولة.",
     "tūjadu sallatun taḥta ṭ-ṭāwila. — There is a basket under the table."
    ],
    [
     "A",
     "لا يوجد شيء في السلة.",
     "lā yūjadu shayʾun fī s-salla. — There is nothing in the basket."
    ],
    [
     "B",
     "ربما هي في المطبخ، بجانب الثلاجة.",
     "rubbamā hiya fī l-maṭbakh, bi-jānibi th-thallāja. — Maybe they are in the kitchen, next to the fridge."
    ],
    [
     "A",
     "نعم! وجدت المفاتيح خلف الباب. شكراً لك!",
     "naʿam! wajadtu l-mafātīḥa khalfa l-bāb. shukran lak! — Yes! I found the keys behind the door. Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What is on the table?",
     "a": [
      "the money",
      "money"
     ]
    },
    {
     "q": "Where were the keys?",
     "a": [
      "behind the door",
      "behind the kitchen door"
     ]
    }
   ]
  },
  "text": {
   "title": "شقة صغيرة — A small flat",
   "kind": "Article",
   "paras": [
    [
     "أسكن في شقة صغيرة. في الشقة غرفة نوم ومطبخ وحمام. أمام البيت حديقة جميلة.",
     "askunu fī shaqqatin ṣaghīra. fī sh-shaqqati ghurfatu nawmin wa-maṭbakhun wa-ḥammām. amāma l-bayti ḥadīqatun jamīla. — I live in a small flat. In the flat there is a bedroom, a kitchen and a bathroom. In front of the building is a beautiful garden."
    ],
    [
     "غرفة النوم نظيفة وهادئة. يوجد سرير كبير بجانب النافذة. يوجد كرسي قديم خلف الباب.",
     "ghurfatu n-nawmi naẓīfatun wa-hādiʾa. yūjadu sarīrun kabīrun bi-jānibi n-nāfidha. yūjadu kursiyyun qadīmun khalfa l-bāb. — The bedroom is clean and quiet. There is a big bed beside the window. There is an old chair behind the door."
    ],
    [
     "المطبخ صغير، لكني أحب الجلوس هناك. الطاولة بجانب الثلاجة، والقط دائما تحت الطاولة!",
     "al-maṭbakhu ṣaghīr, lākinnī uḥibbu l-julūsa hunāk. aṭ-ṭāwilatu bi-jānibi th-thallāja, wa-l-qiṭṭu dāʾiman taḥta ṭ-ṭāwila! — The kitchen is small, but I like sitting there. The table is next to the fridge, and the cat is always under the table!"
    ]
   ],
   "qs": [
    {
     "q": "What is in front of the building?",
     "a": [
      "a garden",
      "a beautiful garden",
      "garden"
     ]
    },
    {
     "q": "Where is the bed?",
     "a": [
      "beside the window",
      "next to the window",
      "by the window"
     ]
    },
    {
     "q": "Where is the cat?",
     "a": [
      "under the table"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your room or your flat in Arabic in four to six sentences. Say what there is in it, where three things are, and whether you like it.",
   "sub": "Uses يوجد with masculine nouns and توجد with feminine nouns, and at least three place words such as تحت, بجانب and أمام.",
   "use": [
    "بجانب",
    "يوجد",
    "توجد"
   ],
   "model": [
    "غرفتي صغيرة لكنها نظيفة وهادئة. يوجد سرير بجانب النافذة. توجد طاولة أمام السرير. الكتب على الطاولة، والحقيبة تحت الكرسي. أنا أحب هذه الغرفة.",
    "The model uses يوجد with سرير and توجد with طاولة, and gives a different place word in almost every sentence."
   ]
  }
 },
 {
  "level": "B1",
  "title": "ثم، بعد أن، أخيرا: telling a story in order",
  "goal": "Tell what happened step by step, linking events with “first”, “then”, “after”, “before” and “finally”.",
  "can": [
   "Order events with في البداية, ثم, بعد ذلك and أخيرا.",
   "Join two events with بعد أن and قبل أن.",
   "Mark a surprise with فجأة."
  ],
  "words": [
   [
    "في البداية",
    "at first",
    "phrase",
    "fī l-bidāya"
   ],
   [
    "ثم",
    "then",
    "conj",
    "ṯumma"
   ],
   [
    "بعد ذلك",
    "after that",
    "phrase",
    "baʿda dhālik"
   ],
   [
    "بعد أن",
    "after (with a verb)",
    "conj",
    "baʿda an"
   ],
   [
    "قبل أن",
    "before (with a verb)",
    "conj",
    "qabla an"
   ],
   [
    "فجأة",
    "suddenly",
    "adv",
    "fajʔatan"
   ],
   [
    "أخيرا",
    "finally",
    "adv",
    "ʔaḵīran"
   ],
   [
    "على الفور",
    "immediately",
    "phrase",
    "ʿalā l-fawr"
   ],
   [
    "صعدت",
    "I got on, I went up",
    "v",
    "ṣaʿidtu"
   ],
   [
    "ركبت",
    "I took (a vehicle), I got in",
    "v",
    "rakibtu"
   ],
   [
    "الخطأ",
    "wrong (after a noun); the mistake",
    "n",
    "al-khaṭaʾ"
   ],
   [
    "الطريق",
    "the way, the road",
    "n",
    "aṭ-ṭarīq"
   ],
   [
    "السائق",
    "the driver",
    "n",
    "as-sāʾiq"
   ]
  ],
  "grammar": {
   "title": "Sequencing the past: ثم, بعد أن, قبل أن",
   "summary": "بعد أن takes a past verb for past events, while قبل أن always takes the present form: ركب زيري سيارة أجرة قبل أن تلحق به ريمة (“Ziri got into a taxi before Rima could catch him”).",
   "body": [
    "Open a story with **في البداية**: **في البداية كنت خائفاً** (“At first, I was afraid”). Move it on with **ثم** or **بعد ذلك**, as in **ثم أسرعت إلى المنزل** (“Then she hurried home”). Close it with **أخيرا**, which can stand at the end: **وصلت الحافلة أخيرا** (“Finally, the bus came”).",
    "**بعد أن** joins two events in one sentence. For things that really happened, the verb after it is in the past: **وصل مسؤول بشركة الغاز إلى مكان الحادث بعد أن أبلغ أحد الجيران عن تسرب غاز**, where **أبلغ** (“reported”) is past.",
    "**قبل أن** is different. The verb after it is in the present form (the subjunctive) even when the whole story is past: **ركب زيري سيارة أجرة قبل أن تلحق به ريمة**. ركب is past, but **تلحق** is not. The same form serves for the future: **من فضلك اتصل بي قبل أن تأتي** (“Please phone me before you come”).",
    "**فجأة** marks the surprise and can open the sentence or follow the subject: **فجأة، ظهر زيري** (“Ziri suddenly appeared”), **غادر زيري فجأة** (“Ziri suddenly left”)."
   ],
   "ex": [
    [
     "في البداية كنت خائفاً.",
     "fī l-bidāyati kuntu khāʾifan. — At first, I was afraid."
    ],
    [
     "ثم أسرعت إلى المنزل.",
     "thumma asraʿat ilā l-manzil. — Then she hurried home."
    ],
    [
     "ركب زيري سيارة أجرة قبل أن تلحق به ريمة.",
     "rakiba Zīrī sayyārata ujratin qabla an talḥaqa bihi Rīma. — Ziri got into a taxi before Rima could catch him."
    ],
    [
     "وصل مسؤول بشركة الغاز إلى مكان الحادث بعد أن أبلغ أحد الجيران عن تسرب غاز.",
     "waṣala masʾūlun bi-sharikati l-ghāzi ilā makāni l-ḥādithi baʿda an ablagha aḥadu l-jīrāni ʿan tasarrubi ghāz. — An official from the gas company arrived at the scene after a neighbour reported a gas leak."
    ],
    [
     "فجأة، ظهر زيري.",
     "fajʾatan, ẓahara Zīrī. — Ziri suddenly appeared."
    ],
    [
     "وصلت الحافلة أخيرا.",
     "waṣalati l-ḥāfilatu akhīran. — Finally, the bus came."
    ]
   ],
   "drills": [
    [
     "Say in Arabic, as a man: At first, I was afraid.",
     [
      "في البداية كنت خائفاً",
      "في البداية كنت خائفا"
     ]
    ],
    [
     "Say in Arabic: Please phone me before you come.",
     [
      "من فضلك اتصل بي قبل أن تأتي."
     ]
    ],
    [
     "Say in Arabic: Finally, the bus came. (verb first, “finally” last)",
     [
      "وصلت الحافلة أخيرا.",
      "أخيرا وصلت الحافلة"
     ]
    ],
    [
     "Say in Arabic: I got on the wrong bus.",
     [
      "صعدت إلى الحافلة الخطأ.",
      "ركبت الحافلة الخطأ"
     ]
    ],
    [
     "Complete with the right form of لحق (present تلحق, past لحقت): ركب زيري سيارة أجرة قبل أن … به ريمة.",
     [
      "تلحق"
     ]
    ],
    [
     "Say in Arabic, using على الفور and صديقين: We immediately became friends. (two people)",
     [
      "أصبحنا صديقين على الفور."
     ]
    ]
   ],
   "mistake": [
    "ركب زيري سيارة أجرة قبل أن لحقت به ريمة.",
    "ركب زيري سيارة أجرة قبل أن تلحق به ريمة.",
    "After قبل أن the verb has the present (subjunctive) form, even in a story about the past."
   ]
  },
  "dialogue": {
   "title": "لماذا تأخرت؟ — Why were you late?",
   "lines": [
    [
     "A",
     "وصلت أخيرا! ماذا حدث؟",
     "waṣalta akhīran! mādhā ḥadath? — You’re here at last! What happened?"
    ],
    [
     "B",
     "في البداية صعدت إلى الحافلة الخطأ.",
     "fī l-bidāyati ṣaʿidtu ilā l-ḥāfilati l-khaṭaʾ. — At first I got on the wrong bus."
    ],
    [
     "A",
     "ثم ماذا؟",
     "thumma mādhā? — Then what?"
    ],
    [
     "B",
     "نزلت على الفور، وفجأة بدأ المطر.",
     "nazaltu ʿalā l-fawr, wa-fajʾatan badaʾa l-maṭar. — I got off immediately, and suddenly it started to rain."
    ],
    [
     "A",
     "وماذا فعلت بعد ذلك؟",
     "wa-mādhā faʿalta baʿda dhālik? — And what did you do after that?"
    ],
    [
     "B",
     "ركبت سيارة أجرة، لكن السائق لم يعرف الطريق.",
     "rakibtu sayyārata ujra, lākinna s-sāʾiqa lam yaʿrifi ṭ-ṭarīq. — I took a taxi, but the driver didn’t know the way."
    ],
    [
     "A",
     "من فضلك اتصل بي قبل أن تأتي!",
     "min faḍlika ttaṣil bī qabla an taʾtiya! — Please phone me before you come!"
    ],
    [
     "B",
     "حسنا. سأتصل بك في المرة القادمة.",
     "ḥasanan. sa-attaṣilu bika fī l-marrati l-qādima. — All right. I’ll call you next time."
    ]
   ],
   "qs": [
    {
     "q": "What was B’s first mistake?",
     "a": [
      "he got on the wrong bus",
      "the wrong bus",
      "wrong bus"
     ]
    },
    {
     "q": "What was the problem with the taxi driver?",
     "a": [
      "he didn’t know the way",
      "did not know the way"
     ]
    },
    {
     "q": "What does A want B to do next time?",
     "a": [
      "call before coming",
      "phone before he comes",
      "call first"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Tell the story of a journey on which something went wrong. Write 80–120 words in Arabic: how it began, what happened suddenly, what you did after that, and how it ended.",
   "sub": "Orders the events with في البداية, ثم, بعد ذلك and أخيرا, uses past verbs, and includes one بعد أن with a past verb and one قبل أن with a present (subjunctive) verb.",
   "use": [
    "فجأة",
    "بعد أن",
    "قبل أن"
   ],
   "model": [
    "ذهبت إلى المحطة في الصباح لأني أردت زيارة أختي في القرية. في البداية كان كل شيء على ما يرام. وصلت الحافلة في الوقت، ثم جلست بجانب النافذة وبدأت أقرأ كتابا. بعد أن غادرنا المدينة، توقفت الحافلة فجأة ثم نزل السائق. عاد بعد دقائق وقال: «آسف، لا يمكننا الذهاب بهذه الحافلة.» كان الجو باردا، وكانت معنا امرأة عجوز عندها شاي ساخن. شربنا الشاي معها وتحدثنا كثيرا. انتظرنا ساعة حتى وصلت حافلة أخرى. اتصلت بأختي قبل أن أصل إلى القرية، وقلت لها إني سأتأخر. بعد ذلك ذهبت إلى بيتها، وأخيرا تناولنا العشاء معا.",
    "The model gives each event its own linker, keeps the main verbs in the past, and uses قبل أن أصل with the present form."
   ]
  }
 },
 {
  "level": "B2",
  "title": "مع أن … إلا أن: conceding one point to make another",
  "goal": "Admit a fact and then make a stronger point against it, inside one sentence or across two.",
  "can": [
   "Frame a concession with مع أن or رغم أن and answer it with إلا أن.",
   "Link two sentences with ومع ذلك.",
   "Balance two facts with بينما."
  ],
  "words": [
   [
    "مع أن",
    "although, even though",
    "conj",
    "maʿa anna"
   ],
   [
    "رغم أن",
    "although, despite the fact that",
    "conj",
    "raghma anna"
   ],
   [
    "إلا أن",
    "yet, however (answers a concession)",
    "conj",
    "illā anna"
   ],
   [
    "ومع ذلك",
    "and yet, nevertheless",
    "phrase",
    "wa-maʿa dhālik"
   ],
   [
    "بينما",
    "while, whereas",
    "conj",
    "baynamā"
   ],
   [
    "إنه غني",
    "he is rich",
    "phrase",
    "innahu ghanī"
   ],
   [
    "أفضل ما عندي",
    "my best, the best I have",
    "phrase",
    "afḍala mā ʿindī"
   ],
   [
    "يؤثر على",
    "it affects",
    "v",
    "yuʾaththiru ʿalā"
   ],
   [
    "يحيط بنا",
    "it surrounds us",
    "v",
    "yuḥīṭu binā"
   ],
   [
    "الفهم",
    "understanding",
    "n",
    "al-fahm"
   ],
   [
    "مزدحم",
    "crowded",
    "adj",
    "muzdaḥim"
   ],
   [
    "فرص",
    "opportunities",
    "n",
    "furaṣ"
   ],
   [
    "المدن الكبيرة",
    "big cities",
    "n",
    "al-mudunu l-kabīra"
   ],
   [
    "الحياة اليومية",
    "everyday life",
    "n",
    "al-ḥayātu l-yawmiyya"
   ]
  ],
  "grammar": {
   "title": "Concession: مع أن … إلا أن, ومع ذلك, بينما",
   "summary": "A concession opens with مع أن and the main point answers with إلا أن: مع أني كنت متعبا إلا أني قدمت أفضل ما عندي (“Though I was tired, I did my best”).",
   "body": [
    "**مع أن** introduces the fact you admit. When that clause comes second, it needs no answering word: **لم يشعل النار مع أن الجو كان بارداً** (“Though it was cold, he didn’t light the fire”).",
    "When the admitted fact comes first, Arabic normally answers it. The answer is often **إلا أن**: **مع أني كنت متعبا إلا أني قدمت أفضل ما عندي**. It can also be **فإن**: **مع أن حالته الفيزيائية قد تتغير، فإن حالته الكيميائية …** (“Although its physical state may change, its chemical state …”). English has only one conjunction here, so this second word is easy to forget.",
    "**أن** takes a pronoun ending instead of a separate subject pronoun: **أني** (“that I”), **أنه** (“that he / it”). So you find **إنه غني إلا أنه ليس سعيداً** (“He’s rich, but he isn’t happy”). This sentence also shows that إلا أن can stand alone in the middle, meaning “but”.",
    "**مع ذلك** points back to everything just said: **ليس شخصًا مثاليًا، ولكن مع ذلك أحبه** (“He’s not perfect, but I love him anyway”). At the head of a new sentence it usually appears as **ومع ذلك،** .",
    "**بينما** sets two facts side by side without saying that one surprises you: **توجد غرفة المعيشة في الطابق الأرضي من منزلي الجديد بينما غرفة النوم في الطابق الأول**."
   ],
   "ex": [
    [
     "مع أني كنت متعبا إلا أني قدمت أفضل ما عندي.",
     "maʿa annī kuntu mutʿaban illā annī qaddamtu afḍala mā ʿindī. — Though I was tired, I did my best."
    ],
    [
     "إنه غني إلا أنه ليس سعيداً.",
     "innahu ghaniyyun illā annahu laysa saʿīdan. — He’s rich, but he isn’t happy."
    ],
    [
     "لم يشعل النار مع أن الجو كان بارداً.",
     "lam yushʿili n-nāra maʿa anna l-jawwa kāna bāridan. — Though it was cold, he didn’t light the fire."
    ],
    [
     "ليس شخصًا مثاليًا، ولكن مع ذلك أحبه.",
     "laysa shakhṣan mithāliyyan, wa-lākin maʿa dhālika uḥibbuh. — He’s not perfect, but I love him anyway."
    ],
    [
     "الوقت شيء يحيط بنا ويؤثر على كلّ ما نقوم به، إلا أنه صعب على الفهم.",
     "al-waqtu shayʾun yuḥīṭu binā wa-yuʾaththiru ʿalā kulli mā naqūmu bih, illā annahu ṣaʿbun ʿalā l-fahm. — Time is something that is all around us and affects everything we do, yet is difficult to understand."
    ],
    [
     "توجد غرفة المعيشة في الطابق الأرضي من منزلي الجديد بينما غرفة النوم في الطابق الأول.",
     "tūjadu ghurfatu l-maʿīshati fī ṭ-ṭābiqi l-arḍiyyi min manzilī l-jadīdi baynamā ghurfatu n-nawmi fī ṭ-ṭābiqi l-awwal. — In my new house, the living room is on the ground floor and the bedroom is on the first floor."
    ]
   ],
   "drills": [
    [
     "Say in Arabic, with إلا أن: He’s rich, but he isn’t happy.",
     [
      "إنه غني إلا أنه ليس سعيداً.",
      "هو غني إلا أنه ليس سعيدا"
     ]
    ],
    [
     "Say in Arabic, as a man, with مع أن … إلا أن: Though I was tired, I did my best.",
     [
      "مع أني كنت متعبا إلا أني قدمت أفضل ما عندي."
     ]
    ],
    [
     "Say in Arabic, putting the main point first: Though it was cold, he didn’t light the fire.",
     [
      "لم يشعل النار مع أن الجو كان بارداً."
     ]
    ],
    [
     "Say in Arabic: He’s not perfect, but I love him anyway.",
     [
      "ليس شخصًا مثاليًا، ولكن مع ذلك أحبه."
     ]
    ],
    [
     "Complete with one form of أن plus “I”: مع أني كنت متعبا إلا … قدمت أفضل ما عندي.",
     [
      "أني",
      "أنني"
     ]
    ]
   ],
   "mistake": [
    "مع أني كنت متعبا وقدمت أفضل ما عندي.",
    "مع أني كنت متعبا إلا أني قدمت أفضل ما عندي.",
    "When the مع أن clause comes first, the main point is answered with إلا أن (or فإن), not with و."
   ]
  },
  "dialogue": {
   "title": "المدينة أم القرية؟ — City or village?",
   "lines": [
    [
     "A",
     "هل ما زلت تريد العيش في القرية؟",
     "hal mā zilta turīdu l-ʿaysha fī l-qarya? — Do you still want to live in the village?"
    ],
    [
     "B",
     "نعم. مع أن المدينة جميلة إلا أني متعب من الضجيج.",
     "naʿam. maʿa anna l-madīnata jamīlatun illā annī mutʿabun mina ḍ-ḍajīj. — Yes. Although the city is beautiful, I’m tired of the noise."
    ],
    [
     "A",
     "لكن في المدن الكبيرة فرص كثيرة، بينما القرية صغيرة.",
     "lākin fī l-muduni l-kabīrati furaṣun kathīra, baynamā l-qaryatu ṣaghīra. — But in big cities there are many opportunities, whereas the village is small."
    ],
    [
     "B",
     "أنت محق. ومع ذلك، لست سعيدا هنا.",
     "anta muḥiqq. wa-maʿa dhālik, lastu saʿīdan hunā. — You’re right. And yet I’m not happy here."
    ],
    [
     "A",
     "والعمل؟ كيف ستصل إلى المكتب؟",
     "wa-l-ʿamal? kayfa sa-taṣilu ilā l-maktab? — And work? How will you get to the office?"
    ],
    [
     "B",
     "بالقطار. إنه مزدحم أحيانا إلا أنه سريع.",
     "bi-l-qiṭār. innahu muzdaḥimun aḥyānan illā annahu sarīʿ. — By train. It’s crowded sometimes, but it’s fast."
    ],
    [
     "A",
     "حسنا. ربما ستعود إلى المدينة بعد شهر!",
     "ḥasanan. rubbamā sa-taʿūdu ilā l-madīnati baʿda shahr! — All right. Maybe you’ll come back to the city after a month!"
    ]
   ],
   "qs": [
    {
     "q": "What is B tired of in the city?",
     "a": [
      "the noise",
      "noise"
     ]
    },
    {
     "q": "What does B concede about the train?",
     "a": [
      "it is sometimes crowded",
      "it is crowded",
      "crowded"
     ]
    }
   ]
  },
  "text": {
   "title": "العيش في مدينة كبيرة — Living in a big city",
   "kind": "Opinion",
   "paras": [
    [
     "يعتقد الكثير من الناس أن الحياة في المدن الكبيرة أفضل. في المدينة فرص عمل كثيرة، كما أن الجامعة قريبة والمستشفى قريب. رغم أن كل هذا صحيح، إلا أن الصورة ليست كاملة.",
     "yaʿtaqidu l-kathīru mina n-nāsi anna l-ḥayāta fī l-muduni l-kabīrati afḍal. fī l-madīnati furaṣu ʿamalin kathīra, kamā anna l-jāmiʿata qarībatun wa-l-mustashfā qarīb. raghma anna kulla hādhā ṣaḥīḥ, illā anna ṣ-ṣūrata laysat kāmila. — Many people believe that life in big cities is better. In the city there are many job opportunities, and the university and the hospital are near. Although all this is true, the picture is not complete."
    ],
    [
     "في مدينتي، يقضي الناس ساعتين في الطريق كل يوم، وهذا يؤثر على الحياة اليومية. كل شيء مزدحم: الشوارع والقطارات والمطاعم. مع أني أعيش هنا منذ سنوات، إلا أني لا أعرف جيراني.",
     "fī madīnatī, yaqḍī n-nāsu sāʿatayni fī ṭ-ṭarīqi kulla yawm, wa-hādhā yuʾaththiru ʿalā l-ḥayāti l-yawmiyya. kullu shayʾin muzdaḥim: ash-shawāriʿu wa-l-qiṭārātu wa-l-maṭāʿim. maʿa annī aʿīshu hunā mundhu sanawāt, illā annī lā aʿrifu jīrānī. — In my city, people spend two hours on the road every day, and this affects everyday life. Everything is crowded: the streets, the trains and the restaurants. Although I have lived here for years, I don’t know my neighbours."
    ],
    [
     "ومع ذلك، لا أريد أن أغادر المدينة الآن. عملي هنا، وكل أصدقائي هنا. ربما أعيش في قرية هادئة بعد سنوات، بينما تبقى ابنتي في المدينة.",
     "wa-maʿa dhālik, lā urīdu an ughādira l-madīnata l-ān. ʿamalī hunā, wa-kullu aṣdiqāʾī hunā. rubbamā aʿīshu fī qaryatin hādiʾatin baʿda sanawāt, baynamā tabqā bnatī fī l-madīna. — And yet I do not want to leave the city now. My work is here, and all my friends are here. Perhaps I will live in a quiet village years from now, while my daughter stays in the city."
    ]
   ],
   "qs": [
    {
     "q": "Which advantages of the city does the writer concede?",
     "a": [
      "job opportunities and a nearby university and hospital",
      "jobs, the university and the hospital",
      "job opportunities"
     ]
    },
    {
     "q": "How long do people spend on the road each day?",
     "a": [
      "two hours",
      "2 hours"
     ]
    },
    {
     "q": "What does the writer decide for now?",
     "a": [
      "to stay in the city",
      "not to leave the city",
      "stay"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Is it better to live in a big city or in a small town? Write 100–150 words in Arabic. Admit at least two good points of the other side before you defend your own choice.",
   "sub": "Contains one concession that opens with مع أن or رغم أن and is answered by إلا أن, one sentence opening with ومع ذلك, and a clear conclusion.",
   "use": [
    "مع أن",
    "إلا أن",
    "بينما"
   ],
   "model": [
    "أعيش في قرية صغيرة، وأنا سعيد بهذا القرار. مع أن فرص العمل في المدن الكبيرة أكثر، إلا أن الحياة هنا أفضل بالنسبة لي. الشوارع هادئة، بينما شوارع المدينة مليئة بالسيارات. والبيوت هنا أرخص أيضا، فقد اشتريت بيتا فيه حديقة بثمن شقة صغيرة في المدينة. أعرف أن المستشفى بعيد، وأن الحافلة لا تأتي دائما في الوقت. وأعترف أيضا بأن الشباب يحبون المدينة لأن فيها جامعات ومسارح ومطاعم كثيرة. ومع ذلك، أعرف كل جيراني، والجميع يعرفني. عندما كنت مريضا في الشتاء الماضي، أحضر لي جاري الطعام كل يوم، وهذا لم يحدث لي قط عندما كنت أعيش في المدينة. ثم إني أستطيع أن أزور المدينة متى أردت. لهذا لا أريد أن أغادر القرية.",
    "The model admits real weaknesses (jobs, hospital, bus) and answers each one before it concludes with لهذا."
   ]
  }
 },
 {
  "level": "B2",
  "title": "أدى إلى، تسبب في، مما: cause and effect",
  "goal": "Explain why something happened and what followed from it, choosing the right verb and linking a chain of events.",
  "can": [
   "Name a cause with بسبب and a result with نتيجة لذلك.",
   "Use أدى إلى and تسبب في with a noun as the result.",
   "Add a consequence to a whole clause with مما."
  ],
  "words": [
   [
    "أدى إلى",
    "it led to",
    "v",
    "addā ilā"
   ],
   [
    "تسبب",
    "it caused (with في)",
    "v",
    "tasabbaba"
   ],
   [
    "نتيجة لذلك",
    "as a result",
    "phrase",
    "natījatan li-dhālik"
   ],
   [
    "مما",
    "which (refers to the whole clause before)",
    "conj",
    "mimmā"
   ],
   [
    "العاصفة",
    "the storm",
    "n",
    "al-ʿāṣifa"
   ],
   [
    "انعدام",
    "complete lack",
    "n",
    "inʿidām"
   ],
   [
    "الأزهار",
    "the flowers",
    "n",
    "al-azhār"
   ],
   [
    "سوء الأحوال الجوية",
    "bad weather conditions",
    "n",
    "sūʾu l-aḥwāli l-jawwiyya"
   ],
   [
    "فشل",
    "failure",
    "n",
    "fashal"
   ],
   [
    "الهبوط",
    "landing",
    "n",
    "al-hubūṭ"
   ],
   [
    "حريق",
    "a fire",
    "n",
    "ḥarīq"
   ],
   [
    "أضرار",
    "damage",
    "n",
    "aḍrār"
   ],
   [
    "الكهرباء",
    "electricity",
    "n",
    "al-kahrabāʾ"
   ],
   [
    "انقطعت",
    "it was cut off",
    "v",
    "inqaṭaʿat"
   ],
   [
    "الاستعداد",
    "preparing, readiness",
    "n",
    "al-istiʿdād"
   ]
  ],
  "grammar": {
   "title": "Chains of cause and effect",
   "summary": "أدى إلى and تسبب في are followed by a noun, not by a clause: تسبب سوء الأحوال الجوية في تعطل عملية البحث، وفشل الهبوط (“Bad weather disrupted the search and made the landing fail”).",
   "body": [
    "**بسبب** comes before a noun that names the cause: **تأخرت بسبب المطر** (“I was late because of the rain”), **ذبلت تلك الأزهار بسبب انعدام الماء** (“Without water, the flowers wilted”).",
    "To start from the cause instead, use a verb. **تسبب في** and **أدى إلى** each need their own preposition, and the result after it is a noun: **تسبب سوء الأحوال الجوية في تعطل عملية البحث، وفشل الهبوط**. The result words **تعطل** and **فشل** are verbal nouns (maṣdars). The same pattern in the present: **يمكن أن تؤدي الأيام الطويلة جدًا في الصيف إلى مشاكل …** (“The very long days in the summer can lead to problems …”).",
    "**مما** lets you add a consequence without starting a new sentence. It refers to everything before it, not to one noun: **جزيئات الماء تُشكل جلداً غير مرئي على سطح الماء مما يسمح لأشياء بالطفو** (“The water molecules make an invisible skin on the water’s surface, which allows things to float”).",
    "Between two sentences, use **ونتيجة لذلك،** (“as a result”): **ونتيجة لذلك، انقرض نوعان من الأسماك** (“As a result, two fish species have become extinct”). After it comes a full clause, here with the verb first."
   ],
   "ex": [
    [
     "تأخرت بسبب المطر.",
     "taʾakhkhartu bi-sababi l-maṭar. — I was late because of the rain."
    ],
    [
     "ذبلت تلك الأزهار بسبب انعدام الماء.",
     "dhabulat tilka l-azhāru bi-sababi nʿidāmi l-māʾ. — Without water, the flowers wilted."
    ],
    [
     "تسبب سوء الأحوال الجوية في تعطل عملية البحث، وفشل الهبوط.",
     "tasabbaba sūʾu l-aḥwāli l-jawwiyyati fī taʿaṭṭuli ʿamaliyyati l-baḥth, wa-fashali l-hubūṭ. — Bad weather disrupted the search and made the landing fail."
    ],
    [
     "يمكن أن تؤدي الأيام الطويلة جدًا في الصيف إلى مشاكل في الحصول على قسط كافٍ من النوم والمشكلات الصحية المرتبطة.",
     "yumkinu an tuʾaddiya l-ayyāmu ṭ-ṭawīlatu jiddan fī ṣ-ṣayfi ilā mashākila fī l-ḥuṣūli ʿalā qisṭin kāfin mina n-nawmi wa-l-mushkilāti ṣ-ṣiḥḥiyyati l-murtabiṭa. — The very long days in the summer can lead to problems getting sufficient sleep and associated health issues."
    ],
    [
     "جزيئات الماء تُشكل جلداً غير مرئي على سطح الماء مما يسمح لأشياء بالطفو على سطح الماء مثل الإبرة.",
     "juzayʾātu l-māʾi tushakkilu jildan ghayra marʾiyyin ʿalā saṭḥi l-māʾi mimmā yasmaḥu li-ashyāʾa bi-ṭ-ṭafwi ʿalā saṭḥi l-māʾi mithla l-ibra. — The water molecules make an invisible skin on the water’s surface that allows things like the needle to float on top of the water."
    ]
   ],
   "drills": [
    [
     "Say in Arabic: I was late because of the rain.",
     [
      "تأخرت بسبب المطر."
     ]
    ],
    [
     "Say in Arabic: We were late because of the storm.",
     [
      "تأخرنا بسبب العاصفة."
     ]
    ],
    [
     "Say in Arabic, using انعدام: Without water, the flowers wilted. (those flowers)",
     [
      "ذبلت تلك الأزهار بسبب انعدام الماء."
     ]
    ],
    [
     "Complete with the right preposition: تسبب سوء الأحوال الجوية … تعطل عملية البحث.",
     [
      "في"
     ]
    ],
    [
     "Complete with the right preposition: يؤدي هذا الطريق … المحطة. (This road leads to the station.)",
     [
      "إلى"
     ]
    ],
    [
     "Say in Arabic as one phrase: As a result,",
     [
      "نتيجة لذلك",
      "ونتيجة لذلك"
     ]
    ]
   ],
   "mistake": [
    "تسبب سوء الأحوال الجوية تعطل عملية البحث.",
    "تسبب سوء الأحوال الجوية في تعطل عملية البحث.",
    "تسبب reaches its result through the preposition في."
   ]
  },
  "dialogue": {
   "title": "بعد العاصفة — After the storm",
   "lines": [
    [
     "A",
     "لماذا تأخرت؟ كنا ننتظرك.",
     "li-mādhā taʾakhkharta? kunnā nantaẓiruk. — Why were you late? We were waiting for you."
    ],
    [
     "B",
     "تأخرنا بسبب العاصفة.",
     "taʾakhkharnā bi-sababi l-ʿāṣifa. — We were late because of the storm."
    ],
    [
     "A",
     "هل كان الوضع خطيرا؟",
     "hal kāna l-waḍʿu khaṭīran? — Was the situation dangerous?"
    ],
    [
     "B",
     "نعم، سقطت شجرة كبيرة على الطريق، مما أدى إلى توقف السيارات.",
     "naʿam, saqaṭat shajaratun kabīratun ʿalā ṭ-ṭarīq, mimmā addā ilā tawaqqufi s-sayyārāt. — Yes, a big tree fell on the road, which brought the cars to a stop."
    ],
    [
     "A",
     "وهنا انقطعت الكهرباء ساعتين.",
     "wa-hunā nqaṭaʿati l-kahrabāʾu sāʿatayn. — And here the electricity was cut off for two hours."
    ],
    [
     "B",
     "هل تسبب ذلك في أضرار؟",
     "hal tasabbaba dhālika fī aḍrār? — Did that cause any damage?"
    ],
    [
     "A",
     "لا، لكن العشاء بارد!",
     "lā, lākinna l-ʿashāʾa bārid! — No, but the dinner is cold!"
    ]
   ],
   "qs": [
    {
     "q": "What stopped the cars?",
     "a": [
      "a tree fell on the road",
      "a big tree on the road",
      "a fallen tree",
      "a tree"
     ]
    },
    {
     "q": "How long was the electricity off?",
     "a": [
      "two hours",
      "2 hours"
     ]
    }
   ]
  },
  "text": {
   "title": "ليلة بلا كهرباء — A night without electricity",
   "kind": "Article",
   "paras": [
    [
     "ضربت عاصفة شديدة المدينة مساء الاثنين. سقطت أشجار كثيرة بسبب الرياح القوية، كما توقفت القطارات حتى الصباح.",
     "ḍarabat ʿāṣifatun shadīdatuni l-madīnata masāʾa l-ithnayn. saqaṭat ashjārun kathīratun bi-sababi r-riyāḥi l-qawiyya, kamā tawaqqafati l-qiṭārātu ḥattā ṣ-ṣabāḥ. — A severe storm hit the city on Monday evening. Many trees fell because of the strong winds, and the trains stopped until morning."
    ],
    [
     "في منتصف الليل، شب حريق صغير بالقرب من المحطة، مما أدى إلى انقطاع الكهرباء في معظم الشوارع. ونتيجة لذلك، بقي المستشفى بدون كهرباء لمدة ساعة.",
     "fī muntaṣafi l-layl, shabba ḥarīqun ṣaghīrun bi-l-qurbi mina l-maḥaṭṭa, mimmā addā ilā nqiṭāʿi l-kahrabāʾi fī muʿẓami sh-shawāriʿ. wa-natījatan li-dhālik, baqiya l-mustashfā bi-dūni kahrabāʾa li-muddati sāʿa. — At midnight a small fire broke out near the station, which led to a power cut in most of the streets. As a result, the hospital was without electricity for an hour."
    ],
    [
     "لا توجد إصابات، لكن الأضرار كبيرة. يقول السكان إن الاستعداد لم يكن كافياً، ويريدون خطة أفضل قبل الشتاء القادم.",
     "lā tūjadu iṣābāt, lākinna l-aḍrāra kabīra. yaqūlu s-sukkānu inna l-istiʿdāda lam yakun kāfiyan, wa-yurīdūna khiṭṭatan afḍala qabla sh-shitāʾi l-qādim. — There are no injuries, but the damage is great. The residents say that preparation was not sufficient, and they want a better plan before next winter."
    ]
   ],
   "qs": [
    {
     "q": "What led to the power cut?",
     "a": [
      "a small fire near the station",
      "a fire near the station",
      "a fire",
      "fire"
     ]
    },
    {
     "q": "Did anyone get hurt?",
     "a": [
      "no",
      "no injuries"
     ]
    },
    {
     "q": "What do the residents want before next winter?",
     "a": [
      "a better plan",
      "better plan"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "تم ويتم: describing procedures without naming who acts",
  "goal": "Describe how something is done or was done when the person doing it does not matter.",
  "can": [
   "Report a finished step with تم + verbal noun.",
   "Describe a routine step with يتم + verbal noun.",
   "Announce a future step with سيتم + verbal noun."
  ],
  "words": [
   [
    "يتم استخدام",
    "… is used",
    "v",
    "yatimmu stikhdām"
   ],
   [
    "تم تغيير",
    "… was changed",
    "v",
    "tamma taghyīr"
   ],
   [
    "سيتم",
    "will be (done)",
    "v",
    "sa-yatimm"
   ],
   [
    "تصوير",
    "filming, photographing",
    "n",
    "taṣwīr"
   ],
   [
    "إضافة",
    "adding, addition",
    "n",
    "iḍāfa"
   ],
   [
    "إرسال",
    "sending",
    "n",
    "irsāl"
   ],
   [
    "فتح تحقيق",
    "opening an inquiry",
    "n",
    "fatḥu taḥqīq"
   ],
   [
    "معالجة",
    "processing, treatment",
    "n",
    "muʿālaja"
   ],
   [
    "أجهزة الحاسوب",
    "computers",
    "n",
    "ajhizatu l-ḥāsūb"
   ],
   [
    "ملفات",
    "files",
    "n",
    "milaffāt"
   ],
   [
    "عنواني الإلكتروني",
    "my e-mail address",
    "n",
    "ʿunwāni l-iliktrūnī"
   ],
   [
    "ما يلي",
    "the following",
    "phrase",
    "mā yalī"
   ],
   [
    "الطلب",
    "the order, the request",
    "n",
    "aṭ-ṭalab"
   ],
   [
    "المخزن",
    "the storeroom, the warehouse",
    "n",
    "al-makhzan"
   ]
  ],
  "grammar": {
   "title": "تم / يتم + verbal noun",
   "summary": "تم with a verbal noun says that something was done without naming who did it: تم تصوير الفيلم في الجزائر (“The movie was shot in Algeria”).",
   "body": [
    "Arabic has a true passive, but unvowelled it often looks like the active. News and instructions often avoid this with **تم** (“was completed”) plus a verbal noun: **تم تصوير الفيلم في الجزائر**, word for word “the filming of the film was completed in Algeria”.",
    "The thing affected follows the verbal noun directly, as the second half of an iḍāfa: **تم تغيير عنواني الإلكتروني إلى ما يلي** (“My e-mail address has been changed as follows”). **تغيير** is the subject of تم, so the verb agrees with the verbal noun and not with the thing affected.",
    "That is why you see **تمت** before a verbal noun ending in ة: **لذا، فمن المرجح أنه تمت إضافة الرمز ببساطة كتسمية** (“So, it is likely that the notation was added simply as a label”). **إضافة** is feminine; **الرمز**, the thing added, is masculine and does not matter.",
    "For routines, use the present **يتم**: **يتم استخدام أجهزة الحاسوب اليوم لمعالجة ملفات الصور والفيديو** (“Computers today are used to manipulate pictures and videos”). For the future, add سـ: **سيتم استعمار المريخ** (“Mars will be colonized”)."
   ],
   "ex": [
    [
     "تم تصوير الفيلم في الجزائر.",
     "tamma taṣwīru l-fīlmi fī l-jazāʾir. — The movie was shot in Algeria."
    ],
    [
     "تم تغيير عنواني الإلكتروني إلى ما يلي.",
     "tamma taghyīru ʿunwāni l-iliktrūniyyi ilā mā yalī. — My e-mail address has been changed as follows."
    ],
    [
     "تم فتح تحقيق من أجل التقصي.",
     "tamma fatḥu taḥqīqin min ajli t-taqaṣṣī. — An inquiry was established to investigate."
    ],
    [
     "لذا، فمن المرجح أنه تمت إضافة الرمز ببساطة كتسمية.",
     "li-dhā, fa-mina l-murajjaḥi annahu tammat iḍāfatu r-ramzi bi-basāṭatin ka-tasmiya. — So, it is likely that the notation was added simply as a label."
    ],
    [
     "يتم استخدام أجهزة الحاسوب اليوم لمعالجة ملفات الصور والفيديو.",
     "yatimmu stikhdāmu ajhizati l-ḥāsūbi l-yawma li-muʿālajati milaffāti ṣ-ṣuwari wa-l-fīdiyū. — Computers today are used to manipulate pictures and videos."
    ],
    [
     "سيتم استعمار المريخ.",
     "sa-yatimmu stiʿmāru l-mirrīkh. — Mars will be colonized."
    ]
   ],
   "drills": [
    [
     "Say in Arabic, with تم: The movie was shot in Algeria.",
     [
      "تم تصوير الفيلم في الجزائر"
     ]
    ],
    [
     "Say in Arabic, with تم: My e-mail address has been changed as follows.",
     [
      "تم تغيير عنواني الإلكتروني إلى ما يلي."
     ]
    ],
    [
     "Choose تم or تمت: … إضافة الرمز.",
     [
      "تمت"
     ]
    ],
    [
     "Choose تم or تمت: … فتح تحقيق.",
     [
      "تم"
     ]
    ],
    [
     "Say in Arabic, with سيتم: Mars will be colonized.",
     [
      "سيتم استعمار المريخ."
     ]
    ],
    [
     "Say in Arabic, with تم and من أجل التقصي: An inquiry was established to investigate.",
     [
      "تم فتح تحقيق من أجل التقصي."
     ]
    ]
   ],
   "mistake": [
    "تم إضافة الرمز.",
    "تمت إضافة الرمز.",
    "The verb agrees with the verbal noun after it, and إضافة is feminine."
   ]
  },
  "dialogue": {
   "title": "أين طلبي؟ — Where is my order?",
   "lines": [
    [
     "A",
     "صباح الخير. طلبت كتابا قبل أسبوع ولم يصل بعد.",
     "ṣabāḥa l-khayr. ṭalabtu kitāban qabla usbūʿin wa-lam yaṣil baʿd. — Good morning. I ordered a book a week ago and it hasn’t arrived yet."
    ],
    [
     "B",
     "لحظة من فضلك. نعم، تم تسجيل الطلب يوم السبت.",
     "laḥẓatan min faḍlik. naʿam, tamma tasjīlu ṭ-ṭalabi yawma s-sabt. — One moment, please. Yes, the order was registered on Saturday."
    ],
    [
     "A",
     "وهل تم إرسال الكتاب؟",
     "wa-hal tamma irsālu l-kitāb? — And was the book sent?"
    ],
    [
     "B",
     "ليس بعد. الكتاب في المخزن، وسيتم إرساله اليوم.",
     "laysa baʿd. al-kitābu fī l-makhzan, wa-sa-yatimmu irsāluhu l-yawm. — Not yet. The book is in the warehouse, and it will be sent today."
    ],
    [
     "A",
     "تم تغيير عنواني الإلكتروني. هل عندكم العنوان الجديد؟",
     "tamma taghyīru ʿunwāni l-iliktrūnī. hal ʿindakumu l-ʿunwānu l-jadīd? — My e-mail address has been changed. Do you have the new address?"
    ],
    [
     "B",
     "لا. من فضلك اكتب العنوان الجديد هنا.",
     "lā. min faḍliki ktubi l-ʿunwāna l-jadīda hunā. — No. Please write the new address here."
    ],
    [
     "A",
     "شكرا. متى سيصل الكتاب؟",
     "shukran. matā sa-yaṣilu l-kitāb? — Thanks. When will the book arrive?"
    ],
    [
     "B",
     "بعد يومين.",
     "baʿda yawmayn. — In two days."
    ]
   ],
   "qs": [
    {
     "q": "Where is the book now?",
     "a": [
      "in the warehouse",
      "the warehouse",
      "in the storeroom"
     ]
    },
    {
     "q": "When will it be sent?",
     "a": [
      "today"
     ]
    },
    {
     "q": "What has changed for customer A?",
     "a": [
      "his e-mail address",
      "e-mail address",
      "the e-mail address"
     ]
    }
   ]
  },
  "text": {
   "title": "كيف يصل الكتاب إليك؟ — How does the book reach you?",
   "kind": "Article",
   "paras": [
    [
     "عندما تطلب كتابا على الإنترنت، تبدأ عملية بسيطة. أولا، يتم تسجيل الطلب، ثم يتم إرسال رسالة إلى عنوانك الإلكتروني.",
     "ʿindamā taṭlubu kitāban ʿalā l-intarnit, tabdaʾu ʿamaliyyatun basīṭa. awwalan, yatimmu tasjīlu ṭ-ṭalab, thumma yatimmu irsālu risālatin ilā ʿunwānika l-iliktrūnī. — When you order a book on the Internet, a simple process begins. First the order is registered, then a message is sent to your e-mail address."
    ],
    [
     "بعد ذلك، يتم البحث عن الكتاب في المخزن. يتم وضع الكتاب في علبة، وتتم إضافة اسمك وعنوانك. في المخازن الكبيرة، يتم استخدام أجهزة الحاسوب في كل مرحلة.",
     "baʿda dhālik, yatimmu l-baḥthu ʿani l-kitābi fī l-makhzan. yatimmu waḍʿu l-kitābi fī ʿulba, wa-tatimmu iḍāfatu smika wa-ʿunwānik. fī l-makhāzini l-kabīra, yatimmu stikhdāmu ajhizati l-ḥāsūbi fī kulli marḥala. — After that, the book is looked for in the warehouse. The book is put in a box, and your name and address are added. In big warehouses, computers are used at every stage."
    ],
    [
     "أخيرا، يتم نقل العلبة إلى مدينتك. إن لم تكن في المنزل، فسيتم ترك العلبة عند أحد الجيران أو في مكتب البريد.",
     "akhīran, yatimmu naqlu l-ʿulbati ilā madīnatik. in lam takun fī l-manzil, fa-sa-yatimmu tarku l-ʿulbati ʿinda aḥadi l-jīrāni aw fī maktabi l-barīd. — Finally, the box is transported to your city. If you are not at home, the box will be left with one of the neighbours or at the post office."
    ]
   ],
   "qs": [
    {
     "q": "What is sent after the order is registered?",
     "a": [
      "a message to your e-mail address",
      "an e-mail",
      "a message"
     ]
    },
    {
     "q": "What is added to the box?",
     "a": [
      "your name and address",
      "name and address"
     ]
    },
    {
     "q": "What happens if you are not at home?",
     "a": [
      "the box is left with a neighbour or at the post office",
      "left with a neighbour",
      "a neighbour or the post office"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Register: formal notices and formal thanks, informal replies",
  "goal": "Write and say the same thing in a formal and an informal register, and switch between them inside one situation.",
  "can": [
   "Write a formal notice with الرجاء + verbal noun or يرجى أن + verb.",
   "Ask, thank and apologise formally with هل لي أن, ممتن and أعتذر.",
   "Switch to an informal reply such as آسف يا رفاق with people you know well."
  ],
  "words": [
   [
    "يرجى",
    "please, it is requested (formal notices)",
    "v",
    "yurjā"
   ],
   [
    "الرجاء",
    "please (formal notices)",
    "n",
    "ar-rajāʾ"
   ],
   [
    "إغلاق",
    "closing",
    "n",
    "ighlāq"
   ],
   [
    "عند الخروج",
    "when going out, on leaving",
    "phrase",
    "ʿinda l-khurūj"
   ],
   [
    "تفضل بالدخول",
    "please come in (formal)",
    "phrase",
    "tafaḍḍal bi-d-dukhūl"
   ],
   [
    "هل لي أن",
    "may I … (formal)",
    "phrase",
    "hal lī an"
   ],
   [
    "جواز سفرك",
    "your passport",
    "n",
    "jawāzu safarik"
   ],
   [
    "أطرح",
    "I put, I pose (a question)",
    "v",
    "aṭraḥ"
   ],
   [
    "سؤالاً",
    "a question",
    "n",
    "suʾālan"
   ],
   [
    "ممتن",
    "grateful",
    "adj",
    "mumtann"
   ],
   [
    "أعتذر",
    "I apologise",
    "v",
    "aʿtadhir"
   ],
   [
    "الإزعاج",
    "the inconvenience",
    "n",
    "al-izʿāj"
   ],
   [
    "يا صاح",
    "mate, buddy (informal)",
    "phrase",
    "yā ṣāḥ"
   ],
   [
    "في المرّة القادمة",
    "next time",
    "phrase",
    "fī l-marrati l-qādima"
   ]
  ],
  "grammar": {
   "title": "Two registers for one message: الرجاء, يرجى and هل لي أن against direct speech",
   "summary": "A formal notice avoids the direct command: الرجاء إغلاق الباب عند الخروج (“Please close the door when you go out”).",
   "body": [
    "To a close friend you can command directly: **أغلق الباب**. A written notice to people you do not know avoids the command. **الرجاء** is followed by a verbal noun: **الرجاء إغلاق الباب عند الخروج**. **يرجى**, literally “it is requested”, can be followed by **أن** and a subjunctive verb: **يرجى أن تقفل الباب عند مغادرتك** (“Please lock the door when you leave”).",
    "Face to face, permission questions mark the formal register. **هل لي أن** (“may I”) suits an official and a visitor: **هل لي أن أرى جواز سفرك؟** (“May I see your passport?”). To introduce a question, say **الآن، اسمح لي أن أطرح عليك سؤالاً** (“Now, let me ask you a question”).",
    "Thanks scale in the same way. Among friends: **شكرا يا رفاق** (“Thank you, guys”). Formally, name your gratitude and its reason: **أنا ممتن للغاية لمساعدتك** (“I’m very grateful for your help”).",
    "So do apologies. **أنا أعتذر** (“I apologize”) is a full statement that suits a visitor or a customer. **آسف يا رفاق. ربّما في المرّة القادمة** (“I’m sorry guys. Maybe next time”) belongs inside the group. The address word settles it: **يا رفاق** and **يا صاح** are for friends, while **سيدي** goes with the formal phrases.",
    "Keep the register consistent inside one message. When you turn from a visitor to a colleague, change all of it: the address word, the verb form and the apology."
   ],
   "ex": [
    [
     "الرجاء إغلاق الباب عند الخروج.",
     "ar-rajāʾu ighlāqu l-bābi ʿinda l-khurūj. — Please close the door when you go out."
    ],
    [
     "يرجى أن تقفل الباب عند مغادرتك.",
     "yurjā an tuqfila l-bāba ʿinda mughādaratik. — Please lock the door when you leave."
    ],
    [
     "هل لي أن أرى جواز سفرك؟",
     "hal lī an arā jawāza safarik? — May I see your passport?"
    ],
    [
     "الآن، اسمح لي أن أطرح عليك سؤالاً.",
     "al-ān, ismaḥ lī an aṭraḥa ʿalayka suʾālan. — Now, let me ask you a question."
    ],
    [
     "أنا ممتن للغاية لمساعدتك.",
     "anā mumtannun li-l-ghāyati li-musāʿadatik. — I’m very grateful for your help."
    ],
    [
     "آسف يا رفاق. ربّما في المرّة القادمة.",
     "āsif yā rifāq. rubbamā fī l-marrati l-qādima. — I’m sorry guys. Maybe next time."
    ]
   ],
   "drills": [
    [
     "Write a formal notice for a public building, beginning with الرجاء: Please close the door when you go out.",
     [
      "الرجاء إغلاق الباب عند الخروج."
     ]
    ],
    [
     "Write a formal notice, beginning with يرجى أن: Please lock the door when you leave.",
     [
      "يرجى أن تقفل الباب عند مغادرتك."
     ]
    ],
    [
     "You are an official speaking to a traveller. Ask formally, with هل لي أن: May I see your passport?",
     [
      "هل لي أن أرى جواز سفرك؟"
     ]
    ],
    [
     "As a man, thank someone formally, using ممتن: I’m very grateful for your help.",
     [
      "أنا ممتن للغاية لمساعدتك."
     ]
    ],
    [
     "Turn down a plan with a group of friends, as a man: I’m sorry guys. Maybe next time.",
     [
      "آسف يا رفاق. ربّما في المرّة القادمة.",
      "آسف يا رفاق. ربما في المرة القادمة."
     ]
    ],
    [
     "Tell a male friend informally, using يا صاح: I’ll help you, buddy.",
     [
      "سأساعدك يا صاح."
     ]
    ]
   ],
   "mistake": [
    "الرجاء تغلق الباب عند الخروج.",
    "الرجاء إغلاق الباب عند الخروج.",
    "In the notice, الرجاء is followed by the verbal noun إغلاق, not by a present verb."
   ]
  },
  "dialogue": {
   "title": "موظف بين زائر وزميل — An employee between a visitor and a colleague",
   "lines": [
    [
     "A",
     "تفضل بالدخول، سيدي. هل لي أن أرى جواز سفرك؟",
     "tafaḍḍal bi-d-dukhūl, sayyidī. hal lī an arā jawāza safarik? — Please come in, sir. May I see your passport?"
    ],
    [
     "B",
     "طبعا. أعتذر، لقد وصلت متأخرا.",
     "ṭabʿan. aʿtadhir, laqad waṣaltu mutaʾakhkhiran. — Of course. I apologise, I have arrived late."
    ],
    [
     "A",
     "الآن، اسمح لي أن أطرح عليك سؤالاً. متى وصلت إلى المدينة؟",
     "al-ān, ismaḥ lī an aṭraḥa ʿalayka suʾālan. matā waṣalta ilā l-madīna? — Now, let me ask you a question. When did you arrive in the city?"
    ],
    [
     "C",
     "مرحبا يا صاح! هل ستأتي إلى الحفلة؟",
     "marḥaban yā ṣāḥ! hal sa-taʾtī ilā l-ḥafla? — Hi mate! Are you coming to the party?"
    ],
    [
     "A",
     "آسف يا صاح. ربّما في المرّة القادمة.",
     "āsif yā ṣāḥ. rubbamā fī l-marrati l-qādima. — Sorry mate. Maybe next time."
    ],
    [
     "A",
     "أعتذر عن الإزعاج، سيدي. تفضّل بالجلوس إذا سمحت.",
     "aʿtadhiru ʿani l-izʿāj, sayyidī. tafaḍḍal bi-l-julūsi idhā samaḥt. — I apologise for the disturbance, sir. Please have a seat."
    ],
    [
     "B",
     "لا مشكلة. وصلت البارحة. أنا ممتن للغاية لمساعدتك.",
     "lā mushkila. waṣaltu l-bāriḥa. anā mumtannun li-l-ghāyati li-musāʿadatik. — No problem. I arrived last night. I’m very grateful for your help."
    ]
   ],
   "qs": [
    {
     "q": "Judging by how A speaks to him, is B a friend or a visitor?",
     "a": [
      "a visitor",
      "visitor"
     ]
    },
    {
     "q": "What does C invite A to?",
     "a": [
      "a party",
      "the party"
     ]
    },
    {
     "q": "Which address does A use for C but not for B?",
     "a": [
      "يا صاح",
      "ya sah",
      "mate"
     ]
    }
   ]
  },
  "text": {
   "title": "رسالتان عن باب واحد — Two messages about one door",
   "kind": "Letter",
   "paras": [
    [
     "إلى جميع السكان: سيتم إغلاق الباب الرئيسي يوم الاثنين من أجل الإصلاح. الرجاء استخدام الباب الخلفي عند الدخول أو الخروج.",
     "ilā jamīʿi s-sukkān: sa-yatimmu ighlāqu l-bābi r-raʾīsiyyi yawma l-ithnayni min ajli l-iṣlāḥ. ar-rajāʾu stikhdāmu l-bābi l-khalfiyyi ʿinda d-dukhūli awi l-khurūj. — To all residents: the main door will be closed on Monday for repairs. Please use the back door when entering or leaving."
    ],
    [
     "يرجى إغلاق الباب الخلفي بهدوء بعد منتصف الليل. نحن ممتنون لكم، ونأسف على الإزعاج. إدارة المبنى.",
     "yurjā ighlāqu l-bābi l-khalfiyyi bi-hudūʾin baʿda muntaṣafi l-layl. naḥnu mumtannūna lakum, wa-naʾsafu ʿalā l-izʿāj. idāratu l-mabnā. — Please close the back door quietly after midnight. We are grateful to you, and we regret the inconvenience. The building management."
    ],
    [
     "مرحبا يا صاح! هل قرأت رسالة الإدارة؟ الباب الكبير مقفل يوم الاثنين، فلا تنس مفتاح الباب الآخر! من فضلك أغلق الباب بهدوء هذه المرة، فأنا أريد أن أنام!",
     "marḥaban yā ṣāḥ! hal qaraʾta risālata l-idāra? al-bābu l-kabīru muqfalun yawma l-ithnayn, fa-lā tansa miftāḥa l-bābi l-ākhar! min faḍlika aghliqi l-bāba bi-hudūʾin hādhihi l-marra, fa-anā urīdu an anām! — Hi mate! Have you read the management’s message? The big door is locked on Monday, so don’t forget the key to the other door! Please close the door quietly this time, because I want to sleep!"
    ]
   ],
   "qs": [
    {
     "q": "Why will the main door be closed?",
     "a": [
      "for repairs",
      "repairs"
     ]
    },
    {
     "q": "What does the management ask for after midnight?",
     "a": [
      "to close the back door quietly",
      "close the door quietly",
      "quiet"
     ]
    },
    {
     "q": "What personal reason does the neighbour give for the same request?",
     "a": [
      "he wants to sleep",
      "wants to sleep",
      "sleep"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You work at a hotel reception. A traveller you have never met arrives late at night. Ask him, in the register his situation calls for, to let you see his passport.",
    "criteria": [
     "Uses a permission question such as هل لي أن, not a command",
     "Uses no informal address such as يا صاح or يا رفاق",
     "Names the passport with جواز سفر"
    ],
    "model": [
     "هل لي أن أرى جواز سفرك؟",
     "hal lī an arā jawāza safarik? — May I see your passport?"
    ],
    "evidence": [
     "هل لي أن أُلقي نظرة على جواز سفرك؟",
     "hal lī an ulqiya naẓratan ʿalā jawāzi safarik? — May I look at your passport?"
    ]
   },
   {
    "prompt": "Your football friends, all people of your own age, message you at work: they want to meet tonight. You cannot come. Answer the group in the register you share.",
    "criteria": [
     "Apologises with آسف (a woman: آسفة) rather than a formal statement",
     "Addresses the group with يا رفاق",
     "Leaves the door open with “maybe next time”"
    ],
    "model": [
     "آسف يا رفاق. ربّما في المرّة القادمة.",
     "āsif yā rifāq. rubbamā fī l-marrati l-qādima. — I’m sorry guys. Maybe next time."
    ],
    "evidence": [
     "شكرا يا رفاق.",
     "shukran yā rifāq. — Thank you, guys."
    ]
   },
   {
    "prompt": "You look after a shared office. First write the notice that will hang on the door for visitors: they should close it when they go out. Then a close male friend leaves the door open: tell him to close it, in the register you use with him.",
    "criteria": [
     "The notice uses الرجاء + verbal noun or يرجى, with no direct command",
     "The words to the friend use the direct command أغلق",
     "Only the friend is addressed with يا صاح"
    ],
    "model": [
     "الرجاء إغلاق الباب عند الخروج. أغلق الباب يا صاح!",
     "ar-rajāʾu ighlāqu l-bābi ʿinda l-khurūj. aghliqi l-bāba yā ṣāḥ! — Please close the door when you go out. Close the door, mate!"
    ],
    "evidence": [
     "الرجاء إغلاق الباب عند الخروج.",
     "ar-rajāʾu ighlāqu l-bābi ʿinda l-khurūj. — Please close the door when you go out."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "شهد انخفاضا: describing figures and trends precisely",
  "goal": "Report a change in figures precisely, compare two periods, and keep the figure apart from its explanation.",
  "can": [
   "Turn a trend verb into a report noun: انخفض becomes شهد … انخفاضا.",
   "State a total with بلغ, a range with تتراوح بين and a difference with بمقدار.",
   "Mark a projection with من المتوقع أن."
  ],
  "words": [
   [
    "شهد",
    "it saw, it witnessed (a change)",
    "v",
    "shahida"
   ],
   [
    "انخفاضا",
    "a drop, a decrease",
    "n",
    "inkhifāḍan"
   ],
   [
    "انخفض",
    "it dropped",
    "v",
    "inḵafaḍa"
   ],
   [
    "الإنتاج",
    "production",
    "n",
    "al-intāj"
   ],
   [
    "الزّراعي",
    "agricultural",
    "adj",
    "az-zirāʿī"
   ],
   [
    "بلغ عدد",
    "the number of … reached",
    "phrase",
    "balagha ʿadadu"
   ],
   [
    "رقم",
    "figure, number",
    "n",
    "raqm"
   ],
   [
    "من المتوقع أن",
    "it is expected that",
    "phrase",
    "mina l-mutawaqqaʿi an"
   ],
   [
    "تتراوح",
    "it ranges",
    "v",
    "tatarāwaḥu"
   ],
   [
    "التقديرات",
    "estimates",
    "n",
    "at-taqdīrāt"
   ],
   [
    "بمقدار",
    "by (an amount)",
    "prep",
    "bi-miqdār"
   ],
   [
    "في المائة",
    "per cent",
    "phrase",
    "fī l-miʾa"
   ],
   [
    "زيادة",
    "an increase",
    "n",
    "ziyāda"
   ],
   [
    "مقارنةً",
    "compared (with بـ)",
    "adv",
    "muqāranatan"
   ],
   [
    "العجز",
    "deficit",
    "n",
    "al-ʿajz"
   ]
  ],
  "grammar": {
   "title": "Figures and trends: verb, report noun, range and difference",
   "summary": "Reports often pack a change into a noun after شهد: شهد الإنتاج الزّراعي انخفاضا شديدا في الجزائر (“Agricultural production fell sharply in Algeria”).",
   "body": [
    "The same fact can be told in two ways. With a verb: **انخفض الإنتاج الزّراعي في الجزائر** (“Agricultural production decreased in Algeria”). With **شهد** (“saw, witnessed”) and a verbal noun: **شهد الإنتاج الزّراعي انخفاضا شديدا في الجزائر**. The noun version gives you a place for an adjective, here **شديدا** (“sharp”). The noun and its adjective are both indefinite accusative, because انخفاضا is the object of شهد.",
    "A total uses **بلغ** (“reached”): **بلغ عدد القتلى 15 على الأقل، وهو رقم من المتوقع أن يستمر بالارتفاع** (“The death toll is at least 15, a figure which is expected to rise”). Look at how carefully this sentence is built: **على الأقل** limits the figure, **وهو رقم** picks the figure up again, and **من المتوقع أن** turns the rise into a projection.",
    "When sources disagree, give the range with **تتراوح بين … و…**: **وتتراوح التقديرات بين 340 مليون و500 مليون متحدث، وما يصل إلى 800 مليون شخص يمكنهم فهم اللغة**. The subject is **التقديرات** (“the estimates”), a non-human plural, so the verb is feminine singular.",
    "**بمقدار** states the size of the difference, not the new total: **زادت نسبة من يعارضون أن تصبح أستراليا جمهورية بمقدار 8 في المائة منذ عام 2008** (“those who oppose Australia becoming a republic grew by 8 per cent since 2008”). The full sentence opens with **من بين 1,400 شخص**, so the reader knows how many people were asked."
   ],
   "ex": [
    [
     "انخفض الإنتاج الزّراعي في الجزائر.",
     "inkhafaḍa l-intāju z-zirāʿiyyu fī l-jazāʾir. — Agricultural production decreased in Algeria."
    ],
    [
     "شهد الإنتاج الزّراعي انخفاضا شديدا في الجزائر.",
     "shahida l-intāju z-zirāʿiyyu nkhifāḍan shadīdan fī l-jazāʾir. — Agricultural production fell sharply in Algeria."
    ],
    [
     "بلغ عدد القتلى 15 على الأقل، وهو رقم من المتوقع أن يستمر بالارتفاع.",
     "balagha ʿadadu l-qatlā 15 ʿalā l-aqall, wa-huwa raqmun mina l-mutawaqqaʿi an yastamirra bi-l-irtifāʿ. — The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "وتتراوح التقديرات بين 340 مليون و500 مليون متحدث، وما يصل إلى 800 مليون شخص يمكنهم فهم اللغة.",
     "wa-tatarāwaḥu t-taqdīrātu bayna 340 milyūn wa-500 milyūn mutaḥaddith, wa-mā yaṣilu ilā 800 milyūn shakhṣin yumkinuhum fahmu l-lugha. — Estimates range from 340 million to 500 million speakers, and as many as 800 million people can understand the language."
    ],
    [
     "لقد زاد العجز التّجاري الجزائري.",
     "laqad zāda l-ʿajzu t-tijāriyyu l-jazāʾirī. — Algeria’s trade deficit has increased."
    ],
    [
     "من بين 1,400 شخص شملهم استطلاع ما قبل الانتخابات الفيدرالية لعام 2010، زادت نسبة من يعارضون أن تصبح أستراليا جمهورية بمقدار 8 في المائة منذ عام 2008.",
     "min bayni 1,400 shakhṣin shamilahumu stiṭlāʿu mā qabla l-intikhābāti l-fīdirāliyyati li-ʿāmi 2010, zādat nisbatu man yuʿāriḍūna an tuṣbiḥa Usturāliyā jumhūriyyatan bi-miqdāri 8 fī l-miʾati mundhu ʿāmi 2008. — Out of 1,400 people polled prior to the 2010 federal election, those who oppose Australia becoming a republic grew by 8 per cent since 2008."
    ]
   ],
   "drills": [
    [
     "Say in Arabic, with a verb and الزّراعي: Agricultural production decreased in Algeria.",
     [
      "انخفض الإنتاج الزّراعي في الجزائر.",
      "انخفض الإنتاج الزراعي في الجزائر"
     ]
    ],
    [
     "Say the same as a report, with شهد and شديدا: Agricultural production fell sharply in Algeria.",
     [
      "شهد الإنتاج الزّراعي انخفاضا شديدا في الجزائر.",
      "شهد الإنتاج الزراعي انخفاضا شديدا في الجزائر"
     ]
    ],
    [
     "Say in Arabic, with لقد: Algeria’s trade deficit has increased.",
     [
      "لقد زاد العجز التّجاري الجزائري.",
      "لقد زاد العجز التجاري الجزائري"
     ]
    ],
    [
     "Complete with the form of يتراوح that agrees with التقديرات: … التقديرات بين 340 مليون و500 مليون متحدث.",
     [
      "تتراوح",
      "وتتراوح"
     ]
    ],
    [
     "Complete with the word that marks the size of the difference: زادت النسبة … 8 في المائة.",
     [
      "بمقدار"
     ]
    ]
   ],
   "mistake": [
    "شهد الإنتاج الزّراعي انخفاض شديد.",
    "شهد الإنتاج الزّراعي انخفاضا شديدا.",
    "The change is the object of شهد, so the indefinite noun and its adjective take the accusative -an."
   ]
  },
  "dialogue": {
   "title": "ماذا تقول الأرقام؟ — What do the figures say?",
   "lines": [
    [
     "A",
     "هل قرأت التقرير؟ انخفض عدد الزوار مجددا.",
     "hal qaraʾta t-taqrīr? inkhafaḍa ʿadadu z-zuwwāri mujaddadan. — Have you read the report? The number of visitors has dropped again."
    ],
    [
     "B",
     "كم بلغ العدد هذا العام؟",
     "kam balagha l-ʿadadu hādhā l-ʿām? — What did the number reach this year?"
    ],
    [
     "A",
     "9000 زائر، مقارنةً بـ 12000 زائر في العام الماضي.",
     "9000 zāʾir, muqāranatan bi-12000 zāʾirin fī l-ʿāmi l-māḍī. — 9,000 visitors, compared with 12,000 visitors last year."
    ],
    [
     "B",
     "إذن انخفض العدد بمقدار الربع. هذا ليس انخفاضا صغيرا.",
     "idhan inkhafaḍa l-ʿadadu bi-miqdāri r-rubʿ. hādhā laysa nkhifāḍan ṣaghīran. — So the number dropped by a quarter. That is not a small drop."
    ],
    [
     "A",
     "صحيح، لكن من المتوقع أن يزيد العدد في الربيع.",
     "ṣaḥīḥ, lākin mina l-mutawaqqaʿi an yazīda l-ʿadadu fī r-rabīʿ. — True, but the number is expected to increase in the spring."
    ],
    [
     "B",
     "وما هي التقديرات؟",
     "wa-mā hiya t-taqdīrāt? — And what are the estimates?"
    ],
    [
     "A",
     "تتراوح بين زيادة صغيرة وزيادة كبيرة جدا.",
     "tatarāwaḥu bayna ziyādatin ṣaghīratin wa-ziyādatin kabīratin jiddan. — They range from a small increase to a very large one."
    ],
    [
     "B",
     "هذا يعني أنه لا أحد يعلم!",
     "hādhā yaʿnī annahu lā aḥada yaʿlam! — That means that no one knows!"
    ]
   ],
   "qs": [
    {
     "q": "By how much did the number of visitors drop?",
     "a": [
      "by a quarter",
      "a quarter",
      "3000",
      "25 per cent"
     ]
    },
    {
     "q": "What does B conclude from the wide range of estimates?",
     "a": [
      "no one knows",
      "nobody knows"
     ]
    }
   ]
  },
  "text": {
   "title": "تقرير قصير عن مكتبة — A short report on a library",
   "kind": "Article",
   "paras": [
    [
     "بلغ عدد الزوار هذا العام 9000 زائر، مقارنةً بـ 12000 زائر في العام الماضي، أي أن العدد انخفض بمقدار الربع. وقد شهد شهر مارس أكبر انخفاض.",
     "balagha ʿadadu z-zuwwāri hādhā l-ʿāma 9000 zāʾir, muqāranatan bi-12000 zāʾirin fī l-ʿāmi l-māḍī, ay anna l-ʿadada nkhafaḍa bi-miqdāri r-rubʿ. wa-qad shahida shahru māris akbara nkhifāḍ. — The number of visitors this year reached 9,000, compared with 12,000 last year; that is, the number dropped by a quarter. The month of March saw the biggest drop."
    ],
    [
     "وعلى النقيض، شهد استخدام الكتب الإلكترونية زيادة كبيرة، فقد زادت نسبة من يستخدمونها من 20 في المائة إلى 40 في المائة. تتراوح أعمار معظم هؤلاء بين 18 و30 سنة.",
     "wa-ʿalā n-naqīḍ, shahida stikhdāmu l-kutubi l-iliktrūniyyati ziyādatan kabīra, fa-qad zādat nisbatu man yastakhdimūnahā min 20 fī l-miʾati ilā 40 fī l-miʾa. tatarāwaḥu aʿmāru muʿẓami hāʾulāʾi bayna 18 wa-30 sana. — In contrast, the use of electronic books saw a large increase: the share of those who use them grew from 20 per cent to 40 per cent. The ages of most of these people range from 18 to 30."
    ],
    [
     "قد يكون السبب إغلاق محطة القطار القريبة في شهر مارس، إلا أن الأرقام وحدها لا تؤكد ذلك. من المتوقع أن يستمر الانخفاض حتى الربيع، أما بعد ذلك فالتقديرات مختلفة.",
     "qad yakūnu s-sababu ighlāqa maḥaṭṭati l-qiṭāri l-qarībati fī shahri māris, illā anna l-arqāma waḥdahā lā tuʾakkidu dhālik. mina l-mutawaqqaʿi an yastamirra l-inkhifāḍu ḥattā r-rabīʿ, ammā baʿda dhālika fa-t-taqdīrātu mukhtalifa. — The reason may be the closure of the nearby train station in March, but the figures alone do not confirm that. The drop is expected to continue until spring; after that, the estimates differ."
    ]
   ],
   "qs": [
    {
     "q": "What grew while the number of visitors dropped?",
     "a": [
      "the use of electronic books",
      "electronic books",
      "e-books"
     ]
    },
    {
     "q": "Does the report present the station closure as a proven cause?",
     "a": [
      "no",
      "no, only as a possible cause",
      "only possible"
     ]
    },
    {
     "q": "Until when is the drop expected to continue?",
     "a": [
      "spring",
      "until spring"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "أفاد، زُعم، أكد، نفى: whose claim is it?",
  "goal": "Report news so that the reader always knows who makes each claim and how far you stand behind it.",
  "can": [
   "Name a source with أفادت التقارير and بحسب.",
   "Keep your distance with زُعم and يُعتقد.",
   "Distinguish confirming (أكد), adding (أضاف), pointing out (أشار) and denying (نفى)."
  ],
  "words": [
   [
    "أفادت التقارير",
    "reports said",
    "phrase",
    "afādati t-taqārīr"
   ],
   [
    "وبحسب",
    "and according to",
    "prep",
    "wa-bi-ḥasab"
   ],
   [
    "زُعم",
    "it was alleged",
    "v",
    "zuʿima"
   ],
   [
    "يُعتقد",
    "it is believed",
    "v",
    "yuʿtaqadu"
   ],
   [
    "أكد",
    "he confirmed",
    "v",
    "ʔakkada"
   ],
   [
    "نفى",
    "he denied",
    "v",
    "nafā"
   ],
   [
    "أشار",
    "he pointed out",
    "v",
    "ʔašāra"
   ],
   [
    "وأضاف",
    "and he added",
    "v",
    "wa-aḍāfa"
   ],
   [
    "المتحدث باسم",
    "the spokesman for",
    "n",
    "al-mutaḥaddithu bi-smi"
   ],
   [
    "رسمياً",
    "officially",
    "adv",
    "rasmiyyan"
   ],
   [
    "تحقيق",
    "an investigation",
    "n",
    "taḥqīq"
   ],
   [
    "حالة مستقرة",
    "a stable condition",
    "n",
    "ḥāla mustaqirra"
   ],
   [
    "تنفيذ الخطة",
    "carrying out the plan",
    "n",
    "tanfīdhu l-khiṭṭa"
   ],
   [
    "رائحة كريهة",
    "a bad smell",
    "n",
    "rāʾiḥa karīha"
   ],
   [
    "المصنع",
    "the factory",
    "n",
    "al-maṣnaʿ"
   ]
  ],
  "grammar": {
   "title": "Source and distance: from أكد to زُعم",
   "summary": "The reporting verb shows how far the writer commits: أفادت التقارير أنه يوجد في المنطقة حوالي 9400 منزل بدون ماء (“It is reported that some 9400 homes in the region are without water”).",
   "body": [
    "**أفاد** (“reported”) passes a claim on and leaves it with its source. The subject can be the reports themselves: **أفادت التقارير أنه يوجد في المنطقة حوالي 9400 منزل بدون ماء وحوالي 100 منزل بلا كهرباء**.",
    "The passives **زُعم** (“it was alleged”) and **يُعتقد** (“it is believed”) name no source at all. With زُعم the writer does not vouch for the claim: **زُعم أن الرجل قاد سيارة …** (“The man allegedly drove a vehicle …”). **يُعتقد** suits a likely but unproven explanation: **ويُعتقد أنه كان نتيجةً لنيران عدائية** (“and is believed to have been the result of hostile fire”). If you drop these verbs when you summarise, you turn an allegation into a fact.",
    "**أكد** (“confirmed”) names a source that takes responsibility: **أكد هاميلتون أن مستشفى جامعة هوارد استقبل المريض في حالة مستقرة**. **أشار** (“pointed out”) adds a consideration: **أشار أن تنفيذ الخطة سيكلف الكثير من المال** (“He pointed out that the plan would cost a lot of money”). You will also meet it with إلى: **أشار إلى أن**.",
    "**نفى** (“denied”) takes a direct object and needs no extra negative: **نفى زيري هذا** (“Ziri denied this”). A denial is also a claim, so it too needs its source: a factory’s denial does not prove that nothing happened."
   ],
   "ex": [
    [
     "أفادت التقارير أنه يوجد في المنطقة حوالي 9400 منزل بدون ماء وحوالي 100 منزل بلا كهرباء.",
     "afādati t-taqārīru annahu yūjadu fī l-minṭaqati ḥawālay 9400 manzilin bi-dūni māʾin wa-ḥawālay 100 manzilin bi-lā kahrabāʾ. — It is reported that some 9400 homes in the region are without water and approximately 100 without electricity."
    ],
    [
     "وقع حادث التحطم في أعالي التضاريس الجبلية، ويُعتقد أنه كان نتيجةً لنيران عدائية.",
     "waqaʿa ḥādithu t-taḥaṭṭumi fī aʿālī t-taḍārīsi l-jabaliyya, wa-yuʿtaqadu annahu kāna natījatan li-nīrānin ʿidāʾiyya. — The crash occurred high up in mountainous terrain, and is believed to have been the result of hostile fire."
    ],
    [
     "زُعم أن الرجل قاد سيارة ذات ثلاث عجلات ملغمة بالمتفجرات وسط حشد من الناس.",
     "zuʿima anna r-rajula qāda sayyāratan dhāta thalāthi ʿajalātin mulaghghamatan bi-l-mutafajjirāti wasṭa ḥashdin mina n-nās. — The man allegedly drove a three-wheeled vehicle armed with explosives into a crowd."
    ],
    [
     "أكد هاميلتون أن مستشفى جامعة هوارد استقبل المريض في حالة مستقرة.",
     "akkada Hāmiltun anna mustashfā jāmiʿati Hāwārd istaqbala l-marīḍa fī ḥālatin mustaqirra. — Hamilton confirmed Howard University Hospital admitted the patient in stable condition."
    ],
    [
     "أشار أن تنفيذ الخطة سيكلف الكثير من المال.",
     "ashāra anna tanfīdha l-khiṭṭati sa-yukallifu l-kathīra mina l-māl. — He pointed out that the plan would cost a lot of money."
    ],
    [
     "نفى زيري هذا.",
     "nafā Zīrī hādhā. — Ziri denied this."
    ]
   ],
   "drills": [
    [
     "Say in Arabic: Ziri denied this.",
     [
      "نفى زيري هذا."
     ]
    ],
    [
     "Say in Arabic, with أشار and تنفيذ: He pointed out that the plan would cost a lot of money.",
     [
      "أشار أن تنفيذ الخطة سيكلف الكثير من المال.",
      "أشار إلى أن تنفيذ الخطة سيكلف الكثير من المال."
     ]
    ],
    [
     "You have an accusation with no proof and no named source. Complete with the passive verb “it was alleged”: … أن الرجل قاد سيارة وسط حشد من الناس.",
     [
      "زُعم"
     ]
    ],
    [
     "Hamilton takes responsibility for the statement. Complete with the verb “confirmed”: … هاميلتون أن مستشفى جامعة هوارد استقبل المريض.",
     [
      "أكد"
     ]
    ],
    [
     "Complete with the feminine verb “reported”: … التقارير أنه يوجد في المنطقة حوالي 9400 منزل بدون ماء.",
     [
      "أفادت"
     ]
    ]
   ],
   "mistake": [
    "نفى زيري أنه لم يسرق المال.",
    "نفى زيري أنه سرق المال.",
    "For “Ziri denied that he stole the money”: نفى already carries the negative, so a second negative reverses the meaning."
   ]
  },
  "dialogue": {
   "title": "هل هذا الخبر صحيح؟ — Is this news true?",
   "lines": [
    [
     "A",
     "هل سمعت؟ المصنع قتل الأسماك في النهر!",
     "hal samiʿt? al-maṣnaʿu qatala l-asmāka fī n-nahr! — Have you heard? The factory killed the fish in the river!"
    ],
    [
     "B",
     "من قال ذلك؟",
     "man qāla dhālik? — Who said that?"
    ],
    [
     "A",
     "أفادت التقارير أن الأسماك ماتت.",
     "afādati t-taqārīru anna l-asmāka mātat. — Reports said that the fish died."
    ],
    [
     "B",
     "هذا شيء آخر. هل أكد أحد السبب؟",
     "hādhā shayʾun ākhar. hal akkada aḥaduni s-sabab? — That’s something else. Has anyone confirmed the cause?"
    ],
    [
     "A",
     "لا. المدير نفى كل شيء.",
     "lā. al-mudīru nafā kulla shayʾ. — No. The manager denied everything."
    ],
    [
     "B",
     "لا يعني هذا أنه محق. ماذا قال المتحدث باسم الوزارة؟",
     "lā yaʿnī hādhā annahu muḥiqq. mādhā qāla l-mutaḥaddithu bi-smi l-wizāra? — That doesn’t mean he’s right. What did the ministry’s spokesman say?"
    ],
    [
     "A",
     "قال إنه تم فتح تحقيق.",
     "qāla innahu tamma fatḥu taḥqīq. — He said that an investigation had been opened."
    ],
    [
     "B",
     "إذن قل: يُعتقد أن المصنع هو السبب.",
     "idhan qul: yuʿtaqadu anna l-maṣnaʿa huwa s-sabab. — Then say: it is believed that the factory is the cause."
    ]
   ],
   "qs": [
    {
     "q": "Which fact do the reports actually give?",
     "a": [
      "the fish died",
      "that the fish died",
      "fish died"
     ]
    },
    {
     "q": "Does B accept the manager’s denial as proof?",
     "a": [
      "no",
      "no, it doesn’t mean he is right"
     ]
    },
    {
     "q": "Which verb does B advise A to use?",
     "a": [
      "يُعتقد",
      "it is believed",
      "yuʿtaqadu"
     ]
    }
   ]
  },
  "text": {
   "title": "ماذا حدث في النهر؟ — What happened in the river?",
   "kind": "Article",
   "paras": [
    [
     "أفادت صحيفة محلية أن عددا كبيرا من الأسماك مات في النهر يوم الأربعاء الماضي. وبحسب السكان، كانت للماء رائحة كريهة قبل ذلك بيومين.",
     "afādat ṣaḥīfatun maḥalliyyatun anna ʿadadan kabīran mina l-asmāki māta fī n-nahri yawma l-arbiʿāʾi l-māḍī. wa-bi-ḥasabi s-sukkān, kānat li-l-māʾi rāʾiḥatun karīhatun qabla dhālika bi-yawmayn. — A local newspaper reported that a large number of fish died in the river last Wednesday. According to residents, the water had a bad smell two days before that."
    ],
    [
     "يُعتقد أن السبب تسرب من المصنع القريب، وزُعم أن العمال كانوا يعلمون ذلك. نفى مدير المصنع هذا، وأضاف أن الشركة تفحص المياه كل أسبوع.",
     "yuʿtaqadu anna s-sababa tasarrubun mina l-maṣnaʿi l-qarīb, wa-zuʿima anna l-ʿummāla kānū yaʿlamūna dhālik. nafā mudīru l-maṣnaʿi hādhā, wa-aḍāfa anna sh-sharikata tafḥaṣu l-miyāha kulla usbūʿ. — The cause is believed to be a leak from the nearby factory, and it was alleged that the workers knew that. The factory’s manager denied this and added that the company tests the water every week."
    ],
    [
     "أكد المتحدث باسم الوزارة أنه تم فتح تحقيق، لكنه لم يذكر متى ستُنشر النتائج. وحتى الآن، لم يُعلن رسمياً عن سبب ما حدث.",
     "akkada l-mutaḥaddithu bi-smi l-wizārati annahu tamma fatḥu taḥqīq, lākinnahu lam yadhkur matā sa-tunsharu n-natāʾij. wa-ḥattā l-ān, lam yuʿlan rasmiyyan ʿan sababi mā ḥadath. — The ministry’s spokesman confirmed that an investigation had been opened, but he did not say when the results would be published. So far, the cause of what happened has not been officially announced."
    ]
   ],
   "qs": [
    {
     "q": "Who says that the water smelled bad?",
     "a": [
      "the residents",
      "residents"
     ]
    },
    {
     "q": "Which claim does the text mark as an allegation with no named source?",
     "a": [
      "that the workers knew",
      "the workers knew about the leak",
      "the workers knew"
     ]
    },
    {
     "q": "What exactly did the spokesman confirm?",
     "a": [
      "that an investigation was opened",
      "an investigation was opened",
      "an investigation"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "ليس … بل: disagreeing politely and persuading",
  "goal": "Acknowledge an opponent’s point, correct it without rudeness, and build towards your own conclusion.",
  "can": [
   "Correct a claim with ليس … بل.",
   "Add a stronger point with فحسب … بل.",
   "Open a disagreement by granting something first: فهمت، لكني لا أوافق."
  ],
  "words": [
   [
    "بل",
    "but rather, on the contrary",
    "conj",
    "bal"
   ],
   [
    "فحسب",
    "only, merely",
    "adv",
    "fa-ḥasb"
   ],
   [
    "غني عن البيان",
    "needless to say",
    "phrase",
    "ghaniyyun ʿani l-bayān"
   ],
   [
    "أوافقك الرأي",
    "I agree with you",
    "phrase",
    "uwāfiquka r-raʾy"
   ],
   [
    "بصراحة",
    "frankly",
    "adv",
    "bi-ṣarāḥa"
   ],
   [
    "من الواضح أن",
    "it is clear that",
    "phrase",
    "mina l-wāḍiḥi anna"
   ],
   [
    "العمل التطوعي",
    "voluntary work",
    "n",
    "al-ʿamalu t-taṭawwuʿī"
   ],
   [
    "وسيلة",
    "a means, a way",
    "n",
    "wasīla"
   ],
   [
    "لإحداث فارق",
    "to make a difference",
    "phrase",
    "li-iḥdāthi fāriq"
   ],
   [
    "لا يتعلق فقط",
    "it is not only about (with بـ)",
    "phrase",
    "lā yataʿallaqu faqaṭ"
   ],
   [
    "محاميا",
    "a lawyer (accusative)",
    "n",
    "muḥāmiyan"
   ],
   [
    "مجانية",
    "free of charge",
    "adj",
    "majjāniyya"
   ],
   [
    "التكلفة",
    "the cost",
    "n",
    "at-taklifa"
   ],
   [
    "الضرائب",
    "taxes",
    "n",
    "aḍ-ḍarāʾib"
   ],
   [
    "وجهة النظر",
    "the point of view",
    "n",
    "wijhatu n-naẓar"
   ]
  ],
  "grammar": {
   "title": "Correcting and outbidding: بل, فحسب and the polite opening",
   "summary": "After a negative, بل puts the right idea in place of the wrong one: جيم ليس محاميا، بل هو طبيب (“Jim isn’t a lawyer, but a doctor”).",
   "body": [
    "**بل** after a negative replaces what you have just rejected: **جيم ليس محاميا، بل هو طبيب**. The plain **لكن** sets one fact against another; **بل** tells the listener to drop the first idea and take the second.",
    "With **فحسب** (“only”) or **فقط** inside the negative, بل no longer replaces; it outbids. The first point stands and a stronger one is added: **لم يكن بوسع أسنان الترايسراتوبس فحسب أن تسحق ورق الشجر، بل الفروع والجذور شديدة الصلابة** (“A triceratops’ teeth would have been able to crush not only leaves but even very tough branches and roots”).",
    "You can also grant a point and then widen the question with **لا يتعلق فقط بـ**: **العمل التطوعي أثناء السفر وسيلة رائعة لإحداث فارق ولكن الأمر لا يتعلق فقط بالعطاء** (“Volunteering while travelling is a great way to make a difference but it’s not just about giving”).",
    "Open a disagreement by showing that you listened: **فهمت، لكني لا أوافق** (“I understand, but I cannot agree”). **بصراحة لا أوافقك الرأي** (“Frankly speaking, I don’t agree with you”) is sharper, because it offers nothing before the refusal. Full agreement uses the same verb: **أوافقك الرأي بالتأكيد** (“I agree with you absolutely”).",
    "**غني عن البيان، أن …** (“needless to say”) presents a point as shared ground: **غني عن البيان، أن معرفتك بلغة رومانسيّة ستسهّل عليك تعلّم اللغة البرتغاليّة**. Keep it for points that really are shared. Used on a disputed claim, it tries to skip the argument."
   ],
   "ex": [
    [
     "جيم ليس محاميا، بل هو طبيب.",
     "Jīm laysa muḥāmiyan, bal huwa ṭabīb. — Jim isn’t a lawyer, but a doctor."
    ],
    [
     "لم يكن بوسع أسنان الترايسراتوبس فحسب أن تسحق ورق الشجر، بل الفروع والجذور شديدة الصلابة.",
     "lam yakun bi-wusʿi asnāni t-trāyisirātūbs fa-ḥasbu an tasḥaqa waraqa sh-shajar, bali l-furūʿa wa-l-judhūra shadīdata ṣ-ṣalāba. — A triceratops’ teeth would have been able to crush not only leaves but even very tough branches and roots."
    ],
    [
     "العمل التطوعي أثناء السفر وسيلة رائعة لإحداث فارق ولكن الأمر لا يتعلق فقط بالعطاء.",
     "al-ʿamalu t-taṭawwuʿiyyu athnāʾa s-safari wasīlatun rāʾiʿatun li-iḥdāthi fāriqin wa-lākinna l-amra lā yataʿallaqu faqaṭ bi-l-ʿaṭāʾ. — Volunteering while travelling is a great way to make a difference but it’s not just about giving."
    ],
    [
     "فهمت، لكني لا أوافق.",
     "fahimtu, lākinnī lā uwāfiq. — I understand, but I cannot agree."
    ],
    [
     "بصراحة لا أوافقك الرأي.",
     "bi-ṣarāḥatin lā uwāfiquka r-raʾy. — Frankly speaking, I don’t agree with you."
    ],
    [
     "غني عن البيان، أن معرفتك بلغة رومانسيّة ستسهّل عليك تعلّم اللغة البرتغاليّة.",
     "ghaniyyun ʿani l-bayān, anna maʿrifataka bi-lughatin rūmānsiyyatin sa-tusahhilu ʿalayka taʿalluma l-lughati l-burtughāliyya. — Needless to say, if you know a Romance language, it will be easier for you to learn Portuguese."
    ]
   ],
   "drills": [
    [
     "Correct the claim in Arabic: Jim isn’t a lawyer, but a doctor.",
     [
      "جيم ليس محاميا، بل هو طبيب."
     ]
    ],
    [
     "Disagree politely, showing first that you have understood: I understand, but I cannot agree.",
     [
      "فهمت، لكني لا أوافق.",
      "فهمت، لكنني لا أوافق"
     ]
    ],
    [
     "Disagree openly, beginning with بصراحة: Frankly speaking, I don’t agree with you.",
     [
      "بصراحة لا أوافقك الرأي."
     ]
    ],
    [
     "Agree fully, ending with بالتأكيد: I agree with you absolutely.",
     [
      "أوافقك الرأي بالتأكيد."
     ]
    ],
    [
     "Complete with the word that replaces the rejected idea: جيم ليس محاميا، … هو طبيب.",
     [
      "بل"
     ]
    ],
    [
     "Say in Arabic, to a man: Clearly you are mistaken.",
     [
      "من الواضح أنك مخطئ."
     ]
    ]
   ],
   "mistake": [
    "جيم ليس محام، بل هو طبيب.",
    "جيم ليس محاميا، بل هو طبيب.",
    "The predicate of ليس is accusative, so محامٍ becomes محاميا."
   ]
  },
  "dialogue": {
   "title": "حافلات مجانية؟ — Free buses?",
   "lines": [
    [
     "A",
     "أظن أن الحافلات يجب أن تكون مجانية للجميع.",
     "aẓunnu anna l-ḥāfilāti yajibu an takūna majjāniyyatan li-l-jamīʿ. — I think the buses should be free for everyone."
    ],
    [
     "B",
     "فهمت، لكني لا أوافق. من سيدفع التكلفة؟",
     "fahimtu, lākinnī lā uwāfiq. man sa-yadfaʿu t-taklifa? — I understand, but I cannot agree. Who will pay the cost?"
    ],
    [
     "A",
     "الجميع، من الضرائب. الأمر لا يتعلق فقط بالمال.",
     "al-jamīʿ, mina ḍ-ḍarāʾib. al-amru lā yataʿallaqu faqaṭ bi-l-māl. — Everyone, through taxes. It’s not just about money."
    ],
    [
     "B",
     "صحيح. لكن المشكلة ليست ثمن التذكرة، بل عدد الحافلات.",
     "ṣaḥīḥ. lākinna l-mushkilata laysat thamana t-tadhkira, bal ʿadadu l-ḥāfilāt. — True. But the problem isn’t the price of the ticket; it’s the number of buses."
    ],
    [
     "A",
     "هنا أوافقك الرأي. أنتظر الحافلة نصف ساعة كل صباح.",
     "hunā uwāfiquka r-raʾy. antaẓiru l-ḥāfilata niṣfa sāʿatin kulla ṣabāḥ. — There I agree with you. I wait for the bus for half an hour every morning."
    ],
    [
     "B",
     "إذن نبدأ بالحافلات، ثم نتحدث عن الثمن.",
     "idhan nabdaʾu bi-l-ḥāfilāt, thumma nataḥaddathu ʿani th-thaman. — Then we start with the buses, and after that we talk about the price."
    ],
    [
     "A",
     "بصراحة، هذه فكرة جيدة.",
     "bi-ṣarāḥa, hādhihi fikratun jayyida. — Frankly, that’s a good idea."
    ]
   ],
   "qs": [
    {
     "q": "According to B, what is the real problem?",
     "a": [
      "the number of buses",
      "not enough buses",
      "too few buses"
     ]
    },
    {
     "q": "Which point does A grant to B?",
     "a": [
      "that there are too few buses",
      "the number of buses",
      "there are not enough buses"
     ]
    },
    {
     "q": "What do they agree to do first?",
     "a": [
      "start with the buses",
      "more buses",
      "buses first"
     ]
    }
   ]
  },
  "text": {
   "title": "ليست مسألة ثمن فحسب — Not merely a question of price",
   "kind": "Opinion",
   "paras": [
    [
     "يقول البعض إن الحافلات المجانية هي الحل لمشكلة السيارات في مدينتنا. أفهم وجهة النظر هذه، وهي ليست فكرة سيئة. غني عن البيان أن التذكرة غالية بالنسبة للطلاب.",
     "yaqūlu l-baʿḍu inna l-ḥāfilāti l-majjāniyyata hiya l-ḥallu li-mushkilati s-sayyārāti fī madīnatinā. afhamu wijhata n-naẓari hādhih, wa-hiya laysat fikratan sayyiʾa. ghaniyyun ʿani l-bayāni anna t-tadhkirata ghāliyatun bi-n-nisbati li-ṭ-ṭullāb. — Some say that free buses are the solution to the car problem in our city. I understand this point of view, and it is not a bad idea. Needless to say, the ticket is expensive for students."
    ],
    [
     "لكن من يملك سيارة لا يتركها في المنزل بسبب الثمن فحسب. إنه يحتاج إلى حافلة سريعة تأتي في الوقت. المشكلة الأولى إذن ليست التكلفة، بل الخدمة.",
     "lākin man yamliku sayyāratan lā yatrukuhā fī l-manzili bi-sababi th-thamani fa-ḥasb. innahu yaḥtāju ilā ḥāfilatin sarīʿatin taʾtī fī l-waqt. al-mushkilatu l-ūlā idhan laysati t-taklifa, bali l-khidma. — But someone who owns a car does not leave it at home merely because of the price. He needs a fast bus that comes on time. So the first problem is not the cost but the service."
    ],
    [
     "سيقول البعض إن هذا يحتاج إلى المزيد من المال. هذا صحيح، ولكن الحافلات المجانية تحتاج إلى المال أيضا. فلنبدأ بخدمة أفضل، ثم نسأل الناس: هل ما زال الثمن مشكلة؟",
     "sa-yaqūlu l-baʿḍu inna hādhā yaḥtāju ilā l-mazīdi mina l-māl. hādhā ṣaḥīḥ, wa-lākinna l-ḥāfilāti l-majjāniyyata taḥtāju ilā l-māli ayḍan. fa-l-nabdaʾ bi-khidmatin afḍal, thumma nasʾalu n-nās: hal mā zāla th-thamanu mushkila? — Some will say that this needs more money. That is true, but free buses need money too. So let us start with a better service, and then ask people: is the price still a problem?"
    ]
   ],
   "qs": [
    {
     "q": "Which point does the writer concede about students?",
     "a": [
      "the ticket is expensive for them",
      "the ticket is expensive",
      "tickets are expensive"
     ]
    },
    {
     "q": "What does the writer call the first problem?",
     "a": [
      "the service",
      "service"
     ]
    },
    {
     "q": "How does the writer answer the objection about money?",
     "a": [
      "free buses need money too",
      "free buses also cost money",
      "both need money"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A colleague proposes that everyone in your company should work from home every day. You disagree in part. Write a reply of 120–150 words in Arabic: show that you understand the proposal, grant one point, correct the main argument, answer one objection and end with your own proposal.",
   "sub": "Opens politely before disagreeing, uses ليس(ت) … بل to correct the argument, uses فحسب or لا يتعلق فقط بـ to widen the question, and ends with a concrete proposal.",
   "use": [
    "بل",
    "فحسب",
    "وجهة النظر"
   ],
   "model": [
    "شكرا على هذا الاقتراح. أفهم وجهة النظر هذه، والعمل من المنزل مفيد لي أيضا. غني عن البيان أن الطريق إلى المكتب طويل، وأننا نفقد ساعتين كل يوم. لكني لا أوافق على الفكرة كلها. المشكلة ليست المكتب، بل الاجتماعات الكثيرة التي لا يحتاج إليها أحد. نحن لا نذهب إلى المكتب من أجل العمل فحسب، بل من أجل الحديث مع الآخرين أيضا، والموظفون الجدد يحتاجون إلى ذلك أكثر من غيرهم. سيقول البعض إن الهاتف يكفي. ربما يكفي لسؤال قصير، لكنه لا يكفي لحل مشكلة صعبة. لذلك أقترح أن نعمل في المنزل يومين في الأسبوع، وأن نلتقي في المكتب في الأيام الأخرى. ويمكننا أن نجرب هذه الطريقة لمدة ثلاثة أشهر، ثم نسأل جميع الموظفين عن رأيهم قبل أن نتخذ أي قرار نهائي. ما رأيك؟",
    "The model grants two real advantages first, moves the blame from the office to the meetings with ليست … بل, answers an objection, and closes with a proposal both sides could accept."
   ]
  }
 },
 {
  "level": "C1",
  "title": "كان قد، كاد، سيكون قد: a story that moves through time",
  "goal": "Tell a story that steps back into an earlier past, looks ahead from it, and returns without losing the reader.",
  "can": [
   "Step back with كان قد + past verb.",
   "Mark something that almost happened with كاد and كنت على وشك.",
   "Look ahead to a finished action with سأكون قد."
  ],
  "words": [
   [
    "كنت على وشك",
    "I was about to",
    "phrase",
    "kuntu ʿalā washki"
   ],
   [
    "كادت",
    "she / it almost …",
    "v",
    "kādat"
   ],
   [
    "سرعان ما",
    "quickly, before long",
    "phrase",
    "surʿāna mā"
   ],
   [
    "إلى مجراها",
    "to its normal course",
    "phrase",
    "ilā majrāhā"
   ],
   [
    "مظلته",
    "his umbrella",
    "n",
    "miẓallatuh"
   ],
   [
    "فأقرضته",
    "so I lent him",
    "v",
    "fa-aqraḍtuh"
   ],
   [
    "مع حلول",
    "by the time … comes",
    "phrase",
    "maʿa ḥulūli"
   ],
   [
    "ذات يوم",
    "one day",
    "phrase",
    "dhāta yawm"
   ],
   [
    "الحادثة",
    "the incident",
    "n",
    "al-ḥāditha"
   ],
   [
    "قضى",
    "he spent (time)",
    "v",
    "qaḍā"
   ],
   [
    "الصندوق",
    "the box, the chest",
    "n",
    "aṣ-ṣundūq"
   ],
   [
    "المقبل",
    "coming, next",
    "adj",
    "al-muqbil"
   ],
   [
    "لم يعد",
    "no longer",
    "phrase",
    "lam yaʿud"
   ],
   [
    "المغادرة",
    "leaving",
    "n",
    "al-mughādara"
   ],
   [
    "طفولتي",
    "my childhood",
    "n",
    "ṭufūlatī"
   ]
  ],
  "grammar": {
   "title": "Layers of time: كان قد, كاد, كان سـ and سأكون قد",
   "summary": "كان قد + past verb steps back behind the story’s past: كان توم قد نسي مظلته فأقرضته واحدة من عندي (“Tom had forgotten his umbrella so I lent him one of mine”).",
   "body": [
    "The plain past carries the story forward. To step behind it, use **كان** (which agrees with its subject), **قد** and a past verb: **كان توم قد نسي مظلته فأقرضته واحدة من عندي**. First comes the forgetting, then **فأقرضته** (“so I lent him”) returns to the story line. The joined **فـ** does the returning.",
    "Two patterns mark an event that did not quite happen. **كاد** takes a present verb, with or without أن: **قضى سامي ما تلاها من سنوات يبني حياته التي كادت تنتهي بسبب تلك الحادثة**. **كنت على وشك** takes a noun and usually meets an interruption: **كنت على وشك الذهاب عندما رَنّ الهاتف** (“I was about to go out when the phone rang”).",
    "From a point in the past you can also look forward. **كان** with a سـ verb gives the plan as it stood then: **كان سامي سينتظر** (“Sami was going to wait”). The sentence does not say whether he did.",
    "From today you can look forward to a moment when something will already be finished: **سأكون قد درست الإنجليزية لخمس سنوات مع حلول فبراير المقبل** (“I will have been studying English for five years next February”).",
    "**سرعان ما** + past verb speeds the story up again after such a detour: **سرعان ما عادت الحياة إلى مجراها** (“Life quickly returned to normal”)."
   ],
   "ex": [
    [
     "كان توم قد نسي مظلته فأقرضته واحدة من عندي.",
     "kāna Tūm qad nasiya miẓallatahu fa-aqraḍtuhu wāḥidatan min ʿindī. — Tom had forgotten his umbrella so I lent him one of mine."
    ],
    [
     "كنت على وشك الذهاب عندما رَنّ الهاتف.",
     "kuntu ʿalā washki dh-dhahābi ʿindamā ranna l-hātif. — I was about to go out when the phone rang."
    ],
    [
     "قضى سامي ما تلاها من سنوات يبني حياته التي كادت تنتهي بسبب تلك الحادثة.",
     "qaḍā Sāmī mā talāhā min sanawātin yabnī ḥayātahu llatī kādat tantahī bi-sababi tilka l-ḥāditha. — Sami spent the next years rebuilding a life nearly destroyed by the accident."
    ],
    [
     "كان سامي سينتظر.",
     "kāna Sāmī sa-yantaẓir. — Sami was going to wait."
    ],
    [
     "سأكون قد درست الإنجليزية لخمس سنوات مع حلول فبراير المقبل.",
     "sa-akūnu qad darastu l-injlīziyyata li-khamsi sanawātin maʿa ḥulūli fibrāyira l-muqbil. — I will have been studying English for five years next February."
    ],
    [
     "سرعان ما عادت الحياة إلى مجراها.",
     "surʿāna mā ʿādati l-ḥayātu ilā majrāhā. — Life quickly returned to normal."
    ]
   ],
   "drills": [
    [
     "Say in Arabic, with كان قد: Tom had forgotten his umbrella.",
     [
      "كان توم قد نسي مظلته"
     ]
    ],
    [
     "Say in Arabic, with على وشك الذهاب: I was about to go out when the phone rang.",
     [
      "كنت على وشك الذهاب عندما رَنّ الهاتف.",
      "كنت على وشك الذهاب عندما رن الهاتف"
     ]
    ],
    [
     "Say in Arabic, with كان and a سـ verb: Sami was going to wait.",
     [
      "كان سامي سينتظر."
     ]
    ],
    [
     "Say in Arabic, with سرعان ما: Life quickly returned to normal.",
     [
      "سرعان ما عادت الحياة إلى مجراها."
     ]
    ],
    [
     "Complete with the two words that make this “I will have studied”: … … درست الإنجليزية لخمس سنوات مع حلول فبراير المقبل.",
     [
      "سأكون قد"
     ]
    ],
    [
     "Say in Arabic, with كاد and no أن: Tom almost drowned.",
     [
      "كاد توم يغرق"
     ]
    ]
   ],
   "mistake": [
    "سرعان ما تعود الحياة إلى مجراها البارحة.",
    "سرعان ما عادت الحياة إلى مجراها.",
    "For something that happened quickly in the past, the verb after سرعان ما is in the past."
   ]
  },
  "dialogue": {
   "title": "لماذا لم تسافر؟ — Why didn’t you travel?",
   "lines": [
    [
     "A",
     "ألست في لندن؟ كنت ستسافر أمس!",
     "a-lasta fī Lundun? kunta sa-tusāfiru ams! — Aren’t you in London? You were going to travel yesterday!"
    ],
    [
     "B",
     "كنت على وشك المغادرة عندما رن الهاتف.",
     "kuntu ʿalā washki l-mughādarati ʿindamā ranna l-hātif. — I was about to leave when the phone rang."
    ],
    [
     "A",
     "من اتصل؟",
     "mani ttaṣal? — Who called?"
    ],
    [
     "B",
     "أمي. كانت قد سقطت في المطبخ.",
     "ummī. kānat qad saqaṭat fī l-maṭbakh. — My mother. She had fallen in the kitchen."
    ],
    [
     "A",
     "وكيف حالها الآن؟",
     "wa-kayfa ḥāluhā l-ān? — And how is she now?"
    ],
    [
     "B",
     "بخير. كادت تفقد وعيها، لكن سرعان ما وصلت سيارة الإسعاف.",
     "bi-khayr. kādat tafqidu waʿyahā, lākin surʿāna mā waṣalat sayyāratu l-isʿāf. — She’s fine. She almost fainted, but the ambulance soon arrived."
    ],
    [
     "A",
     "متى ستسافر الآن؟",
     "matā sa-tusāfiru l-ān? — When will you travel now?"
    ],
    [
     "B",
     "الأسبوع القادم. ستكون أمي قد عادت إلى منزلها.",
     "al-usbūʿa l-qādim. sa-takūnu ummī qad ʿādat ilā manzilihā. — Next week. My mother will have gone back home by then."
    ]
   ],
   "qs": [
    {
     "q": "What had happened before the phone rang?",
     "a": [
      "his mother had fallen in the kitchen",
      "his mother had fallen",
      "his mother fell"
     ]
    },
    {
     "q": "Did B’s mother faint?",
     "a": [
      "no, almost",
      "no",
      "almost"
     ]
    },
    {
     "q": "What will have happened by the time B travels?",
     "a": [
      "his mother will have gone home",
      "his mother will be back home",
      "she will have returned home"
     ]
    }
   ]
  },
  "text": {
   "title": "الصندوق القديم — The old box",
   "kind": "Story",
   "paras": [
    [
     "ذات يوم، كنت على وشك المغادرة إلى العمل عندما رن الهاتف. كان صوت أخي غريبا. قال إنه وجد في بيت جدي صندوقا صغيرا، وكان اسمي مكتوبا عليه.",
     "dhāta yawm, kuntu ʿalā washki l-mughādarati ilā l-ʿamali ʿindamā ranna l-hātif. kāna ṣawtu akhī gharīban. qāla innahu wajada fī bayti jaddī ṣundūqan ṣaghīran, wa-kāna smī maktūban ʿalayh. — One day I was about to leave for work when the phone rang. My brother’s voice was strange. He said that he had found a small box in my grandfather’s house, and that my name was written on it."
    ],
    [
     "كان جدي قد أعطاني ذلك الصندوق في طفولتي، وقال لي يومها إنني سأفتحه عندما أعود من السفر. لم أكن أعلم أن السفر سيستمر عشرين سنة. كدت أنسى البيت وكل ما كان فيه.",
     "kāna jaddī qad aʿṭānī dhālika ṣ-ṣundūqa fī ṭufūlatī, wa-qāla lī yawmahā innanī sa-aftaḥuhu ʿindamā aʿūdu mina s-safar. lam akun aʿlamu anna s-safara sa-yastamirru ʿishrīna sana. kidtu ansā l-bayta wa-kulla mā kāna fīh. — My grandfather had given me that box in my childhood, and he told me that day that I would open it when I came back from my travels. I did not know that the travels would last twenty years. I almost forgot the house and everything that was in it."
    ],
    [
     "عدت إلى القرية في المساء وفتحت الصندوق. وجدت فيه رسالة قصيرة ومفتاح الباب القديم. لم يعد المفتاح يفتح أي باب، لكنه معي منذ ذلك اليوم. بعد سنوات، سأكون قد أعطيته لابنتي.",
     "ʿudtu ilā l-qaryati fī l-masāʾi wa-fataḥtu ṣ-ṣundūq. wajadtu fīhi risālatan qaṣīratan wa-miftāḥa l-bābi l-qadīm. lam yaʿudi l-miftāḥu yaftaḥu ayya bāb, lākinnahu maʿī mundhu dhālika l-yawm. baʿda sanawāt, sa-akūnu qad aʿṭaytuhu li-bnatī. — I returned to the village in the evening and opened the box. In it I found a short letter and the key of the old door. The key no longer opens any door, but it has been with me since that day. Years from now, I will have given it to my daughter."
    ]
   ],
   "qs": [
    {
     "q": "When had the grandfather given the narrator the box?",
     "a": [
      "in childhood",
      "in his childhood",
      "when he was a child"
     ]
    },
    {
     "q": "How long did the travels last?",
     "a": [
      "twenty years",
      "20 years"
     ]
    },
    {
     "q": "What can the key open now?",
     "a": [
      "nothing",
      "no door",
      "not any door"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "يلعب دوراً: collocations and fixed expressions",
  "goal": "Choose the verb Arabic expects with a noun, and use fixed expressions where they fit the tone.",
  "can": [
   "Use fixed verb–noun pairs: اتخذ قرارا, يلعب دوراً هاماً, أخذ بعين الاعتبار.",
   "Describe upheaval and encounters with رأسا على عقب and وجهاً لوجه.",
   "Comment on events with لحسن الحظ and ما زاد الأمور سوءًا."
  ],
  "words": [
   [
    "اتخذ قرارا",
    "he made a decision",
    "phrase",
    "ittakhadha qarāran"
   ],
   [
    "دوراً هاماً",
    "an important role",
    "n",
    "dawran hāmman"
   ],
   [
    "بعين الاعتبار",
    "into consideration",
    "phrase",
    "bi-ʿayni l-iʿtibār"
   ],
   [
    "رأسا على عقب",
    "upside down",
    "phrase",
    "raʾsan ʿalā ʿaqib"
   ],
   [
    "وجهاً لوجه",
    "face to face",
    "phrase",
    "wajhan li-wajh"
   ],
   [
    "لفتت انتباهي",
    "she / it caught my attention",
    "phrase",
    "lafatat intibāhī"
   ],
   [
    "باءت بالفشل",
    "it ended in failure",
    "phrase",
    "bāʾat bi-l-fashal"
   ],
   [
    "من حين لآخر",
    "from time to time",
    "phrase",
    "min ḥīnin li-ākhar"
   ],
   [
    "لحسن الحظ",
    "luckily",
    "phrase",
    "li-ḥusni l-ḥaẓẓ"
   ],
   [
    "وما زاد الأمور سوءًا",
    "and to make matters worse",
    "phrase",
    "wa-mā zāda l-umūra sūʾan"
   ],
   [
    "عصفورين بحجر واحد",
    "two birds with one stone",
    "phrase",
    "ʿuṣfūrayni bi-ḥajarin wāḥid"
   ],
   [
    "لا يقدر بثمن",
    "priceless, invaluable",
    "phrase",
    "lā yuqaddaru bi-thaman"
   ],
   [
    "شبابه",
    "his youth",
    "n",
    "shabābuh"
   ],
   [
    "الزبائن",
    "the customers",
    "n",
    "az-zabāʾin"
   ]
  ],
  "grammar": {
   "title": "Collocations: the verb comes with the noun",
   "summary": "Arabic “takes up” a decision and “plays” a role: لقد اتخذ قرارا (“He has made a decision”).",
   "body": [
    "Learn the verb and the noun as one item. A decision goes with **اتخذ**, not with a verb for “make”: **لقد اتخذ قرارا**, **توجب على توم أن يتخذ قرارا** (“Tom had to make a decision”). A role goes with **لعب** (“play”), as in English: **يلعب التلفاز دوراً هاماً في الحياة اليومية** (“TV plays an important part in everyday life”).",
    "**أخذ … بعين الاعتبار** means “take into account”, literally “take with the eye of consideration”. The thing you consider stands between the verb and the phrase: **علينا أن نأخذ شبابه بعين الاعتبار** (“We must take his youth into account”).",
    "Some expressions are frozen, and their words do not change: **انقلب عالم توم رأسا على عقب** (“Tom’s world turned upside down”), **وقفنا وجهاً لوجه** (“We stood face to face”). In **أصبت عصفورين بحجر واحد** (“I killed two birds with one stone”) only the verb changes with the person. Its verb is **أصاب** (“to hit”), not a verb for killing.",
    "Other expressions comment on the whole sentence. **وما زاد الأمور سوءًا، أن زوجها توفي** (“To make matters worse, her husband died”) puts the bad news after **أن**. **لحسن الحظ** (“luckily”) opens its sentence in the same way.",
    "Tone matters as much as form. **باءت بالفشل** belongs to written reporting: a writer says that certain efforts **باءت بالفشل**. One or two such expressions in a text carry weight; five in a row sound borrowed."
   ],
   "ex": [
    [
     "لقد اتخذ قرارا.",
     "laqadi ttakhadha qarāran. — He has made a decision."
    ],
    [
     "يلعب التلفاز دوراً هاماً في الحياة اليومية.",
     "yalʿabu t-tilfāzu dawran hāmman fī l-ḥayāti l-yawmiyya. — TV plays an important part in everyday life."
    ],
    [
     "علينا أن نأخذ شبابه بعين الاعتبار.",
     "ʿalaynā an naʾkhudha shabābahu bi-ʿayni l-iʿtibār. — We must take his youth into account."
    ],
    [
     "عقب ذلك الزلزال، انقلب عالم توم رأسا على عقب.",
     "ʿaqiba dhālika z-zilzāl, inqalaba ʿālamu Tūm raʾsan ʿalā ʿaqib. — After the earthquake, Tom’s world turned upside down."
    ],
    [
     "أصبت عصفورين بحجر واحد.",
     "aṣabtu ʿuṣfūrayni bi-ḥajarin wāḥid. — I killed two birds with one stone."
    ],
    [
     "وما زاد الأمور سوءًا، أن زوجها توفي.",
     "wa-mā zāda l-umūra sūʾan, anna zawjahā tuwuffī. — To make matters worse, her husband died."
    ]
   ],
   "drills": [
    [
     "Say in Arabic, with لقد: He has made a decision.",
     [
      "لقد اتخذ قرارا."
     ]
    ],
    [
     "Say in Arabic, with التلفاز and هاماً: TV plays an important part in everyday life.",
     [
      "يلعب التلفاز دوراً هاماً في الحياة اليومية."
     ]
    ],
    [
     "Say in Arabic, with علينا أن: We must take his youth into account.",
     [
      "علينا أن نأخذ شبابه بعين الاعتبار."
     ]
    ],
    [
     "Say in Arabic: We stood face to face.",
     [
      "وقفنا وجهاً لوجه.",
      "وقفنا وجها لوجه"
     ]
    ],
    [
     "Say in Arabic: I killed two birds with one stone.",
     [
      "أصبت عصفورين بحجر واحد."
     ]
    ],
    [
     "Say in Arabic, with لقد: She caught my eye.",
     [
      "لقد لفتت انتباهي.",
      "لفتت انتباهي"
     ]
    ]
   ],
   "mistake": [
    "لقد فعل قرارا.",
    "لقد اتخذ قرارا.",
    "The noun قرار goes with the verb اتخذ; a word-for-word “did a decision” is not Arabic usage."
   ]
  },
  "dialogue": {
   "title": "قرار صعب — A difficult decision",
   "lines": [
    [
     "A",
     "سمعت أنك اتخذت قرارا. هل ستترك الشركة؟",
     "samiʿtu annaka ttakhadhta qarāran. hal sa-tatruku sh-sharika? — I heard that you’ve made a decision. Will you leave the company?"
    ],
    [
     "B",
     "نعم. سأعمل مع أختي، وسأعيش بالقرب من أمي. عصفورين بحجر واحد!",
     "naʿam. sa-aʿmalu maʿa ukhtī, wa-sa-aʿīshu bi-l-qurbi min ummī. ʿuṣfūrayni bi-ḥajarin wāḥid! — Yes. I’ll work with my sister, and I’ll live near my mother. Two birds with one stone!"
    ],
    [
     "A",
     "وهل أخذت المال بعين الاعتبار؟",
     "wa-hal akhadhta l-māla bi-ʿayni l-iʿtibār? — And have you taken money into account?"
    ],
    [
     "B",
     "طبعا. لحسن الحظ، المطعم مليء بالزبائن.",
     "ṭabʿan. li-ḥusni l-ḥaẓẓ, al-maṭʿamu malīʾun bi-z-zabāʾin. — Of course. Luckily, the restaurant is full of customers."
    ],
    [
     "A",
     "هل أخبرت المدير؟",
     "hal akhbarta l-mudīr? — Have you told the manager?"
    ],
    [
     "B",
     "ليس بعد. أريد أن أتحدث معه وجهاً لوجه.",
     "laysa baʿd. urīdu an ataḥaddatha maʿahu wajhan li-wajh. — Not yet. I want to talk to him face to face."
    ],
    [
     "A",
     "أنت محق. لكن تعال لزيارتنا من حين لآخر!",
     "anta muḥiqq. lākin taʿāla li-ziyāratinā min ḥīnin li-ākhar! — You’re right. But come and visit us from time to time!"
    ]
   ],
   "qs": [
    {
     "q": "Which two things does B achieve with one decision?",
     "a": [
      "working with his sister and living near his mother",
      "work with his sister and live near his mother"
     ]
    },
    {
     "q": "How does B want to tell the manager?",
     "a": [
      "face to face",
      "in person"
     ]
    }
   ]
  },
  "text": {
   "title": "مطعم في الحي القديم — A restaurant in the old quarter",
   "kind": "Story",
   "paras": [
    [
     "قبل خمس سنوات، اتخذت ليلى قرارا صعبا: تركت عملها في البنك وفتحت مطعما صغيرا في الحي القديم. انقلبت حياتها رأسا على عقب.",
     "qabla khamsi sanawāt, ittakhadhat Laylā qarāran ṣaʿban: tarakat ʿamalahā fī l-banki wa-fataḥat maṭʿaman ṣaghīran fī l-ḥayyi l-qadīm. inqalabat ḥayātuhā raʾsan ʿalā ʿaqib. — Five years ago, Layla made a difficult decision: she left her job at the bank and opened a small restaurant in the old quarter. Her life turned upside down."
    ],
    [
     "في البداية، باءت كل محاولاتها بالفشل. لم يأت الزبائن، وما زاد الأمور سوءًا، أن الشارع كان مغلقا بسبب الإصلاح. كادت تفقد الأمل.",
     "fī l-bidāya, bāʾat kullu muḥāwalātihā bi-l-fashal. lam yaʾti z-zabāʾin, wa-mā zāda l-umūra sūʾan, anna sh-shāriʿa kāna mughlaqan bi-sababi l-iṣlāḥ. kādat tafqidu l-amal. — At first, all her attempts ended in failure. The customers did not come, and to make matters worse, the street was closed because of repairs. She almost lost hope."
    ],
    [
     "ذات يوم، لفتت رائحة الخبز انتباه كاتب معروف، فدخل وأكل ثم كتب مقالا عن المطعم. لعب ذلك المقال دوراً هاماً، فاليوم لا توجد طاولة فارغة في المساء. تقول ليلى إن تلك التجربة لا تقدر بثمن.",
     "dhāta yawm, lafatat rāʾiḥatu l-khubzi ntibāha kātibin maʿrūf, fa-dakhala wa-akala thumma kataba maqālan ʿani l-maṭʿam. laʿiba dhālika l-maqālu dawran hāmman, fa-l-yawma lā tūjadu ṭāwilatun fārighatun fī l-masāʾ. taqūlu Laylā inna tilka t-tajribata lā tuqaddaru bi-thaman. — One day, the smell of the bread caught the attention of a well-known writer, so he went in, ate, and then wrote an article about the restaurant. That article played an important role, for today there is no empty table in the evening. Layla says that the experience was priceless."
    ]
   ],
   "qs": [
    {
     "q": "What made matters worse at the beginning?",
     "a": [
      "the street was closed for repairs",
      "the street was closed",
      "repairs"
     ]
    },
    {
     "q": "What caught the writer’s attention?",
     "a": [
      "the smell of the bread",
      "the smell of bread",
      "bread"
     ]
    },
    {
     "q": "What played an important role in the restaurant’s success?",
     "a": [
      "the article",
      "the writer’s article",
      "an article"
     ]
    }
   ]
  }
 }
]);
