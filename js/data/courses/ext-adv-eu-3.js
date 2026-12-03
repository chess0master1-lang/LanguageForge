import { advBlock } from './_adv.js';

// Basque B1–C2 depth block: 2 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_EU_3 = advBlock('eu', 36, [
 {
  "level": "B2",
  "title": "Register in practice: offers and requests with zu, calming words with hi",
  "goal": "Offer and request politely with zu forms and recognise the same speech act in the friend form hi.",
  "can": [
   "I can offer politely: Kafea nahiko zenuke?",
   "I can ask politely: Esan ahal didazu nola heldu udaletxera?",
   "I can tell someone to calm down: Lasai zaitez. (zu) and Hago lasai. (hi)."
  ],
  "words": [
   [
    "nahiko zenuke",
    "would you like (polite)",
    "phrase"
   ],
   [
    "afaltzera",
    "to have dinner",
    "v"
   ],
   [
    "udaletxera",
    "to the town hall",
    "n"
   ],
   [
    "heldu",
    "to arrive, to get to",
    "v"
   ],
   [
    "haserretu",
    "to get angry",
    "v"
   ],
   [
    "hago",
    "you stay (informal)",
    "v"
   ],
   [
    "zaitez",
    "you be (polite command)",
    "v"
   ],
   [
    "gauean",
    "at night",
    "n"
   ],
   [
    "hainbeste",
    "so much",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Polite offers and requests, and the friend form hago",
   "summary": "Kafea nahiko zenuke? offers politely; Ez dago zertan hainbeste haserretu, hago lasai uses the informal hi form.",
   "body": [
    "A polite offer uses **nahiko zenuke** (would you like): **Kafea nahiko zenuke?** and **Gurekin afaltzera etorri nahiko zenuke gaur gauean?** The verb form zenuke belongs to the zu address.",
    "A polite request uses **ahal didazu** (can you … for me): **Esan ahal didazu nola heldu udaletxera?** and, with mesedez, **Esan ahal didazu nola egin hori mesedez?**",
    "To calm someone, the zu form is **Lasai zaitez.** and the informal hi form is **hago lasai**: **Ez dago zertan hainbeste haserretu, hago lasai.** The informal form appears in the same style as Hire lekuan nagok.",
    "Switching inside one task means choosing for each listener: a stranger gets zenuke and ahal didazu, a friend gets the hi form."
   ],
   "ex": [
    [
     "Kafea nahiko zenuke?",
     "Would you like coffee?"
    ],
    [
     "Gurekin afaltzera etorri nahiko zenuke gaur gauean?",
     "Would you like to come to dinner with us tonight?"
    ],
    [
     "Esan ahal didazu nola heldu udaletxera?",
     "Can you tell me how to get to the town hall?"
    ],
    [
     "Lasai zaitez.",
     "Calm down. (to a person addressed with zu)"
    ],
    [
     "Ez dago zertan hainbeste haserretu, hago lasai.",
     "There is no need to get so angry, calm down. (to a friend)"
    ]
   ],
   "drills": [
    [
     "Offer a guest coffee politely.",
     [
      "Kafea nahiko zenuke?"
     ]
    ],
    [
     "Invite someone politely to come to dinner with us tonight.",
     [
      "Gurekin afaltzera etorri nahiko zenuke gaur gauean?"
     ]
    ],
    [
     "Ask politely how to get to the town hall.",
     [
      "Esan ahal didazu nola heldu udaletxera?"
     ]
    ],
    [
     "Tell a person you address with zu: Calm down.",
     [
      "Lasai zaitez."
     ]
    ],
    [
     "Tell a friend there is no need to get so angry, using the hi form.",
     [
      "Ez dago zertan hainbeste haserretu, hago lasai."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A guest and a friend",
   "lines": [
    [
     "A",
     "Kafea nahiko zenuke?",
     "Would you like coffee?"
    ],
    [
     "B",
     "Esan ahal didazu nola heldu udaletxera?",
     "Can you tell me how to get to the town hall?"
    ],
    [
     "A",
     "Gurekin afaltzera etorri nahiko zenuke gaur gauean?",
     "Would you like to come to dinner with us tonight?"
    ],
    [
     "B",
     "Lasai zaitez.",
     "Calm down."
    ],
    [
     "A",
     "Ez dago zertan hainbeste haserretu, hago lasai.",
     "There is no need to get so angry, calm down."
    ]
   ],
   "qs": [
    {
     "q": "Which line is addressed to a friend with hi?",
     "a": [
      "Ez dago zertan hainbeste haserretu, hago lasai",
      "the last line"
     ]
    },
    {
     "q": "What does the first speaker offer?",
     "a": [
      "coffee"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "A guest arrives at your home. Offer coffee politely.",
    "criteria": [
     "Uses nahiko zenuke",
     "Offers coffee"
    ],
    "model": [
     "Kafea nahiko zenuke?",
     "Would you like coffee?"
    ],
    "evidence": [
     "Kafea nahiko zenuke?",
     "Would you like coffee?"
    ]
   },
   {
    "prompt": "Your friend is furious about a small thing. Tell him in the informal hi form that there is no need to get so angry.",
    "criteria": [
     "Uses hago lasai",
     "Says there is no need to be so angry"
    ],
    "model": [
     "Ez dago zertan hainbeste haserretu, hago lasai.",
     "There is no need to get so angry, calm down."
    ],
    "evidence": [
     "Ez dago zertan hainbeste haserretu, hago lasai.",
     "There is no need to get so angry, calm down."
    ]
   },
   {
    "prompt": "Ask a stranger politely how to get to the town hall, then tell your friend in the hi form to calm down.",
    "criteria": [
     "Uses ahal didazu for the stranger",
     "Uses hago lasai for the friend",
     "Switches register between the two sentences"
    ],
    "model": [
     "Esan ahal didazu nola heldu udaletxera? Hago lasai.",
     "Can you tell me how to get to the town hall? Calm down."
    ],
    "evidence": [
     "Esan ahal didazu nola heldu udaletxera?",
     "Can you tell me how to get to the town hall?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Register in practice: suggestion and apology with zu, and the friend's blunt hi",
  "goal": "Phrase suggestions and an apology with zu forms and recognise how a friend speaks in the hi form.",
  "can": [
   "I can suggest: Hiztegia erabil dezakezu. and Tomengana korriketan joan beharko zenuke.",
   "I can apologise formally: Barka nazazu, baina ezin dut zure maitasuna onartu.",
   "I can recognise the friend's informal Aizak, hire baseball pilotak nire leihoa apurtu dik."
  ],
  "words": [
   [
    "hiztegia",
    "the dictionary",
    "n"
   ],
   [
    "erabil",
    "to use",
    "v"
   ],
   [
    "dezakezu",
    "you can",
    "v"
   ],
   [
    "beharko zenuke",
    "you should",
    "phrase"
   ],
   [
    "aukeratu",
    "to choose",
    "v"
   ],
   [
    "tentuz",
    "carefully",
    "adv"
   ],
   [
    "barka",
    "forgive (command)",
    "v"
   ],
   [
    "onartu",
    "to accept",
    "v"
   ],
   [
    "apurtu",
    "to break",
    "v"
   ],
   [
    "aizak",
    "hey (to a friend)",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Suggestion and apology with zu against the friend's hi",
   "summary": "Hiztegia erabil dezakezu suggests with zu; Aizak, hire baseball pilotak nire leihoa apurtu dik complains in the hi form.",
   "body": [
    "With zu, a suggestion or permission uses **dezakezu**: **Hiztegia erabil dezakezu.** (You can use the dictionary.) and **Nahiago duzuna aukera dezakezu.**",
    "A softer duty uses **beharko zenuke** (you should): **Tomengana korriketan joan beharko zenuke.** A firmer written duty uses **behar duzu**: **Ohiko bidaiari izateko hegazkin konpainia tentuz aukeratu behar duzu aliantza batean.**",
    "An apology can be formal: **Barka nazazu, baina ezin dut zure maitasuna onartu.** (Forgive me, but I cannot accept your love.)",
    "A friend complaining uses the hi form: **Aizak, hire baseball pilotak nire leihoa apurtu dik.** (Hey, your baseball broke my window.) The words aizak, hire and dik are the informal forms."
   ],
   "ex": [
    [
     "Hiztegia erabil dezakezu.",
     "You can use the dictionary."
    ],
    [
     "Nahiago duzuna aukera dezakezu.",
     "You can choose what you prefer."
    ],
    [
     "Tomengana korriketan joan beharko zenuke.",
     "You should go to Tom running."
    ],
    [
     "Ohiko bidaiari izateko hegazkin konpainia tentuz aukeratu behar duzu aliantza batean.",
     "To be a frequent traveller you must choose an airline carefully in an alliance."
    ],
    [
     "Barka nazazu, baina ezin dut zure maitasuna onartu.",
     "Forgive me, but I cannot accept your love."
    ],
    [
     "Aizak hire baseball pilotak nire leihoa apurtu dik.",
     "Hey, your baseball broke my window. (to a friend)"
    ]
   ],
   "drills": [
    [
     "Tell someone politely that they can use the dictionary.",
     [
      "Hiztegia erabil dezakezu."
     ]
    ],
    [
     "Tell someone politely that they can choose what they prefer.",
     [
      "Nahiago duzuna aukera dezakezu."
     ]
    ],
    [
     "Tell someone that they should go to Tom running.",
     [
      "Tomengana korriketan joan beharko zenuke."
     ]
    ],
    [
     "Apologise formally: forgive me, but I cannot accept your love.",
     [
      "Barka nazazu, baina ezin dut zure maitasuna onartu."
     ]
    ],
    [
     "Complain to a friend in the hi form that your baseball broke my window.",
     [
      "Aizak hire baseball pilotak nire leihoa apurtu dik."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Suggestions and a complaint",
   "lines": [
    [
     "A",
     "Hiztegia erabil dezakezu.",
     "You can use the dictionary."
    ],
    [
     "B",
     "Nahiago duzuna aukera dezakezu.",
     "You can choose what you prefer."
    ],
    [
     "A",
     "Tomengana korriketan joan beharko zenuke.",
     "You should go to Tom running."
    ],
    [
     "B",
     "Barka nazazu, baina ezin dut zure maitasuna onartu.",
     "Forgive me, but I cannot accept your love."
    ],
    [
     "A",
     "Aizak hire baseball pilotak nire leihoa apurtu dik.",
     "Hey, your baseball broke my window."
    ]
   ],
   "qs": [
    {
     "q": "Which line is a formal apology?",
     "a": [
      "Barka nazazu, baina ezin dut zure maitasuna onartu"
     ]
    },
    {
     "q": "Which line is spoken to a friend?",
     "a": [
      "Aizak hire baseball pilotak nire leihoa apurtu dik",
      "the last line"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "Tell a visitor politely that she can use the dictionary.",
    "criteria": [
     "Uses dezakezu",
     "Mentions the dictionary"
    ],
    "model": [
     "Hiztegia erabil dezakezu.",
     "You can use the dictionary."
    ],
    "evidence": [
     "Hiztegia erabil dezakezu.",
     "You can use the dictionary."
    ]
   },
   {
    "prompt": "Decline someone's love formally and apologise.",
    "criteria": [
     "Uses barka nazazu",
     "Says you cannot accept it"
    ],
    "model": [
     "Barka nazazu, baina ezin dut zure maitasuna onartu.",
     "Forgive me, but I cannot accept your love."
    ],
    "evidence": [
     "Barka nazazu, baina ezin dut zure maitasuna onartu.",
     "Forgive me, but I cannot accept your love."
    ]
   },
   {
    "prompt": "Tell a visitor politely that she can use the dictionary, then complain to your friend in the hi form about your window.",
    "criteria": [
     "Uses dezakezu for the visitor",
     "Uses hire and apurtu dik for the friend",
     "Switches register between the two sentences"
    ],
    "model": [
     "Hiztegia erabil dezakezu. Aizak hire baseball pilotak nire leihoa apurtu dik.",
     "You can use the dictionary. Hey, your baseball broke my window."
    ],
    "evidence": [
     "Hiztegia erabil dezakezu.",
     "You can use the dictionary."
    ]
   }
  ]
 }
]);
