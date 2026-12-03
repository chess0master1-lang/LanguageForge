import { advBlock } from './_adv.js';

// Burmese B1–C2 depth block: 2 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MY_3 = advBlock('my', 35, [
 {
  "level": "B2",
  "title": "Register in practice: thanks and answers at three levels",
  "goal": "Choose casual, polite spoken or formal written endings for thanks and answers, depending on the person you address.",
  "can": [
   "I can thank at three levels: ကျေးဇူးပဲ။, ကျေးဇူးတင်ပါတယ်။ and ကျေးဇူးတင်ပါသည်။",
   "I can say I do not understand plainly (နားမလည် ဘူး) and politely (နားမလည်ပါဘူး).",
   "I can answer a thank-you with ရပါတယ်။ or ကိစ္စမရှိပါဘူး။"
  ],
  "words": [
   [
    "ကျေးဇူးပဲ",
    "thanks (casual)",
    "phrase",
    "kye:ju:pai:"
   ],
   [
    "ကျေးဇူးတင်ပါသည်",
    "I am grateful (formal written)",
    "phrase",
    "kye:ju:tangpasany"
   ],
   [
    "ရပါတယ်",
    "you are welcome, that is fine",
    "phrase",
    "ya ba deh"
   ],
   [
    "နားမလည်ပါဘူး",
    "I do not understand (polite)",
    "phrase",
    "na ma le ba bu"
   ],
   [
    "နားမလည်",
    "not understand",
    "v",
    "na ma le"
   ],
   [
    "ဘူး",
    "not (plain ending)",
    "particle",
    "bhu:"
   ],
   [
    "ပါဘူး",
    "not (polite ending)",
    "particle",
    "ba bu"
   ],
   [
    "ကိစ္စမရှိပါဘူး",
    "no problem",
    "phrase",
    "kicca.ma.hri.pabhu:"
   ],
   [
    "စိတ်ထဲမထားပါနဲ့",
    "do not mind",
    "phrase",
    "seik htei ma hta ba neh"
   ],
   [
    "ကြိုဆိုပါတယ်",
    "you are welcome, welcome",
    "phrase",
    "kyo so ba deh"
   ],
   [
    "မဟုတ်ပါဘူး",
    "it is not so",
    "phrase",
    "ma.hutpabhu:"
   ],
   [
    "ပါသည်",
    "polite formal ending",
    "particle",
    "ba thi"
   ]
  ],
  "grammar": {
   "title": "Casual, polite and formal endings on one message",
   "summary": "ကျေးဇူးပဲ။ is casual thanks, ကျေးဇူးတင်ပါတယ်။ is polite spoken thanks and ကျေးဇူးတင်ပါသည်။ is formal written thanks.",
   "body": [
    "The same thanks has three levels. **ကျေးဇူးပဲ။** (kyei zu beh) is casual; **ကျေးဇူးတင်ပါတယ်။** (kyei zu tin ba deh) adds ပါ and the spoken ending တယ်; **ကျေးဇူးတင်ပါသည်။** (kyei zu tin ba thi) ends in the written သည်.",
    "Negatives show the same split. A plain sentence with ငါ ends in ဘူး: **ငါ နားမလည် ဘူး။** The polite version puts ပါ before ဘူး: **နားမလည်ပါဘူး။** (na ma le ba bu).",
    "Replies also have a polite shape: **ရပါတယ်။** (ya ba deh), **ကိစ္စမရှိပါဘူး။** (keik sa ma shi ba bu) and **ကြိုဆိုပါတယ်။** (kyo so ba deh).",
    "To switch register inside one task, choose the ending for each listener: a close friend gets ကျေးဇူးပဲ and ငါ … ဘူး, a customer gets ပါတယ် or ပါဘူး, and a formal letter gets ပါသည်."
   ],
   "ex": [
    [
     "ကျေးဇူးပဲ။",
     "kyei zu beh. — Thanks. (casual)"
    ],
    [
     "ကျေးဇူးတင်ပါတယ်။",
     "kyei zu tin ba deh. — Thank you. (polite, spoken)"
    ],
    [
     "ကျေးဇူးတင်ပါသည်။",
     "kyei zu tin ba thi. — I am grateful. (formal, written)"
    ],
    [
     "ငါ နားမလည် ဘူး။",
     "nga na ma le bu. — I do not understand. (plain)"
    ],
    [
     "နားမလည်ပါဘူး။",
     "na ma le ba bu. — I do not understand. (polite)"
    ],
    [
     "ကိစ္စမရှိပါဘူး။",
     "keik sa ma shi ba bu. — No problem."
    ]
   ],
   "drills": [
    [
     "Thank a close friend casually.",
     [
      "ကျေးဇူးပဲ။"
     ]
    ],
    [
     "Thank a customer politely in speech.",
     [
      "ကျေးဇူးတင်ပါတယ်။"
     ]
    ],
    [
     "Thank a reader formally in writing.",
     [
      "ကျေးဇူးတင်ပါသည်။"
     ]
    ],
    [
     "Tell a friend plainly that you do not understand.",
     [
      "ငါ နားမလည် ဘူး။"
     ]
    ],
    [
     "Tell a customer politely that you do not understand.",
     [
      "နားမလည်ပါဘူး။"
     ]
    ],
    [
     "Reply politely to thanks: No problem.",
     [
      "ကိစ္စမရှိပါဘူး။"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Thanks and a reply",
   "lines": [
    [
     "A",
     "ကျေးဇူးပဲ။",
     "kyei zu beh. — Thanks."
    ],
    [
     "B",
     "ရပါတယ်။",
     "ya ba deh. — You are welcome."
    ],
    [
     "A",
     "နားမလည်ပါဘူး။",
     "na ma le ba bu. — I do not understand."
    ],
    [
     "B",
     "ကိစ္စမရှိပါဘူး။",
     "keik sa ma shi ba bu. — No problem."
    ],
    [
     "A",
     "ကျေးဇူးတင်ပါတယ်။",
     "kyei zu tin ba deh. — Thank you."
    ],
    [
     "B",
     "ကြိုဆိုပါတယ်။",
     "kyo so ba deh. — You are welcome."
    ]
   ],
   "qs": [
    {
     "q": "Which line is the casual thanks?",
     "a": [
      "ကျေးဇူးပဲ",
      "the first line"
     ]
    },
    {
     "q": "What does the third line say?",
     "a": [
      "I do not understand",
      "polite: I do not understand"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "A close friend has handed you a pen. Thank him casually.",
    "criteria": [
     "Uses the casual ကျေးဇူးပဲ",
     "Does not add the polite ပါ"
    ],
    "model": [
     "ကျေးဇူးပဲ။",
     "kyei zu beh. — Thanks."
    ],
    "evidence": [
     "ကျေးဇူးပဲ။",
     "kyei zu beh. — Thanks."
    ]
   },
   {
    "prompt": "A shop assistant has helped you. Thank her politely in speech.",
    "criteria": [
     "Uses ပါတယ်",
     "Says thank you"
    ],
    "model": [
     "ကျေးဇူးတင်ပါတယ်။",
     "kyei zu tin ba deh. — Thank you."
    ],
    "evidence": [
     "ကျေးဇူးတင်ပါတယ်။",
     "kyei zu tin ba deh. — Thank you."
    ]
   },
   {
    "prompt": "Close a formal letter with thanks, then tell your friend plainly that you do not understand.",
    "criteria": [
     "Uses ပါသည် in the letter",
     "Uses ငါ and ဘူး for the friend",
     "Switches register between the two sentences"
    ],
    "model": [
     "ကျေးဇူးတင်ပါသည်။ ငါ နားမလည် ဘူး။",
     "kyei zu tin ba thi. nga na ma le bu. — I am grateful. I do not understand."
    ],
    "evidence": [
     "ကျေးဇူးတင်ပါသည်။",
     "kyei zu tin ba thi. — I am grateful."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Register in practice: spoken polite endings and written formal endings",
  "goal": "Recognise and use spoken polite endings (ပါတယ်, ပါနဲ့) and formal written endings (ပါသည်, ပါမည်) for the right audience.",
  "can": [
   "I can greet and comfort politely: တွေ့ရတာဝမ်းသာပါတယ်။ and မစိုးရိမ်ပါနဲ့။",
   "I can state a formal fact: အတုအယောင် ဖြစ်နိုင်ပါသည်။",
   "I can state a formal requirement: လိုအပ်ပါမည်။"
  ],
  "words": [
   [
    "တွေ့ရတာဝမ်းသာပါတယ်",
    "nice to meet you",
    "phrase",
    "twe ya da wun tha ba deh"
   ],
   [
    "ဝမ်းနည်းပါတယ်",
    "I am sorry, I am sad",
    "phrase",
    "wun nay ba deh"
   ],
   [
    "အတုအယောင်",
    "counterfeit, fake",
    "n",
    "a tu a yaung"
   ],
   [
    "ဖြစ်နိုင်ပါသည်",
    "it may be (formal)",
    "phrase",
    "pyit nain ba thi"
   ],
   [
    "ပါဝင်ပါသည်",
    "is included (formal)",
    "phrase",
    "pa win ba thi"
   ],
   [
    "ဒီဟာ",
    "this",
    "pron",
    "diha"
   ],
   [
    "ဂုဏ်ယူပါတယ်",
    "I am proud",
    "phrase",
    "gon yu ba deh"
   ],
   [
    "ချစ်ပါတယ်",
    "I love",
    "phrase",
    "hkyacpatai"
   ],
   [
    "နေကောင်းပါတယ်",
    "I am well",
    "phrase",
    "nay kaung ba deh"
   ],
   [
    "မသိပါဘူး",
    "I do not know",
    "phrase",
    "ma thi ba bu"
   ]
  ],
  "grammar": {
   "title": "Spoken polite endings against written formal endings",
   "summary": "မစိုးရိမ်ပါနဲ့။ is a spoken polite request, လိုအပ်ပါမည်။ is a formal written statement.",
   "body": [
    "Spoken polite Burmese ends in **ပါတယ်** (ba deh) or, for commands and negatives, **ပါနဲ့** and **ပါဘူး**: **တွေ့ရတာဝမ်းသာပါတယ်။** (twe ya da wun tha ba deh), **ဝမ်းနည်းပါတယ်။** (wun nay ba deh) and **မစိုးရိမ်ပါနဲ့။** (ma soh yeing ba neh).",
    "Formal written Burmese ends in **ပါသည်** or **ပါမည်** instead: **အတုအယောင် ဖြစ်နိုင်ပါသည်။** (a tu a yaung pyit nain ba thi), **ဒီဟာပါဝင်ပါသည်။** (di ha pa win ba thi) and **လိုအပ်ပါမည်။** (lo ap ba mi).",
    "The match is to the audience: a person you meet or comfort gets ပါတယ် or ပါနဲ့; a notice, report or requirement gets ပါသည် or ပါမည်.",
    "To switch register inside one task, say the polite spoken sentence to the person and write the formal sentence in the notice."
   ],
   "ex": [
    [
     "တွေ့ရတာဝမ်းသာပါတယ်။",
     "twe ya da wun tha ba deh. — Nice to meet you."
    ],
    [
     "ဝမ်းနည်းပါတယ်။",
     "wun nay ba deh. — I am sorry."
    ],
    [
     "မစိုးရိမ်ပါနဲ့။",
     "ma soh yeing ba neh. — Do not worry."
    ],
    [
     "အတုအယောင် ဖြစ်နိုင်ပါသည်။",
     "a tu a yaung pyit nain ba thi. — It may be counterfeit."
    ],
    [
     "ဒီဟာပါဝင်ပါသည်။",
     "di ha pa win ba thi. — This is included."
    ],
    [
     "လိုအပ်ပါမည်။",
     "lo ap ba mi. — It will be required."
    ]
   ],
   "drills": [
    [
     "Say politely in speech: Nice to meet you.",
     [
      "တွေ့ရတာဝမ်းသာပါတယ်။"
     ]
    ],
    [
     "Say politely that you are sorry.",
     [
      "ဝမ်းနည်းပါတယ်။"
     ]
    ],
    [
     "Comfort someone politely: Do not worry.",
     [
      "မစိုးရိမ်ပါနဲ့။"
     ]
    ],
    [
     "Write formally: It may be counterfeit.",
     [
      "အတုအယောင် ဖြစ်နိုင်ပါသည်။"
     ]
    ],
    [
     "Write formally: This is included.",
     [
      "ဒီဟာပါဝင်ပါသည်။"
     ]
    ],
    [
     "Write formally: It will be required.",
     [
      "လိုအပ်ပါမည်။"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Meeting someone, and a notice",
   "lines": [
    [
     "A",
     "တွေ့ရတာဝမ်းသာပါတယ်။",
     "twe ya da wun tha ba deh. — Nice to meet you."
    ],
    [
     "B",
     "ဝမ်းနည်းပါတယ်။",
     "wun nay ba deh. — I am sorry."
    ],
    [
     "A",
     "မစိုးရိမ်ပါနဲ့။",
     "ma soh yeing ba neh. — Do not worry."
    ],
    [
     "B",
     "ဒီဟာပါဝင်ပါသည်။",
     "di ha pa win ba thi. — This is included."
    ],
    [
     "A",
     "လိုအပ်ပါမည်။",
     "lo ap ba mi. — It will be required."
    ],
    [
     "B",
     "အတုအယောင် ဖြစ်နိုင်ပါသည်။",
     "a tu a yaung pyit nain ba thi. — It may be counterfeit."
    ]
   ],
   "qs": [
    {
     "q": "Which line comforts someone politely?",
     "a": [
      "မစိုးရိမ်ပါနဲ့",
      "the third line"
     ]
    },
    {
     "q": "Which endings do the last three lines use?",
     "a": [
      "ပါသည် and ပါမည်",
      "formal written endings"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You meet your new manager. Say politely that you are glad to meet her.",
    "criteria": [
     "Uses ပါတယ်",
     "Says nice to meet you"
    ],
    "model": [
     "တွေ့ရတာဝမ်းသာပါတယ်။",
     "twe ya da wun tha ba deh. — Nice to meet you."
    ],
    "evidence": [
     "တွေ့ရတာဝမ်းသာပါတယ်။",
     "twe ya da wun tha ba deh. — Nice to meet you."
    ]
   },
   {
    "prompt": "You write a notice. State formally that it will be required.",
    "criteria": [
     "Uses ပါမည်",
     "Does not use ပါတယ်"
    ],
    "model": [
     "လိုအပ်ပါမည်။",
     "lo ap ba mi. — It will be required."
    ],
    "evidence": [
     "လိုအပ်ပါမည်။",
     "lo ap ba mi. — It will be required."
    ]
   },
   {
    "prompt": "Comfort a worried colleague politely, then write in a notice that this is included.",
    "criteria": [
     "Uses ပါနဲ့ for the colleague",
     "Uses ပါသည် for the notice",
     "Switches register between the two sentences"
    ],
    "model": [
     "မစိုးရိမ်ပါနဲ့။ ဒီဟာပါဝင်ပါသည်။",
     "ma soh yeing ba neh. di ha pa win ba thi. — Do not worry. This is included."
    ],
    "evidence": [
     "မစိုးရိမ်ပါနဲ့။",
     "ma soh yeing ba neh. — Do not worry."
    ]
   }
  ]
 }
]);
