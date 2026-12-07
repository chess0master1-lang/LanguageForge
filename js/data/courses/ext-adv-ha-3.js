import { advBlock } from './_adv.js';

// Hausa B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_HA_3 = advBlock('ha', 37, [
 {
  "level": "C1",
  "title": "Register at C1: bare commands, don Allah and yallaɓai",
  "goal": "Choose between a bare command, a request with don Allah and za a iya, and address with yallaɓai, and switch between them inside one task.",
  "can": [
   "I can tell a friend plainly Ka daina zuwa can. and ask a stranger Don Allah a daina yin hira!",
   "I can ask Don Allah za a iya canja min zuwa wurin Mista Smith? and Za a iya sa hannu a nan kawai, don Allah?",
   "I can close a sentence to a man I address as sir with yallaɓai: Taron ya kusan karewa, yallaɓai."
  ],
  "words": [
   [
    "ikon",
    "authority, right",
    "n"
   ],
   [
    "sa hannu",
    "to sign",
    "phrase"
   ],
   [
    "waya",
    "telephone",
    "n"
   ],
   [
    "saduwa",
    "to meet",
    "v"
   ],
   [
    "matuƙar",
    "really, very much",
    "adv"
   ],
   [
    "ƙara",
    "to turn up, to add",
    "v"
   ],
   [
    "yafe",
    "to forgive",
    "v"
   ],
   [
    "ranta",
    "to lend",
    "v"
   ],
   [
    "ƙunshe",
    "to wrap",
    "v"
   ],
   [
    "lura",
    "to notice",
    "v"
   ],
   [
    "farashin",
    "the price",
    "n"
   ],
   [
    "rage",
    "to reduce",
    "v"
   ]
  ],
  "grammar": {
   "title": "Register at C1: from the bare command to don Allah and yallaɓai",
   "summary": "A bare command Ka daina zuwa can. becomes polite with don Allah and a: Don Allah a daina yin hira!",
   "body": [
    "The A2 and B1 units taught don Allah, yi haƙuri, za a iya and the address words yallaɓai and malama. At C1 you use them in office, phone and counter situations and choose the frame from who is listening. A bare command to someone you know is **Ka daina zuwa can.** (Stop going there.). The polite request puts **Don Allah** first and uses the impersonal **a** form: **Don Allah a daina yin hira!** (Please stop chattering!).",
    "To ask a favour of a stranger, combine the two: **Don Allah za a iya canja min zuwa wurin Mista Smith?** (Could you please transfer me to Mr. Smith?). Don Allah may also close the question: **Za a iya sa hannu a nan kawai, don Allah?** (Could you just sign right here, please?).",
    "Address words show respect for the listener. **yallaɓai** at the end of a sentence addresses a man as sir: **Taron ya kusan karewa, yallaɓai.** (The conference is already over, sir.). It can also open a request: **Yallaɓai Ji mana, ko za ka iya kiyaye wasu canje-canje?** (Excuse me sir, could you spare some change?). **malama** addresses a woman: **Wannan hanyar, don Allah, malama.** (This way, please, mademoiselle.).",
    "An apology or refusal opens with **Yi haƙuri**: **Yi haƙuri, amma ba ku da ikon yin waya a nan.** (I'm sorry, but you don't have the right to phone here.). In one task you may need both frames: plain Ka ... to a friend, then don Allah and yallaɓai to a stranger or an older man."
   ],
   "ex": [
    [
     "Ka daina zuwa can.",
     "Stop going there."
    ],
    [
     "Don Allah a daina yin hira!",
     "Please stop chattering!"
    ],
    [
     "Don Allah za a iya canja min zuwa wurin Mista Smith?",
     "Could you please transfer me to Mr. Smith?"
    ],
    [
     "Za a iya sa hannu a nan kawai, don Allah?",
     "Could you just sign right here, please?"
    ],
    [
     "Taron ya kusan karewa, yallaɓai.",
     "The conference is already over, sir."
    ],
    [
     "Yi haƙuri, amma ba ku da ikon yin waya a nan.",
     "I'm sorry, but you don't have the right to phone here."
    ]
   ],
   "drills": [
    [
     "Tell a friend plainly to stop going there.",
     [
      "Ka daina zuwa can."
     ]
    ],
    [
     "Politely ask people with don Allah to stop chattering.",
     [
      "Don Allah a daina yin hira!"
     ]
    ],
    [
     "Ask politely on the phone to be transferred to Mr. Smith.",
     [
      "Don Allah za a iya canja min zuwa wurin Mista Smith?"
     ]
    ],
    [
     "Ask a clerk politely to just sign right here.",
     [
      "Za a iya sa hannu a nan kawai, don Allah?"
     ]
    ],
    [
     "Tell a man you address as sir that the conference is already over.",
     [
      "Taron ya kusan karewa, yallaɓai."
     ]
    ],
    [
     "Begin with an apology and tell someone they do not have the right to phone here.",
     [
      "Yi haƙuri, amma ba ku da ikon yin waya a nan."
     ]
    ]
   ],
   "mistake": [
    "Ka daina yin hira! (to a stranger at an office)",
    "Don Allah a daina yin hira!",
    "A bare Ka ... command is for someone you know well; with a stranger start with don Allah and use the a form."
   ]
  },
  "dialogue": {
   "title": "At the office: don Allah and yallaɓai",
   "lines": [
    [
     "A",
     "Don Allah za a iya canja min zuwa wurin Mista Smith?",
     "Could you please transfer me to Mr. Smith?"
    ],
    [
     "B",
     "Taron ya kusan karewa, yallaɓai.",
     "The conference is already over, sir."
    ],
    [
     "A",
     "Ku yi haƙuri, amma ina matuƙar son tafiya.",
     "I'm sorry, but I really have to go."
    ],
    [
     "B",
     "Za a iya sa hannu a nan kawai, don Allah?",
     "Could you just sign right here, please?"
    ],
    [
     "A",
     "Ina son saduwa da Mista Brown.",
     "I'd like you to meet Mr. Brown."
    ],
    [
     "B",
     "Wannan hanyar, don Allah, malama.",
     "This way, please, mademoiselle."
    ]
   ],
   "qs": [
    {
     "q": "What does B call the first speaker in the first reply?",
     "a": [
      "yallaɓai",
      "sir"
     ]
    },
    {
     "q": "Whom does B ask to sign?",
     "a": [
      "the first speaker",
      "A"
     ]
    }
   ]
  },
  "text": {
   "title": "Notices and a word to a friend",
   "kind": "Article",
   "paras": [
    [
     "Don Allah a daina yin hira! Don Allah kar a ƙara sauti a talabijin.",
     "Please stop chattering! Please don't turn up the volume on the television."
    ],
    [
     "Yallaɓai Ji mana, ko za ka iya kiyaye wasu canje-canje? Taron ya kusan karewa, yallaɓai.",
     "Excuse me sir, could you spare some change? The conference is already over, sir."
    ],
    [
     "Ka daina zuwa can. Ka kira ni mana.",
     "Stop going there. Please call me."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph uses yallaɓai?",
     "a": [
      "the second",
      "second"
     ]
    },
    {
     "q": "Which paragraph speaks plainly to a friend?",
     "a": [
      "the third",
      "third"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write two parts, 120–150 words in all. First, on the phone with an office, politely ask to be transferred to Mr. Smith, and tell the man you are speaking to, whom you address as sir, that the conference is over. Use don Allah, za a iya and yallaɓai. Then write to a friend: tell him with a plain command to stop going there, and apologise with a sentence beginning with yi haƙuri saying you really have to go. Keep the polite frame for the office part and the plain frame for the friend, using frames from this unit. A good answer chooses the frame from the listener.",
   "sub": "Uses don Allah with za a iya and yallaɓai for the office, and a bare Ka command for the friend.",
   "use": [
    "matuƙar",
    "waya"
   ],
   "model": [
    "1) A waya, da ofishin: Barka da safiya, yallaɓai. Sunana Bello, kuma ina aiki a wurin taron. Don Allah za a iya haɗa ni da Mista Smith? Taron ya ƙare, yallaɓai. Baƙi sun fara tafiya, amma motocin kamfanin ba su iso ba tukuna. Don Allah za a iya turo mana motoci biyu kafin ƙarfe sha biyu? Idan Mista Smith ba ya nan, don Allah a gaya masa ya kira ni. Na gode ƙwarai, yallaɓai. 2) Zuwa ga abokina: Sani, ka daina zuwa can! Wurin yana da haɗari da dare. Jiya an sace wa wani mutum waya a can. Idan kana son shan shayi, ka zo gidanmu. Ka kira ni kafin ka fito, kuma ka kawo mini littafina. Ka gaya wa ƙanenka ma ya daina zuwa wurin. Yi haƙuri, amma dole ne in tafi yanzu, domin ana matuƙar buƙatata a gida.",
    "The model uses don Allah, za a iya and yallaɓai for the office and bare Ka commands for the friend, and closes with an apology beginning with yi haƙuri."
   ]
  },
  "situations": [
   {
    "prompt": "You phone a company and speak to a stranger. Politely ask to be transferred to Mr. Smith.",
    "criteria": [
     "Starts with don Allah",
     "Uses za a iya",
     "Asks for Mista Smith"
    ],
    "model": [
     "Don Allah za a iya canja min zuwa wurin Mista Smith?",
     "Could you please transfer me to Mr. Smith?"
    ],
    "evidence": [
     "Don Allah za a iya canja min zuwa wurin Mista Smith?",
     "Could you please transfer me to Mr. Smith?"
    ]
   },
   {
    "prompt": "At a counter, a clerk you do not know must sign a paper. Politely ask her to just sign right here.",
    "criteria": [
     "Uses za a iya",
     "Closes with don Allah"
    ],
    "model": [
     "Za a iya sa hannu a nan kawai, don Allah?",
     "Could you just sign right here, please?"
    ],
    "evidence": [
     "Za a iya sa hannu a nan kawai, don Allah?",
     "Could you just sign right here, please?"
    ]
   },
   {
    "prompt": "First tell your friend plainly to stop going there. Then tell an older man you address as sir that the conference is already over.",
    "criteria": [
     "Uses a bare Ka command for the friend",
     "Uses yallaɓai for the older man",
     "Switches frame between the two sentences"
    ],
    "model": [
     "Ka daina zuwa can. Taron ya kusan karewa, yallaɓai.",
     "Stop going there. The conference is already over, sir."
    ],
    "evidence": [
     "Taron ya kusan karewa, yallaɓai.",
     "The conference is already over, sir."
    ]
   }
  ]
 }
]);
