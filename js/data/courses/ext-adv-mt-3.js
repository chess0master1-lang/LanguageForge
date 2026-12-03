import { advBlock } from './_adv.js';

// Maltese B1–C2 depth block: 2 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MT_3 = advBlock('mt', 37, [
 {
  "level": "B1",
  "title": "Register in practice: bare request, jekk jogħġbok and skużani",
  "goal": "Choose a bare request to a friend or a request softened with jekk jogħġbok, skużani or grazzi, and switch within one task.",
  "can": [
   "I can ask a friend Tista tgħinni? and Tista tgħidilna?.",
   "I can ask politely: Il-kont, jekk jogħġbok. and excuse myself: Skużani, se jkolli mmur.",
   "I can thank: Grazzi għall-għajnuna tiegħek. and offer: Nista nirrikmandalek ristorant tajjeb?"
  ],
  "words": [
   [
    "tgħinni",
    "help me",
    "v"
   ],
   [
    "tgħidilna",
    "tell us",
    "v"
   ],
   [
    "il-kont",
    "the bill",
    "n"
   ],
   [
    "skużani",
    "excuse me",
    "phrase"
   ],
   [
    "se jkolli",
    "I will have to",
    "phrase"
   ],
   [
    "għajnuna",
    "help",
    "n"
   ],
   [
    "nirrikmandalek",
    "I recommend to you",
    "v"
   ],
   [
    "ristorant",
    "restaurant",
    "n"
   ],
   [
    "tajjeb",
    "good",
    "adj"
   ],
   [
    "mmur",
    "I go",
    "v"
   ],
   [
    "almenu",
    "at least",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Softening a request: tista, jekk jogħġbok, skużani",
   "summary": "Tista tgħinni? is a plain request; Il-kont, jekk jogħġbok. is a politely softened one.",
   "body": [
    "Between friends a request can be as short as **Tista tgħinni?** (Can you help me?) or **Tista tgħidilna?** (Can you tell us?). The verb tista (you can) does the work and nothing else is added.",
    "To someone you serve or to someone you do not know, add **jekk jogħġbok**: **Il-kont, jekk jogħġbok.** (The bill, please.) The same word softens the café order you learned earlier.",
    "To leave politely, begin with **skużani**: **Skużani, se jkolli mmur.** (Excuse me, I will have to go.) To thank for help, say **Grazzi għall-għajnuna tiegħek.** (Thanks for your help.) An offer can be a question: **Nista nirrikmandalek ristorant tajjeb?**",
    "Switching register in one task means choosing for each listener: Tista tgħinni? for a friend, Il-kont, jekk jogħġbok. for a waiter."
   ],
   "ex": [
    [
     "Tista tgħinni?",
     "Can you help me?"
    ],
    [
     "Tista tgħidilna?",
     "Can you tell us?"
    ],
    [
     "Il-kont, jekk jogħġbok.",
     "The bill, please."
    ],
    [
     "Skużani, se jkolli mmur.",
     "Excuse me, I will have to go."
    ],
    [
     "Grazzi għall-għajnuna tiegħek.",
     "Thanks for your help."
    ],
    [
     "Nista nirrikmandalek ristorant tajjeb?",
     "Can I recommend a good restaurant to you?"
    ]
   ],
   "drills": [
    [
     "Ask a friend plainly: Can you help me?",
     [
      "Tista tgħinni?"
     ]
    ],
    [
     "Ask a friend: Can you tell us?",
     [
      "Tista tgħidilna?"
     ]
    ],
    [
     "Ask a waiter politely for the bill.",
     [
      "Il-kont, jekk jogħġbok."
     ]
    ],
    [
     "Excuse yourself politely: I will have to go.",
     [
      "Skużani, se jkolli mmur."
     ]
    ],
    [
     "Thank someone for their help.",
     [
      "Grazzi għall-għajnuna tiegħek."
     ]
    ],
    [
     "Offer to recommend a good restaurant.",
     [
      "Nista nirrikmandalek ristorant tajjeb?"
     ]
    ]
   ],
   "mistake": [
    "Il-kont. (to a waiter)",
    "Il-kont, jekk jogħġbok.",
    "A bare noun can sound abrupt to someone you serve; the corpus softens the request with jekk jogħġbok."
   ]
  },
  "dialogue": {
   "title": "A friend and a waiter",
   "lines": [
    [
     "A",
     "Tista tgħinni?",
     "Can you help me?"
    ],
    [
     "B",
     "Tista tgħidilna?",
     "Can you tell us?"
    ],
    [
     "A",
     "Il-kont, jekk jogħġbok.",
     "The bill, please."
    ],
    [
     "B",
     "Grazzi għall-għajnuna tiegħek.",
     "Thanks for your help."
    ],
    [
     "A",
     "Nista nirrikmandalek ristorant tajjeb?",
     "Can I recommend a good restaurant to you?"
    ],
    [
     "B",
     "Skużani, se jkolli mmur.",
     "Excuse me, I will have to go."
    ]
   ],
   "qs": [
    {
     "q": "Which line is a request to a waiter?",
     "a": [
      "Il-kont, jekk jogħġbok",
      "the third line"
     ]
    },
    {
     "q": "What does the last speaker have to do?",
     "a": [
      "go",
      "leave"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are in a restaurant and want the bill. Ask the waiter politely.",
    "criteria": [
     "Ends with jekk jogħġbok",
     "Asks for the bill"
    ],
    "model": [
     "Il-kont, jekk jogħġbok.",
     "The bill, please."
    ],
    "evidence": [
     "Il-kont, jekk jogħġbok.",
     "The bill, please."
    ]
   },
   {
    "prompt": "You must leave a meeting early. Excuse yourself politely.",
    "criteria": [
     "Opens with skużani",
     "Says you have to go"
    ],
    "model": [
     "Skużani, se jkolli mmur.",
     "Excuse me, I will have to go."
    ],
    "evidence": [
     "Skużani, se jkolli mmur.",
     "Excuse me, I will have to go."
    ]
   },
   {
    "prompt": "Ask a friend plainly to help you, then ask the waiter politely for the bill.",
    "criteria": [
     "Uses tista for the friend",
     "Uses jekk jogħġbok for the waiter",
     "Switches register between the two sentences"
    ],
    "model": [
     "Tista tgħinni? Il-kont, jekk jogħġbok.",
     "Can you help me? The bill, please."
    ],
    "evidence": [
     "Il-kont, jekk jogħġbok.",
     "The bill, please."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Register in practice: bare commands, written advice and tista almenu",
  "goal": "Tell apart bare spoken commands, written advice with jekk tixtieq, and Tista almenu tgħid grazzi, which names the minimum (at least).",
  "can": [
   "I can give a spoken command: Ejja miegħi. and Mur l’hemm.",
   "I can write advice: Jekk tixtieq iktar kontroll fuq il-fokus.",
   "I can say what someone could at least do: Tista almenu tgħid grazzi."
  ],
  "words": [
   [
    "miegħi",
    "with me",
    "phrase"
   ],
   [
    "hawn",
    "here",
    "adv"
   ],
   [
    "l’hemm",
    "there",
    "adv"
   ],
   [
    "tixtieq",
    "you want",
    "v"
   ],
   [
    "kontroll",
    "control",
    "n"
   ],
   [
    "il-fokus",
    "the focus",
    "n"
   ],
   [
    "lenti",
    "lens",
    "n"
   ],
   [
    "ambjent",
    "environment",
    "n"
   ],
   [
    "mudlam",
    "dark",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Spoken commands, written advice and the minimum with almenu",
   "summary": "Ejja miegħi. is a bare spoken command; Jekk tixtieq iktar kontroll fuq il-fokus is written advice.",
   "body": [
    "Spoken commands are bare: **Ejja miegħi.** (Come with me.), **Ejja hawn.** (Come here.) and **Mur l’hemm.** (Go there.)",
    "Written advice to a reader is conditional: **Jekk tixtieq iktar kontroll fuq il-fokus** (If you want more control over the focus), **Jekk tixtieq lenti li tiftaħ iktar** and **Jekk ma tixtiqx tuża flash fl-ambjent iktar mudlam.** The reader is invited, not commanded.",
    "A sentence can name the minimum: **Tista almenu tgħid grazzi.** (You could at least say thanks.) It uses the same tista as Tista tgħinni?, with almenu (at least) added.",
    "To rewrite for another reader, keep the content and change the frame: the command Ejja hawn becomes an invitation with Jekk tixtieq … when it addresses a reader."
   ],
   "ex": [
    [
     "Ejja miegħi.",
     "Come with me."
    ],
    [
     "Ejja hawn.",
     "Come here."
    ],
    [
     "Mur l’hemm.",
     "Go there."
    ],
    [
     "Jekk tixtieq iktar kontroll fuq il-fokus.",
     "If you want more control over the focus."
    ],
    [
     "Jekk tixtieq lenti li tiftaħ iktar.",
     "If you want a lens that opens wider."
    ],
    [
     "Tista almenu tgħid grazzi.",
     "You could at least say thanks."
    ]
   ],
   "drills": [
    [
     "Tell a friend: Come with me.",
     [
      "Ejja miegħi."
     ]
    ],
    [
     "Tell a friend: Come here.",
     [
      "Ejja hawn."
     ]
    ],
    [
     "Tell a friend: Go there.",
     [
      "Mur l’hemm."
     ]
    ],
    [
     "Write advice: If you want more control over the focus.",
     [
      "Jekk tixtieq iktar kontroll fuq il-fokus."
     ]
    ],
    [
     "Write advice: If you want a lens that opens wider.",
     [
      "Jekk tixtieq lenti li tiftaħ iktar."
     ]
    ],
    [
     "Say: You could at least say thanks.",
     [
      "Tista almenu tgħid grazzi."
     ]
    ]
   ],
   "mistake": [
    "Ejja hawn. (as advice to a reader in a manual)",
    "Jekk tixtieq iktar kontroll fuq il-fokus.",
    "A manual invites the reader with jekk tixtieq; the bare command is spoken."
   ]
  },
  "dialogue": {
   "title": "Spoken and written",
   "lines": [
    [
     "A",
     "Ejja miegħi.",
     "Come with me."
    ],
    [
     "B",
     "Ejja hawn.",
     "Come here."
    ],
    [
     "A",
     "Mur l’hemm.",
     "Go there."
    ],
    [
     "B",
     "Tista almenu tgħid grazzi.",
     "You could at least say thanks."
    ],
    [
     "A",
     "Grazzi għall-għajnuna tiegħek.",
     "Thanks for your help."
    ],
    [
     "B",
     "Jekk tixtieq iktar kontroll fuq il-fokus.",
     "If you want more control over the focus."
    ]
   ],
   "qs": [
    {
     "q": "Which line says what someone could at least do?",
     "a": [
      "Tista almenu tgħid grazzi"
     ]
    },
    {
     "q": "Which line is written advice?",
     "a": [
      "Jekk tixtieq iktar kontroll fuq il-fokus",
      "the last line"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "Call a friend to come with you. Use the bare spoken command.",
    "criteria": [
     "Uses ejja",
     "Does not use jekk"
    ],
    "model": [
     "Ejja miegħi.",
     "Come with me."
    ],
    "evidence": [
     "Ejja miegħi.",
     "Come with me."
    ]
   },
   {
    "prompt": "You write a camera manual and invite the reader to get more control over the focus.",
    "criteria": [
     "Uses jekk tixtieq",
     "Mentions focus"
    ],
    "model": [
     "Jekk tixtieq iktar kontroll fuq il-fokus.",
     "If you want more control over the focus."
    ],
    "evidence": [
     "Jekk tixtieq iktar kontroll fuq il-fokus.",
     "If you want more control over the focus."
    ]
   },
   {
    "prompt": "Tell a friend to come here, then say that he could at least say thanks.",
    "criteria": [
     "Uses ejja for the command",
     "Uses almenu for the at-least sentence",
     "Switches register between the two sentences"
    ],
    "model": [
     "Ejja hawn. Tista almenu tgħid grazzi.",
     "Come here. You could at least say thanks."
    ],
    "evidence": [
     "Tista almenu tgħid grazzi.",
     "You could at least say thanks."
    ]
   }
  ]
 }
]);
