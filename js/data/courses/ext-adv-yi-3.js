import { advBlock } from './_adv.js';

// Yiddish B1–C2 depth block: 2 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_YI_3 = advBlock('yi', 52, [
 {
  "level": "A2",
  "title": "Informal דו and formal איר: register when speaking to one person",
  "goal": "Choose דו for a friend and איר for a stranger or elder, with the matching verb ending.",
  "can": [
   "I can say דו קענסט אויך to a friend.",
   "I can say איר קענט אויך to someone I address formally.",
   "I can ask a stranger צי רעדט איר אידאָ?"
  ],
  "words": [
   [
    "דו",
    "you (informal)",
    "phrase",
    "du"
   ],
   [
    "אידאָ",
    "Ido",
    "n",
    "ido"
   ],
   [
    "דאַנקען",
    "to thank",
    "v",
    "danken"
   ],
   [
    "באַוווּנדער",
    "I admire",
    "v",
    "bavunder"
   ],
   [
    "גײַסט",
    "spirit",
    "n",
    "gayst"
   ],
   [
    "ווילט",
    "you want (formal)",
    "v",
    "vilt"
   ],
   [
    "זאָלט",
    "you should (formal)",
    "v",
    "zolt"
   ],
   [
    "טאָמען",
    "Tom (dative)",
    "n",
    "tomen"
   ],
   [
    "עסט",
    "eat! (formal)",
    "v",
    "est"
   ],
   [
    "רעדט",
    "you speak (formal)",
    "v",
    "redt"
   ]
  ],
  "grammar": {
   "title": "דו for a friend, איר for someone you respect",
   "summary": "דו קענסט אויך (So can you) is for a friend; איר קענט אויך (So can you) is the formal form, with the ending -ט instead of -סט.",
   "body": [
    "Yiddish has an informal you, **דו**, and a formal you, **איר**. The pair **דו קענסט אויך.** and **איר קענט אויך.** (both: So can you.) differ only in the pronoun and the verb ending: -סט after דו, -ט after איר. The existing course teaches this split; here you practise choosing it.",
    "With איר, questions and advice stay polite: **צי רעדט איר אידאָ?** (Do you speak Ido?), **איר זאָלט דאַנקען טאָמען.** (You should thank Tom.) and **עסט וואָס נאָר איר ווילט.** (Eat whatever you like.).",
    "With a friend you use דו and its forms: **איך וועל זײַן מיט דיר.** (I will be with you.) and **דו וועסט מיך נישט קענען איבערצײַגן.** (You won't be able to convince me.).",
    "The possessive follows the same split: **איך באַוווּנדער אײַער גײַסט.** (I admire your spirit.) uses the formal אײַער. Ask who you are speaking to, then choose דו or איר throughout the sentence."
   ],
   "ex": [
    [
     "דו קענסט אויך.",
     "du kenst oykh. — So can you."
    ],
    [
     "איר קענט אויך.",
     "ir kent oykh. — So can you."
    ],
    [
     "צי רעדט איר אידאָ?",
     "tsi redt ir ido? — Do you speak Ido?"
    ],
    [
     "איר זאָלט דאַנקען טאָמען.",
     "ir zolt danken tomen. — You should thank Tom."
    ],
    [
     "איך וועל זײַן מיט דיר.",
     "ikh vel zayn mit dir. — I will be with you."
    ],
    [
     "איך באַוווּנדער אײַער גײַסט.",
     "ikh bavunder ayer gayst. — I admire your spirit."
    ]
   ],
   "drills": [
    [
     "Say to a close friend in Yiddish: So can you.",
     [
      "דו קענסט אויך."
     ]
    ],
    [
     "Say to someone you address formally in Yiddish: So can you.",
     [
      "איר קענט אויך."
     ]
    ],
    [
     "Ask a stranger in Yiddish: Do you speak Ido?",
     [
      "צי רעדט איר אידאָ?"
     ]
    ],
    [
     "Tell a group or elder in Yiddish: You should thank Tom.",
     [
      "איר זאָלט דאַנקען טאָמען."
     ]
    ],
    [
     "Tell a close friend in Yiddish: I will be with you.",
     [
      "איך וועל זײַן מיט דיר."
     ]
    ]
   ],
   "mistake": [
    "צי רעדט דו אידאָ?",
    "צי רעדט איר אידאָ?",
    "To a stranger the formal איר and its ending -ט are used, not דו."
   ]
  },
  "dialogue": {
   "title": "Speaking formally",
   "lines": [
    [
     "A",
     "צי רעדט איר אידאָ?",
     "tsi redt ir ido? — Do you speak Ido?"
    ],
    [
     "B",
     "איר קענט אויך.",
     "ir kent oykh. — So can you."
    ],
    [
     "A",
     "איר זאָלט דאַנקען טאָמען.",
     "ir zolt danken tomen. — You should thank Tom."
    ],
    [
     "B",
     "ס׳איז געווען מיר קלאָר אַז איר האָט געהאַלטן מיט מיר.",
     "s'iz geven mir klor az ir hot gehalten mit mir. — It was clear to me that you were on my side."
    ],
    [
     "A",
     "איך באַוווּנדער אײַער גײַסט.",
     "ikh bavunder ayer gayst. — I admire your spirit."
    ],
    [
     "B",
     "עסט וואָס נאָר איר ווילט.",
     "est vos nor ir vilt. — Eat whatever you like."
    ]
   ],
   "qs": [
    {
     "q": "Which word for you do both speakers use?",
     "a": [
      "איר",
      "ir"
     ]
    },
    {
     "q": "Whom should B thank, according to A?",
     "a": [
      "Tom"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short Yiddish sentences. Tell a close friend that you will be with him and that he can do it too, using דו. Then ask a stranger whether he speaks Ido and tell him he should thank Tom, using איר. About 80 words of planning are expected.",
   "sub": "Uses דו with the friend and איר with the stranger, with matching verb endings.",
   "use": [
    "רעדט",
    "זאָלט",
    "דאַנקען"
   ],
   "model": [
    "איך וועל זײַן מיט דיר. דו קענסט אויך. צי רעדט איר אידאָ? איר זאָלט דאַנקען טאָמען.",
    "ikh vel zayn mit dir. du kenst oykh. tsi redt ir ido? ir zolt danken tomen. — I will be with you. So can you. Do you speak Ido? You should thank Tom."
   ]
  },
  "situations": [
   {
    "prompt": "You tell your close friend, whom you call by first name, that he can do it too.",
    "criteria": [
     "Uses the informal דו",
     "Uses the ending -סט"
    ],
    "model": [
     "דו קענסט אויך.",
     "du kenst oykh. — So can you."
    ],
    "evidence": [
     "דו קענסט אויך.",
     "du kenst oykh. — So can you."
    ]
   },
   {
    "prompt": "You tell an older person you have just met that she can do it too.",
    "criteria": [
     "Uses איר",
     "Uses the ending -ט"
    ],
    "model": [
     "איר קענט אויך.",
     "ir kent oykh. — So can you."
    ],
    "evidence": [
     "איר קענט אויך.",
     "ir kent oykh. — So can you."
    ]
   },
   {
    "prompt": "You ask a stranger at a conference whether he speaks Ido.",
    "criteria": [
     "Uses איר",
     "Does not use דו"
    ],
    "model": [
     "צי רעדט איר אידאָ?",
     "tsi redt ir ido? — Do you speak Ido?"
    ],
    "evidence": [
     "צי רעדט איר אידאָ?",
     "tsi redt ir ido? — Do you speak Ido?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Formal and informal address in advice and requests: איר, דו and מײַן הער",
  "goal": "Pick דו or איר in advice and polite requests, and address a man as מײַן הער.",
  "can": [
   "I can ask a stranger זײַט מיר מוחל, מײַן הער, …",
   "I can write formal advice with איר זעט and איר האָט.",
   "I can tell a friend זאָג ניט קיין מאָל אַז דו גייסט …"
  ],
  "words": [
   [
    "מוחל",
    "forgiving, excused",
    "adj",
    "moykhl"
   ],
   [
    "הער",
    "sir, Mr.",
    "n",
    "her"
   ],
   [
    "קאָסמאָסשיף",
    "spaceship",
    "n",
    "kosmosshif"
   ],
   [
    "אָנקומען",
    "to arrive",
    "v",
    "onkumen"
   ],
   [
    "גייסט",
    "you go (informal)",
    "v",
    "geyst"
   ],
   [
    "לעצטן",
    "last",
    "adj",
    "letstn"
   ],
   [
    "וועג",
    "road, way",
    "n",
    "veg"
   ],
   [
    "געהאַלטן",
    "held, kept",
    "v",
    "gehalten"
   ],
   [
    "זעט",
    "you see (formal)",
    "v",
    "zet"
   ],
   [
    "לייענט",
    "you read (formal)",
    "v",
    "leyent"
   ],
   [
    "פּאַסירט",
    "happens",
    "v",
    "pasirt"
   ],
   [
    "זײַט",
    "be! (formal)",
    "v",
    "zayt"
   ]
  ],
  "grammar": {
   "title": "Formal and informal address in requests and advice",
   "summary": "זײַט מיר מוחל, מײַן הער (Excuse me, sir) is a formal request; זאָג ניט קיין מאָל אַז דו גייסט … (Never say you're walking …) is informal.",
   "body": [
    "A polite request to a stranger uses the plural-form imperative and a title: **זײַט מיר מוחל, מײַן הער, נאָר ווען וועט די קאָסמאָסשיף אָנקומען אין קאָסמאָספּאָרט?** (Excuse me, sir, but what time will the spaceship be arriving at the spaceport?). The imperative זײַט and the title מײַן הער mark respect.",
    "Formal address in a statement uses איר: **דאָס וואָס איר זעט און דאָס וואָס איר לייענט איז נישט דאָס וואָס פּאַסירט.** (What you're seeing and what you're reading is not what's happening.) and **ס׳איז געווען מיר קלאָר אַז איר האָט געהאַלטן מיט מיר.** (It was clear to me that you were on my side.).",
    "Informal address to a friend uses דו and its ending: **זאָג ניט קיין מאָל אַז דו גייסט דעם לעצטן וועג.** (Never say you're walking on your final road.) and **דו וועסט מיך נישט קענען איבערצײַגן.** (You won't be able to convince me.). The command זאָג is the singular, informal form.",
    "In writing, choose the register first: a request to a stranger gets זײַט … מײַן הער, advice to a reader gets איר, and a word to a friend gets דו."
   ],
   "ex": [
    [
     "זײַט מיר מוחל, מײַן הער, נאָר ווען וועט די קאָסמאָסשיף אָנקומען אין קאָסמאָספּאָרט?",
     "zayt mir moykhl, mayn her, nor ven vet di kosmosshif onkumen in kosmosport? — Excuse me, sir, but what time will the spaceship be arriving at the spaceport?"
    ],
    [
     "דאָס וואָס איר זעט און דאָס וואָס איר לייענט איז נישט דאָס וואָס פּאַסירט.",
     "dos vos ir zet un dos vos ir leyent iz nisht dos vos pasirt. — What you're seeing and what you're reading is not what's happening."
    ],
    [
     "ס׳איז געווען מיר קלאָר אַז איר האָט געהאַלטן מיט מיר.",
     "s'iz geven mir klor az ir hot gehalten mit mir. — It was clear to me that you were on my side."
    ],
    [
     "זאָג ניט קיין מאָל אַז דו גייסט דעם לעצטן וועג.",
     "zog nit keyn mol az du geyst dem letstn veg. — Never say you're walking on your final road."
    ],
    [
     "דו וועסט מיך נישט קענען איבערצײַגן.",
     "du vest mikh nisht kenen ibertsaygn. — You won't be able to convince me."
    ]
   ],
   "drills": [
    [
     "Politely ask a man you do not know in Yiddish: Excuse me, sir, but what time will the spaceship be arriving at the spaceport?",
     [
      "זײַט מיר מוחל, מײַן הער, נאָר ווען וועט די קאָסמאָסשיף אָנקומען אין קאָסמאָספּאָרט?"
     ]
    ],
    [
     "Say in Yiddish to formal readers: What you're seeing and what you're reading is not what's happening.",
     [
      "דאָס וואָס איר זעט און דאָס וואָס איר לייענט איז נישט דאָס וואָס פּאַסירט."
     ]
    ],
    [
     "Say in Yiddish to someone you address formally: It was clear to me that you were on my side.",
     [
      "ס׳איז געווען מיר קלאָר אַז איר האָט געהאַלטן מיט מיר."
     ]
    ],
    [
     "Tell a close friend in Yiddish: Never say you're walking on your final road.",
     [
      "זאָג ניט קיין מאָל אַז דו גייסט דעם לעצטן וועג."
     ]
    ],
    [
     "Tell a close friend in Yiddish: You won't be able to convince me.",
     [
      "דו וועסט מיך נישט קענען איבערצײַגן."
     ]
    ]
   ],
   "mistake": [
    "דאָס וואָס דו זעסט און דאָס וואָס דו לייענסט איז נישט דאָס וואָס פּאַסירט.",
    "דאָס וואָס איר זעט און דאָס וואָס איר לייענט איז נישט דאָס וואָס פּאַסירט.",
    "In this formal statement to readers the pronoun is איר with the endings -ט."
   ]
  },
  "dialogue": {
   "title": "A stranger and a friend",
   "lines": [
    [
     "A",
     "זײַט מיר מוחל, מײַן הער, נאָר ווען וועט די קאָסמאָסשיף אָנקומען אין קאָסמאָספּאָרט?",
     "zayt mir moykhl, mayn her, nor ven vet di kosmosshif onkumen in kosmosport? — Excuse me, sir, but what time will the spaceship be arriving at the spaceport?"
    ],
    [
     "B",
     "דאָס וואָס איר זעט און דאָס וואָס איר לייענט איז נישט דאָס וואָס פּאַסירט.",
     "dos vos ir zet un dos vos ir leyent iz nisht dos vos pasirt. — What you're seeing and what you're reading is not what's happening."
    ],
    [
     "A",
     "ס׳איז געווען מיר קלאָר אַז איר האָט געהאַלטן מיט מיר.",
     "s'iz geven mir klor az ir hot gehalten mit mir. — It was clear to me that you were on my side."
    ],
    [
     "B",
     "זאָג ניט קיין מאָל אַז דו גייסט דעם לעצטן וועג.",
     "zog nit keyn mol az du geyst dem letstn veg. — Never say you're walking on your final road."
    ],
    [
     "A",
     "איך וועל זײַן מיט דיר.",
     "ikh vel zayn mit dir. — I will be with you."
    ],
    [
     "B",
     "דו וועסט מיך נישט קענען איבערצײַגן.",
     "du vest mikh nisht kenen ibertsaygn. — You won't be able to convince me."
    ]
   ],
   "qs": [
    {
     "q": "How does A address the man at the start?",
     "a": [
      "sir",
      "מײַן הער",
      "mayn her"
     ]
    },
    {
     "q": "Which pronoun is used in B's fourth line?",
     "a": [
      "דו",
      "du"
     ]
    }
   ]
  },
  "text": {
   "title": "Speaking to different people",
   "kind": "Letter",
   "paras": [
    [
     "זײַט מיר מוחל, מײַן הער, נאָר ווען וועט די קאָסמאָסשיף אָנקומען אין קאָסמאָספּאָרט?",
     "zayt mir moykhl, mayn her, nor ven vet di kosmosshif onkumen in kosmosport? — Excuse me, sir, but what time will the spaceship be arriving at the spaceport?"
    ],
    [
     "דאָס וואָס איר זעט און דאָס וואָס איר לייענט איז נישט דאָס וואָס פּאַסירט. ס׳איז געווען מיר קלאָר אַז איר האָט געהאַלטן מיט מיר.",
     "dos vos ir zet un dos vos ir leyent iz nisht dos vos pasirt. s'iz geven mir klor az ir hot gehalten mit mir. — What you're seeing and what you're reading is not what's happening. It was clear to me that you were on my side."
    ],
    [
     "זאָג ניט קיין מאָל אַז דו גייסט דעם לעצטן וועג. דו וועסט מיך נישט קענען איבערצײַגן.",
     "zog nit keyn mol az du geyst dem letstn veg. du vest mikh nisht kenen ibertsaygn. — Never say you're walking on your final road. You won't be able to convince me."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph addresses a stranger as sir?",
     "a": [
      "the first"
     ]
    },
    {
     "q": "Which pronoun appears in the last paragraph?",
     "a": [
      "דו",
      "du"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five Yiddish sentences. First politely ask a man you do not know a question, with the title מײַן הער. Then tell readers formally what they see, with איר, and end with a word of advice to a close friend, with דו. About 80 words of planning are expected.",
   "sub": "Uses זײַט and מײַן הער for the stranger, איר for readers and דו for the friend.",
   "use": [
    "זעט",
    "זײַט",
    "גייסט"
   ],
   "model": [
    "זײַט מיר מוחל, מײַן הער, נאָר ווען וועט די קאָסמאָסשיף אָנקומען אין קאָסמאָספּאָרט? דאָס וואָס איר זעט און דאָס וואָס איר לייענט איז נישט דאָס וואָס פּאַסירט. ס׳איז געווען מיר קלאָר אַז איר האָט געהאַלטן מיט מיר. זאָג ניט קיין מאָל אַז דו גייסט דעם לעצטן וועג.",
    "zayt mir moykhl, mayn her, nor ven vet di kosmosshif onkumen in kosmosport? dos vos ir zet un dos vos ir leyent iz nisht dos vos pasirt. s'iz geven mir klor az ir hot gehalten mit mir. zog nit keyn mol az du geyst dem letstn veg. — Excuse me, sir, but what time will the spaceship be arriving at the spaceport? What you're seeing and what you're reading is not what's happening. It was clear to me that you were on my side. Never say you're walking on your final road."
   ]
  },
  "situations": [
   {
    "prompt": "You stop a man you do not know at the spaceport and ask politely when the spaceship arrives.",
    "criteria": [
     "Uses זײַט מיר מוחל",
     "Addresses him as מײַן הער"
    ],
    "model": [
     "זײַט מיר מוחל, מײַן הער, נאָר ווען וועט די קאָסמאָסשיף אָנקומען אין קאָסמאָספּאָרט?",
     "zayt mir moykhl, mayn her, nor ven vet di kosmosshif onkumen in kosmosport? — Excuse me, sir, but what time will the spaceship be arriving at the spaceport?"
    ],
    "evidence": [
     "זײַט מיר מוחל, מײַן הער, נאָר ווען וועט די קאָסמאָסשיף אָנקומען אין קאָסמאָספּאָרט?",
     "zayt mir moykhl, mayn her, nor ven vet di kosmosshif onkumen in kosmosport? — Excuse me, sir, but what time will the spaceship be arriving at the spaceport?"
    ]
   },
   {
    "prompt": "You write to readers you do not know and say that what they see and read is not what is happening.",
    "criteria": [
     "Uses איר",
     "Uses the endings -ט"
    ],
    "model": [
     "דאָס וואָס איר זעט און דאָס וואָס איר לייענט איז נישט דאָס וואָס פּאַסירט.",
     "dos vos ir zet un dos vos ir leyent iz nisht dos vos pasirt. — What you're seeing and what you're reading is not what's happening."
    ],
    "evidence": [
     "דאָס וואָס איר זעט און דאָס וואָס איר לייענט איז נישט דאָס וואָס פּאַסירט.",
     "dos vos ir zet un dos vos ir leyent iz nisht dos vos pasirt. — What you're seeing and what you're reading is not what's happening."
    ]
   },
   {
    "prompt": "You give a close friend a warning not to say he is walking on his final road.",
    "criteria": [
     "Uses the informal דו",
     "Uses the singular command זאָג"
    ],
    "model": [
     "זאָג ניט קיין מאָל אַז דו גייסט דעם לעצטן וועג.",
     "zog nit keyn mol az du geyst dem letstn veg. — Never say you're walking on your final road."
    ],
    "evidence": [
     "זאָג ניט קיין מאָל אַז דו גייסט דעם לעצטן וועג.",
     "zog nit keyn mol az du geyst dem letstn veg. — Never say you're walking on your final road."
    ]
   }
  ]
 }
]);
