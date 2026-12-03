import { advBlock } from './_adv.js';

// Uyghur B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_UG_3 = advBlock('ug', 37, [
 {
  "level": "C1",
  "title": "Register in practice: informal سەن and polite سىز across a whole exchange",
  "goal": "Keep سەن or سىز consistent in pronoun, object form and command ending through a whole exchange, and switch when the listener changes.",
  "can": [
   "I can ask سەن يالغۇزمۇ؟ to a friend and سىز يالغۇزمۇ؟ politely.",
   "I can say سەن تىنچ بول. and سىز تىنچ بولۇڭ., and سىزنى ئاۋارە قىلمايمەن.",
   "I can switch between سەن and سىز inside one task."
  ],
  "words": [
   [
    "ئاۋارە",
    "trouble, bother",
    "n",
    "aware"
   ],
   [
    "يالغۇز",
    "alone",
    "adj",
    "yalghuz"
   ],
   [
    "تىنچ",
    "calm, peaceful",
    "adj",
    "tinch"
   ],
   [
    "باتۇر",
    "brave",
    "adj",
    "batur"
   ],
   [
    "كەلگەنمۇ",
    "have you come?",
    "v",
    "kelgenmu"
   ],
   [
    "ئوقۇغۇچىمۇ",
    "are you a student?",
    "n",
    "oqughuchimu"
   ],
   [
    "چۈشەنمەيمەن",
    "I do not understand",
    "v",
    "chüshenmeymen"
   ],
   [
    "قىلمايمەن",
    "I will not do",
    "v",
    "qilmaymen"
   ],
   [
    "بولۇڭ",
    "be (polite command)",
    "v",
    "bolung"
   ],
   [
    "بول",
    "be (informal command)",
    "v",
    "bol"
   ]
  ],
  "grammar": {
   "title": "Choosing سەن or سىز across a whole exchange",
   "summary": "سەن يالغۇزمۇ؟ asks a friend and سىز يالغۇزمۇ؟ asks someone addressed politely.",
   "body": [
    "The course already teaches informal **سەن** and polite **سىز**, their possessives and their command forms. This unit applies them to a whole exchange, where the pronoun, the object form and the command ending must all agree with the listener. Compare **سەن يالغۇزمۇ؟** (Are you alone?, informal) with **سىز يالغۇزمۇ؟** (polite), and **سەن يېڭى كەلگەنمۇ؟** with **سىز يېڭى كەلگەنمۇ؟** (Have you just arrived?).",
    "Commands follow the pronoun: **سەن تىنچ بول.** uses the bare stem بول, while **سىز تىنچ بولۇڭ.** (Be calm.) adds the polite ending -ۇڭ, as in كېلىڭ and ئولتۇرۇڭ.",
    "The object form follows too: **سىزنى ئاۋارە قىلمايمەن.** (I will not trouble you.) and **مەن سىزنى چۈشەنمەيمەن.** (I do not understand you.) use سىزنى for a polite listener, whereas a friend would be سېنى, as in the course.",
    "When one task has two listeners, choose the form for each sentence and do not mix them: سەن with a bare command for a friend, سىز with the polite -ۇڭ command for a person you address politely."
   ],
   "ex": [
    [
     "سەن يالغۇزمۇ؟",
     "sen yalghuzmu? — Are you alone? (informal)"
    ],
    [
     "سىز يالغۇزمۇ؟",
     "siz yalghuzmu? — Are you alone? (polite)"
    ],
    [
     "سەن يېڭى كەلگەنمۇ؟",
     "sen yëngi kelgenmu? — Have you just arrived? (informal)"
    ],
    [
     "سىز يېڭى كەلگەنمۇ؟",
     "siz yëngi kelgenmu? — Have you just arrived? (polite)"
    ],
    [
     "سەن تىنچ بول.",
     "sen tinch bol. — Be calm. (informal command)"
    ],
    [
     "سىز تىنچ بولۇڭ.",
     "siz tinch bolung. — Be calm. (polite command)"
    ]
   ],
   "drills": [
    [
     "Ask a friend: Are you alone?",
     [
      "سەن يالغۇزمۇ؟"
     ]
    ],
    [
     "Ask a person politely: Are you alone?",
     [
      "سىز يالغۇزمۇ؟"
     ]
    ],
    [
     "Tell a friend to be calm.",
     [
      "سەن تىنچ بول."
     ]
    ],
    [
     "Tell a person politely to be calm.",
     [
      "سىز تىنچ بولۇڭ."
     ]
    ],
    [
     "Tell a person politely: I will not trouble you.",
     [
      "سىزنى ئاۋارە قىلمايمەن."
     ]
    ],
    [
     "Tell a person politely: I do not understand you.",
     [
      "مەن سىزنى چۈشەنمەيمەن."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Meeting a newcomer",
   "lines": [
    [
     "A",
     "سىز يېڭى كەلگەنمۇ؟",
     "siz yëngi kelgenmu? — Have you just arrived? (polite)"
    ],
    [
     "B",
     "ھەئە.",
     "he'e. — Yes."
    ],
    [
     "A",
     "سىز يالغۇزمۇ؟",
     "siz yalghuzmu? — Are you alone? (polite)"
    ],
    [
     "B",
     "ھەئە.",
     "he'e. — Yes."
    ],
    [
     "A",
     "سىزنى ئاۋارە قىلمايمەن.",
     "sizni awarë qilmaymen. — I will not trouble you. (polite)"
    ],
    [
     "B",
     "سىز تىنچ بولۇڭ.",
     "siz tinch bolung. — Be calm. (polite command)"
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun is used for the newcomer in the dialogue?",
     "a": [
      "سىز",
      "siz"
     ]
    },
    {
     "q": "What does the first speaker promise not to do?",
     "a": [
      "trouble the newcomer",
      "to trouble you"
     ]
    }
   ]
  },
  "text": {
   "title": "Three short notes: a friend, a guest and a request",
   "kind": "Letter",
   "paras": [
    [
     "سەن يالغۇزمۇ؟ سەن يېڭى كەلگەنمۇ؟",
     "sen yalghuzmu? sen yëngi kelgenmu? — Are you alone? (informal) Have you just arrived? (informal)"
    ],
    [
     "سىز يالغۇزمۇ؟ سىز يېڭى كەلگەنمۇ؟",
     "siz yalghuzmu? siz yëngi kelgenmu? — Are you alone? (polite) Have you just arrived? (polite)"
    ],
    [
     "مەن سىزنى چۈشەنمەيمەن. سىز تىنچ بولۇڭ.",
     "men sizni chüshenmeymen. siz tinch bolung. — I do not understand you. (polite) Be calm. (polite command)"
    ]
   ],
   "qs": [
    {
     "q": "Which note is to a friend?",
     "a": [
      "the first",
      "the first note"
     ]
    },
    {
     "q": "Which ending marks the polite command in the third note?",
     "a": [
      "-ۇڭ",
      "بولۇڭ"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences. First ask a friend whether he is alone and tell him to be calm, using سەن forms. Then speak politely to a guest: ask whether she has just arrived, whether she is alone, tell her to be calm and say you will not trouble her.",
   "sub": "A good answer keeps سەن and the bare command for the friend, uses سىز, سىزنى and the polite ending -ۇڭ for the guest, and does not mix them.",
   "use": [
    "يالغۇز",
    "تىنچ"
   ],
   "model": [
    "سەن يالغۇزمۇ؟ سەن تىنچ بول. سىز يېڭى كەلگەنمۇ؟ سىز يالغۇزمۇ؟ سىز تىنچ بولۇڭ. سىزنى ئاۋارە قىلمايمەن.",
    "sen yalghuzmu? sen tinch bol. siz yëngi kelgenmu? siz yalghuzmu? siz tinch bolung. sizni awarë qilmaymen. — It keeps سەن and a bare command for the friend and switches to سىز, سىزنى and -ۇڭ for the guest."
   ]
  },
  "situations": [
   {
    "prompt": "You meet an older stranger at a station. Ask him politely whether he is alone.",
    "criteria": [
     "Uses the polite pronoun سىز",
     "Does not use the informal سەن"
    ],
    "model": [
     "سىز يالغۇزمۇ؟",
     "siz yalghuzmu? — Are you alone? (polite)"
    ],
    "evidence": [
     "سىز يالغۇزمۇ؟",
     "siz yalghuzmu? — Are you alone? (polite)"
    ]
   },
   {
    "prompt": "Your friend is nervous. Tell him to be calm.",
    "criteria": [
     "Uses the informal pronoun سەن",
     "Uses the bare command بول, not بولۇڭ"
    ],
    "model": [
     "سەن تىنچ بول.",
     "sen tinch bol. — Be calm. (informal command)"
    ],
    "evidence": [
     "سەن تىنچ بول.",
     "sen tinch bol. — Be calm. (informal command)"
    ]
   },
   {
    "prompt": "Ask your friend whether he has just arrived, then tell an older stranger politely that you will not trouble him.",
    "criteria": [
     "Uses سەن for the friend",
     "Uses سىزنى for the stranger",
     "Switches register between the two sentences"
    ],
    "model": [
     "سەن يېڭى كەلگەنمۇ؟ سىزنى ئاۋارە قىلمايمەن.",
     "sen yëngi kelgenmu? sizni awarë qilmaymen. — Have you just arrived? (informal) I will not trouble you. (polite)"
    ],
    "evidence": [
     "سەن يېڭى كەلگەنمۇ؟ سىزنى ئاۋارە قىلمايمەن.",
     "sen yëngi kelgenmu? sizni awarë qilmaymen. — Have you just arrived? (informal) I will not trouble you. (polite)"
    ]
   }
  ]
 }
]);
