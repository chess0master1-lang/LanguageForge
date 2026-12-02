import { advBlock } from './_adv.js';

// Modern Standard Arabic B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ARB_2 = advBlock('arb', 36, [
 {
  "level": "A1",
  "title": "إلى and في: places and getting there",
  "goal": "Say where someone went, arrived or stayed, and ask where someone went or is.",
  "can": [
   "Say ذهب فاضل إلى المدرسة and وصل زيري إلى المحطة to name a destination with إلى.",
   "Say بقي زيري في الفندق and أعمل في مستشفى to name a location with في.",
   "Ask أين ذهبت؟ and أين هو؟ and answer with هنا, هناك or a place."
  ],
  "words": [
   [
    "المحطة",
    "the station",
    "n",
    "al-maḥaṭṭa"
   ],
   [
    "المطار",
    "the airport",
    "n",
    "al-maṭār"
   ],
   [
    "الفندق",
    "the hotel",
    "n",
    "al-funduq"
   ],
   [
    "المدرسة",
    "the school",
    "n",
    "al-madrasa"
   ],
   [
    "العمل",
    "work",
    "n",
    "al-ʿamal"
   ],
   [
    "مستشفى",
    "a hospital",
    "n",
    "mustashfā"
   ],
   [
    "المسجد",
    "the mosque",
    "n",
    "al-masjid"
   ],
   [
    "حافلة",
    "a bus",
    "n",
    "ḥāfila"
   ],
   [
    "سيارة أجرة",
    "a taxi, a cab",
    "phrase",
    "sayyārat ujra"
   ],
   [
    "وصل",
    "he arrived",
    "v",
    "waṣala"
   ],
   [
    "بقي",
    "he stayed",
    "v",
    "baqiya"
   ],
   [
    "هناك",
    "there",
    "adv",
    "hunāka"
   ],
   [
    "هنا",
    "here",
    "adv",
    "hunā"
   ]
  ],
  "grammar": {
   "title": "Destination with إلى, location with في",
   "summary": "After a verb of going or arriving, the place takes إلى: ذهب ياني إلى العمل means “Yanni went to work”.",
   "body": [
    "When someone goes, comes or arrives somewhere, Arabic puts **إلى** (ilā, “to”) before the place. Compare **ذهب فاضل إلى المدرسة** (“Fadil went to school”) and **وصل زيري إلى المحطة** (“Ziri arrived at the station”). English says “at the station”, but Arabic still uses **إلى** because arriving is movement towards a place.",
    "When someone is, stays, lives or works somewhere, Arabic uses **في** (fī, “in, at”). Examples: **بقي زيري في الفندق** (“Ziri stayed at the hotel”), **أعمل في مستشفى** (“I work in a hospital”) and **هو في المسجد** (“He's in the mosque”).",
    "Notice the order in **ذهب ياني إلى العمل**: verb first (**ذهب**), then the person (**ياني**), then the place. Verb–subject–object is the basic word order of Modern Standard Arabic, and **إلى** and **في** are prepositions that come before their noun.",
    "**هنا** (“here”) and **هناك** (“there”) can stand for the place. The attested sentences show them both with and without **إلى**: **ذهبت هناك البارحة** (“I went there yesterday”), but **أتى سامي إلى هنا** (“Sami came here”).",
    "To ask about a place, start with **أين** (“where”): **أين ذهبت؟** (“Where did you go?”) is answered with **إلى**, and **أين هو؟** (“Where is he?”) with **في**. For being on a vehicle, the course has **سامي على متن حافلة** (“Sami is on a bus”)."
   ],
   "ex": [
    [
     "ذهب ياني إلى العمل.",
     "dhahaba Yānī ilā l-ʿamal — Yanni went to work."
    ],
    [
     "وصل زيري إلى المحطة.",
     "waṣala Zīrī ilā l-maḥaṭṭa — Ziri arrived at the station."
    ],
    [
     "وصلت إلى المطار للتو.",
     "waṣaltu ilā l-maṭāri li-t-tawwi — I've just arrived at the airport."
    ],
    [
     "بقي زيري في الفندق.",
     "baqiya Zīrī fī l-funduq — Ziri stayed at the hotel."
    ],
    [
     "أعمل في مستشفى.",
     "aʿmalu fī mustashfā — I work in a hospital."
    ],
    [
     "سامي على متن حافلة.",
     "Sāmī ʿalā matni ḥāfila — Sami is on a bus."
    ]
   ],
   "drills": [
    [
     "Say in Modern Standard Arabic: Fadil went to school.",
     [
      "ذهب فاضل إلى المدرسة."
     ]
    ],
    [
     "Say in Modern Standard Arabic: Ziri stayed at the hotel.",
     [
      "بقي زيري في الفندق."
     ]
    ],
    [
     "Say in Modern Standard Arabic: He's in the mosque.",
     [
      "هو في المسجد."
     ]
    ],
    [
     "Ask in Modern Standard Arabic: Where did you go?",
     [
      "أين ذهبت؟"
     ]
    ],
    [
     "Say in Modern Standard Arabic: I went there yesterday.",
     [
      "ذهبت هناك البارحة."
     ]
    ],
    [
     "Say in Modern Standard Arabic: Sami came here.",
     [
      "أتى سامي إلى هنا."
     ]
    ]
   ],
   "mistake": [
    "ذهب فاضل في المدرسة.",
    "ذهب فاضل إلى المدرسة.",
    "After a verb of going, the destination takes إلى (“to”); في (“in, at”) is for where someone is or stays."
   ]
  },
  "dialogue": {
   "title": "At the airport",
   "lines": [
    [
     "A",
     "أين ذهبت؟",
     "ayna dhahabta? — Where did you go?"
    ],
    [
     "B",
     "وصلت إلى المطار للتو.",
     "waṣaltu ilā l-maṭāri li-t-tawwi — I've just arrived at the airport."
    ],
    [
     "A",
     "أين سامي؟",
     "ayna Sāmī? — Where is Sami?"
    ],
    [
     "B",
     "سامي على متن حافلة.",
     "Sāmī ʿalā matni ḥāfila — Sami is on a bus."
    ],
    [
     "A",
     "هل تريد الذهاب إلى الفندق؟",
     "hal turīdu adh-dhahāba ilā l-funduq? — Do you want to go to the hotel?"
    ],
    [
     "B",
     "أجل. دعونا نحصل على سيارة أجرة.",
     "ajal. daʿūnā naḥṣul ʿalā sayyārat ujra — Yes. Let's get a cab."
    ],
    [
     "A",
     "لنذهب يا جمال.",
     "li-nadhhab yā Jamāl — Let's go, Jamal."
    ]
   ],
   "qs": [
    {
     "q": "Where has Jamal just arrived?",
     "a": [
      "At the airport",
      "the airport"
     ]
    },
    {
     "q": "Where is Sami?",
     "a": [
      "On a bus",
      "on the bus"
     ]
    },
    {
     "q": "How will they get to the hotel?",
     "a": [
      "By taxi",
      "by cab",
      "in a cab"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend about arriving in a city: say where you have just arrived, where you want to go, where someone is now, and where you work. Use إلى for destinations and في for locations.",
   "sub": "A good answer uses وصلت إلى for arriving, أريد أن أذهب إلى for a destination, في for where someone lives or works, and على متن for being on a bus.",
   "use": [
    "المطار",
    "الفندق",
    "حافلة"
   ],
   "model": [
    "وصلت إلى المطار للتو. أريد أن أذهب إلى الفندق. ياني يعيش في هذا الفندق. سامي على متن حافلة. أعمل في مستشفى.",
    "The model keeps إلى for every destination (المطار, الفندق) and في for every location (الفندق, مستشفى)."
   ]
  }
 }
]);
