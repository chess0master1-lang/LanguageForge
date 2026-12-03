import { advBlock } from './_adv.js';

// South Levantine Arabic B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_AJP_2 = advBlock('ajp', 22, [
 {
  "level": "A1",
  "title": "عندي: having, and my, his, her endings",
  "goal": "Say what you have with عندي and name things as mine, his or hers with a short ending.",
  "can": [
   "I can say what I have with عندي: عندي بسة.",
   "I can say my father and my hero with an ending on the noun: أبوي, بطلي.",
   "I can say his car with هادا سيارته."
  ],
  "words": [
   [
    "عندي",
    "I have",
    "phrase",
    "ʿindi"
   ],
   [
    "بسة",
    "cat",
    "n",
    "bisse"
   ],
   [
    "هامستر",
    "hamster",
    "n",
    "hāmstar"
   ],
   [
    "أبوي",
    "my father",
    "n",
    "abūy"
   ],
   [
    "بطلي",
    "my hero",
    "n",
    "baṭalī"
   ],
   [
    "سيارته",
    "his car",
    "n",
    "sayyārto"
   ],
   [
    "هوايتي",
    "my hobby",
    "n",
    "hiwāyti"
   ],
   [
    "موسيقى",
    "music",
    "n",
    "mūsīqa"
   ],
   [
    "سيف",
    "sword",
    "n",
    "sēf"
   ],
   [
    "معها",
    "with her",
    "prep",
    "maʿha"
   ],
   [
    "منشوفها",
    "we see her",
    "v",
    "mnišūfha"
   ]
  ],
  "grammar": {
   "title": "Having with عندي and endings on nouns",
   "summary": "عندي بسة means I have a cat; a short ending on a noun says whose it is.",
   "body": [
    "To say you have something, put **عندي** before the thing: **عندي بسة.** (I have a cat.) and **عندي هامستر.** (I've got a hamster.) There is no separate word for have; عندي carries the meaning.",
    "A short ending on the noun says whose it is. The corpus shows **-ي** for my: **بعرف أبوي.** (I know my father.), **توم كان بطلي.** (Tom was my hero.) and **هوايتي موسيقى** (My hobby is music.)",
    "The ending **-ه** is glossed his in **هادا سيارته.** (This is his car.) The ending **-ها** is glossed her in **منشوفها.** (We see her.) and **هي معها.** (She is with her.) These sentences are the evidence; this unit does not state further rules about the endings."
   ],
   "ex": [
    [
     "عندي بسة.",
     "ʿindi bassa. — I have a cat."
    ],
    [
     "عندي هامستر.",
     "ʿindi hāmstar. — I've got a hamster."
    ],
    [
     "بعرف أبوي.",
     "baʿrif abūy. — I know my father."
    ],
    [
     "توم كان بطلي.",
     "tūm kān baṭalī. — Tom was my hero."
    ],
    [
     "هادا سيارته.",
     "hāda sayyārto. — This is his car."
    ],
    [
     "هوايتي موسيقى",
     "hiwāyti mūsīqa — My hobby is music."
    ]
   ],
   "drills": [
    [
     "Say in South Levantine Arabic: I have a cat.",
     [
      "عندي بسة."
     ]
    ],
    [
     "Say in South Levantine Arabic: I've got a hamster.",
     [
      "عندي هامستر."
     ]
    ],
    [
     "Say in South Levantine Arabic: I know my father.",
     [
      "بعرف أبوي."
     ]
    ],
    [
     "Say in South Levantine Arabic: Tom was my hero.",
     [
      "توم كان بطلي."
     ]
    ],
    [
     "Say in South Levantine Arabic: This is his car.",
     [
      "هادا سيارته."
     ]
    ],
    [
     "Say in South Levantine Arabic: My hobby is music.",
     [
      "هوايتي موسيقى"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Hello, I have a cat",
   "lines": [
    [
     "A",
     "ألو",
     "ālo — Hello!"
    ],
    [
     "B",
     "هلا!",
     "hala! — Hello!"
    ],
    [
     "A",
     "عندي بسة.",
     "ʿindi bassa. — I have a cat."
    ],
    [
     "B",
     "عندي هامستر.",
     "ʿindi hāmstar. — I've got a hamster."
    ],
    [
     "A",
     "هوايتي موسيقى",
     "hiwāyti mūsīqa — My hobby is music."
    ],
    [
     "B",
     "أكيد.",
     "akīd. — Certainly."
    ]
   ],
   "qs": [
    {
     "q": "What does A have?",
     "a": [
      "a cat"
     ]
    },
    {
     "q": "What does B have?",
     "a": [
      "a hamster"
     ]
    }
   ]
  },
  "text": {
   "title": "Things and people I know",
   "kind": "Story",
   "paras": [
    [
     "توم كان بطلي. بعرف أبوي.",
     "tūm kān baṭalī. baʿrif abūy. — Tom was my hero. I know my father."
    ],
    [
     "عندي بسة. عندي هامستر.",
     "ʿindi bassa. ʿindi hāmstar. — I have a cat. I've got a hamster."
    ],
    [
     "هوايتي موسيقى هادا سيارته.",
     "hiwāyti mūsīqa. hāda sayyārto. — My hobby is music. This is his car."
    ]
   ],
   "qs": [
    {
     "q": "Who was the hero?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What animals are named?",
     "a": [
      "a cat and a hamster"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "إنت، إحنا and مش: sentences without a verb",
  "goal": "Say what someone or something is with a pronoun and a noun or adjective, and deny it with مش.",
  "can": [
   "I can say you are or we are with a pronoun alone: إحنا محافظين, إنت لص.",
   "I can describe a thing: السيّارة صغيرة.",
   "I can deny with مش: هاي مش خُطبة."
  ],
  "words": [
   [
    "إحنا",
    "we",
    "pron",
    "iḥna"
   ],
   [
    "إنت",
    "you (m.)",
    "pron",
    "inte"
   ],
   [
    "إنتِ",
    "you (f.)",
    "pron",
    "inti"
   ],
   [
    "محافظين",
    "conservative (plural)",
    "adj",
    "muḥāfẓīn"
   ],
   [
    "لص",
    "thief",
    "n",
    "liṣṣ"
   ],
   [
    "بطلة",
    "hero (f.)",
    "n",
    "baṭale"
   ],
   [
    "صغيرة",
    "small (f.)",
    "adj",
    "ṣaġīra"
   ],
   [
    "مش",
    "not",
    "particle",
    "miš"
   ],
   [
    "خُطبة",
    "sermon",
    "n",
    "khuṭba"
   ],
   [
    "الحل",
    "the solution, the answer",
    "n",
    "il-ḥall"
   ],
   [
    "لابس",
    "wearing",
    "adj",
    "lābis"
   ],
   [
    "مجنونة",
    "crazy (f.)",
    "adj",
    "majnūne"
   ]
  ],
  "grammar": {
   "title": "Verbless sentences and مش",
   "summary": "إحنا محافظين means We are conservative: no word for are is needed.",
   "body": [
    "In these sentences a pronoun is followed directly by a noun or adjective. **إحنا محافظين.** (We are conservative.), **إنت لص يا توم.** (You're a thief, Tom.) and **إنتِ بطلة بعيني.** (You're a hero in my eyes.) have no word for are.",
    "A noun can be described the same way: **السيّارة صغيرة.** (The car is small.) The corpus also gives **مجنون!** and **مجنونة!**, both glossed Crazy!, one ending in ة: the adjective can change its ending, as in صغيرة with the feminine word السيّارة.",
    "To deny such a sentence put **مش** before the word it denies: **هاي مش خُطبة.** (This isn't a sermon.), **الموت مش هو الحل.** (Death is not the answer.) and **أنا مش لابس هالزي الغبي.** (I'm not wearing that stupid costume.)"
   ],
   "ex": [
    [
     "إحنا محافظين.",
     "iḥna muḥāfẓīn. — We are conservative."
    ],
    [
     "إنت لص يا توم.",
     "inte liṣṣ yā tūm. — You're a thief, Tom."
    ],
    [
     "إنتِ بطلة بعيني.",
     "inti baṭale bʿēni. — You're a hero in my eyes."
    ],
    [
     "السيّارة صغيرة.",
     "is-sayyāra ṣaġīra. — The car is small."
    ],
    [
     "هاي مش خُطبة.",
     "hāy miš khuṭba. — This isn't a sermon."
    ],
    [
     "الموت مش هو الحل.",
     "il-mōt miš huwwe l-ḥall. — Death is not the answer."
    ]
   ],
   "drills": [
    [
     "Say in South Levantine Arabic: We are conservative.",
     [
      "إحنا محافظين."
     ]
    ],
    [
     "Say in South Levantine Arabic: You're a thief, Tom.",
     [
      "إنت لص يا توم."
     ]
    ],
    [
     "Say in South Levantine Arabic: The car is small.",
     [
      "السيّارة صغيرة."
     ]
    ],
    [
     "Say in South Levantine Arabic: This isn't a sermon.",
     [
      "هاي مش خُطبة."
     ]
    ],
    [
     "Say in South Levantine Arabic: Death is not the answer.",
     [
      "الموت مش هو الحل."
     ]
    ],
    [
     "Say in South Levantine Arabic: I'm not wearing that stupid costume.",
     [
      "أنا مش لابس هالزي الغبي."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What is it like?",
   "lines": [
    [
     "A",
     "إحنا محافظين.",
     "iḥna muḥāfẓīn. — We are conservative."
    ],
    [
     "B",
     "مش معقول!",
     "miš maʿqūl! — Unbelievable!"
    ],
    [
     "A",
     "السيّارة صغيرة.",
     "is-sayyāra ṣaġīra. — The car is small."
    ],
    [
     "B",
     "أكيد.",
     "akīd. — Certainly."
    ],
    [
     "A",
     "هاي مش خُطبة.",
     "hāy miš khuṭba. — This isn't a sermon."
    ],
    [
     "B",
     "خلص!",
     "khalaṣ! — Enough!"
    ]
   ],
   "qs": [
    {
     "q": "What is small?",
     "a": [
      "the car"
     ]
    },
    {
     "q": "What does A say this is not?",
     "a": [
      "a sermon"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in South Levantine Arabic: say what someone is, what a thing is like, and one thing that is not so with مش. Aim for about 80 words in total if you can; short sentences are fine.",
   "sub": "A good answer uses a pronoun with a noun or adjective and no extra verb, and puts مش before the word it denies.",
   "use": [
    "مش",
    "صغيرة"
   ],
   "model": [
    "إنتِ بطلة بعيني. إحنا محافظين. السيّارة صغيرة. هاي مش خُطبة. الموت مش هو الحل. أنا مش لابس هالزي الغبي. السيّارة صغيرة.",
    "It uses verbless sentences and مش twice, with every sentence quoted from the corpus."
   ]
  }
 },
 {
  "level": "A2",
  "title": "كنت, كنا, كانت: was, were and wanted",
  "goal": "Say who you were and what you wanted in the past with كان.",
  "can": [
   "I can say I was young once with زمان كنت صغير.",
   "I can say we were neighbours with كنا جيران.",
   "I can say I wanted or she wanted something with كنت بدي and كانت بدها."
  ],
  "words": [
   [
    "زمان",
    "once, long ago",
    "adv",
    "zamān"
   ],
   [
    "كنا",
    "we were",
    "v",
    "kunna"
   ],
   [
    "كانت",
    "she was",
    "v",
    "kānat"
   ],
   [
    "جيران",
    "neighbours (m.)",
    "n",
    "jīrān"
   ],
   [
    "جارات",
    "neighbours (f.)",
    "n",
    "jārāt"
   ],
   [
    "صغير",
    "small, young (m.)",
    "adj",
    "ṣaġīr"
   ],
   [
    "بدها",
    "she wants",
    "phrase",
    "bidha"
   ],
   [
    "شقة",
    "apartment",
    "n",
    "šaʔʔa"
   ],
   [
    "داخل",
    "inside",
    "adj",
    "dākhil"
   ]
  ],
  "grammar": {
   "title": "Was, were and wanted with كان",
   "summary": "زمان كنت صغير means I was young once: كنت puts the sentence in the past.",
   "body": [
    "**كنت** means I was: **زمان كنت صغير.** (I was young once.) and **زمان كنت صغيرة.** (I was young once.) The two sentences have the same gloss and differ in the adjective ending, صغير and صغيرة, so the speaker's gender decides the ending.",
    "**كنا** means we were: **كنا جيران.** (We were neighbors.) and **كنا جارات.** (We were neighbors.) The two forms again have the same gloss; جيران and جارات differ.",
    "Past wanting puts كان before بدي or بدها: **كنت بدي سيف.** (I wanted a sword.) and **كانت بدها سيف.** (She wanted a sword.) A negative sentence puts ما before كان: **ما كان في حدا داخل الشقة.** (No one was inside the apartment.)"
   ],
   "ex": [
    [
     "زمان كنت صغير.",
     "zamān kunt ṣaġīr. — I was young once."
    ],
    [
     "زمان كنت صغيرة.",
     "zamān kunt ṣaġīre. — I was young once."
    ],
    [
     "كنا جيران.",
     "kunna jīrān. — We were neighbors."
    ],
    [
     "كنا جارات.",
     "kunna jārāt. — We were neighbors."
    ],
    [
     "كنت بدي سيف.",
     "kunt bidd-i sayf. — I wanted a sword."
    ],
    [
     "كانت بدها سيف.",
     "kānat bidha sayf. — She wanted a sword."
    ]
   ],
   "drills": [
    [
     "Say in South Levantine Arabic: We were neighbors (men or mixed).",
     [
      "كنا جيران."
     ]
    ],
    [
     "Say in South Levantine Arabic: We were neighbors (women).",
     [
      "كنا جارات."
     ]
    ],
    [
     "Say in South Levantine Arabic: I wanted a sword.",
     [
      "كنت بدي سيف."
     ]
    ],
    [
     "Say in South Levantine Arabic: She wanted a sword.",
     [
      "كانت بدها سيف."
     ]
    ],
    [
     "Say in South Levantine Arabic: No one was inside the apartment.",
     [
      "ما كان في حدا داخل الشقة."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "When we were young",
   "lines": [
    [
     "A",
     "زمان كنت صغير.",
     "zamān kunt ṣaġīr. — I was young once."
    ],
    [
     "B",
     "كنا جيران.",
     "kunna jīrān. — We were neighbors."
    ],
    [
     "A",
     "كنت بدي سيف.",
     "kunt bidd-i sayf. — I wanted a sword."
    ],
    [
     "B",
     "كانت بدها سيف.",
     "kānat bidha sayf. — She wanted a sword."
    ],
    [
     "A",
     "ما كان في حدا داخل الشقة.",
     "mā kān fī ḥada dākhil iš-šaqqa. — No one was inside the apartment."
    ],
    [
     "B",
     "أكيد.",
     "akīd. — Certainly."
    ]
   ],
   "qs": [
    {
     "q": "What does B say they were?",
     "a": [
      "neighbors"
     ]
    },
    {
     "q": "What did she want?",
     "a": [
      "a sword"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "دايمًا and عادةً: habits, and خليك for each listener",
  "goal": "Say what always or usually happens, and give the command خليك صريح in the form for a man, a woman or a group.",
  "can": [
   "I can say what happens every day with كل يوم الصبح.",
   "I can say always and usually with دايمًا and عادةً.",
   "I can match خليك to a man, a woman or a group: خليك, خليكِ, خليكُم, خليكُن."
  ],
  "words": [
   [
    "دايمًا",
    "always",
    "adv",
    "dāyman"
   ],
   [
    "عادةً",
    "usually",
    "adv",
    "ʕādatan"
   ],
   [
    "كل يوم",
    "every day",
    "phrase",
    "kull yōm"
   ],
   [
    "الصبح",
    "the morning",
    "n",
    "iṣ-ṣubuḥ"
   ],
   [
    "قهوته",
    "his coffee",
    "n",
    "qahwto"
   ],
   [
    "بشرب",
    "he drinks",
    "v",
    "bišrab"
   ],
   [
    "خليك",
    "stay, be (to a man)",
    "v",
    "khallīk"
   ],
   [
    "صريح",
    "frank (m.)",
    "adj",
    "ṣarīḥ"
   ],
   [
    "صريحة",
    "frank (f.)",
    "adj",
    "ṣarīḥa"
   ],
   [
    "صريحين",
    "frank (pl.)",
    "adj",
    "ṣarīḥīn"
   ],
   [
    "صريحات",
    "frank (f. pl.)",
    "adj",
    "ṣarīḥāt"
   ],
   [
    "ريحته",
    "his smell",
    "n",
    "rīḥto"
   ]
  ],
  "grammar": {
   "title": "Habits with دايمًا and the four forms of خليك",
   "summary": "بابا بشرب قهوته كل يوم الصبح means Dad drinks coffee every morning.",
   "body": [
    "Habits use a time phrase. **بابا بشرب قهوته كل يوم الصبح.** (Dad drinks coffee every morning.) puts the habit first and **كل يوم الصبح** at the end. **دايمًا ريحته بتقرف.** (He always stinks.) puts **دايمًا** (always) at the start, and **الانزعاج الجندري عادةً ببلّش بمرحلة الطفولة.** (Gender dysphoria usually begins in childhood.) puts **عادةً** (usually) after the subject.",
    "The corpus gives one command in four forms, all glossed Always be frank: **خليك دايمًا صريح.**, **خليكِ دايمًا صريحة.**, **خليكُم دايمًا صريحين.** and **خليكُن دايمًا صريحات.** The ending on خليك and the ending on the adjective change together.",
    "Choose the form that matches who you are speaking to. The pairs خليك … صريح and خليكِ … صريحة differ by the written vowel mark and by ة; the plural pairs end in ـين and ـات. The corpus gives the four forms but does not say who each addresses; review with a native speaker."
   ],
   "ex": [
    [
     "بابا بشرب قهوته كل يوم الصبح.",
     "bābā bišrab qahwto kull yōm iṣ-ṣubuḥ. — Dad drinks coffee every morning."
    ],
    [
     "دايمًا ريحته بتقرف.",
     "dāyman rīḥto btiqraf. — He always stinks."
    ],
    [
     "الانزعاج الجندري عادةً ببلّش بمرحلة الطفولة.",
     "il-inziʿāj il-jandari ʿādatan biballeš bimarḥalit iṭ-ṭufūle. — Gender dysphoria usually begins in childhood."
    ],
    [
     "خليك دايمًا صريح.",
     "khallīk dāyman ṣarīḥ. — Always be frank."
    ],
    [
     "خليكِ دايمًا صريحة.",
     "khallīki dāyman ṣarīḥa. — Always be frank."
    ],
    [
     "خليكُم دايمًا صريحين.",
     "khallīkum dāyman ṣarīḥīn. — Always be frank."
    ]
   ],
   "drills": [
    [
     "Say in South Levantine Arabic: Dad drinks coffee every morning.",
     [
      "بابا بشرب قهوته كل يوم الصبح."
     ]
    ],
    [
     "Say in South Levantine Arabic: He always stinks.",
     [
      "دايمًا ريحته بتقرف."
     ]
    ],
    [
     "Say in South Levantine Arabic: Gender dysphoria usually begins in childhood.",
     [
      "الانزعاج الجندري عادةً ببلّش بمرحلة الطفولة."
     ]
    ],
    [
     "Say in South Levantine Arabic: Always be frank (to a man).",
     [
      "خليك دايمًا صريح."
     ]
    ],
    [
     "Say in South Levantine Arabic: Always be frank (to a woman).",
     [
      "خليكِ دايمًا صريحة."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Every morning",
   "lines": [
    [
     "A",
     "بابا بشرب قهوته كل يوم الصبح.",
     "bābā bišrab qahwto kull yōm iṣ-ṣubuḥ. — Dad drinks coffee every morning."
    ],
    [
     "B",
     "أكيد.",
     "akīd. — Certainly."
    ],
    [
     "A",
     "خليك دايمًا صريح.",
     "khallīk dāyman ṣarīḥ. — Always be frank."
    ],
    [
     "B",
     "أنا بحكي!",
     "ana baḥki! — I'm speaking!"
    ],
    [
     "A",
     "خليكِ دايمًا صريحة.",
     "khallīki dāyman ṣarīḥa. — Always be frank."
    ],
    [
     "B",
     "خلص!",
     "khalaṣ! — Enough!"
    ]
   ],
   "qs": [
    {
     "q": "What does Dad drink?",
     "a": [
      "coffee"
     ]
    },
    {
     "q": "When does he drink it?",
     "a": [
      "every morning"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences in South Levantine Arabic about a habit: say what someone does every morning and add one piece of advice with خليك and دايمًا. Aim for about 80 words in total if you can; short sentences are fine.",
   "sub": "A good answer states a daily habit with كل يوم الصبح, uses دايمًا, and gives خليك in the form for the person addressed.",
   "use": [
    "كل يوم",
    "دايمًا"
   ],
   "model": [
    "بابا بشرب قهوته كل يوم الصبح. دايمًا ريحته بتقرف. خليك دايمًا صريح. الانزعاج الجندري عادةً ببلّش بمرحلة الطفولة.",
    "It states a daily habit with كل يوم, uses دايمًا twice and gives the command in one attested form; every sentence is quoted from the corpus."
   ]
  }
 },
 {
  "level": "A2",
  "title": "على, تحت, عند, ب: where things are",
  "goal": "Say where someone sits, lives or hides with على, تحت, عند and ب.",
  "can": [
   "I can say where someone sits with على: بتقعد على كرسي.",
   "I can say under with تحت and by with عند.",
   "I can say where I live with ساكن ب."
  ],
  "words": [
   [
    "بتقعد",
    "she sits",
    "v",
    "btuqʿud"
   ],
   [
    "كرسي",
    "chair",
    "n",
    "kursi"
   ],
   [
    "تحت",
    "under",
    "prep",
    "taḥt"
   ],
   [
    "السرير",
    "the bed",
    "n",
    "is-srīr"
   ],
   [
    "عند",
    "by, at",
    "prep",
    "ʕind"
   ],
   [
    "الكنيسة",
    "the church",
    "n",
    "il-kanīse"
   ],
   [
    "المقبرة",
    "the graveyard",
    "n",
    "il-maqbara"
   ],
   [
    "ساكن",
    "living (m.)",
    "adj",
    "sākin"
   ],
   [
    "منطقة",
    "area",
    "n",
    "manṭiʔa"
   ],
   [
    "سكن",
    "he lived",
    "v",
    "sakan"
   ],
   [
    "دفنوه",
    "they buried him",
    "v",
    "dafanū"
   ]
  ],
  "grammar": {
   "title": "Place words: على, تحت, عند and ب",
   "summary": "بتقعد على كرسي means She sits on a chair: على puts her on the chair.",
   "body": [
    "**على** is glossed on in **بتقعد على كرسي.** (She sits on a chair.) and **تحت** is glossed under in **توم ومريم تتخبو تحت السرير.** (Tom and Mary hid themselves under the bed.)",
    "**عند** is glossed by in **دفنوه في المقبرة عند الكنيسة.** (They buried him in the graveyard by the church.) The same sentence uses **في** for in.",
    "**ب** attaches to the place for where someone lives: **أنا ساكن بمنطقة حلوة وريفية بالجزائر.** (I live in a pretty rural area in Algeria.) and **الرجل الكبير سكن بالشقة بتلات غرف.** (The old man lived in the three-room apartment.) The sentences are the only evidence given for these words."
   ],
   "ex": [
    [
     "بتقعد على كرسي.",
     "btuqʿud ʿala kursi. — She sits on a chair."
    ],
    [
     "توم ومريم تتخبو تحت السرير.",
     "tūm u maryam bitxabbu taḥt is-srīr. — Tom and Mary hid themselves under the bed."
    ],
    [
     "دفنوه في المقبرة عند الكنيسة.",
     "dafanūh fi l-maqbara ʿind il-kanīse. — They buried him in the graveyard by the church."
    ],
    [
     "أنا ساكن بمنطقة حلوة وريفية بالجزائر.",
     "ana sākin bimanṭaqa ḥilwe wa rīfiyye bil-jazāʾir. — I live in a pretty rural area in Algeria."
    ],
    [
     "الرجل الكبير سكن بالشقة بتلات غرف.",
     "ir-rājil il-kbīr sakan biš-šaqqa bitlāt ġuraf. — The old man lived in the three-room apartment."
    ]
   ],
   "drills": [
    [
     "Say in South Levantine Arabic: She sits on a chair.",
     [
      "بتقعد على كرسي."
     ]
    ],
    [
     "Say in South Levantine Arabic: Tom and Mary hid themselves under the bed.",
     [
      "توم ومريم تتخبو تحت السرير."
     ]
    ],
    [
     "Say in South Levantine Arabic: They buried him in the graveyard by the church.",
     [
      "دفنوه في المقبرة عند الكنيسة."
     ]
    ],
    [
     "Say in South Levantine Arabic: I live in a pretty rural area in Algeria.",
     [
      "أنا ساكن بمنطقة حلوة وريفية بالجزائر."
     ]
    ],
    [
     "Say in South Levantine Arabic: The old man lived in the three-room apartment.",
     [
      "الرجل الكبير سكن بالشقة بتلات غرف."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Where is she?",
   "lines": [
    [
     "A",
     "بتقعد على كرسي.",
     "btuqʿud ʿala kursi. — She sits on a chair."
    ],
    [
     "B",
     "وين طاستي؟",
     "wēn ṭāsti? — Where is my helmet?"
    ],
    [
     "A",
     "توم ومريم تتخبو تحت السرير.",
     "tūm u maryam bitxabbu taḥt is-srīr. — Tom and Mary hid themselves under the bed."
    ],
    [
     "B",
     "مش معقول!",
     "miš maʿqūl! — Unbelievable!"
    ],
    [
     "A",
     "أنا ساكن بمنطقة حلوة وريفية بالجزائر.",
     "ana sākin bimanṭaqa ḥilwe wa rīfiyye bil-jazāʾir. — I live in a pretty rural area in Algeria."
    ]
   ],
   "qs": [
    {
     "q": "Where do Tom and Mary hide?",
     "a": [
      "under the bed"
     ]
    },
    {
     "q": "Where does A live?",
     "a": [
      "in Algeria",
      "in a rural area in Algeria"
     ]
    }
   ]
  }
 }
]);
