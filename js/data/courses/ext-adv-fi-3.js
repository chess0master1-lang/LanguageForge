import { advBlock } from './_adv.js';

// Finnish B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_FI_3 = advBlock('fi', 39, [
 {
  "level": "C1",
  "title": "Polite and informal address: sinä forms and te forms in longer requests",
  "goal": "Keep sinä (-t, -ko) or te (-tte, -kaa) consistent through questions, permissions and commands in longer requests.",
  "can": [
   "Ask Voitko auttaa minua? to a friend and Voitteko auttaa minua? politely",
   "Choose Anna / Antakaa, Tule / Tulkaa, Odota / Odottakaa",
   "Switch register inside one task"
  ],
  "words": [
   [
    "kirje",
    "letter",
    "n"
   ],
   [
    "takaisin",
    "back",
    "adv"
   ],
   [
    "tulossa",
    "coming",
    "adj"
   ],
   [
    "saman tien",
    "immediately",
    "phrase"
   ],
   [
    "heti",
    "right away",
    "adv"
   ],
   [
    "tässä",
    "here",
    "adv"
   ],
   [
    "ulos",
    "out",
    "adv"
   ],
   [
    "ranskaa",
    "French (language, partitive)",
    "n"
   ],
   [
    "minne",
    "where to",
    "adv"
   ],
   [
    "sinne",
    "there",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Sinä and te through questions, permission and commands",
   "summary": "A friend hears Voitko auttaa minua?; someone you address as te hears Voitteko auttaa minua? (Can you help me?).",
   "body": [
    "The course already teaches that sinä is familiar and te polite. At this level the whole sentence must carry the register. Compare **Voit mennä mihin vain sinä haluat** with **Voitte mennä mihin vain te haluatte**: the verb endings (-t / -tte) and the pronoun (sinä / te) change together.",
    "Questions add -ko: **Voitko auttaa minua?** for a friend, **Voitteko auttaa minua?** for te; **Oletko sinä jo syönyt?** against **Oletteko tulossa?**. Titles take te: **Olette aivan oikeassa, herra pääministeri!**.",
    "Commands change their ending. To a friend: **Anna se takaisin**, **Tule heti kotiin**, **Mene ulos!** To te: **Antakaa se kirje minulle**, **Tulkaa saman tien**, **Odottakaa tässä**, **Menkää sinne**.",
    "Thanks and questions follow the pronoun: **Kiitos sinulle tästä** to a friend. In a task with two people, keep each person's forms apart."
   ],
   "ex": [
    [
     "Voit mennä mihin vain sinä haluat.",
     "You can go wherever you want to go."
    ],
    [
     "Voitte mennä mihin vain te haluatte.",
     "You can go wherever you want to go."
    ],
    [
     "Voitko auttaa minua?",
     "Can you help me?"
    ],
    [
     "Voitteko auttaa minua?",
     "Can you help me?"
    ],
    [
     "Anna se takaisin.",
     "Give it back."
    ],
    [
     "Antakaa se kirje minulle.",
     "Hand me the letter."
    ]
   ],
   "drills": [
    [
     "Say in Finnish (to a friend): Can you help me?",
     [
      "Voitko auttaa minua?"
     ]
    ],
    [
     "Say in Finnish (politely): Can you help me?",
     [
      "Voitteko auttaa minua?"
     ]
    ],
    [
     "Say in Finnish (to a friend): Give it back.",
     [
      "Anna se takaisin."
     ]
    ],
    [
     "Say in Finnish (politely): Hand me the letter.",
     [
      "Antakaa se kirje minulle."
     ]
    ],
    [
     "Say in Finnish (to a friend): Come home right away.",
     [
      "Tule heti kotiin."
     ]
    ],
    [
     "Say in Finnish (politely): Come immediately.",
     [
      "Tulkaa saman tien."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A friend and a guest",
   "lines": [
    [
     "A",
     "Voitko auttaa minua?",
     "Can you help me?"
    ],
    [
     "B",
     "Anna se takaisin.",
     "Give it back."
    ],
    [
     "A",
     "Odottakaa tässä.",
     "Wait here."
    ],
    [
     "B",
     "Oletteko tulossa?",
     "Are you coming?"
    ],
    [
     "A",
     "Tulkaa saman tien.",
     "Come immediately."
    ],
    [
     "B",
     "Olette aivan oikeassa, herra pääministeri!",
     "You are absolutely right, Mr Prime Minister!"
    ]
   ],
   "qs": [
    {
     "q": "Which ending does A use in the first line?",
     "a": [
      "-ko (informal)",
      "Voitko"
     ]
    },
    {
     "q": "Which form does A use for Wait here?",
     "a": [
      "The te form",
      "Odottakaa"
     ]
    }
   ]
  },
  "text": {
   "title": "Sinä and te",
   "kind": "Letter",
   "paras": [
    [
     "Voit mennä mihin vain sinä haluat. Tule heti kotiin.",
     "You can go wherever you want to go. Come home right away."
    ],
    [
     "Voitte mennä mihin vain te haluatte. Tulkaa saman tien.",
     "You can go wherever you want to go. Come immediately."
    ],
    [
     "Kiitos sinulle tästä. Olette aivan oikeassa, herra pääministeri!",
     "Thank you for this. You are absolutely right, Mr Prime Minister!"
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph uses te forms for permission?",
     "a": [
      "The second",
      "Voitte"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to six sentences: ask a friend for help and tell them to give something back (sinä forms), then ask a guest you address politely for help and tell them to wait (te forms).",
   "sub": "Friend part uses sinä forms; guest part uses te forms; no mixing.",
   "use": [
    "takaisin",
    "tässä",
    "kirje"
   ],
   "model": [
    "Voitko auttaa minua? Anna se takaisin. Voitteko auttaa minua? Antakaa se kirje minulle. Odottakaa tässä.",
    "Can you help me? Give it back. Can you help me? Hand me the letter. Wait here. (The model gives the friend sinä forms and the guest te forms)"
   ]
  },
  "situations": [
   {
    "prompt": "You ask a guest, whom you address as te, whether they can help you.",
    "criteria": [
     "Uses Voitteko, not Voitko",
     "Does not use sinä forms"
    ],
    "model": [
     "Voitteko auttaa minua?",
     "Can you help me?"
    ],
    "evidence": [
     "Voitteko auttaa minua?",
     "Can you help me?"
    ]
   },
   {
    "prompt": "You ask your close friend whether they can help you.",
    "criteria": [
     "Uses Voitko, not Voitteko",
     "Does not use te forms"
    ],
    "model": [
     "Voitko auttaa minua?",
     "Can you help me?"
    ],
    "evidence": [
     "Voitko auttaa minua?",
     "Can you help me?"
    ]
   },
   {
    "prompt": "You tell a group of guests whom you address as te to wait here.",
    "criteria": [
     "Uses Odottakaa",
     "Does not use Odota"
    ],
    "model": [
     "Odottakaa tässä.",
     "Wait here."
    ],
    "evidence": [
     "Odottakaa tässä.",
     "Wait here."
    ]
   },
   {
    "prompt": "You tell your friend to come home right away.",
    "criteria": [
     "Uses Tule, not Tulkaa",
     "Does not use te forms"
    ],
    "model": [
     "Tule heti kotiin.",
     "Come home right away."
    ],
    "evidence": [
     "Tule heti kotiin.",
     "Come home right away."
    ]
   },
   {
    "prompt": "In one task: tell your friend to give it back, then ask a guest you address as te to hand you the letter.",
    "criteria": [
     "Friend part uses Anna",
     "Guest part uses Antakaa",
     "Does not mix the two registers"
    ],
    "model": [
     "Anna se takaisin. Antakaa se kirje minulle.",
     "Give it back. Hand me the letter."
    ],
    "evidence": [
     "Antakaa se kirje minulle.",
     "Hand me the letter."
    ]
   }
  ]
 }
]);
