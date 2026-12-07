import { advBlock } from './_adv.js';

// Norwegian (Bokmål) B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_NB_3 = advBlock('nb', 43, [
 {
  "level": "B2",
  "title": "Register in practice: direct instruction or softened advice",
  "goal": "Choose between a direct instruction with må and a softened suggestion with kanskje, bør or kunne, depending on who you address.",
  "can": [
   "Give a direct instruction with må du or du er nødt til å",
   "Soften a suggestion to a friend with kanskje du skal",
   "Advise with the milder du bør"
  ],
  "words": [
   [
    "oppgradere",
    "to upgrade",
    "v"
   ],
   [
    "fastvaren",
    "the firmware",
    "n"
   ],
   [
    "nedlastingssiden",
    "the download page",
    "n"
   ],
   [
    "nødt",
    "obliged",
    "adj"
   ],
   [
    "kanskje",
    "maybe",
    "adv"
   ],
   [
    "sparken",
    "the sack (dismissal)",
    "n"
   ],
   [
    "bør",
    "should",
    "v"
   ],
   [
    "nøye",
    "careful",
    "adj"
   ],
   [
    "flyselskap",
    "airline",
    "n"
   ],
   [
    "allianse",
    "alliance",
    "n"
   ],
   [
    "versjon",
    "version",
    "n"
   ]
  ],
  "grammar": {
   "title": "Softening advice: kanskje, bør and kunne",
   "summary": "A manual says må du gå til nedlastingssiden, a friend hears Kanskje du bare skal gi Tom sparken.",
   "body": [
    "An instruction to a customer or reader is direct: **For å oppgradere fastvaren, må du gå til nedlastingssiden og laste ned siste versjon** (To upgrade the firmware, you must go to the download page and download the latest version). The verb **må** states the step without cushioning.",
    "A strong obligation can be marked with **er nødt til å**: **Du er nødt til å legge merke til fornærmedes stilling** (You need to notice the victim's position).",
    "A suggestion to a friend is softened with **kanskje**: **Kanskje du bare skal gi Tom sparken** (Maybe you should just fire Tom). A tentative offer uses **kunne**: **Kanskje jeg kunne hjulpet Tom med å gjøre det** (Maybe I could help Tom do that).",
    "Between the two sits **bør**: **Du bør være nøye når du velger dine Frequent Flyer- flyselskap i en allianse** (You should choose your Frequent Flyer airline in an alliance carefully). Choose by audience: the manual is direct, the friend is softened."
   ],
   "ex": [
    [
     "For å oppgradere fastvaren, må du gå til nedlastingssiden og laste ned siste versjon.",
     "To upgrade the firmware, you must go to the download page and download the latest version."
    ],
    [
     "Du er nødt til å legge merke til fornærmedes stilling etter hvert som du nærmer deg ham eller henne og eventuelle automatiske røde flagg.",
     "You need to notice the victim's position as you approach him or her and any automatic red flags."
    ],
    [
     "Kanskje du bare skal gi Tom sparken.",
     "Maybe you should just fire Tom."
    ],
    [
     "Kanskje jeg kunne hjulpet Tom med å gjøre det.",
     "Maybe I could help Tom do that."
    ],
    [
     "Du bør være nøye når du velger dine Frequent Flyer- flyselskap i en allianse.",
     "You should choose your Frequent Flyer airline in an alliance carefully."
    ]
   ],
   "drills": [
    [
     "Say in a manual: To upgrade the firmware, you must go to the download page.",
     [
      "For å oppgradere fastvaren, må du gå til nedlastingssiden og laste ned siste versjon."
     ]
    ],
    [
     "Say to a friend, softly: Maybe you should just fire Tom.",
     [
      "Kanskje du bare skal gi Tom sparken."
     ]
    ],
    [
     "Offer tentatively: Maybe I could help Tom do that.",
     [
      "Kanskje jeg kunne hjulpet Tom med å gjøre det."
     ]
    ],
    [
     "Advise a traveller mildly: You should choose your airline in an alliance carefully.",
     [
      "Du bør være nøye når du velger dine Frequent Flyer- flyselskap i en allianse."
     ]
    ],
    [
     "Say that you are obliged to notice the victim's position.",
     [
      "Du er nødt til å legge merke til fornærmedes stilling etter hvert som du nærmer deg ham eller henne og eventuelle automatiske røde flagg."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A manual and a friend",
   "lines": [
    [
     "A",
     "For å oppgradere fastvaren, må du gå til nedlastingssiden og laste ned siste versjon.",
     "To upgrade the firmware, you must go to the download page and download the latest version."
    ],
    [
     "B",
     "Takk.",
     "Thank you."
    ],
    [
     "A",
     "Kanskje du bare skal gi Tom sparken.",
     "Maybe you should just fire Tom."
    ],
    [
     "B",
     "Kanskje jeg kunne hjulpet Tom med å gjøre det.",
     "Maybe I could help Tom do that."
    ],
    [
     "A",
     "Du bør være nøye når du velger dine Frequent Flyer- flyselskap i en allianse.",
     "You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    [
     "B",
     "Takk.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Which line is a direct instruction?",
     "a": [
      "the firmware line",
      "For å oppgradere fastvaren"
     ]
    },
    {
     "q": "Which words soften the advice about Tom?",
     "a": [
      "kanskje",
      "kanskje du bare skal"
     ]
    }
   ]
  },
  "text": {
   "title": "Direct and softened",
   "kind": "Article",
   "paras": [
    [
     "For å oppgradere fastvaren, må du gå til nedlastingssiden og laste ned siste versjon.",
     "To upgrade the firmware, you must go to the download page and download the latest version."
    ],
    [
     "Kanskje du bare skal gi Tom sparken.",
     "Maybe you should just fire Tom."
    ],
    [
     "Du bør være nøye når du velger dine Frequent Flyer- flyselskap i en allianse.",
     "You should choose your Frequent Flyer airline in an alliance carefully."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph is softened with kanskje?",
     "a": [
      "the second"
     ]
    },
    {
     "q": "Which paragraph uses må?",
     "a": [
      "the first"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message (70–100 words) with three parts: a direct instruction for a customer about the firmware, a softened suggestion for a friend about Tom, and a mild piece of advice about choosing an airline. Use the patterns of this unit and let the choice between må, kanskje and bør show whom you address.",
   "sub": "A good answer uses må du for the customer, kanskje du skal for the friend and du bør for the advice.",
   "use": [
    "oppgradere",
    "kanskje"
   ],
   "model": [
    "Kjære kunde! For å oppgradere fastvaren må du gå til nedlastingssiden og laste ned siste versjon. Deretter må du starte maskinen på nytt. Du må ikke slå av strømmen før alt er ferdig. Hei, Anna! Jeg har tenkt på det du fortalte om Tom. Kanskje du bare skal gi ham sparken. Eller kanskje du skal snakke med ham én gang til først? Og så et lite råd før du reiser: Du bør være nøye når du velger flyselskap. Du bør sammenligne prisene og sjekke hvor mye bagasje du kan ta med.",
    "The model goes from a direct step through a softened suggestion to mild advice."
   ]
  },
  "situations": [
   {
    "prompt": "You write a support page. Tell the customer the exact step needed to upgrade the firmware.",
    "criteria": [
     "Uses må du for the required step",
     "Does not soften with kanskje"
    ],
    "model": [
     "For å oppgradere fastvaren, må du gå til nedlastingssiden og laste ned siste versjon.",
     "To upgrade the firmware, you must go to the download page and download the latest version."
    ],
    "evidence": [
     "For å oppgradere fastvaren, må du gå til nedlastingssiden og laste ned siste versjon.",
     "To upgrade the firmware, you must go to the download page and download the latest version."
    ]
   },
   {
    "prompt": "A friend complains about Tom. Suggest gently that the friend dismiss him, without giving an order.",
    "criteria": [
     "Opens with kanskje",
     "Uses skal rather than må"
    ],
    "model": [
     "Kanskje du bare skal gi Tom sparken.",
     "Maybe you should just fire Tom."
    ],
    "evidence": [
     "Kanskje du bare skal gi Tom sparken.",
     "Maybe you should just fire Tom."
    ]
   },
   {
    "prompt": "Advise a traveller, mildly and without an order, to be careful when choosing an airline in an alliance.",
    "criteria": [
     "Uses bør",
     "Does not use må"
    ],
    "model": [
     "Du bør være nøye når du velger dine Frequent Flyer- flyselskap i en allianse.",
     "You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    "evidence": [
     "Du bør være nøye når du velger dine Frequent Flyer- flyselskap i en allianse.",
     "You should choose your Frequent Flyer airline in an alliance carefully."
    ]
   }
  ]
 }
]);
