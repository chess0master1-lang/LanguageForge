import { advBlock } from './_adv.js';

// Slovenian B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SL_3 = advBlock('sl', 39, [
 {
  "level": "C1",
  "title": "Polite and informal register under pressure: guests, a stranger and a friend",
  "goal": "Choose between the polite vi forms (-ite, vam, vaš) for strangers and guests and the informal ti forms (-i, pomagaš) for friends, and switch between them within one task.",
  "can": [
   "Invite with Prosim, vstopite. to a guest and Vstopi, prosim. to a friend",
   "Ask politely with Oprostite, kje je stranišče? and Ali lahko ponovite, prosim?",
   "Switch between Vstanite in se predstavite prosim. and Vstani in se predstavi prosim. inside one task"
  ],
  "words": [
   [
    "vstanite",
    "stand up (polite)",
    "v"
   ],
   [
    "vstani",
    "stand up (informal)",
    "v"
   ],
   [
    "predstavite",
    "introduce (polite)",
    "v"
   ],
   [
    "predstavi",
    "introduce (informal)",
    "v"
   ],
   [
    "pripravljen",
    "ready",
    "adj"
   ],
   [
    "vam",
    "to you (polite)",
    "pron"
   ],
   [
    "pomagati",
    "to help",
    "v"
   ],
   [
    "podajte",
    "pass (polite)",
    "v"
   ],
   [
    "stranišče",
    "toilet",
    "n"
   ],
   [
    "gospod",
    "Mr; gentleman",
    "n"
   ],
   [
    "všeč",
    "pleasing",
    "adj"
   ],
   [
    "vaš",
    "your (polite)",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Polite -ite and vam against informal -i",
   "summary": "A guest gets Prosim, vstopite. and Vstanite in se predstavite prosim.; a friend gets Vstopi, prosim. and Vstani in se predstavi prosim.",
   "body": [
    "The course teaches the pair in invitations: **Prosim, vstopite.** (polite) and **Vstopi, prosim.** (informal) both mean 'Please step inside'. The polite imperative ends in **-ite**, the informal one in **-i**, and **prosim** (please) can stand first or last.",
    "The same pair works in longer commands: **Vstanite in se predstavite prosim.** and **Vstani in se predstavi prosim.** both mean 'Stand up and introduce yourself, please'. In questions the course has **Mi lahko pomagaš?** (Could you help me?, informal) against **Ali lahko ponovite, prosim?** (Would you repeat that, please?, polite). **Prosim, pohiti!** (Please hurry up!) is the bare informal command to one person, and **Prosim, podajte mi sol.** (Pass me the salt, please) is its polite counterpart.",
    "Polite address uses **vi**-forms in every position: **Pripravljen sem vam pomagati.** (I am ready to help you), **Ali vam je všeč nogomet?** (Do you like soccer?), **Potrebujem vašo pomoč.** (I need your help) and **Kaj je Vaš hobi?** (What is your hobby?). A stranger is approached with **Oprostite, kje je stranišče?** (Excuse me, where's the toilet?), and a title can be added: **Dober dan, ste gospod Ogawa?** (Hello, are you Mr Ogawa?).",
    "A harder task changes the listener within one turn: ask the guest with **vstopite** and **vam**, then turn to a friend with **vstopi** and **pomagaš**. Do not mix endings within one sentence."
   ],
   "ex": [
    [
     "Prosim, vstopite.",
     "Please step inside. (polite vstopite)"
    ],
    [
     "Vstopi, prosim.",
     "Please step inside. (informal vstopi)"
    ],
    [
     "Vstanite in se predstavite prosim.",
     "Stand up and introduce yourself, please. (polite, -ite)"
    ],
    [
     "Vstani in se predstavi prosim.",
     "Stand up and introduce yourself, please. (informal)"
    ],
    [
     "Mi lahko pomagaš?",
     "Could you help me? (informal pomagaš)"
    ],
    [
     "Ali lahko ponovite, prosim?",
     "Would you repeat that, please? (polite ponovite)"
    ]
   ],
   "drills": [
    [
     "Say to a guest: Please step inside.",
     [
      "Prosim, vstopite."
     ]
    ],
    [
     "Say to a friend: Please step inside.",
     [
      "Vstopi, prosim."
     ]
    ],
    [
     "Say politely: Stand up and introduce yourself, please.",
     [
      "Vstanite in se predstavite prosim."
     ]
    ],
    [
     "Say to a friend: Stand up and introduce yourself, please.",
     [
      "Vstani in se predstavi prosim."
     ]
    ],
    [
     "Say to a stranger: Excuse me, where's the toilet?",
     [
      "Oprostite, kje je stranišče?"
     ]
    ],
    [
     "Say politely: Pass me the salt, please.",
     [
      "Prosim, podajte mi sol."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A guest and a friend",
   "lines": [
    [
     "A",
     "Dober dan, ste gospod Ogawa?",
     "Hello, are you Mr Ogawa?"
    ],
    [
     "B",
     "Prosim, vstopite.",
     "Please step inside. (polite vstopite)"
    ],
    [
     "A",
     "Ali vam je všeč nogomet?",
     "Do you like soccer?"
    ],
    [
     "B",
     "Vstopi, prosim.",
     "Please step inside. (informal vstopi)"
    ],
    [
     "A",
     "Mi lahko pomagaš?",
     "Could you help me? (informal pomagaš)"
    ],
    [
     "B",
     "Prosim, pohiti!",
     "Please hurry up! (informal, to one person)"
    ]
   ],
   "qs": [
    {
     "q": "Which line addresses a guest with a title?",
     "a": [
      "Dober dan, ste gospod Ogawa",
      "Hello, are you Mr Ogawa"
     ]
    },
    {
     "q": "Which line is the bare informal command to hurry?",
     "a": [
      "Prosim, pohiti",
      "Please hurry up"
     ]
    }
   ]
  },
  "text": {
   "title": "Vi and ti",
   "kind": "Article",
   "paras": [
    [
     "Prosim, vstopite. Vstopi, prosim.",
     "Please step inside. (polite vstopite) Please step inside. (informal vstopi)"
    ],
    [
     "Vstanite in se predstavite prosim. Vstani in se predstavi prosim.",
     "Stand up and introduce yourself, please. (polite, -ite) Stand up and introduce yourself, please. (informal)"
    ],
    [
     "Pripravljen sem vam pomagati. Potrebujem vašo pomoč.",
     "I am ready to help you. (polite vam) I need your help."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph contrasts polite and informal 'step inside'?",
     "a": [
      "the first"
     ]
    },
    {
     "q": "Which paragraph says what the polite speaker offers and needs?",
     "a": [
      "the third"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short scene (120–150 words) with two parts. First greet a guest politely with a title, invite him inside and say you are ready to help him. Then speak to a friend and invite him in informally and ask him to stand up and introduce himself. Keep the two registers apart.",
   "sub": "A good answer uses vstopite, vam and gospod for the guest, and vstopi, vstani and predstavi for the friend.",
   "use": [
    "gospod",
    "vstani"
   ],
   "model": [
    "Pri vratih, z gostom: Dober dan, ste gospod Ogawa? Veseli me, da ste prišli. Prosim, vstopite. Upam, da ste imeli prijetno pot. Vem, da ste v našem mestu prvič. Pripravljen sem vam pomagati, kadar koli boste kaj potrebovali. Predavanje se začne čez dvajset minut. Boste medtem kavo ali čaj? Če želite, lahko počakate v tej sobi. Izvolite, ta stol je za vas. Pet minut pozneje, s prijateljem: O, Jan, končno! Kje si bil tako dolgo? Vstopi, prosim, in zapri vrata, saj je zunaj mrzlo. Sedi sem, poleg mene. Vidiš tistega moškega? To je naš gost in tukaj še nikogar ne pozna. Ne bodi sramežljiv! Vstani in se predstavi, prosim. Povej mu, da se učiš japonščine, to ga bo gotovo zanimalo. Če ti bo zmanjkalo besed, me samo poglej in ti pridem pomagat. Po predavanju pa greva midva na pivo, prav?",
    "The model keeps the guest polite with vstopite, vam and gospod, and the friend informal with vstopi, vstani and se predstavi. Greva midva is the dual for the two friends."
   ]
  },
  "situations": [
   {
    "prompt": "A guest arrives at your door. Invite him in politely.",
    "criteria": [
     "Uses vstopite",
     "Does not use informal vstopi"
    ],
    "model": [
     "Prosim, vstopite.",
     "Please step inside. (polite vstopite)"
    ],
    "evidence": [
     "Prosim, vstopite.",
     "Please step inside. (polite vstopite)"
    ]
   },
   {
    "prompt": "A friend arrives at your door. Invite him in informally.",
    "criteria": [
     "Uses vstopi",
     "Does not use vstopite"
    ],
    "model": [
     "Vstopi, prosim.",
     "Please step inside. (informal vstopi)"
    ],
    "evidence": [
     "Vstopi, prosim.",
     "Please step inside. (informal vstopi)"
    ]
   },
   {
    "prompt": "You are in a meeting and ask a visitor politely to repeat what she said.",
    "criteria": [
     "Uses ponovite",
     "Includes prosim"
    ],
    "model": [
     "Ali lahko ponovite, prosim?",
     "Would you repeat that, please? (polite ponovite)"
    ],
    "evidence": [
     "Ali lahko ponovite, prosim?",
     "Would you repeat that, please? (polite ponovite)"
    ]
   },
   {
    "prompt": "You ask a guest politely to stand up and introduce herself, then ask a friend, informally, to do the same in the same scene.",
    "criteria": [
     "Uses vstanite and predstavite for the guest",
     "Uses vstani and predstavi for the friend",
     "Switches register inside one task"
    ],
    "model": [
     "Vstanite in se predstavite prosim. Vstani in se predstavi prosim.",
     "Stand up and introduce yourself, please. (polite, -ite) Stand up and introduce yourself, please. (informal)"
    ],
    "evidence": [
     "Vstanite in se predstavite prosim. Vstani in se predstavi prosim.",
     "Stand up and introduce yourself, please. (polite, -ite) Stand up and introduce yourself, please. (informal)"
    ]
   }
  ]
 }
]);
