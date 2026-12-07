import { advBlock } from './_adv.js';

// Lithuanian B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_LT_2 = advBlock('lt', 36, [
 {
  "level": "A1",
  "title": "Family and friends: Mano tėvas yra mokytojas",
  "goal": "Talk about your family: who they are, what they are like, what they do.",
  "can": [
   "Name family members: tėvas, mama, brolis, sesuo, senelis, tėvai",
   "Say who someone is and what they are like with yra: Mano tėvas yra jaunas",
   "Say what a relative does: Mano senelis augina antis"
  ],
  "words": [
   [
    "tėvas",
    "father",
    "n"
   ],
   [
    "senelis",
    "grandfather",
    "n"
   ],
   [
    "tėvai",
    "parents",
    "n"
   ],
   [
    "šeima",
    "family",
    "n"
   ],
   [
    "užsiėmęs",
    "busy",
    "adj"
   ],
   [
    "restoraną",
    "restaurant (object)",
    "n"
   ],
   [
    "antis",
    "ducks",
    "n"
   ],
   [
    "virtuvėje",
    "in the kitchen",
    "n"
   ]
  ],
  "grammar": {
   "title": "Describing your family: yra, turi and what they do",
   "summary": "Say who a relative is and what they do: Mano tėvas yra mokytojas means My father is a teacher.",
   "body": [
    "Name the relative with the possessive you know and use **yra** to say what he or she is or is like: **Mano tėvas yra mokytojas.** (My father is a teacher.) **Mano tėvas yra jaunas.** (My father is young.) **Mano tėvas yra užsiėmęs.** (My father is busy.)",
    "To say what a relative has or does, use a present verb: **Mano tėvas turi restoraną.** (My father has a restaurant.) **Mano senelis augina antis.** (My grandfather raises ducks.) **Mano sesuo gamina maistą virtuvėje.** (My sister is cooking in the kitchen.)",
    "To say who someone is, use **yra** with a family word: **Jis yra mano brolis.** (He is my brother.) The word for parents is **tėvai**: **Kur mano tėvai?** (Where are my parents?)"
   ],
   "ex": [
    [
     "Mano tėvas yra mokytojas.",
     "My father is a teacher."
    ],
    [
     "Mano tėvas yra jaunas.",
     "My father is young."
    ],
    [
     "Mano tėvas turi restoraną.",
     "My father has a restaurant."
    ],
    [
     "Mano senelis augina antis.",
     "My grandfather raises ducks."
    ],
    [
     "Jis yra mano brolis.",
     "He is my brother."
    ],
    [
     "Kur mano tėvai?",
     "Where are my parents?"
    ]
   ],
   "drills": [
    [
     "Say in Lithuanian: My father is a teacher.",
     [
      "Mano tėvas yra mokytojas."
     ]
    ],
    [
     "Say in Lithuanian: My father has a restaurant.",
     [
      "Mano tėvas turi restoraną."
     ]
    ],
    [
     "Say in Lithuanian: My grandfather raises ducks.",
     [
      "Mano senelis augina antis."
     ]
    ],
    [
     "Say in Lithuanian: He is my brother.",
     [
      "Jis yra mano brolis."
     ]
    ],
    [
     "Say in Lithuanian: Where are my parents?",
     [
      "Kur mano tėvai?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Talking about family",
   "lines": [
    [
     "A",
     "Kas yra tavo tėvas?",
     "What does your father do?"
    ],
    [
     "B",
     "Mano tėvas yra mokytojas.",
     "My father is a teacher."
    ],
    [
     "A",
     "Kur tavo brolis?",
     "Where is your brother?"
    ],
    [
     "B",
     "Mano brolis yra mano draugas.",
     "My brother is my friend."
    ],
    [
     "A",
     "Ar tavo senelis turi restoraną?",
     "Does your grandfather have a restaurant?"
    ],
    [
     "B",
     "Ne, mano senelis augina antis.",
     "No, my grandfather raises ducks."
    ]
   ],
   "qs": [
    {
     "q": "What is B's father?",
     "a": [
      "A teacher",
      "teacher"
     ]
    },
    {
     "q": "What does B's grandfather do?",
     "a": [
      "Raises ducks",
      "he raises ducks"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences about your family: who they are, what they are like and what they do.",
   "sub": "A good answer names relatives with mano, says what they are with yra, and says what one does with a present verb.",
   "use": [
    "tėvas",
    "senelis"
   ],
   "model": [
    "Mano tėvas yra mokytojas. Mano tėvas yra jaunas. Mano tėvas turi restoraną. Mano senelis augina antis. Jis yra mano brolis.",
    "The model names relatives and says what they are and do, using only attested sentences."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Register: tu or jūs, informal and polite you",
  "goal": "Choose between informal tu and polite jūs, with the matching verb endings.",
  "can": [
   "Ask a friend Ar tu turi knygą? and a stranger Ar jūs turite knygą?",
   "Use esi with tu and esate with jūs",
   "Tell one person from several by the adjective: Jūs tikrai per geras"
  ],
  "words": [
   [
    "tu",
    "you (informal, one person)",
    "pron"
   ],
   [
    "jūs",
    "you (polite, or several people)",
    "pron"
   ],
   [
    "turi",
    "you have (with tu)",
    "v"
   ],
   [
    "turite",
    "you have (with jūs)",
    "v"
   ],
   [
    "geri",
    "you drink (with tu)",
    "v"
   ],
   [
    "geriate",
    "you drink (with jūs)",
    "v"
   ],
   [
    "eini",
    "you go (with tu)",
    "v"
   ],
   [
    "einate",
    "you go (with jūs)",
    "v"
   ],
   [
    "esi",
    "you are (with tu)",
    "v"
   ],
   [
    "esate",
    "you are (with jūs)",
    "v"
   ],
   [
    "viskas",
    "everything",
    "pron"
   ],
   [
    "geras",
    "kind, good",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Register: informal tu and polite jūs",
   "summary": "Use tu with friends and jūs to be polite: Ar tu turi knygą? versus Ar jūs turite knygą?",
   "body": [
    "Lithuanian has two words for you. **tu** is informal and the verb ends in -i: **Ar tu turi knygą?** (Do you have a book?) **Kur tu eini?** (Where are you going?) **Tu esi man viskas.** (You are everything to me.)",
    "**jūs** is polite and takes longer endings in -ate or -ite: **Ar jūs turite knygą?**, **Kur jūs einate?**, **Jūs esate man viskas.** Another pair: **Ar tu geri kavą?** and **Ar jūs geriate kavą?** (Do you drink coffee?)",
    "**jūs** is also the plural you, and it can address one person: **Jūs tikrai per geras.** says You're really too kind to one man, while the plural has **Jūs buvote teisūs.** (You were right.)"
   ],
   "ex": [
    [
     "Ar tu turi knygą?",
     "Do you have a book?"
    ],
    [
     "Ar jūs turite knygą?",
     "Do you have a book?"
    ],
    [
     "Kur tu eini?",
     "Where are you going?"
    ],
    [
     "Kur jūs einate?",
     "Where are you going?"
    ],
    [
     "Tu esi man viskas.",
     "You are everything to me."
    ],
    [
     "Jūs esate man viskas.",
     "You are everything to me."
    ]
   ],
   "drills": [
    [
     "Ask a friend in Lithuanian: Do you have a book?",
     [
      "Ar tu turi knygą?"
     ]
    ],
    [
     "Ask a stranger politely in Lithuanian: Do you have a book?",
     [
      "Ar jūs turite knygą?"
     ]
    ],
    [
     "Ask a friend in Lithuanian: Where are you going?",
     [
      "Kur tu eini?"
     ]
    ],
    [
     "Ask a stranger politely in Lithuanian: Where are you going?",
     [
      "Kur jūs einate?"
     ]
    ],
    [
     "Ask a friend in Lithuanian: Do you drink coffee?",
     [
      "Ar tu geri kavą?"
     ]
    ],
    [
     "Ask a stranger politely in Lithuanian: Do you drink coffee?",
     [
      "Ar jūs geriate kavą?"
     ]
    ]
   ],
   "mistake": [
    "Ar jūs turi knygą?",
    "Ar jūs turite knygą?",
    "With the polite jūs the verb takes the longer ending -ite (turite), not the tu ending -i."
   ]
  },
  "dialogue": {
   "title": "Asking a stranger",
   "lines": [
    [
     "A",
     "Laba diena! Ar jūs turite knygą?",
     "Hello! Do you have a book?"
    ],
    [
     "B",
     "Taip, turiu knygą.",
     "Yes, I have a book."
    ],
    [
     "A",
     "Kur jūs einate?",
     "Where are you going?"
    ],
    [
     "B",
     "Einu namo.",
     "I'm going home."
    ],
    [
     "A",
     "Ar jūs geriate kavą?",
     "Do you drink coffee?"
    ],
    [
     "B",
     "Taip, geriu kavą.",
     "Yes, I drink coffee."
    ]
   ],
   "qs": [
    {
     "q": "Does A use tu or jūs?",
     "a": [
      "jūs",
      "jūs, the polite form"
     ]
    },
    {
     "q": "Does B drink coffee?",
     "a": [
      "Yes",
      "yes, B drinks coffee"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are at a friend's flat and want to know whether she has a book. Ask her in the informal way.",
    "criteria": [
     "Uses the informal tu",
     "Uses the tu verb form turi"
    ],
    "model": [
     "Ar tu turi knygą?",
     "Do you have a book?"
    ],
    "evidence": [
     "Ar tu turi knygą?",
     "Do you have a book?"
    ]
   },
   {
    "prompt": "You are at the library and a stranger is in front of you. Politely ask the stranger where they are going.",
    "criteria": [
     "Uses the polite jūs",
     "Uses the polite verb form einate"
    ],
    "model": [
     "Kur jūs einate?",
     "Where are you going?"
    ],
    "evidence": [
     "Kur jūs einate?",
     "Where are you going?"
    ]
   },
   {
    "prompt": "An older man you respect has just done you a great favour. Tell him politely that he is really too kind.",
    "criteria": [
     "Uses the polite jūs",
     "Uses the singular masculine adjective geras"
    ],
    "model": [
     "Jūs tikrai per geras.",
     "You're really too kind."
    ],
    "evidence": [
     "Jūs tikrai per geras.",
     "You're really too kind."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Register in cases and possessives: tau or jums",
  "goal": "Use the informal and polite forms of you in the dative and possessive: tau, tavo versus jums, jūsų.",
  "can": [
   "Say Aš padėsiu tau to a friend and Aš padėsiu jums politely",
   "Ask Kaip sekasi tavo dukra? or Kaip sekasi jūsų dukra?",
   "Say thanks: Labai tau ačiū! or Labai jums ačiū!"
  ],
  "words": [
   [
    "tau",
    "to you (informal)",
    "pron"
   ],
   [
    "jums",
    "to you (polite or plural)",
    "pron"
   ],
   [
    "jūsų",
    "your (polite or plural)",
    "pron"
   ],
   [
    "tavęs",
    "of you (informal)",
    "pron"
   ],
   [
    "padėsiu",
    "I will help",
    "v"
   ],
   [
    "dukra",
    "daughter",
    "n"
   ],
   [
    "sėkmės",
    "of success",
    "n"
   ],
   [
    "linkiu",
    "I wish",
    "v"
   ],
   [
    "patinka",
    "pleases, is liked",
    "v"
   ],
   [
    "sekasi",
    "goes well",
    "v"
   ]
  ],
  "grammar": {
   "title": "Register in cases and possessives: tau or jums",
   "summary": "Each form of tu has a polite partner from jūs: Aš padėsiu tau and Aš padėsiu jums.",
   "body": [
    "The dative follows the tu or jūs choice: **Aš padėsiu tau.** and **Aš padėsiu jums.** (I'll assist you.) **Tau patinka taip gyventi?** and **Jums patinka taip gyventi?** (Do you enjoy living like that?) **Linkiu tau sėkmės.** and **Linkiu jums sėkmės.** (I wish you success.)",
    "Thanks follow the same split: **Labai tau ačiū.** (informal) and **Labai jums ačiū!** (polite) both mean Thank you very much.",
    "For your, **tavo** is informal and **jūsų** is polite: **Kaip sekasi tavo dukra?** and **Kaip sekasi jūsų dukra?** (How is your daughter?) Likewise **Kokios tau reikia pagalbos?** and **Kokios jums reikia pagalbos?** (What kind of help do you need?)"
   ],
   "ex": [
    [
     "Aš padėsiu tau.",
     "I'll assist you."
    ],
    [
     "Aš padėsiu jums.",
     "I'll assist you."
    ],
    [
     "Kaip sekasi tavo dukra?",
     "How is your daughter?"
    ],
    [
     "Kaip sekasi jūsų dukra?",
     "How is your daughter?"
    ],
    [
     "Kokios jums reikia pagalbos?",
     "What kind of help do you need?"
    ],
    [
     "Labai jums ačiū!",
     "Thank you very much!"
    ]
   ],
   "drills": [
    [
     "Tell a friend in Lithuanian: I'll assist you.",
     [
      "Aš padėsiu tau."
     ]
    ],
    [
     "Tell a stranger politely in Lithuanian: I'll assist you.",
     [
      "Aš padėsiu jums."
     ]
    ],
    [
     "Ask a friend in Lithuanian: How is your daughter?",
     [
      "Kaip sekasi tavo dukra?"
     ]
    ],
    [
     "Ask a client politely in Lithuanian: How is your daughter?",
     [
      "Kaip sekasi jūsų dukra?"
     ]
    ],
    [
     "Ask a customer politely in Lithuanian: What kind of help do you need?",
     [
      "Kokios jums reikia pagalbos?"
     ]
    ],
    [
     "Thank an older neighbour politely in Lithuanian: Thank you very much!",
     [
      "Labai jums ačiū!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the office",
   "lines": [
    [
     "A",
     "Kokios jums reikia pagalbos?",
     "What kind of help do you need?"
    ],
    [
     "B",
     "Aš padėsiu jums.",
     "I'll assist you."
    ],
    [
     "A",
     "Kaip sekasi jūsų dukra?",
     "How is your daughter?"
    ],
    [
     "B",
     "Gerai.",
     "Well."
    ],
    [
     "A",
     "Linkiu jums sėkmės.",
     "I wish you success."
    ],
    [
     "B",
     "Labai jums ačiū!",
     "Thank you very much!"
    ]
   ],
   "qs": [
    {
     "q": "Do the speakers use tau or jums?",
     "a": [
      "jums",
      "jums, the polite form"
     ]
    },
    {
     "q": "What does A wish B?",
     "a": [
      "Success",
      "sėkmės"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "Your close friend is struggling with a task. Tell her in the informal way that you will help her.",
    "criteria": [
     "Uses the informal tau",
     "Does not use jums"
    ],
    "model": [
     "Aš padėsiu tau.",
     "I'll assist you."
    ],
    "evidence": [
     "Aš padėsiu tau.",
     "I'll assist you."
    ]
   },
   {
    "prompt": "You work at a service desk and a customer you do not know comes to you. Politely ask what kind of help they need.",
    "criteria": [
     "Uses the polite jums",
     "Does not use tau"
    ],
    "model": [
     "Kokios jums reikia pagalbos?",
     "What kind of help do you need?"
    ],
    "evidence": [
     "Kokios jums reikia pagalbos?",
     "What kind of help do you need?"
    ]
   },
   {
    "prompt": "An elderly neighbour has carried your shopping upstairs. Thank her politely and warmly.",
    "criteria": [
     "Uses the polite jums",
     "Adds labai for emphasis"
    ],
    "model": [
     "Labai jums ačiū!",
     "Thank you very much!"
    ],
    "evidence": [
     "Labai jums ačiū!",
     "Thank you very much!"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Register in requests: pasakyk or pasakykite, galiu tavęs or jūsų",
  "goal": "Make requests and ask permission in the informal or the polite register: pasakyk versus pasakykite, tavęs versus jūsų.",
  "can": [
   "Say Bent jau pasakyk man to a friend and Bent jau pasakykite politely",
   "Ask Ar galiu tavęs kai ko paklausti? or Ar galiu jūsų kai ko paklausti?",
   "Say Tu turi man atleisti or Jūs turite man atleisti"
  ],
  "words": [
   [
    "pasakyk",
    "tell (informal)",
    "v"
   ],
   [
    "pasakykite",
    "tell (polite or plural)",
    "v"
   ],
   [
    "paklausti",
    "to ask",
    "v"
   ],
   [
    "galiu",
    "I can, may I",
    "v"
   ],
   [
    "atleisti",
    "to forgive",
    "v"
   ],
   [
    "galėtum",
    "you could (informal)",
    "v"
   ],
   [
    "dėkingas",
    "grateful",
    "adj"
   ],
   [
    "padėti",
    "to help",
    "v"
   ],
   [
    "eik",
    "go (informal)",
    "v"
   ],
   [
    "pirmas",
    "first",
    "adj"
   ],
   [
    "kai ko",
    "something",
    "pron"
   ],
   [
    "bent jau",
    "at least",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Register in requests: pasakyk or pasakykite",
   "summary": "Choose the imperative and the pronoun by register: Bent jau pasakyk man, kur tu eini versus Bent jau pasakykite, kur jūs einate.",
   "body": [
    "The informal imperative is the short form: **Bent jau pasakyk man, kur tu eini.** (At least tell me where you're going.) With a polite or plural addressee it ends in -ite: **Bent jau pasakykite, kur jūs einate.**",
    "To ask permission to question someone, the pronoun is in the genitive: **Ar galiu tavęs kai ko paklausti?** (informal) and **Ar galiu jūsų kai ko paklausti?** (polite) both mean May I ask you something?",
    "Obligation also splits: **Tu turi man atleisti.** and **Jūs turite man atleisti.** (You must forgive me.) A polite wish uses the conditional with tu: **Būčiau labai dėkingas jei tu galėtum man padėti.** (I'd be very grateful if you could help me.)"
   ],
   "ex": [
    [
     "Bent jau pasakyk man, kur tu eini.",
     "At least tell me where you're going."
    ],
    [
     "Bent jau pasakykite, kur jūs einate.",
     "At least tell me where you're going."
    ],
    [
     "Ar galiu tavęs kai ko paklausti?",
     "May I ask you something?"
    ],
    [
     "Ar galiu jūsų kai ko paklausti?",
     "May I ask you something?"
    ],
    [
     "Tu turi man atleisti.",
     "You must forgive me."
    ],
    [
     "Jūs turite man atleisti.",
     "You must forgive me."
    ]
   ],
   "drills": [
    [
     "Tell a friend in Lithuanian: At least tell me where you're going.",
     [
      "Bent jau pasakyk man, kur tu eini."
     ]
    ],
    [
     "Tell two older neighbours politely in Lithuanian: At least tell me where you're going.",
     [
      "Bent jau pasakykite, kur jūs einate."
     ]
    ],
    [
     "Ask a friend in Lithuanian: May I ask you something?",
     [
      "Ar galiu tavęs kai ko paklausti?"
     ]
    ],
    [
     "Ask a stranger politely in Lithuanian: May I ask you something?",
     [
      "Ar galiu jūsų kai ko paklausti?"
     ]
    ],
    [
     "Say to a friend in Lithuanian: You must forgive me.",
     [
      "Tu turi man atleisti."
     ]
    ],
    [
     "Say politely to a teacher in Lithuanian: You must forgive me.",
     [
      "Jūs turite man atleisti."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Asking politely",
   "lines": [
    [
     "A",
     "Ar galiu jūsų kai ko paklausti?",
     "May I ask you something?"
    ],
    [
     "B",
     "Taip, galite.",
     "Yes, you may."
    ],
    [
     "A",
     "Bent jau pasakykite, kur jūs einate.",
     "At least tell me where you're going."
    ],
    [
     "B",
     "Einu namo.",
     "I'm going home."
    ],
    [
     "A",
     "Jūs turite man atleisti.",
     "You must forgive me."
    ],
    [
     "B",
     "Gerai.",
     "All right."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask first?",
     "a": [
      "Whether A may ask something",
      "may I ask you something"
     ]
    },
    {
     "q": "Where is B going?",
     "a": [
      "Home",
      "home"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "Your friend is leaving without a word. Tell him in the informal way to at least say where he is going.",
    "criteria": [
     "Uses the informal imperative pasakyk",
     "Uses the informal tu"
    ],
    "model": [
     "Bent jau pasakyk man, kur tu eini.",
     "At least tell me where you're going."
    ],
    "evidence": [
     "Bent jau pasakyk man, kur tu eini.",
     "At least tell me where you're going."
    ]
   },
   {
    "prompt": "You want to ask a stranger at a station a question. Politely ask whether you may ask them something.",
    "criteria": [
     "Uses the polite genitive jūsų",
     "Does not use tavęs"
    ],
    "model": [
     "Ar galiu jūsų kai ko paklausti?",
     "May I ask you something?"
    ],
    "evidence": [
     "Ar galiu jūsų kai ko paklausti?",
     "May I ask you something?"
    ]
   },
   {
    "prompt": "Two elderly neighbours are leaving the building in a hurry. Politely ask them to at least tell you where they are going.",
    "criteria": [
     "Uses the polite imperative pasakykite",
     "Uses the polite jūs"
    ],
    "model": [
     "Bent jau pasakykite, kur jūs einate.",
     "At least tell me where you're going."
    ],
    "evidence": [
     "Bent jau pasakykite, kur jūs einate.",
     "At least tell me where you're going."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Generalising and stating facts: dauguma, nėra, nuo",
  "goal": "State a generalisation or a fact with the genitive: Dauguma amerikiečių mėgsta mėsainius, Nepakeičiamų žmonių nėra.",
  "can": [
   "Say most of a group with dauguma and a genitive plural",
   "Say there are none with nėra and the genitive: Nepakeičiamų žmonių nėra",
   "Say since or out of with nuo and iš plus the genitive: nuo vaikystės, iš laikraščio"
  ],
  "words": [
   [
    "dauguma",
    "most, the majority",
    "n"
   ],
   [
    "amerikiečių",
    "of Americans",
    "n"
   ],
   [
    "mėsainius",
    "hamburgers",
    "n"
   ],
   [
    "nepakeičiamų",
    "of irreplaceable",
    "adj"
   ],
   [
    "nėra",
    "there is not, there are none",
    "v"
   ],
   [
    "pažinojau",
    "I knew",
    "v"
   ],
   [
    "vaikystės",
    "of childhood",
    "n"
   ],
   [
    "nuo",
    "from, since",
    "prep"
   ],
   [
    "iš",
    "from, out of",
    "prep"
   ],
   [
    "laikraščio",
    "of the newspaper",
    "n"
   ],
   [
    "skelbimą",
    "advertisement (object)",
    "n"
   ],
   [
    "iškirpo",
    "cut out",
    "v"
   ]
  ],
  "grammar": {
   "title": "Generalising and stating facts: the genitive after dauguma, nėra, nuo, iš",
   "summary": "Put the group in the genitive after dauguma: Dauguma amerikiečių mėgsta mėsainius.",
   "body": [
    "To speak about most of a group, use **dauguma** and the group in the genitive plural: **Dauguma amerikiečių mėgsta mėsainius.** (Most Americans like hamburgers.) The group, amerikiečių, stands after dauguma.",
    "To say that nobody or nothing of a kind exists, put the noun in the genitive before **nėra**: **Nepakeičiamų žmonių nėra.** (Nobody's indispensable.) You learned the genitive after negation at A2; this is a general statement that uses it.",
    "Two prepositions also take the genitive. **nuo** gives the starting point in time: **Pažinojau Džimą nuo vaikystės.** (I've known Jim since my childhood.) **iš** gives the source: **Jis iškirpo skelbimą iš laikraščio.** (He cut the advertisement out of the newspaper.)"
   ],
   "ex": [
    [
     "Dauguma amerikiečių mėgsta mėsainius.",
     "Most Americans like hamburgers."
    ],
    [
     "Nepakeičiamų žmonių nėra.",
     "Nobody's indispensable."
    ],
    [
     "Pažinojau Džimą nuo vaikystės.",
     "I've known Jim since my childhood."
    ],
    [
     "Jis iškirpo skelbimą iš laikraščio.",
     "He cut the advertisement out of the newspaper."
    ]
   ],
   "drills": [
    [
     "Say in Lithuanian: Most Americans like hamburgers.",
     [
      "Dauguma amerikiečių mėgsta mėsainius."
     ]
    ],
    [
     "Say in Lithuanian: Nobody's indispensable.",
     [
      "Nepakeičiamų žmonių nėra."
     ]
    ],
    [
     "Say in Lithuanian: I've known Jim since my childhood.",
     [
      "Pažinojau Džimą nuo vaikystės."
     ]
    ],
    [
     "Say in Lithuanian: He cut the advertisement out of the newspaper.",
     [
      "Jis iškirpo skelbimą iš laikraščio."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Facts and opinions",
   "lines": [
    [
     "A",
     "Ką mėgsta dauguma amerikiečių?",
     "What do most Americans like?"
    ],
    [
     "B",
     "Dauguma amerikiečių mėgsta mėsainius.",
     "Most Americans like hamburgers."
    ],
    [
     "A",
     "Ar yra nepakeičiamų žmonių?",
     "Are there indispensable people?"
    ],
    [
     "B",
     "Nepakeičiamų žmonių nėra.",
     "Nobody's indispensable."
    ],
    [
     "A",
     "Ar pažinojai Džimą?",
     "Did you know Jim?"
    ],
    [
     "B",
     "Pažinojau Džimą nuo vaikystės.",
     "I've known Jim since my childhood."
    ]
   ],
   "qs": [
    {
     "q": "What do most Americans like?",
     "a": [
      "Hamburgers",
      "mėsainius"
     ]
    },
    {
     "q": "Since when has B known Jim?",
     "a": [
      "Since childhood",
      "since his childhood"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short text of 120–150 words stating general facts: one about most people in a group, one saying nobody is of a kind, and one saying since when you have known someone.",
   "sub": "A good answer uses dauguma with a genitive plural, nėra with a genitive, and nuo with a genitive.",
   "use": [
    "dauguma",
    "nėra"
   ],
   "model": [
    "Sakoma, kad nepakeičiamų žmonių nėra. Dauguma vadovų šiuo sakiniu tiki, o dauguma darbuotojų jo bijo. Aš pats ilgai maniau, kad tai tiesa, kol iš mūsų biuro išėjo Džimas. Pažįstu jį nuo vaikystės: kartu augome, lankėme tą pačią mokyklą, o vėliau dirbome viename kambaryje. Vieną rytą jis iškirpo iš laikraščio skelbimą apie darbą kitame mieste ir po mėnesio išvažiavo. Jo vietą greitai užėmė jaunas, protingas žmogus, kuris viską daro laiku ir beveik be klaidų. Atrodytų, niekas nepasikeitė. Tačiau dabar biure nėra juoko, nėra ilgų pokalbių prie kavos, ir dauguma kolegų po darbo iš karto skuba namo. Taigi pareigas tikrai gali perimti kas nors kitas, nes darbų, kurių negalima išmokti, beveik nėra. Bet žmogus yra daugiau nei jo pareigos. Dauguma mūsų tai supranta tik tada, kai draugo jau nėra šalia.",
    "The model tests a common generalisation against one personal story, with dauguma and nėra plus the genitive and nuo vaikystės."
   ]
  }
 }
]);
