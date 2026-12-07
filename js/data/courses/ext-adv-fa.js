import { advBlock } from './_adv.js';

// Persian (Farsi) B1–C2 depth block: 9 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_FA = advBlock('fa', 29, [
 {
  "level": "B1",
  "title": "ابتدا، سپس، بالاخره: telling a story in order",
  "goal": "Narrate a past event step by step, using at first, then, after, before, when and finally.",
  "can": [
   "Order events with ابتدا / در ابتدا, سپس and بالاخره",
   "Link clauses with بعد از اینکه + past and پیش از آنکه + subjunctive",
   "Say when something began with وقتی … and شروع به … کردن"
  ],
  "words": [
   [
    "ابتدا",
    "at first; the beginning",
    "adv",
    "ebtedâ"
   ],
   [
    "سپس",
    "then, afterwards",
    "adv",
    "sepas"
   ],
   [
    "بالاخره",
    "finally, at last",
    "adv",
    "belakhare"
   ],
   [
    "بعد از اینکه",
    "after (+ clause)",
    "conj",
    "ba'd az inke"
   ],
   [
    "پیش از آنکه",
    "before (+ clause)",
    "conj",
    "pish az ânke"
   ],
   [
    "لحظه‌ای",
    "for a moment",
    "adv",
    "lahze'i"
   ],
   [
    "ادامه داد",
    "carried on, continued",
    "v",
    "edâme dâd"
   ],
   [
    "شروع به",
    "beginning to (+ verbal noun)",
    "phrase",
    "shoru' be"
   ],
   [
    "گذرگاه",
    "pass, crossing",
    "n",
    "gozargâh"
   ],
   [
    "پناهگاهی",
    "a shelter",
    "n",
    "panâhgâhi"
   ],
   [
    "طوفان",
    "storm",
    "n",
    "tufân"
   ],
   [
    "اولین بار",
    "for the first time",
    "phrase",
    "avvalin bâr"
   ],
   [
    "کاملاً",
    "completely",
    "adv",
    "kâmelan"
   ]
  ],
  "grammar": {
   "title": "Narrating past events in sequence",
   "summary": "Persian orders a story with ابتدا, سپس and بالاخره: تام لحظه‌ای مَکث کَرد تا گوش دهد و سپس به خوردن ادامه داد (Tom paused for a moment to listen and then carried on eating).",
   "body": [
    "Mark the first stage of a story with **ابتدا** or **در ابتدا** (ebtedâ, dar ebtedâ, 'at first'), and set it against **اکنون** or **حالا** ('now') when things later changed: **در ابتدا، او فکر می کرد انگلیسی خیلی سخت است، اما اکنون او فکر می کند آسان است** ('At first he thought English very difficult, but now he thinks it is easy').",
    "Introduce the next step with **سپس** (sepas, 'then'), a slightly written word, and the last one with **بالاخره** (belakhare, 'finally, at last'). In **تام لحظه‌ای مَکث کَرد تا گوش دهد و سپس به خوردن ادامه داد** two past verbs are joined by **و سپس** ('and then'); **ادامه داد** ('carried on') takes **به** + a verbal noun: **به خوردن** ('eating').",
    "To tie one event to another, put **بعد از اینکه** ('after') before a clause with an ordinary past verb: **بعد از اینکه کودک تنها گذاشته شد، شروع به گریه کردن نمود** ('After the baby was left alone, it started crying'). **پیش از آنکه** ('before') is followed by the subjunctive: **پیش از آنکه بفهمیم** ('before we realised'). In that same sentence **رسیده بود** ('had arrived') is the past perfect, for something already complete at that point in the story.",
    "A clause with **وقتی** ('when') sets the time frame, and **شروع به … کردن** says that something began: **وقتی نزدیک گذرگاه رسیدیم، باران شروع به باریدن کرد** ('It began to rain as we came near the pass'). **اولین بار** ('for the first time') puts the ordinal **اولین** before the noun: **تام اولین بار وقتی سه ساله بود، به ژاپن آمد**."
   ],
   "ex": [
    [
     "تام لحظه‌ای مَکث کَرد تا گوش دهد و سپس به خوردن ادامه داد.",
     "tâm lahze'i maks kard tâ gush dahad va sepas be khordan edâme dâd. — Tom paused for a moment to listen and then carried on eating."
    ],
    [
     "در ابتدا، او فکر می کرد انگلیسی خیلی سخت است، اما اکنون او فکر می کند آسان است.",
     "dar ebtedâ, u fekr mikard engelisi kheyli sakht ast, ammâ aknun u fekr mikonad âsân ast. — At first, he thought English very difficult, but now he thinks it is easy."
    ],
    [
     "بعد از اینکه کودک تنها گذاشته شد، شروع به گریه کردن نمود.",
     "ba'd az inke kudak tanhâ gozâshte shod, shoru' be gerye kardan nemud. — After the baby was left alone, it started crying."
    ],
    [
     "پیش از آنکه بفهمیم، شب کاملاً از راه رسیده بود.",
     "pish az ânke befahmim, shab kâmelan az râh reside bud. — Night had completely fallen before we knew."
    ],
    [
     "وقتی نزدیک گذرگاه رسیدیم، باران شروع به باریدن کرد.",
     "vaghti nazdik-e gozargâh residim, bârân shoru' be bâridan kard. — It began to rain as we came near the pass."
    ],
    [
     "تام اولین بار وقتی سه ساله بود، به ژاپن آمد.",
     "tâm avvalin bâr vaghti se sâle bud, be zhâpon âmad. — Tom first came to Japan when he was three years old."
    ]
   ],
   "drills": [
    [
     "Say in Persian (Farsi): Night had completely fallen before we knew.",
     [
      "پیش از آنکه بفهمیم، شب کاملاً از راه رسیده بود."
     ]
    ],
    [
     "Say in Persian (Farsi): It began to rain as we came near the pass.",
     [
      "وقتی نزدیک گذرگاه رسیدیم، باران شروع به باریدن کرد."
     ]
    ],
    [
     "Say in Persian (Farsi): I wasn't able to believe him at first.",
     [
      "در ابتدا توان این را نداشتم که باورش کنم."
     ]
    ],
    [
     "Say in Persian (Farsi): At first I did not like him, but now I do.",
     [
      "ابتدا از او خوشم نمی آمد ولی حالا چرا."
     ]
    ],
    [
     "Say in colloquial Persian (Farsi): I can take a rest at last.",
     [
      "بالاخره می تونم یک استراحتی بکنم."
     ]
    ],
    [
     "Say in Persian (Farsi): Tom first came to Japan when he was three years old.",
     [
      "تام اولین بار وقتی سه ساله بود، به ژاپن آمد."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Caught by the storm",
   "lines": [
    [
     "A",
     "کجا بوده‌اید؟",
     "kojâ bude-id? — Where have you been?"
    ],
    [
     "B",
     "وقتی نزدیک گذرگاه رسیدیم، باران شروع به باریدن کرد.",
     "vaghti nazdik-e gozargâh residim, bârân shoru' be bâridan kard. — It began to rain as we came near the pass."
    ],
    [
     "A",
     "بعد چی شد؟",
     "ba'd chi shod? — Then what happened?"
    ],
    [
     "B",
     "پیش از آنکه بفهمیم، شب کاملاً از راه رسیده بود.",
     "pish az ânke befahmim, shab kâmelan az râh reside bud. — Night had completely fallen before we knew."
    ],
    [
     "A",
     "و سپس؟",
     "va sepas? — And then?"
    ],
    [
     "B",
     "ما پناهگاهی در برابر طوفان پیدا کردیم.",
     "mâ panâhgâhi dar barâbar-e tufân peydâ kardim. — We found a shelter from the storm."
    ],
    [
     "A",
     "خسته نباشید!",
     "khaste nabâshid! — Well done! (lit. may you not be tired)"
    ],
    [
     "B",
     "بالاخره می تونم یک استراحتی بکنم.",
     "belakhare mitunam yek esterâhati bokonam. — I can take a rest at last."
    ]
   ],
   "qs": [
    {
     "q": "What happened as they came near the pass?",
     "a": [
      "It began to rain",
      "It started raining",
      "rain"
     ]
    },
    {
     "q": "What did they find?",
     "a": [
      "a shelter",
      "a shelter from the storm"
     ]
    }
   ]
  },
  "text": {
   "title": "The night on the pass",
   "kind": "Story",
   "paras": [
    [
     "وقتی نزدیک گذرگاه رسیدیم، باران شروع به باریدن کرد. پیش از آنکه بفهمیم، شب کاملاً از راه رسیده بود.",
     "vaghti nazdik-e gozargâh residim, bârân shoru' be bâridan kard. pish az ânke befahmim, shab kâmelan az râh reside bud. — It began to rain as we came near the pass. Night had completely fallen before we knew."
    ],
    [
     "در ابتدا راه را گم کردیم. سپس ما پناهگاهی در برابر طوفان پیدا کردیم.",
     "dar ebtedâ râh râ gom kardim. sepas mâ panâhgâhi dar barâbar-e tufân peydâ kardim. — At first we lost the way. Then we found a shelter from the storm."
    ],
    [
     "بعد از اینکه باران تمام شد، به راه ادامه دادیم. بالاخره به خانه رسیدیم.",
     "ba'd az inke bârân tamâm shod, be râh edâme dâdim. belakhare be khâne residim. — After the rain stopped, we carried on. Finally we got home."
    ]
   ],
   "qs": [
    {
     "q": "What went wrong at first, after night fell?",
     "a": [
      "they lost the way",
      "they got lost"
     ]
    },
    {
     "q": "How does the story end?",
     "a": [
      "they got home",
      "they reached home",
      "finally they got home"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "تا به حال … ؟ هرگز … نبوده‌ام: experiences",
  "goal": "Ask and answer about experiences and results so far with the present perfect, ever, never and not yet.",
  "can": [
   "Form the present perfect: شنیده‌ام، کشف کرده‌ام، نبوده‌ام",
   "Ask about experience with تا به حال / تاکنون … ؟ and colloquial تا حالا",
   "Say 'not yet' with هنوز + a negative perfect"
  ],
  "words": [
   [
    "تا به حال",
    "ever; so far",
    "adv",
    "tâ be hâl"
   ],
   [
    "تاکنون",
    "ever; up to now (written)",
    "adv",
    "tâkonun"
   ],
   [
    "تا حالا",
    "ever; so far (spoken)",
    "adv",
    "tâ hâlâ"
   ],
   [
    "هرگز",
    "never",
    "adv",
    "hargez"
   ],
   [
    "هنوز",
    "still; (with a negative) not yet",
    "adv",
    "hanuz"
   ],
   [
    "اخیراً",
    "recently, of late",
    "adv",
    "akhiran"
   ],
   [
    "به ندرت",
    "rarely",
    "adv",
    "be nodrat"
   ],
   [
    "شنیده‌ام",
    "I have heard",
    "v",
    "shenide-am"
   ],
   [
    "کشف کرده‌ام",
    "I have discovered",
    "v",
    "kashf karde-am"
   ],
   [
    "مدارک",
    "evidence; documents",
    "n",
    "madârek"
   ],
   [
    "عبور کرده اید",
    "you have passed through",
    "v",
    "obur karde-id"
   ],
   [
    "تنگه",
    "strait",
    "n",
    "tange"
   ],
   [
    "نبوده‌ام",
    "I have not been",
    "v",
    "nabude-am"
   ],
   [
    "هیچ وقت",
    "ever (in questions); never",
    "adv",
    "hich vaght"
   ]
  ],
  "grammar": {
   "title": "Experiences and results: the present perfect",
   "summary": "The present perfect is the past participle plus a personal ending: من این داستان را شنیده‌ام (I have heard this story).",
   "body": [
    "The present perfect is built from the past participle (past stem + **-e**) followed by a short form of 'to be': **شنیده‌ام** (shenide-am, 'I have heard'), **کرده‌ام** ('I have done'), **بوده‌اید** ('you have been'), **نداده است** ('has not given'). It presents a past event as relevant now: **مدارک جدیدی را کشف کرده‌ام** ('I've discovered new evidence').",
    "To ask about experience, add **تا به حال** or the more written **تاکنون** ('ever, so far'): **آیا شما تاکنون از تنگه ماژلان عبور کرده اید؟** ('Have you ever gone through the Straits of Magellan?'). **آیا** opens a formal yes/no question. In speech **تا حالا** is used instead, and the verb is often a plain past: **تا حالا رفتی پاریس؟** ('Have you ever been to Paris?').",
    "Negation is the prefix **نـ** on the verb: **هرگز در آمریکا نبوده‌ام** ('I have never been to the United States'). **هرگز** ('never') stands before the verb phrase and the verb is still negated: Persian uses both together.",
    "**هنوز** with a negative perfect means 'not yet': **تام بیان کرد که هنوز آن را انجام نداده است** ('Tom said he hasn't done that yet'). With **اخیراً** ('recently') and a frequency word such as **به ندرت** ('rarely'), the perfect sums up a recent period: **اخیراً، او را به ندرت دیده ام** ('I have seen little of him of late')."
   ],
   "ex": [
    [
     "آیا شما تاکنون از تنگه ماژلان عبور کرده اید؟",
     "âyâ shomâ tâkonun az tange-ye mâzhelân obur karde-id? — Have you ever gone through the Straits of Magellan?"
    ],
    [
     "هرگز در آمریکا نبوده‌ام.",
     "hargez dar âmrikâ nabude-am. — I have never been to the United States."
    ],
    [
     "تام بیان کرد که هنوز آن را انجام نداده است.",
     "tâm bayân kard ke hanuz ân râ anjâm nadâde ast. — Tom said he hasn't done that yet."
    ],
    [
     "مدارک جدیدی را کشف کرده‌ام.",
     "madârek-e jadidi râ kashf karde-am. — I've discovered new evidence."
    ],
    [
     "اخیراً، او را به ندرت دیده ام.",
     "akhiran, u râ be nodrat dide-am. — I have seen little of him of late."
    ],
    [
     "من هم چنین داستانی شنیده‌ام.",
     "man ham chonin dâstâni shenide-am. — I've also heard such a story."
    ]
   ],
   "drills": [
    [
     "Say in Persian (Farsi): I have never been to the United States.",
     [
      "هرگز در آمریکا نبوده‌ام."
     ]
    ],
    [
     "Say in Persian (Farsi): I've discovered new evidence.",
     [
      "مدارک جدیدی را کشف کرده‌ام."
     ]
    ],
    [
     "Say in Persian (Farsi): I have heard this story.",
     [
      "من این داستان را شنیده‌ام."
     ]
    ],
    [
     "Ask in colloquial Persian (Farsi): Have you ever been to Paris?",
     [
      "تا حالا رفتی پاریس؟"
     ]
    ],
    [
     "Say in Persian (Farsi): Tom said he hasn't done that yet.",
     [
      "تام بیان کرد که هنوز آن را انجام نداده است."
     ]
    ],
    [
     "Ask in Persian (Farsi): How long have I been unconscious?",
     [
      "چه مدت من بیهوش بوده ام؟"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Have you ever…?",
   "lines": [
    [
     "A",
     "آیا تا به حال در پاریس بوده‌اید؟",
     "âyâ tâ be hâl dar pâris bude-id? — Have you ever been to Paris?"
    ],
    [
     "B",
     "نه، هرگز در فرانسه نبوده‌ام. ولی در سویس بوده‌ام.",
     "na, hargez dar farânse nabude-am. vali dar suis bude-am. — No, I've never been to France. But I have been to Switzerland."
    ],
    [
     "A",
     "حالا که صحبت از سویس شد، شما هیچ وقت زمستان به آنجا رفته‌اید؟",
     "hâlâ ke sohbat az suis shod, shomâ hich vaght zemestân be ânjâ rafte-id? — Speaking of Switzerland, have you ever been there in winter?"
    ],
    [
     "B",
     "بله، یک بار. من همیشه زمستان ها سرما می خورم.",
     "bale, yek bâr. man hamishe zemestân-hâ sarmâ mikhoram. — Yes, once. I always catch a cold in winter."
    ],
    [
     "A",
     "آیا شما تاکنون از تنگه ماژلان عبور کرده اید؟",
     "âyâ shomâ tâkonun az tange-ye mâzhelân obur karde-id? — Have you ever gone through the Straits of Magellan?"
    ],
    [
     "B",
     "نه، هرگز. شما چطور؟",
     "na, hargez. shomâ chetor? — No, never. What about you?"
    ],
    [
     "A",
     "بله، و هرگز آن را فراموش نمی‌کنم.",
     "bale, va hargez ân râ farâmush nemikonam. — Yes, and I will never forget it."
    ]
   ],
   "qs": [
    {
     "q": "Has B ever been to France?",
     "a": [
      "No",
      "No, never"
     ]
    },
    {
     "q": "What always happens to B in winter?",
     "a": [
      "B catches a cold",
      "catches a cold",
      "a cold"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "قبلاً … ولی حالا: habits and change",
  "goal": "Describe past habits, present routines and how things have changed, including getting used to something.",
  "can": [
   "Describe past habits with می- + past stem: دعوا میکرد",
   "Contrast then and now with قبلا … ولی حالا",
   "Say you are (not yet) used to something with به … عادت کرده‌ام / عادت نکرده‌اند"
  ],
  "words": [
   [
    "عادت",
    "habit",
    "n",
    "âdat"
   ],
   [
    "عادت کرده‌ام",
    "I am used to (it)",
    "v",
    "âdat karde-am"
   ],
   [
    "قبلا",
    "before, previously",
    "adv",
    "ghablan"
   ],
   [
    "حالا",
    "now",
    "adv",
    "hâlâ"
   ],
   [
    "همیشه",
    "always",
    "adv",
    "hamishe"
   ],
   [
    "معمولاً",
    "usually",
    "adv",
    "ma'mulan"
   ],
   [
    "گاهی اوقات",
    "sometimes",
    "adv",
    "gâhi owghât"
   ],
   [
    "رسوم",
    "customs",
    "n",
    "rosum"
   ],
   [
    "مزرعه",
    "field, farm",
    "n",
    "mazra'e"
   ],
   [
    "سرسبز",
    "green, verdant",
    "adj",
    "sarsabz"
   ],
   [
    "دعوا",
    "quarrel",
    "n",
    "da'vâ"
   ],
   [
    "انفرادی",
    "solitary",
    "adj",
    "enferâdi"
   ],
   [
    "ترک",
    "giving up, leaving",
    "n",
    "tark"
   ],
   [
    "دوچرخه سواری",
    "cycling",
    "n",
    "docharkhe savâri"
   ]
  ],
  "grammar": {
   "title": "Habits and change: used to, usually, getting used to",
   "summary": "Contrast then and now with قبلا … ولی حالا: اینجا قبلا یک مزرعه‌ی سرسبز بود، ولی حالا یک سوپرمارکت است (There used to be a green field here; now there's a supermarket).",
   "body": [
    "A repeated or ongoing action in the past uses **می-** + the past stem: **او همیشه با پدر و مادرش دعوا میکرد** ('She was always quarrelling with her parents'); **پدرم وقتی بچه بود همیشه فکر می‌کرد می‌خواهد خلبان شود** ('My father always thought, as a boy, that he wanted to be a pilot'). English often says 'used to' here; Persian uses this same past form.",
    "For a state that has changed, set **قبلا** ('before') against **حالا** ('now'): **اینجا قبلا یک مزرعه‌ی سرسبز بود، ولی حالا یک سوپرمارکت است**. The first verb is the simple past **بود**, the second the present **است**.",
    "Present routines use the present with **می-** and a frequency adverb before the verb phrase: **او معمولاً پیاده به مدرسه می‌رود** ('She usually walks to school'); **گاهی اوقات تا محل کارم قدم می زنم، و گاهی اوقات تا آنجا دوچرخه سواری می کنم** ('Sometimes I walk to work, and sometimes I cycle there').",
    "'To get used to' is **عادت کردن به** + noun, and the present perfect gives the resulting state: **من به زندگی انفرادی عادت کرده ام** ('I have got used to living alone'). With **هنوز** and a negative it means 'not used to yet': **آنها هنوز به رسوم ما عادت نکرده اند**. The proverb **ترک عادت موجب مرض است** ('giving up a habit causes illness') is the Persian 'old habits die hard'."
   ],
   "ex": [
    [
     "اینجا قبلا یک مزرعه‌ی سرسبز بود، ولی حالا یک سوپرمارکت است.",
     "injâ ghablan yek mazra'e-ye sarsabz bud, vali hâlâ yek supermârket ast. — There used to be a green field here; now there's a supermarket."
    ],
    [
     "او همیشه با پدر و مادرش دعوا میکرد.",
     "u hamishe bâ pedar va mâdarash da'vâ mikard. — She was always quarrelling with her parents."
    ],
    [
     "من به زندگی انفرادی عادت کرده ام.",
     "man be zendegi-ye enferâdi âdat karde-am. — I have got used to living alone."
    ],
    [
     "آنها هنوز به رسوم ما عادت نکرده اند.",
     "ânhâ hanuz be rosum-e mâ âdat nakarde-and. — They are not used to our customs yet."
    ],
    [
     "او معمولاً پیاده به مدرسه می‌رود.",
     "u ma'mulan piâde be madrese miravad. — She usually walks to school."
    ],
    [
     "ترک عادت موجب مرض است.",
     "tark-e âdat mujeb-e maraz ast. — Old habits die hard (lit. giving up a habit causes illness)."
    ]
   ],
   "drills": [
    [
     "Say in Persian (Farsi): I'm used to it.",
     [
      "به آن عادت کرده‌ام.",
      "بهش عادت دارم."
     ]
    ],
    [
     "Say in Persian (Farsi): There used to be a green field here; now there's a supermarket.",
     [
      "اینجا قبلا یک مزرعه‌ی سرسبز بود، ولی حالا یک سوپرمارکت است."
     ]
    ],
    [
     "Say in Persian (Farsi): She was always quarrelling with her parents.",
     [
      "او همیشه با پدر و مادرش دعوا میکرد."
     ]
    ],
    [
     "Give the Persian (Farsi) proverb for 'Old habits die hard'.",
     [
      "ترک عادت موجب مرض است."
     ]
    ],
    [
     "Say in Persian (Farsi): She usually walks to school.",
     [
      "او معمولاً پیاده به مدرسه می‌رود.",
      "معمولاً پیاده می‌ره مدرسه."
     ]
    ],
    [
     "Say in Persian (Farsi): They are not used to our customs yet.",
     [
      "آنها هنوز به رسوم ما عادت نکرده اند."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Settling in",
   "lines": [
    [
     "A",
     "به زندگی اینجا عادت کرده‌ای؟",
     "be zendegi-ye injâ âdat karde-i? — Have you got used to life here?"
    ],
    [
     "B",
     "بله، به آن عادت کرده‌ام.",
     "bale, be ân âdat karde-am. — Yes, I'm used to it."
    ],
    [
     "A",
     "معمولاً پیاده به محل کار می‌روی؟",
     "ma'mulan piâde be mahall-e kâr miravi? — Do you usually walk to work?"
    ],
    [
     "B",
     "گاهی اوقات تا محل کارم قدم می زنم، و گاهی اوقات تا آنجا دوچرخه سواری می کنم، زیرا خیلی نزدیک به محل کارم زندگی می کنم.",
     "gâhi owghât tâ mahall-e kâram ghadam mizanam, va gâhi owghât tâ ânjâ docharkhe savâri mikonam, zirâ kheyli nazdik be mahall-e kâram zendegi mikonam. — Sometimes I walk to work and sometimes I cycle there, because I live very close to work."
    ],
    [
     "A",
     "اینجا قبلا یک مزرعه‌ی سرسبز بود، ولی حالا یک سوپرمارکت است.",
     "injâ ghablan yek mazra'e-ye sarsabz bud, vali hâlâ yek supermârket ast. — There used to be a green field here; now there's a supermarket."
    ],
    [
     "B",
     "می‌دانم. همه چیز تغییر کرده است.",
     "midânam. hame chiz taghyir karde ast. — I know. Everything has changed."
    ],
    [
     "A",
     "پدرم هنوز به آن عادت نکرده است.",
     "pedaram hanuz be ân âdat nakarde ast. — My father still isn't used to it."
    ],
    [
     "B",
     "ترک عادت موجب مرض است.",
     "tark-e âdat mujeb-e maraz ast. — Old habits die hard."
    ]
   ],
   "qs": [
    {
     "q": "How does B get to work?",
     "a": [
      "sometimes walks, sometimes cycles",
      "walks or cycles",
      "on foot or by bike"
     ]
    },
    {
     "q": "What used to be where the supermarket is now?",
     "a": [
      "a green field",
      "a field"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "زیرا، برای همین: opinions with reasons",
  "goal": "Give an opinion and back it with reasons and consequences using چون, زیرا, به همین دلیل and برای همین.",
  "can": [
   "Give a reason with چون (everyday) and زیرا (formal)",
   "State a consequence with به همین دلیل / برای همین",
   "State a belief with فکر می کنم که, معتقدند که, به … اعتقاد دارم"
  ],
  "words": [
   [
    "زیرا",
    "because (formal)",
    "conj",
    "zirâ"
   ],
   [
    "به همین دلیل",
    "for this reason, so",
    "phrase",
    "be hamin dalil"
   ],
   [
    "برای همین",
    "that's why, so (spoken)",
    "phrase",
    "barâye hamin"
   ],
   [
    "اعتقاد",
    "belief",
    "n",
    "e'teghâd"
   ],
   [
    "قویاً",
    "firmly, strongly",
    "adv",
    "ghaviyan"
   ],
   [
    "معتقدند",
    "they believe",
    "v",
    "mo'taghedand"
   ],
   [
    "عقیده",
    "opinion, belief",
    "n",
    "aghide"
   ],
   [
    "تسلیم",
    "giving up, surrender",
    "n",
    "taslim"
   ],
   [
    "ارزش",
    "worth, value",
    "n",
    "arzesh"
   ],
   [
    "مستقل",
    "independent(ly)",
    "adj",
    "mostaghel"
   ],
   [
    "شرکت",
    "company, firm",
    "n",
    "sherkat"
   ],
   [
    "بلند پروازی",
    "ambition",
    "n",
    "bolandparvâzi"
   ],
   [
    "غیرممکن",
    "impossible",
    "adj",
    "gheyr-e momken"
   ],
   [
    "گذرنامه",
    "passport",
    "n",
    "gozarnâme"
   ]
  ],
  "grammar": {
   "title": "Opinions with reasons and consequences",
   "summary": "Back an opinion with a reason clause: من تسلیم نمی‌شوم چون چیزی دارم که ارزش جنگیدن دارد (I won't give up because I have something worth fighting for).",
   "body": [
    "A reason normally follows the main clause and is introduced by **چون** ('because'): **من تسلیم نمی‌شوم چون چیزی دارم که ارزش جنگیدن دارد**. In writing, **زیرا** does the same job in a more formal register: **او مشکل داشت زیرا گذرنامه اش را گم کرده بود** ('She was in trouble because she had lost her passport').",
    "To go the other way, fact first and consequence second, use **به همین دلیل** ('for this reason') or, in speech, **برای همین** ('that's why'): **او بلند پروازی دارد، به همین دلیل سخت کار می کند** ('He has ambition, so he works hard'); **می خواستم مستقل کار کنم، برای همین شرکت رو ترک کردم** ('I wanted to work independently, so I left the firm'). Note the spoken **رو** for written **را** in the second example.",
    "To state the opinion itself, use **فکر می کنم که** ('I think that'), **معتقد بودن که** ('to believe that') or **به … اعتقاد داشتن** ('to believe in'): **من فکر می کنم که او درست می گوید** ('I think he is right'); **فرانسویان معتقدند که هیچ چیز غیرممکن نیست** ('The French believe that nothing is impossible'); **من قویاً به آن اعتقاد دارم** ('I firmly believe that').",
    "Persian is verb-final (SOV), so every clause, main, reason or consequence, ends in its own verb: compare **… سخت کار می کند** and **… شرکت رو ترک کردم** above. Keep this in mind when you chain several reasons in one sentence."
   ],
   "ex": [
    [
     "من تسلیم نمی‌شوم چون چیزی دارم که ارزش جنگیدن دارد.",
     "man taslim nemishavam chon chizi dâram ke arzesh-e jangidan dârad. — I won't give up because I have something worth fighting for."
    ],
    [
     "او مشکل داشت زیرا گذرنامه اش را گم کرده بود.",
     "u moshkel dâsht zirâ gozarnâme-ash râ gom karde bud. — She was in trouble because she had lost her passport."
    ],
    [
     "او بلند پروازی دارد، به همین دلیل سخت کار می کند.",
     "u bolandparvâzi dârad, be hamin dalil sakht kâr mikonad. — He has ambition, so he works hard."
    ],
    [
     "می خواستم مستقل کار کنم، برای همین شرکت رو ترک کردم.",
     "mikhâstam mostaghel kâr konam, barâye hamin sherkat ro tark kardam. — I wanted to work independently, so I left the firm."
    ],
    [
     "فرانسویان معتقدند که هیچ چیز غیرممکن نیست.",
     "farânseviân mo'taghedand ke hich chiz gheyr-e momken nist. — The French believe that nothing is impossible."
    ],
    [
     "من قویاً به آن اعتقاد دارم.",
     "man ghaviyan be ân e'teghâd dâram. — I firmly believe that."
    ]
   ],
   "drills": [
    [
     "Say in Persian (Farsi): I firmly believe that.",
     [
      "من قویاً به آن اعتقاد دارم."
     ]
    ],
    [
     "Say in Persian (Farsi): I think he is right.",
     [
      "من فکر می کنم که او درست می گوید."
     ]
    ],
    [
     "Say in Persian (Farsi), with به همین دلیل: He has ambition, so he works hard.",
     [
      "او بلند پروازی دارد، به همین دلیل سخت کار می کند."
     ]
    ],
    [
     "Say in Persian (Farsi): The French believe that nothing is impossible.",
     [
      "فرانسویان معتقدند که هیچ چیز غیرممکن نیست."
     ]
    ],
    [
     "Say in Persian (Farsi), with زیرا: She was in trouble because she had lost her passport.",
     [
      "او مشکل داشت زیرا گذرنامه اش را گم کرده بود."
     ]
    ],
    [
     "Say in colloquial Persian (Farsi), with برای همین: I wanted to work independently, so I left the firm.",
     [
      "می خواستم مستقل کار کنم، برای همین شرکت رو ترک کردم."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Leaving the firm",
   "lines": [
    [
     "A",
     "چرا شرکت را ترک کردید؟",
     "cherâ sherkat râ tark kardid? — Why did you leave the firm?"
    ],
    [
     "B",
     "می خواستم مستقل کار کنم، برای همین شرکت رو ترک کردم.",
     "mikhâstam mostaghel kâr konam, barâye hamin sherkat ro tark kardam. — I wanted to work independently, so I left the firm."
    ],
    [
     "A",
     "ولی کار مستقل خیلی سخت است.",
     "vali kâr-e mostaghel kheyli sakht ast. — But working independently is very hard."
    ],
    [
     "B",
     "می‌دانم، ولی من تسلیم نمی‌شوم چون چیزی دارم که ارزش جنگیدن دارد.",
     "midânam, vali man taslim nemishavam chon chizi dâram ke arzesh-e jangidan dârad. — I know, but I won't give up, because I have something worth fighting for."
    ],
    [
     "A",
     "احتمالا حق با شماست.",
     "ehtemâlan hagh bâ shomâst. — Perhaps you are right."
    ],
    [
     "B",
     "من قویاً به آن اعتقاد دارم.",
     "man ghaviyan be ân e'teghâd dâram. — I firmly believe that."
    ],
    [
     "A",
     "موفق باشید!",
     "movaffagh bâshid! — Good luck!"
    ]
   ],
   "qs": [
    {
     "q": "Why did B leave the firm?",
     "a": [
      "to work independently",
      "B wanted to work independently",
      "to be independent"
     ]
    },
    {
     "q": "Is B going to give up?",
     "a": [
      "No",
      "no, B won't give up"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words about a decision you made (a job, a move, a habit you dropped). Say what you did, give at least two reasons with چون or زیرا, and state a consequence with برای همین or به همین دلیل.",
   "sub": "A clear decision in the past tense, two reasons in separate clauses each ending in its verb, one consequence clause, and a closing statement of belief.",
   "use": [
    "زیرا",
    "برای همین",
    "به همین دلیل"
   ],
   "model": [
    "من سه سال در یک شرکت بزرگ کار کردم. حقوقم خوب بود، ولی هر روز تا شب در دفتر بودم و خانواده‌ام را کم می‌دیدم. می‌خواستم مستقل کار کنم، برای همین پارسال شرکت را ترک کردم. پدرم موافق نبود، چون فکر می‌کرد این کار خطرناک است. کار مستقل خیلی سخت است، ولی من تسلیم نمی‌شوم، چون چیزی دارم که ارزش جنگیدن دارد. من بلندپروازی دارم، به همین دلیل سخت کار می‌کنم. حالا پول کمتری دارم، اما هر شب با بچه‌هایم شام می‌خورم. این تصمیم درست بود، زیرا امروز خوشحال هستم. من قویاً به آن اعتقاد دارم.",
    "Each reason and consequence sits in its own verb-final clause, and the opinion is closed with a firm statement of belief."
   ]
  },
  "situations": [
   {
    "prompt": "You write a formal report explaining that a woman was in trouble because she had lost her passport.",
    "criteria": [
     "Uses the formal written reason word زیرا",
     "Does not use the spoken رو"
    ],
    "model": [
     "او مشکل داشت زیرا گذرنامه اش را گم کرده بود.",
     "She was in trouble because she had lost her passport."
    ],
    "evidence": [
     "او مشکل داشت زیرا گذرنامه اش را گم کرده بود.",
     "She was in trouble because she had lost her passport."
    ]
   },
   {
    "prompt": "Chatting with a friend, you explain that you left the firm because you wanted to work independently.",
    "criteria": [
     "Uses the spoken consequence phrase برای همین",
     "Uses spoken رو for the object"
    ],
    "model": [
     "می خواستم مستقل کار کنم، برای همین شرکت رو ترک کردم.",
     "I wanted to work independently, so I left the firm."
    ],
    "evidence": [
     "می خواستم مستقل کار کنم، برای همین شرکت رو ترک کردم.",
     "I wanted to work independently, so I left the firm."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "کاش و اگر … بودم: wishes and unreal conditions",
  "goal": "Talk about wishes, regrets and imagined situations in the present and the past.",
  "can": [
   "Use اگر + simple past for an unreal present: اگر جای تو بودم، … نمی‌کردم",
   "Use اگر + past perfect for an unreal past: اگر زودتر رسیده بودم",
   "Express wishes with کاش and report them with آرزو کرد که + subjunctive"
  ],
  "words": [
   [
    "کاش",
    "if only, I wish",
    "particle",
    "kâsh"
   ],
   [
    "آرزو کرد",
    "wished",
    "v",
    "ârezu kard"
   ],
   [
    "جای تو",
    "in your place",
    "phrase",
    "jâ-ye to"
   ],
   [
    "ثروتمند",
    "rich, wealthy",
    "adj",
    "servatmand"
   ],
   [
    "زودتر",
    "earlier",
    "adv",
    "zudtar"
   ],
   [
    "صبحانه",
    "breakfast",
    "n",
    "sobhâne"
   ],
   [
    "کلید",
    "key",
    "n",
    "kelid"
   ],
   [
    "گرسنه",
    "hungry",
    "adj",
    "gorosne"
   ],
   [
    "تحصیلاتم",
    "my studies",
    "n",
    "tahsilâtam"
   ],
   [
    "نصیحت",
    "advice",
    "n",
    "nasihat"
   ],
   [
    "ریاضیات",
    "mathematics",
    "n",
    "riâziyât"
   ],
   [
    "نگرانی",
    "worry",
    "n",
    "negarâni"
   ],
   [
    "جبران",
    "making up for, compensation",
    "n",
    "jobrân"
   ],
   [
    "پافشاری",
    "persistence, insisting",
    "n",
    "pâfeshâri"
   ]
  ],
  "grammar": {
   "title": "Unreal conditions and wishes",
   "summary": "An unreal present condition takes the simple past after اگر: اگر جای تو بودم، آن کار را نمی‌کردم (If I were in your position, I wouldn't do that).",
   "body": [
    "For a situation that is not true now, put the simple past after **اگر** and **می-** + past stem in the result: **اگر جای تو بودم، آن کار را نمی‌کردم** ('If I were in your position, I wouldn't do that'). The past form here signals distance from reality, not past time.",
    "For a past that did not happen, use the past perfect (participle + **بودم**) after **اگر**: **اگر امروز صبح صبحانه خورده بودم، الان گرسنه نبودم** ('If I had eaten breakfast this morning, I would not be hungry now'). The result can be a plain past for a present consequence (**نبودم**), **می‌توانستم** + subjunctive for a missed chance (**اگر زودتر رسیده بودم، کلی را می توانستم ببینم**), or another past perfect (**اگر کلید برده بودم، پشت در نایستاده بودم**).",
    "**کاش** ('if only') introduces a wish. With a past verb it wishes the present were different: **کاش من هم به اندازه او ثروتمند بودم** ('I wish I were as rich as he'). The attested **کاش وقت بیشتری برای حرف زدن با او داشته باشم** shows **کاش** with the subjunctive as well.",
    "**آرزو کردن که** ('to wish that') reports a wish and takes the subjunctive: **ماری آرزو کرد که بتواند بیرون برود و بازی کند** ('Mary wished she could go outside and play'). Imagined plans follow the unreal pattern: **اگر من می‌خواستم تحصیلاتم را دوباره آغاز کنم، نصیحت افلاطون را دنبال می‌کردم و با ریاضیات شروع می‌کردم**."
   ],
   "ex": [
    [
     "اگر جای تو بودم، آن کار را نمی‌کردم.",
     "agar jâ-ye to budam, ân kâr râ nemikardam. — If I were in your position, I wouldn't do that."
    ],
    [
     "اگر امروز صبح صبحانه خورده بودم، الان گرسنه نبودم.",
     "agar emruz sobh sobhâne khorde budam, alân gorosne nabudam. — If I had eaten breakfast this morning, I would not be hungry now."
    ],
    [
     "اگر زودتر رسیده بودم، کلی را می توانستم ببینم.",
     "agar zudtar reside budam, keli râ mitavânestam bebinam. — Had I arrived earlier, I could have seen Kelly."
    ],
    [
     "کاش من هم به اندازه او ثروتمند بودم.",
     "kâsh man ham be andâze-ye u servatmand budam. — I wish I were as rich as he."
    ],
    [
     "ماری آرزو کرد که بتواند بیرون برود و بازی کند.",
     "mâri ârezu kard ke betavânad birun beravad va bâzi konad. — Mary wished she could go outside and play."
    ],
    [
     "اگر کلید برده بودم، پشت در نایستاده بودم.",
     "agar kelid borde budam, posht-e dar nayistâde budam. — If I had taken the key, I wouldn't be standing behind the door."
    ]
   ],
   "drills": [
    [
     "Say in Persian (Farsi): If I were in your position, I wouldn't do that.",
     [
      "اگر جای تو بودم، آن کار را نمی‌کردم."
     ]
    ],
    [
     "Say in Persian (Farsi): I wish I were as rich as he.",
     [
      "کاش من هم به اندازه او ثروتمند بودم."
     ]
    ],
    [
     "Say in Persian (Farsi): Had I arrived earlier, I could have seen Kelly.",
     [
      "اگر زودتر رسیده بودم، کلی را می توانستم ببینم."
     ]
    ],
    [
     "Say in Persian (Farsi): If I had eaten breakfast this morning, I would not be hungry now.",
     [
      "اگر امروز صبح صبحانه خورده بودم، الان گرسنه نبودم."
     ]
    ],
    [
     "Say in Persian (Farsi): Mary wished she could go outside and play.",
     [
      "ماری آرزو کرد که بتواند بیرون برود و بازی کند."
     ]
    ],
    [
     "Say in Persian (Farsi): I wish I had more time to talk with her.",
     [
      "کاش وقت بیشتری برای حرف زدن با او داشته باشم."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Locked out",
   "lines": [
    [
     "A",
     "چی شده؟",
     "chi shode? — What's happened?"
    ],
    [
     "B",
     "اگر کلید برده بودم، پشت در نایستاده بودم.",
     "agar kelid borde budam, posht-e dar nayistâde budam. — If I had taken the key, I wouldn't be standing at the door."
    ],
    [
     "A",
     "صبحانه خورده‌ای؟",
     "sobhâne khorde-i? — Have you had breakfast?"
    ],
    [
     "B",
     "نه. اگر امروز صبح صبحانه خورده بودم، الان گرسنه نبودم.",
     "na. agar emruz sobh sobhâne khorde budam, alân gorosne nabudam. — No. If I had eaten breakfast this morning, I wouldn't be hungry now."
    ],
    [
     "A",
     "بریم ناهار بخوریم؟",
     "berim nâhâr bokhorim? — Shall we go and have lunch?"
    ],
    [
     "B",
     "بله، خیلی گرسنه‌ام.",
     "bale, kheyli gorosne-am. — Yes, I'm very hungry."
    ]
   ],
   "qs": [
    {
     "q": "Why is B standing at the door?",
     "a": [
      "B didn't take the key",
      "no key",
      "forgot the key"
     ]
    },
    {
     "q": "Why is B hungry?",
     "a": [
      "B didn't eat breakfast",
      "no breakfast"
     ]
    }
   ]
  },
  "text": {
   "title": "Regrets",
   "kind": "Opinion",
   "paras": [
    [
     "من همیشه دوست داشتم معلم شوم، ولی این اتفاق نیفتاد. اگر من می‌خواستم تحصیلاتم را دوباره آغاز کنم، نصیحت افلاطون را دنبال می‌کردم و با ریاضیات شروع می‌کردم.",
     "man hamishe dust dâshtam mo'allem shavam, vali in ettefâgh nayoftâd. agar man mikhâstam tahsilâtam râ dobâre âghâz konam, nasihat-e aflâtun râ donbâl mikardam va bâ riâziyât shoru' mikardam. — I have always wanted to become a teacher, but it didn't happen. If I were beginning my studies again, I would follow Plato's advice and start with mathematics."
    ],
    [
     "هیچ آینده‌ای نمی‌تواند آنچه امروز اجازه می‌دهید اتفاق بیفتد را جبران کند. نگرانی دغدغه‌های فردا را از بین نمی‌برد، بلکه قدرت امروز را از بین می‌برد.",
     "hich âyande'i nemitavânad ânche emruz ejâze midahid ettefâgh biyoftad râ jobrân konad. negarâni daghdaghe-hâ-ye fardâ râ az beyn nemibarad, balke ghodrat-e emruz râ az beyn mibarad. — No future can make up for what you let happen today. Worry doesn't take away tomorrow's concerns; it takes away today's strength."
    ],
    [
     "یک مرد می‌تواند اشتباه کند، اما فقط یک ابله در اشتباهش پافشاری می‌کند. اگر جای تو بودم، آن کار را نمی‌کردم.",
     "yek mard mitavânad eshtebâh konad, ammâ faghat yek ablah dar eshtebâhash pâfeshâri mikonad. agar jâ-ye to budam, ân kâr râ nemikardam. — A man can make mistakes, but only an idiot persists in his error. If I were you, I wouldn't do that."
    ]
   ],
   "qs": [
    {
     "q": "What did the writer always want to become?",
     "a": [
      "a teacher",
      "teacher"
     ]
    },
    {
     "q": "What would the writer start with if beginning their studies again?",
     "a": [
      "mathematics",
      "maths",
      "math"
     ]
    },
    {
     "q": "According to the text, what does worry take away?",
     "a": [
      "today's strength",
      "the strength of today",
      "today's power"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "باید … باشد: deduction and speculation",
  "goal": "Draw conclusions about the present and the past: must be, must have, definitely, certainly.",
  "can": [
   "Deduce the present with باید + باشد: او باید از من عصبانی باشد",
   "Deduce the past with باید / می بایست + participle + باشم/باشد: جا گذاشته باشم",
   "Mark certainty with قطعا and مطمئناً + indicative"
  ],
  "words": [
   [
    "می بایست",
    "must (older, literary form of باید)",
    "v",
    "mibâyest"
   ],
   [
    "جا گذاشته باشم",
    "(that) I have left behind",
    "v",
    "jâ gozâshte bâsham"
   ],
   [
    "اشتباهی",
    "by mistake, the wrong one",
    "adv",
    "eshtebâhi"
   ],
   [
    "قطعا",
    "definitely",
    "adv",
    "ghat'an"
   ],
   [
    "مطمئناً",
    "certainly",
    "adv",
    "motma'ennan"
   ],
   [
    "کیک تولد",
    "birthday cake",
    "n",
    "keyk-e tavallod"
   ],
   [
    "عمرش",
    "his/her age, lifetime",
    "n",
    "omrash"
   ],
   [
    "بالای",
    "over, above",
    "prep",
    "bâlâ-ye"
   ],
   [
    "شصت",
    "sixty",
    "num",
    "shast"
   ],
   [
    "قایق",
    "boat",
    "n",
    "ghâyegh"
   ],
   [
    "اعتماد به نفس",
    "self-confidence",
    "n",
    "e'temâd be nafs"
   ],
   [
    "میزم",
    "my desk",
    "n",
    "mizam"
   ],
   [
    "احتمالا",
    "probably",
    "adv",
    "ehtemâlan"
   ],
   [
    "منتظر",
    "waiting",
    "adj",
    "montazer"
   ]
  ],
  "grammar": {
   "title": "Deduction and speculation: must be, must have",
   "summary": "باید + the subjunctive of 'to be' draws a conclusion: او باید از من عصبانی باشد (She must be angry with me).",
   "body": [
    "B1 used **باید** + subjunctive for obligation (**باید بروم**, 'I have to go'). The same word also draws a conclusion. With **باشد**, the subjunctive of 'to be', it means 'must be' about the present: **او باید از من عصبانی باشد** ('She must be angry with me'); **این باید کیک تولد باشد** ('It must be a birthday cake!').",
    "For a conclusion about the past, use **باید** + past participle + the subjunctive of 'to be': **باید آن‌ها را روی میزم جا گذاشته باشم** ('I must have left them on my desk'). The person ending sits on **باشم / باشد**; **باید** itself does not change.",
    "**می بایست** is an older, more literary form used the same way: **می بایست او اشتباهی سوار قطار شده باشد** ('He must have taken the wrong train'). **اشتباهی** ('by mistake') goes before the verb phrase.",
    "When you are certain, use an adverb with the ordinary indicative instead: **قطعا عمرش بالای شصت سال است** ('He must be over sixty', lit. 'definitely his age is over sixty'); **آن قطعا یک قایق است** ('That's definitely a boat'); **تام مطمئناً با اعتماد به نفس به نظر می رسد** ('Tom certainly sounds confident'). **احتمالا** ('probably') softens the claim: **تام احتمالا مرا به خاطر نخواهد آورد** ('Tom probably won't remember me')."
   ],
   "ex": [
    [
     "باید آن‌ها را روی میزم جا گذاشته باشم.",
     "bâyad ânhâ râ ru-ye mizam jâ gozâshte bâsham. — I must have left them on my desk."
    ],
    [
     "می بایست او اشتباهی سوار قطار شده باشد.",
     "mibâyest u eshtebâhi savâr-e ghatâr shode bâshad. — He must have taken the wrong train."
    ],
    [
     "او باید از من عصبانی باشد.",
     "u bâyad az man asabâni bâshad. — She must be angry with me."
    ],
    [
     "این باید کیک تولد باشد.",
     "in bâyad keyk-e tavallod bâshad. — It must be a birthday cake!"
    ],
    [
     "قطعا عمرش بالای شصت سال است.",
     "ghat'an omrash bâlâ-ye shast sâl ast. — He must be over sixty."
    ],
    [
     "آن قطعا یک قایق است.",
     "ân ghat'an yek ghâyegh ast. — That's definitely a boat."
    ]
   ],
   "drills": [
    [
     "Say in Persian (Farsi): I must have left them on my desk.",
     [
      "باید آن‌ها را روی میزم جا گذاشته باشم."
     ]
    ],
    [
     "Say in Persian (Farsi), with می بایست: He must have taken the wrong train.",
     [
      "می بایست او اشتباهی سوار قطار شده باشد."
     ]
    ],
    [
     "Say in Persian (Farsi): She must be angry with me.",
     [
      "او باید از من عصبانی باشد."
     ]
    ],
    [
     "Say in Persian (Farsi): It must be a birthday cake!",
     [
      "این باید کیک تولد باشد."
     ]
    ],
    [
     "Say in Persian (Farsi), with قطعا: He must be over sixty.",
     [
      "قطعا عمرش بالای شصت سال است."
     ]
    ],
    [
     "Say in Persian (Farsi): Tom certainly sounds confident.",
     [
      "تام مطمئناً با اعتماد به نفس به نظر می رسد."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Where is Tom?",
   "lines": [
    [
     "A",
     "تام کجاست؟",
     "tâm kojâst? — Where's Tom?"
    ],
    [
     "B",
     "می بایست او اشتباهی سوار قطار شده باشد.",
     "mibâyest u eshtebâhi savâr-e ghatâr shode bâshad. — He must have taken the wrong train."
    ],
    [
     "A",
     "او باید از من عصبانی باشد.",
     "u bâyad az man asabâni bâshad. — He must be angry with me."
    ],
    [
     "B",
     "نه، فکر نمی‌کنم.",
     "na, fekr nemikonam. — No, I don't think so."
    ],
    [
     "A",
     "با او تماس گرفتی؟",
     "bâ u tamâs gerefti? — Did you call him?"
    ],
    [
     "B",
     "نه. باید تلفن را روی میزم جا گذاشته باشم.",
     "na. bâyad telefon râ ru-ye mizam jâ gozâshte bâsham. — No. I must have left the phone on my desk."
    ],
    [
     "A",
     "پس باید منتظر بمانیم.",
     "pas bâyad montazer bemânim. — Then we'll have to wait."
    ]
   ],
   "qs": [
    {
     "q": "What does B think happened to Tom?",
     "a": [
      "he took the wrong train",
      "the wrong train"
     ]
    },
    {
     "q": "Where must B's phone be?",
     "a": [
      "on the desk",
      "on B's desk"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words about a day when things went wrong: someone did not arrive and something went missing. Speculate about what must have happened, keeping what you are sure of apart from what you only conclude.",
   "sub": "At least two past deductions with باید / می بایست + participle + باشم/باشد, one present deduction with باید … باشد, and one certainty with قطعا + indicative.",
   "use": [
    "می بایست",
    "قطعا",
    "جا گذاشته باشم"
   ],
   "model": [
    "امروز قرار بود تام ساعت نه به دفتر بیاید، ولی او هنوز نرسیده است. می بایست او اشتباهی سوار قطار دیگری شده باشد، چون هفته‌ی پیش هم همین کار را کرد. کلید دفتر هم نیست. دیشب وقتی به خانه رسیدم، کلید در کیفم نبود؛ باید آن را روی میزم جا گذاشته باشم. به ماری زنگ زدم تا در را برایم باز کند، ولی جواب نمی‌دهد. او باید از من عصبانی باشد، چون دیروز تولدش را فراموش کردم. حالا زیر باران پشت در ایستاده‌ام و منتظر هستم. نمی‌دانم تام کجاست و نمی‌دانم کلید کجاست، ولی از یک چیز مطمئنم: قطعا امروز روز خوبی نیست.",
    "It separates deduction (باید … باشد) from certainty (قطعا + نیست), says openly what the writer does not know, and puts the person ending on باشم/باشد, not on باید."
   ]
  }
 },
 {
  "level": "C2",
  "title": "مورد پیگرد قانونی قرار گرفت، تشکیل شده است: legal and scientific Persian",
  "goal": "Read and reproduce the fixed phrasing of legal and scientific Persian, and choose the right construction for 'consist of' and 'form'.",
  "can": [
   "Recognise legal formulas: مورد پیگرد قانونی قرار گرفتن, به … محکوم کردن, به … متهم کردن",
   "Use scientific X از Y تشکیل شده است versus Y، X را تشکیل می‌دهند",
   "Read definitional legal prose: بعنوان … شناخته می شود, مستلزم … است"
  ],
  "words": [
   [
    "قانون",
    "law",
    "n",
    "ghânun"
   ],
   [
    "قاضی",
    "judge",
    "n",
    "ghâzi"
   ],
   [
    "محکوم کرد",
    "sentenced, condemned",
    "v",
    "mahkum kard"
   ],
   [
    "اعدام",
    "execution, death penalty",
    "n",
    "e'dâm"
   ],
   [
    "متهم",
    "accused, charged",
    "adj",
    "mottaham"
   ],
   [
    "پیگرد قانونی",
    "prosecution",
    "n",
    "peygard-e ghânuni"
   ],
   [
    "جرم",
    "crime, offence",
    "n",
    "jorm"
   ],
   [
    "حقوق کیفری",
    "criminal law",
    "n",
    "hoghugh-e keyfari"
   ],
   [
    "مستلزم",
    "entailing, involving",
    "adj",
    "mostalzem"
   ],
   [
    "قضیه",
    "case, matter",
    "n",
    "ghaziye"
   ],
   [
    "تشکیل شده است",
    "consists of, is made up of",
    "v",
    "tashkil shode ast"
   ],
   [
    "تشکیل می‌دهند",
    "(they) form, make up",
    "v",
    "tashkil midahand"
   ],
   [
    "سلول",
    "cell",
    "n",
    "sellul"
   ],
   [
    "بافت",
    "tissue",
    "n",
    "bâft"
   ],
   [
    "مرکب",
    "compound",
    "adj",
    "morakkab"
   ]
  ],
  "grammar": {
   "title": "Specialist registers: legal and scientific Persian",
   "summary": "Legal Persian prefers fixed noun + light-verb formulas: تام هرگز مورد پیگرد قانونی قرار نگرفت (Tom was never prosecuted).",
   "body": [
    "Legal Persian replaces short everyday verbs with fixed noun + light-verb formulas. 'Was prosecuted' is **مورد پیگرد قانونی قرار گرفت** (lit. 'became the object of legal pursuit'), and the negative prefix goes on the light verb: **تام هرگز مورد پیگرد قانونی قرار نگرفت**. Here **قرار گرفتن** does the work of the passive with **شدن** taught at B2, but inside a set formula.",
    "Verdicts and charges take a fixed preposition. **محکوم کردن به** ('to sentence to'): **قاضی او را به اعدام محکوم کرد** ('The judge condemned him to death'); **متهم کردن به** ('to charge with'): **پلیس تام را به قتل متهم نکرد** ('The police didn't charge Tom with murder'). The person is a definite object with **را**; the penalty or the charge follows **به**.",
    "Definitions chain set phrases: **حقوق کیفری ، که همچنین بعنوان حقوق جزا نیز شناخته می شود، مستلزم تعقیب کیفری فعلی است که بعنوان جرم طبقه بندی شده است** ('Criminal law, also known as penal law, involves prosecution for an act that has been classified as a crime'). Note **بعنوان … شناخته می شود** ('is known as'), **مستلزم … است** ('involves'), and the relative clause placed after its noun (**فعلی … که**), the normal Persian order.",
    "Scientific Persian states composition in two mirror-image ways. With the whole as subject, use **از … تشکیل شده است** ('consists of'): **بافت ماهیچه‌ای از سلول‌های بیشماری تشکیل شده است** ('Muscle tissue consists of innumerable cells'). With the parts as subject, use active **تشکیل دادن** and mark the whole with **را**: **معده و رودهٔ بزرگ و کوچک، دستگاه گوارشی را تشکیل می‌دهند** ('The stomach and the large and small intestines form the digestive system')."
   ],
   "ex": [
    [
     "قاضی او را به اعدام محکوم کرد.",
     "ghâzi u râ be e'dâm mahkum kard. — The judge condemned him to death."
    ],
    [
     "تام هرگز مورد پیگرد قانونی قرار نگرفت.",
     "tâm hargez mored-e peygard-e ghânuni gharâr nagereft. — Tom was never prosecuted."
    ],
    [
     "پلیس تام را به قتل متهم نکرد.",
     "polis tâm râ be ghatl mottaham nakard. — The police didn't charge Tom with murder."
    ],
    [
     "بافت ماهیچه‌ای از سلول‌های بیشماری تشکیل شده است.",
     "bâft-e mâhiche'i az sellul-hâ-ye bishomâri tashkil shode ast. — Muscle tissue consists of innumerable cells."
    ],
    [
     "معده و رودهٔ بزرگ و کوچک، دستگاه گوارشی را تشکیل می‌دهند.",
     "me'de va rude-ye bozorg va kuchak, dastgâh-e govâreshi râ tashkil midahand. — The stomach and the large and small intestines form the digestive system."
    ],
    [
     "آب نمونه دیگری است. آب از دو اتم هیدروژن و یک اتم اکسیژن مرکب تشکیل شده است.",
     "âb nemune-ye digari ast. âb az do atom-e hidrozhen va yek atom-e oksizhen morakkab tashkil shode ast. — Water is another example. The compound water is made up of two hydrogen atoms and one oxygen atom."
    ]
   ],
   "drills": [
    [
     "Say in Persian (Farsi): The judge condemned him to death.",
     [
      "قاضی او را به اعدام محکوم کرد."
     ]
    ],
    [
     "Say in legal Persian (Farsi): Tom was never prosecuted.",
     [
      "تام هرگز مورد پیگرد قانونی قرار نگرفت."
     ]
    ],
    [
     "Say in Persian (Farsi): Muscle tissue consists of innumerable cells.",
     [
      "بافت ماهیچه‌ای از سلول‌های بیشماری تشکیل شده است."
     ]
    ],
    [
     "Say in Persian (Farsi): The stomach and the large and small intestines form the digestive system.",
     [
      "معده و رودهٔ بزرگ و کوچک، دستگاه گوارشی را تشکیل می‌دهند."
     ]
    ],
    [
     "Say in Persian (Farsi): Human trafficking is a crime.",
     [
      "قاچاق انسان یک جرم است."
     ]
    ],
    [
     "Say in Persian (Farsi): This case is closed.",
     [
      "این قضیه مختومه است."
     ]
    ]
   ],
   "mistake": [
    "بافت ماهیچه‌ای سلول‌های بیشماری را تشکیل شده است.",
    "بافت ماهیچه‌ای از سلول‌های بیشماری تشکیل شده است.",
    "With تشکیل شدن the whole is the subject and the parts take از; را marks an object only with active تشکیل دادن, as in … دستگاه گوارشی را تشکیل می‌دهند."
   ]
  },
  "dialogue": {
   "title": "A closed case",
   "lines": [
    [
     "A",
     "تام هرگز مورد پیگرد قانونی قرار نگرفت.",
     "tâm hargez mored-e peygard-e ghânuni gharâr nagereft. — Tom was never prosecuted."
    ],
    [
     "B",
     "پلیس تام را به قتل متهم نکرد.",
     "polis tâm râ be ghatl mottaham nakard. — The police didn't charge Tom with murder."
    ],
    [
     "A",
     "این یک طرح پیچیده برای کلاهبرداری از وارثان قانونی بود.",
     "in yek tarh-e pichide barâye kolâhbardâri az vâresân-e ghânuni bud. — It was an intricate scheme to defraud the rightful heirs."
    ],
    [
     "B",
     "اگر نمی‌توانید وکیلی بگیرید که قانون را بشناسد، وکیلی بگیرید که قاضی را بشناسد.",
     "agar nemitavânid vakili begirid ke ghânun râ beshenâsad, vakili begirid ke ghâzi râ beshenâsad. — If you can't get a lawyer who knows the law, get one who knows the judge."
    ],
    [
     "A",
     "این قضیه مختومه است.",
     "in ghaziye makhtume ast. — This case is closed."
    ],
    [
     "B",
     "قانون باید روشن باشد.",
     "ghânun bâyad roshan bâshad. — The law should be clear."
    ]
   ],
   "qs": [
    {
     "q": "What was the scheme meant to do?",
     "a": [
      "defraud the rightful heirs",
      "cheat the heirs"
     ]
    },
    {
     "q": "What cynical advice does B quote?",
     "a": [
      "get a lawyer who knows the judge",
      "a lawyer who knows the judge"
     ]
    }
   ]
  },
  "text": {
   "title": "Written and unwritten law",
   "kind": "Article",
   "paras": [
    [
     "قانون نوشته و نانوشته ای وجود دارد. قانونی که ما از طریق آن، نهادهای خود را در شهرهایمان قاعده مند می سازیم، قانون نوشته است، قانونی که از عرف ناشی می شود، قانون نانوشته است.",
     "ghânun-e neveshte va naneveshte'i vojud dârad. ghânuni ke mâ az tarigh-e ân, nahâd-hâ-ye khod râ dar shahr-hâyemân ghâ'ede-mand misâzim, ghânun-e neveshte ast, ghânuni ke az orf nâshi mishavad, ghânun-e naneveshte ast. — There is a written and an unwritten law. The law by which we regulate our institutions in our cities is the written law; the law that arises from custom is the unwritten law."
    ],
    [
     "حقوق کیفری ، که همچنین بعنوان حقوق جزا نیز شناخته می شود، مستلزم تعقیب کیفری فعلی است که بعنوان جرم طبقه بندی شده است. حقوق آب، شاخه ای از حقوق است که به مالکیت، کنترل و بهره برداری از آب بعنوان یک منبع می پردازد.",
     "hoghugh-e keyfari, ke hamchenin be onvân-e hoghugh-e jazâ niz shenâkhte mishavad, mostalzem-e ta'ghib-e keyfari-ye fe'li ast ke be onvân-e jorm tabaghe-bandi shode ast. hoghugh-e âb, shâkhe'i az hoghugh ast ke be mâlekiyat, kontorol va bahre-bardâri az âb be onvân-e yek manba' mipardâzad. — Criminal law, also known as penal law, involves prosecution for an act that has been classified as a crime. Water law is the branch of law dealing with the ownership, control and use of water as a resource."
    ],
    [
     "وکلای مشهور یونانی، ساکیس کچاگیوگلو و جورج نیکلاکوپولوس به جرم اختلاس و فساد در زندان کوریدالوس آتن زندانی شده اند. یک قاضی باید از قانون اطاعت کند نه از شاه.",
     "vokalâ-ye mashhur-e yunâni, sâkis kechâgioglu va jorj nikolâkopulos be jorm-e ekhtelâs va fesâd dar zendân-e koridâlus-e âten zendâni shode-and. yek ghâzi bâyad az ghânun etâ'at konad na az shâh. — The famous Greek lawyers Sakis Kechagioglou and George Nikolakopoulos have been imprisoned in Athens' Korydallus jail, found guilty of graft and corruption. A judge must obey not the king, but the law."
    ]
   ],
   "qs": [
    {
     "q": "Where does unwritten law come from?",
     "a": [
      "custom",
      "from custom",
      "customs"
     ]
    },
    {
     "q": "What were the Greek lawyers found guilty of?",
     "a": [
      "graft and corruption",
      "embezzlement and corruption",
      "corruption"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "بُوَد، ز، چو، ار: the classical layer of Persian",
  "goal": "Recognise and correctly quote the classical forms that survive in proverbs and verse, and map them to modern Persian.",
  "can": [
   "Map classical بُوَد, ز, کز, چو, ار, دگر to modern است, از, که از, چون, اگر, دیگر",
   "Read the classical را of possession or benefit: شیر را بر گردن ار زنجیر بود",
   "Quote fixed proverbs without modernising them: عاقبت جوینده یابنده بُوَد"
  ],
  "words": [
   [
    "بُوَد",
    "is (classical form of 'to be', for timeless truths)",
    "v",
    "bovad"
   ],
   [
    "ز",
    "from (classical short form of از)",
    "prep",
    "ze"
   ],
   [
    "کز",
    "that from (که + از)",
    "conj",
    "kaz"
   ],
   [
    "چو",
    "when, as (classical form of چون)",
    "conj",
    "cho"
   ],
   [
    "ار",
    "if (classical short form of اگر)",
    "conj",
    "ar"
   ],
   [
    "دگر",
    "other (classical form of دیگر)",
    "adj",
    "degar"
   ],
   [
    "نشاید",
    "it is not fitting",
    "v",
    "nashâyad"
   ],
   [
    "عاقبت",
    "in the end",
    "adv",
    "âghebat"
   ],
   [
    "جوینده",
    "seeker",
    "n",
    "juyande"
   ],
   [
    "یابنده",
    "finder",
    "n",
    "yâbande"
   ],
   [
    "آفرینش",
    "creation",
    "n",
    "âfarinesh"
   ],
   [
    "گوهر",
    "essence; jewel",
    "n",
    "gowhar"
   ],
   [
    "روزگار",
    "fate; the times",
    "n",
    "ruzegâr"
   ],
   [
    "کردار",
    "deed",
    "n",
    "kerdâr"
   ],
   [
    "خشت",
    "mud brick",
    "n",
    "khesht"
   ]
  ],
  "grammar": {
   "title": "Classical forms in proverbs and verse",
   "summary": "Proverbs keep the classical form بُوَد where modern prose says است: عاقبت جوینده یابنده بُوَد (In the end, the seeker is the finder).",
   "body": [
    "Persian proverbs and verse preserve an older layer of the language. The most frequent relic is **بُوَد** (bovad), a classical form of 'to be' used for timeless truths where modern prose has **است**: **عاقبت جوینده یابنده بُوَد** ('In the end, the seeker is the finder'); **شنیدن کی بُوَد مانند دیدن** ('When is hearing like seeing?', i.e. seeing is believing).",
    "Everyday words appear in short classical forms: **ز** for **از** ('from') and **کز** for **که از** ('who/that from'). Sa'di's lines show both: **بنی آدم اعضای یکدیگرند / که در آفرینش ز یک گوهرند** ('human beings are members of one another, for in creation they are of one essence'), and, in the longer version, **تو کز محنت دیگران بی‌غمی** ('you who feel no grief at others' suffering'). The same poem has **دگر** for **دیگر**: **دگر عضوها را نماند قرار** ('the other members are left no peace').",
    "Classical conjunctions: **چو** is the older **چون** ('when'): **چو عضوی به‌درد آورد روزگار** ('when fate brings pain to one member'). **ار** is a short **اگر** ('if'): **شیر را بر گردن ار زنجیر بود / بر همه زنجیر سازان میر بود** ('even if a lion has a chain on its neck, it is lord over all the chain-makers'). In proverbs **چون** can also mean 'like, equal to': **دو صد گفته چون نیم کردار نیست** ('two hundred sayings are not equal to half a deed').",
    "Two syntactic relics: the classical **را** of possession or benefit ('for, to'), as in **شیر را بر گردن ار زنجیر بود** ('if the lion has a chain on its neck') and **پای کژ را کفش کژ بهتر بود** ('for a crooked foot a crooked shoe is better'); and impersonal modals such as **نشاید** ('it is not fitting'): **نشاید که نامت نهند آدمی** ('it is not fitting that they call you human'). Modern speech does not use these productively, so quote such lines whole rather than building new sentences with them."
   ],
   "ex": [
    [
     "عاقبت جوینده یابنده بُوَد.",
     "âghebat juyande yâbande bovad. — In the end, the seeker is the finder."
    ],
    [
     "شنیدن کی بُوَد مانند دیدن.",
     "shenidan key bovad mânand-e didan. — Seeing is believing (lit. when is hearing like seeing?)."
    ],
    [
     "بنی آدم اعضای یکدیگرند / که در آفرینش ز یک گوهرند.",
     "bani âdam a'zâ-ye yekdigarand / ke dar âfarinesh ze yek gowharand. — All human beings are members of one frame, since in creation they are of one essence."
    ],
    [
     "شیر را بر گردن ار زنجیر بود / بر همه زنجیر سازان میر بود.",
     "shir râ bar gardan ar zanjir bud / bar hame zanjir-sâzân mir bud. — Even if a lion wears a chain around its neck, it is lord over all who make chains."
    ],
    [
     "دو صد گفته چون نیم کردار نیست.",
     "do sad gofte chon nim kerdâr nist. — Actions speak louder than words (lit. two hundred sayings are not like half a deed)."
    ],
    [
     "آن ز دور آسان نماید به نگر / که به آخر سخت باشد رهگذر.",
     "ân ze dur âsân nemâyad be negar / ke be âkher sakht bâshad rahgozar. — From afar the path looks easy, but take care: in the end it is hard for the traveller."
    ]
   ],
   "drills": [
    [
     "Quote the proverb 'In the end, the seeker is the finder' in its classical form.",
     [
      "عاقبت جوینده یابنده بُوَد.",
      "عاقبت جوینده یابنده بود."
     ]
    ],
    [
     "Quote the Persian (Farsi) proverb for 'Seeing is believing'.",
     [
      "شنیدن کی بُوَد مانند دیدن.",
      "شنیدن کی بود مانند دیدن."
     ]
    ],
    [
     "Quote the Persian (Farsi) proverb for 'Actions speak louder than words'.",
     [
      "دو صد گفته چون نیم کردار نیست."
     ]
    ],
    [
     "Quote the first couplet of Sa'di's 'Bani Adam' (human beings are members of one frame).",
     [
      "بنی آدم اعضای یکدیگرند / که در آفرینش ز یک گوهرند."
     ]
    ],
    [
     "Quote the proverb of the crooked first brick ('A good beginning makes a good ending').",
     [
      "خشت اول چون نهد معمار کج، تا ثریا می رود دیوار کج."
     ]
    ]
   ],
   "mistake": [
    "شنیدن کی است مانند دیدن.",
    "شنیدن کی بُوَد مانند دیدن.",
    "Fixed proverbs keep their classical wording: swapping بُوَد for modern است breaks the set phrase, and listeners hear a misquotation rather than the proverb."
   ]
  },
  "dialogue": {
   "title": "Proverbs at work",
   "lines": [
    [
     "A",
     "بالاخره کار را تمام کردی؟",
     "belakhare kâr râ tamâm kardi? — Have you finally finished the job?"
    ],
    [
     "B",
     "بله. عاقبت جوینده یابنده بُوَد.",
     "bale. âghebat juyande yâbande bovad. — Yes. In the end, the seeker is the finder."
    ],
    [
     "A",
     "فکر می‌کردم آسان است.",
     "fekr mikardam âsân ast. — I thought it was easy."
    ],
    [
     "B",
     "آن ز دور آسان نماید به نگر / که به آخر سخت باشد رهگذر.",
     "ân ze dur âsân nemâyad be negar / ke be âkher sakht bâshad rahgozar. — From afar the path looks easy, but take care: in the end it is hard for the traveller."
    ],
    [
     "A",
     "من هم می‌خواهم شروع کنم، ولی فقط حرف می‌زنم.",
     "man ham mikhâham shoru' konam, vali faghat harf mizanam. — I want to start too, but I only talk."
    ],
    [
     "B",
     "دو صد گفته چون نیم کردار نیست.",
     "do sad gofte chon nim kerdâr nist. — Two hundred sayings are not worth half a deed."
    ],
    [
     "A",
     "و اگر خوب شروع نکنم؟",
     "va agar khub shoru' nakonam? — And if I don't start well?"
    ],
    [
     "B",
     "خشت اول چون نهد معمار کج، تا ثریا می رود دیوار کج.",
     "khesht-e avval chon nahad me'mâr kaj, tâ sorayyâ miravad divâr kaj. — If the builder lays the first brick crooked, the wall rises crooked all the way to the Pleiades."
    ]
   ],
   "qs": [
    {
     "q": "Which proverb does B use when the job is finished?",
     "a": [
      "the seeker is the finder",
      "In the end, the seeker is the finder"
     ]
    },
    {
     "q": "What does the line about the first brick warn against?",
     "a": [
      "a bad start",
      "a bad beginning",
      "starting badly"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "نه … بلکه، یعنی: the rhetoric of public speaking",
  "goal": "Build speech-style sentences with antithesis, climax, definition and reversal, as Persian aphorisms do.",
  "can": [
   "Correct with نه … بلکه and build a climax with نه تنها … بلکه",
   "Define a value in a quotable line with یعنی",
   "Close with a reversed or repeated pattern: اگر ما جنگ را به پایان نرسانیم، جنگ ما را به پایان خواهد رساند"
  ],
  "words": [
   [
    "نه تنها",
    "not only",
    "conj",
    "na tanhâ"
   ],
   [
    "بلکه",
    "but rather",
    "conj",
    "balke"
   ],
   [
    "یعنی",
    "means; that is",
    "conj",
    "ya'ni"
   ],
   [
    "قدرشناسی",
    "gratitude",
    "n",
    "ghadrshenâsi"
   ],
   [
    "فضائل",
    "virtues",
    "n",
    "fazâ'el"
   ],
   [
    "منشاء",
    "origin, source",
    "n",
    "mansha'"
   ],
   [
    "سکوت",
    "silence",
    "n",
    "sokut"
   ],
   [
    "خشونت",
    "violence",
    "n",
    "khoshunat"
   ],
   [
    "کمال",
    "perfection",
    "n",
    "kamâl"
   ],
   [
    "آزادی",
    "freedom",
    "n",
    "âzâdi"
   ],
   [
    "تضمین",
    "guarantee",
    "n",
    "tazmin"
   ],
   [
    "موجز",
    "concise",
    "adj",
    "mujaz"
   ],
   [
    "عاقلانه",
    "wise",
    "adj",
    "âghelâne"
   ],
   [
    "حریص",
    "greedy",
    "adj",
    "haris"
   ]
  ],
  "grammar": {
   "title": "Rhetorical patterns: antithesis, definition and reversal",
   "summary": "A speaker climbs with نه تنها … بلکه: قدرشناسی نه تنها بزرگترینِ همهٔ فضائل است، بلکه منشاء همهٔ آنهاست (Gratitude is not only the greatest of virtues, but the parent of all the others).",
   "body": [
    "Antithesis: deny one thing, then assert the real one with **نه … بلکه** ('not … but rather'): **انسان نه برای فهمیدن زندگی، بلکه برای تجربه کردن آن ساخته شده است** ('Man is not made to understand life, but to live it'). The two halves are built in parallel (**برای فهمیدن / برای تجربه کردن**), so the listener hears exactly what has been swapped.",
    "Climax: **نه تنها … بلکه** ('not only … but') stacks a stronger claim on a strong one: **قدرشناسی نه تنها بزرگترینِ همهٔ فضائل است، بلکه منشاء همهٔ آنهاست**. A speaker can also split the pattern into separate sentences to create pauses: **دنیا رنج می‌کشد. نه به خاطر خشونت آدمهای بد. بلکه به خاطر سکوت آدمهای خوب.**",
    "Definition: **X یعنی Y** ('X means Y') turns a value into a quotable formula, ideal for an opening line: **علم یعنی عقیده به نادانی متخصصان** ('Science is the belief in the ignorance of experts'); **آزادی یعنی آزادی گفتن اینکه دو به علاوه دو برابر با چهار می‌شود** ('Freedom is the freedom to say that two plus two make four').",
    "Reversal and repetition: a closing conditional that swaps subject and object stays with the audience: **اگر ما جنگ را به پایان نرسانیم، جنگ ما را به پایان خواهد رساند** ('If we don't end war, war will end us'). Repeating a whole clause with one word changed works the same way: **کمال زمانی حاصل نمی‌شود که چیزی برای افزودن وجود نداشته باشد، بلکه زمانی که چیزی برای زدودن وجود نداشته باشد**."
   ],
   "ex": [
    [
     "قدرشناسی نه تنها بزرگترینِ همهٔ فضائل است، بلکه منشاء همهٔ آنهاست.",
     "ghadrshenâsi na tanhâ bozorgtarin-e hame-ye fazâ'el ast, balke mansha'-e hame-ye ânhâst. — Gratitude is not only the greatest of virtues, but the parent of all the others."
    ],
    [
     "دنیا رنج می‌کشد. نه به خاطر خشونت آدمهای بد. بلکه به خاطر سکوت آدمهای خوب.",
     "donyâ ranj mikeshad. na be khâter-e khoshunat-e âdam-hâ-ye bad. balke be khâter-e sokut-e âdam-hâ-ye khub. — The world suffers. Not because of the violence of bad people, but because of the silence of good people."
    ],
    [
     "انسان نه برای فهمیدن زندگی، بلکه برای تجربه کردن آن ساخته شده است.",
     "ensân na barâye fahmidan-e zendegi, balke barâye tajrobe kardan-e ân sâkhte shode ast. — Man is not made to understand life, but to live it."
    ],
    [
     "کمال زمانی حاصل نمی‌شود که چیزی برای افزودن وجود نداشته باشد، بلکه زمانی که چیزی برای زدودن وجود نداشته باشد.",
     "kamâl zamâni hâsel nemishavad ke chizi barâye afzudan vojud nadâshte bâshad, balke zamâni ke chizi barâye zodudan vojud nadâshte bâshad. — Perfection is achieved not when there is nothing more to add, but when there is nothing left to take away."
    ],
    [
     "علم یعنی عقیده به نادانی متخصصان.",
     "elm ya'ni aghide be nâdâni-ye motekhassesân. — Science is the belief in the ignorance of experts."
    ],
    [
     "اگر ما جنگ را به پایان نرسانیم، جنگ ما را به پایان خواهد رساند.",
     "agar mâ jang râ be pâyân narasânim, jang mâ râ be pâyân khâhad resând. — If we don't end war, war will end us."
    ]
   ],
   "drills": [
    [
     "Say in Persian (Farsi), with نه تنها … بلکه: Gratitude is not only the greatest of virtues, but the parent of all the others.",
     [
      "قدرشناسی نه تنها بزرگترینِ همهٔ فضائل است، بلکه منشاء همهٔ آنهاست."
     ]
    ],
    [
     "Say in Persian (Farsi), with نه … بلکه: Man is not made to understand life, but to live it.",
     [
      "انسان نه برای فهمیدن زندگی، بلکه برای تجربه کردن آن ساخته شده است."
     ]
    ],
    [
     "Give the Persian (Farsi) aphorism with یعنی: Science is the belief in the ignorance of experts.",
     [
      "علم یعنی عقیده به نادانی متخصصان."
     ]
    ],
    [
     "Say in Persian (Farsi): If we don't end war, war will end us.",
     [
      "اگر ما جنگ را به پایان نرسانیم، جنگ ما را به پایان خواهد رساند."
     ]
    ],
    [
     "Say in Persian (Farsi): A miser hoards money not because he is prudent but because he is greedy.",
     [
      "یک کنس پول می‌اندوزد نه به خاطر اینکه محتاط است بلکه برای اینکه حریص است."
     ]
    ]
   ],
   "mistake": [
    "قدرشناسی نه تنها بزرگترینِ همهٔ فضائل است، اما منشاء همهٔ آنهاست.",
    "قدرشناسی نه تنها بزرگترینِ همهٔ فضائل است، بلکه منشاء همهٔ آنهاست.",
    "نه تنها is completed by بلکه, which adds a stronger claim; اما turns the climax into a contrast, as if the second clause contradicted the first."
   ]
  },
  "dialogue": {
   "title": "Rehearsing a speech",
   "lines": [
    [
     "A",
     "برای شروع چه می‌گویی؟",
     "barâye shoru' che miguyi? — What will you say to open?"
    ],
    [
     "B",
     "آزادی یعنی آزادی گفتن اینکه دو به علاوه دو برابر با چهار می‌شود.",
     "âzâdi ya'ni âzâdi-ye goftan-e inke do be alâve-ye do barâbar bâ chahâr mishavad. — Freedom is the freedom to say that two plus two make four."
    ],
    [
     "A",
     "و بعد؟",
     "va ba'd? — And then?"
    ],
    [
     "B",
     "دنیا رنج می‌کشد. نه به خاطر خشونت آدمهای بد. بلکه به خاطر سکوت آدمهای خوب.",
     "donyâ ranj mikeshad. na be khâter-e khoshunat-e âdam-hâ-ye bad. balke be khâter-e sokut-e âdam-hâ-ye khub. — The world suffers. Not because of the violence of bad people, but because of the silence of good people."
    ],
    [
     "A",
     "کلمات عاقلانه!",
     "kalamât-e âghelâne! — Wise words!"
    ],
    [
     "B",
     "و در پایان: اگر ما جنگ را به پایان نرسانیم، جنگ ما را به پایان خواهد رساند.",
     "va dar pâyân: agar mâ jang râ be pâyân narasânim, jang mâ râ be pâyân khâhad resând. — And to close: if we don't end war, war will end us."
    ],
    [
     "A",
     "موجز بودن روح ظرافت است.",
     "mujaz budan ruh-e zerâfat ast. — Brevity is the soul of wit."
    ],
    [
     "B",
     "حق با شماست.",
     "hagh bâ shomâst. — You're right."
    ]
   ],
   "qs": [
    {
     "q": "How does B define freedom?",
     "a": [
      "the freedom to say that two plus two make four",
      "saying two plus two make four"
     ]
    },
    {
     "q": "What advice does A give at the end?",
     "a": [
      "be brief",
      "keep it short",
      "brevity"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write the opening of a short public speech (80–150 words) on a value you care about. Open with a definition using یعنی, build a climax with نه تنها … بلکه, include one antithesis split into separate sentences, and close with a reversed conditional.",
   "sub": "A quotable definition, a climax that adds rather than contrasts, parallel halves that differ in one key word, and a memorable closing line.",
   "use": [
    "یعنی",
    "نه تنها",
    "بلکه"
   ],
   "model": [
    "دوستان عزیز! آزادی یعنی آزادی گفتن اینکه دو به علاوه دو برابر با چهار می‌شود. اگر این تضمین شود، بقیه به دنبال آن می‌آیند. ما امروز می‌توانیم آزادانه حرف بزنیم، چون کسانی پیش از ما برای این حق جنگیده‌اند. باید قدر آنها را بدانیم. قدرشناسی نه تنها بزرگترینِ همهٔ فضائل است، بلکه منشاء همهٔ آنهاست. اما قدرشناسی واقعی در حرف نیست، در عمل است. دنیا رنج می‌کشد. نه به خاطر خشونت آدمهای بد. بلکه به خاطر سکوت آدمهای خوب. پس بیایید سکوت نکنیم. وقتی دروغی را تکرار می‌کنند، حقیقت را بگوییم. وقتی از جنگ حرف می‌زنند، از صلح دفاع کنیم. اگر ما جنگ را به پایان نرسانیم، جنگ ما را به پایان خواهد رساند.",
    "It moves from definition to climax to antithesis and ends on a reversal, each built from a recognised rhetorical pattern."
   ]
  }
 }
]);
