import { advBlock } from './_adv.js';

// Pashto B1–C2 depth block: 2 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_PS_2 = advBlock('ps', 32, [
 {
  "level": "A1",
  "title": "نه: saying no with to be and verbs",
  "goal": "Say that something is not so, with نه before the verb, and answer a question with No.",
  "can": [
   "Say زه احمق نه يم (I am not stupid) with نه before يم",
   "Say هغه خوراک نه کوي (he is not eating) with نه before a verb",
   "Recognise the joined forms ندي and نلري"
  ],
  "words": [
   [
    "احمق",
    "fool; stupid",
    "n",
    "ahmaq"
   ],
   [
    "خوراک",
    "food; eating",
    "n",
    "xwarā́k"
   ],
   [
    "ساینسي",
    "scientific",
    "adj",
    "sāynsi"
   ],
   [
    "اپارتمان",
    "apartment",
    "n",
    "apārtomān"
   ],
   [
    "داخل",
    "inside",
    "n",
    "dākhil"
   ],
   [
    "هیڅوک",
    "no one",
    "pron",
    "hechok"
   ],
   [
    "شتون",
    "existence; presence",
    "n",
    "štun"
   ],
   [
    "پیل",
    "beginning",
    "n",
    "pil"
   ],
   [
    "رښتیا",
    "truth; really",
    "n",
    "rishtyā"
   ],
   [
    "حاکمیت",
    "sovereignty",
    "n",
    "hākimiyyat"
   ],
   [
    "طبیعي",
    "natural",
    "adj",
    "tabi'i"
   ],
   [
    "نلري",
    "does not have",
    "v",
    "nələri"
   ],
   [
    "ندي",
    "are not; is not",
    "v",
    "nədi"
   ],
   [
    "شاګرد",
    "student",
    "n",
    "šāgᶕrd"
   ]
  ],
  "grammar": {
   "title": "Saying no with نه",
   "summary": "زه احمق نه يم. means I am not stupid.",
   "body": [
    "To make a sentence negative put **نه** before the verb. With 'to be' the pattern is subject + word + **نه** + verb: **زه احمق نه يم.** (I am not stupid), compared with the positive **زه شاګرد يم.** (I'm a student).",
    "The same **نه** goes before an ordinary verb: **هغه خوراک نه کوي.** (He's not eating). In the past it comes before **و**: **هیڅوک د اپارتمان په داخل کې نه و.** (No one was inside the apartment).",
    "Some negatives are written joined to the verb: **ندي** in **دا ساینسي ندي.** (It's not a scientific one) and **نلري** in **دا په طبیعي توګه حاکمیت نلري** (It is not inherently sovereign). Both are the verb with the negative attached; the corpus also shows the separate form **نه درلود** in **هلته په رښتیا هم هېڅ پیل شتون نه درلود.** (There was really no beginning).",
    "For a negative answer, repeat the sentence with **نه**, as in the dialogue below."
   ],
   "ex": [
    [
     "زه احمق نه يم.",
     "za ahmaq na yam — I am not stupid."
    ],
    [
     "هغه خوراک نه کوي.",
     "hagha khorāk na kawi — He's not eating."
    ],
    [
     "دا ساینسي ندي.",
     "dā sāynsi nədi — It's not a scientific one."
    ],
    [
     "هیڅوک د اپارتمان په داخل کې نه و.",
     "hechok də apārtamān pə dākhil ke na wo — No one was inside the apartment."
    ],
    [
     "دا په طبیعي توګه حاکمیت نلري",
     "dā pə tabi'i toga hākimiyyat nələri — It is not inherently sovereign."
    ],
    [
     "هلته په رښتیا هم هېڅ پیل شتون نه درلود.",
     "halta pə rishtyā ham hech peyl shtun na dərlod — There was really no beginning."
    ]
   ],
   "drills": [
    [
     "Say in Pashto: I am not stupid.",
     [
      "زه احمق نه يم."
     ]
    ],
    [
     "Say in Pashto: He's not eating.",
     [
      "هغه خوراک نه کوي."
     ]
    ],
    [
     "Say in Pashto: It's not a scientific one.",
     [
      "دا ساینسي ندي."
     ]
    ],
    [
     "Say in Pashto: No one was inside the apartment.",
     [
      "هیڅوک د اپارتمان په داخل کې نه و."
     ]
    ],
    [
     "Say in Pashto: It is not inherently sovereign.",
     [
      "دا په طبیعي توګه حاکمیت نلري"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "نه",
   "lines": [
    [
     "A",
     "ته په کور کې يې؟",
     "ta pə kor ke ye — Are you at home?"
    ],
    [
     "B",
     "نه، زه په کور کې نه يم.",
     "na, za pə kor ke na yam — No, I am not at home."
    ],
    [
     "A",
     "هغه په کور کې دی.",
     "hagha pə kor ke day — He is at home."
    ],
    [
     "B",
     "هغه خوراک نه کوي.",
     "hagha khorāk na kawi — He's not eating."
    ],
    [
     "A",
     "هیڅوک د اپارتمان په داخل کې نه و.",
     "hechok də apārtamān pə dākhil ke na wo — No one was inside the apartment."
    ],
    [
     "B",
     "زه احمق نه يم.",
     "za ahmaq na yam — I am not stupid."
    ]
   ],
   "qs": [
    {
     "q": "Is B at home?",
     "a": [
      "No"
     ]
    },
    {
     "q": "What is he not doing?",
     "a": [
      "eating"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in Pashto that say what is not so. Say that you are not something, that someone is not doing something, and that no one was somewhere. Use only the patterns from this unit.",
   "sub": "At least one sentence with نه يم, one with نه کوي, and one with a joined negative such as ندي or نلري.",
   "use": [
    "احمق",
    "خوراک",
    "ساینسي"
   ],
   "model": [
    "زه احمق نه يم. هغه خوراک نه کوي. هیڅوک د اپارتمان په داخل کې نه و. دا ساینسي ندي. دا په طبیعي توګه حاکمیت نلري",
    "The model negates a copular sentence, an ordinary verb, a past sentence and two joined forms."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Summarising: په بل عبارت, خلاصه دا چې and په پای کې",
  "goal": "Restate, summarise and conclude with the right connector.",
  "can": [
   "Restate with په بل عبارت (in other words)",
   "Summarise with لنده دا چه and خلاصه دا چې (in short)",
   "Conclude with په پای کې, په نهایت کې and بالاخره (finally)"
  ],
  "words": [
   [
    "عبارت",
    "wording; expression",
    "n",
    "'ebārat"
   ],
   [
    "بالاخره",
    "finally",
    "adv",
    "bilākhera"
   ],
   [
    "پای",
    "end",
    "n",
    "pāy"
   ],
   [
    "نهایت",
    "end; limit",
    "n",
    "nihāyat"
   ],
   [
    "لنده",
    "short; in short",
    "adj",
    "landa"
   ],
   [
    "خلاصه",
    "summary; in short",
    "n",
    "xolāsa"
   ],
   [
    "مسافر",
    "traveller",
    "n",
    "mosāfer"
   ],
   [
    "مېلمه",
    "guest",
    "n",
    "melmá"
   ],
   [
    "فرق",
    "difference",
    "n",
    "farq"
   ],
   [
    "عملي",
    "practical",
    "adj",
    "amali"
   ],
   [
    "ژبه",
    "language",
    "n",
    "žëba"
   ],
   [
    "جوړښت",
    "structure",
    "n",
    "joṛkht"
   ],
   [
    "پوهیدو",
    "understanding",
    "n",
    "pohedo"
   ],
   [
    "مهم",
    "important",
    "adj",
    "muhim"
   ]
  ],
  "grammar": {
   "title": "Summarising and concluding",
   "summary": "لنده دا چه مسافر او مېلمه فرق سره لری. means In short, there is a difference between guests and travellers.",
   "body": [
    "To restate an idea, begin with **په بل عبارت** ('in other words'): **په بل عبارت ، عملي ژبه, ژبه له عمل سره نښلوي.** (In other words, pragmatics link language to action).",
    "To summarise, begin with **لنده دا چه** or **خلاصه دا چې** ('in short'): **لنده دا چه مسافر او مېلمه فرق سره لری.** (In short, there is a difference between guests and travellers) and **خلاصه دا چې د سړک چکر لپاره خپل موټر غوره لار ده خو ندرتاً دا پخپله د \"کیمپ\" لاره ګرځي.** (In short, using your car is a great way to take a road trip but seldom in itself a way to \"camp\").",
    "To conclude, use **په پای کې**, **په نهایت کې** or **بالاخره** ('finally'), each followed by a comma: **په پای کې، وروستی د کاسموس (تصرف) پوهیدو لپاره د لوی پیمانی جوړښت مهم دی.** (Finally, the latter is important for the understanding of the large-scale structure of the cosmos) and **بالاخره، ځینې پروټیسټونه کشف شول چې مایتوکاندریا یې نه لرله.** (Finally, some protists lacking mitochondria were discovered).",
    "Keep each connector at the start of its sentence; the corpus places all of them there. Place them in order: restate, summarise, then conclude."
   ],
   "ex": [
    [
     "په بل عبارت ، عملي ژبه, ژبه له عمل سره نښلوي.",
     "pə bəl ibārat, amali zhəba, zhəba la amal sara nakhlawi — In other words, pragmatics link language to action."
    ],
    [
     "لنده دا چه مسافر او مېلمه فرق سره لری.",
     "landa dā che musāfir aw melma farq sara lari — In short, there is a difference between guests and travellers."
    ],
    [
     "خلاصه دا چې د سړک چکر لپاره خپل موټر غوره لار ده خو ندرتاً دا پخپله د \"کیمپ\" لاره ګرځي.",
     "khulāsa dā chi də saṛak chakkar lapāra khpəl motar ghwara lār da kho nadratan dā pakhpala də camp lāra garzhi — In short, using your car is a great way to take a road trip but seldom in itself a way to camp."
    ],
    [
     "په پای کې، وروستی د کاسموس (تصرف) پوهیدو لپاره د لوی پیمانی جوړښت مهم دی.",
     "pə pāy ke, wrustay də kosmos pohedo lapāra də lwi paymāni joṛkht muhim di — Finally, the latter is important for the understanding of the large-scale structure of the cosmos."
    ],
    [
     "بالاخره، ځینې پروټیسټونه کشف شول چې مایتوکاندریا یې نه لرله.",
     "bilākhera, tsinay protistuna kashf shwal chi maytokāndriyā ye na larala — Finally, some protists lacking mitochondria were discovered."
    ],
    [
     "په نهایت کې، د تازه اوبو ژوي د بدن مایعات لري چې تازه اوبو ته هایپراسموټیک (Hyperosmotic) دي.",
     "pə nihāyat ke, də tāza obo zhwi də badan māyi'āt lari chi tāza obo ta hayperosmotik di — Finally, freshwater animals have body fluids that are hyperosmotic to fresh water."
    ]
   ],
   "drills": [
    [
     "Say in Pashto: In other words, pragmatics link language to action.",
     [
      "په بل عبارت ، عملي ژبه, ژبه له عمل سره نښلوي."
     ]
    ],
    [
     "Say in Pashto: In short, there is a difference between guests and travellers.",
     [
      "لنده دا چه مسافر او مېلمه فرق سره لری."
     ]
    ],
    [
     "Say in Pashto: Finally, some protists lacking mitochondria were discovered.",
     [
      "بالاخره، ځینې پروټیسټونه کشف شول چې مایتوکاندریا یې نه لرله."
     ]
    ],
    [
     "Say in Pashto: Finally, the latter is important for the understanding of the large-scale structure of the cosmos.",
     [
      "په پای کې، وروستی د کاسموس (تصرف) پوهیدو لپاره د لوی پیمانی جوړښت مهم دی."
     ]
    ],
    [
     "Say in Pashto: Finally, freshwater animals have body fluids that are hyperosmotic to fresh water.",
     [
      "په نهایت کې، د تازه اوبو ژوي د بدن مایعات لري چې تازه اوبو ته هایپراسموټیک (Hyperosmotic) دي."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Summing up",
   "lines": [
    [
     "A",
     "خلاصه دا چې څه دی؟",
     "khulāsa dā chi tsa day — What is the summary?"
    ],
    [
     "B",
     "لنده دا چه مسافر او مېلمه فرق سره لری.",
     "landa dā che musāfir aw melma farq sara lari — In short, there is a difference between guests and travellers."
    ],
    [
     "A",
     "په بل عبارت؟",
     "pə bəl ibārat — In other words?"
    ],
    [
     "B",
     "په بل عبارت ، عملي ژبه, ژبه له عمل سره نښلوي.",
     "pə bəl ibārat, amali zhəba, zhəba la amal sara nakhlawi — In other words, pragmatics link language to action."
    ],
    [
     "A",
     "او په پای کې؟",
     "aw pə pāy ke — And finally?"
    ],
    [
     "B",
     "بالاخره، ځینې پروټیسټونه کشف شول چې مایتوکاندریا یې نه لرله.",
     "bilākhera, tsinay protistuna kashf shwal chi maytokāndriyā ye na larala — Finally, some protists lacking mitochondria were discovered."
    ]
   ],
   "qs": [
    {
     "q": "What difference does B give in short?",
     "a": [
      "between guests and travellers"
     ]
    },
    {
     "q": "What connector begins B's last line?",
     "a": [
      "بالاخره",
      "finally"
     ]
    }
   ]
  },
  "text": {
   "title": "Restating and concluding",
   "kind": "Article",
   "paras": [
    [
     "لنده دا چه مسافر او مېلمه فرق سره لری. په بل عبارت ، عملي ژبه, ژبه له عمل سره نښلوي.",
     "landa dā che musāfir aw melma farq sara lari. pə bəl ibārat, amali zhəba, zhəba la amal sara nakhlawi — In short, there is a difference between guests and travellers. In other words, pragmatics link language to action."
    ],
    [
     "خلاصه دا چې د سړک چکر لپاره خپل موټر غوره لار ده خو ندرتاً دا پخپله د \"کیمپ\" لاره ګرځي.",
     "khulāsa dā chi də saṛak chakkar lapāra khpəl motar ghwara lār da kho nadratan dā pakhpala də camp lāra garzhi — In short, using your car is a great way to take a road trip but seldom in itself a way to camp."
    ],
    [
     "بالاخره، ځینې پروټیسټونه کشف شول چې مایتوکاندریا یې نه لرله. په پای کې، وروستی د کاسموس (تصرف) پوهیدو لپاره د لوی پیمانی جوړښت مهم دی.",
     "bilākhera, tsinay protistuna kashf shwal chi maytokāndriyā ye na larala. pə pāy ke, wrustay də kosmos pohedo lapāra də lwi paymāni joṛkht muhim di — Finally, some protists lacking mitochondria were discovered. Finally, the latter is important for the understanding of the large-scale structure of the cosmos."
    ]
   ],
   "qs": [
    {
     "q": "What is a car trip seldom in itself?",
     "a": [
      "a way to camp"
     ]
    },
    {
     "q": "Which connectors close the text?",
     "a": [
      "بالاخره and په پای کې",
      "finally"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short summary of four or five sentences in Pashto. Restate one idea with په بل عبارت, summarise with لنده دا چه or خلاصه دا چې, and finish with بالاخره or په پای کې. Use only connectors and material from this unit.",
   "sub": "A restatement, a summary sentence and a concluding sentence, each starting with the right connector followed by a comma where the corpus has one.",
   "use": [
    "عبارت",
    "بالاخره",
    "پای"
   ],
   "model": [
    "لنده دا چه مسافر او مېلمه فرق سره لری. په بل عبارت ، عملي ژبه, ژبه له عمل سره نښلوي. بالاخره، ځینې پروټیسټونه کشف شول چې مایتوکاندریا یې نه لرله. په پای کې، وروستی د کاسموس (تصرف) پوهیدو لپاره د لوی پیمانی جوړښت مهم دی.",
    "The model summarises, restates and then closes with two concluding connectors in order."
   ]
  }
 }
]);
