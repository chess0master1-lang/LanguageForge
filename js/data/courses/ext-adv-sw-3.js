import { advBlock } from './_adv.js';

// Swahili B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SW_3 = advBlock('sw', 55, [
 {
  "level": "C1",
  "title": "Polite register: ungependa, ningependa and tafadhali against plain unataka and nipe",
  "goal": "Choose the polite or formal wording (ungependa, ningependa, tafadhali, samahani) over plain wording (unataka, ninataka, nipe) according to who you address.",
  "can": [
   "Offer Ungependa matunda? to a guest and Unataka matunda? to a friend",
   "Ask for something with Tafadhali, niletee … instead of a bare command",
   "Switch register inside one task"
  ],
  "words": [
   [
    "kikombe",
    "cup",
    "n"
   ],
   [
    "kingine",
    "another",
    "adj"
   ],
   [
    "matunda",
    "fruit",
    "n"
   ],
   [
    "kutazama",
    "to watch, to see",
    "v"
   ],
   [
    "subiri",
    "wait",
    "v"
   ],
   [
    "kuniinulia",
    "to lift for me",
    "v"
   ],
   [
    "mayai",
    "eggs",
    "n"
   ],
   [
    "uji",
    "porridge",
    "n"
   ]
  ],
  "grammar": {
   "title": "Ungependa and ningependa against unataka and ninataka; tafadhali and samahani",
   "summary": "A friend hears the plain Unataka matunda?; a guest hears the polite Ungependa matunda? (Would you like some fruit?).",
   "body": [
    "The course already teaches that **ningependa** (I would like to) belongs to formal requests and that **tafadhali** and **samahani** soften a request. Compare **Unataka matunda?** and **Je, unataka mayai?** (plain) with **Ungependa matunda?** and **Je, ungependa kikombe kingine cha kahawa?** (polite): the verb carries the register.",
    "The same holds in the first person. **Ninataka kunywa chai** is plain; **Ningependa kutazama filamu ya sita ya Harry Potter**, **Ningependa kukupa ushauri** and **Ningependa kukujulisha kwa rafiki yangu Luis** are the polite or formal way to say what you want.",
    "A bare command such as **Nipe tatu** or **Nipe moto** is plain. A polite request adds tafadhali and a softer verb: **Tafadhali, niletee matunda**, **Tafadhali subiri kidogo**, or a question: **Naweza kupata bili, tafadhali?** and **Samahani, unaweza kuniinulia sanduku tafadhali?**.",
    "Apologies stay formal with kwa: **Samahani kwa kukufanya usubiri**. In a task with two people, keep each person's wording apart."
   ],
   "ex": [
    [
     "Unataka matunda?",
     "Do you want fruit?"
    ],
    [
     "Ungependa matunda?",
     "Would you like some fruit?"
    ],
    [
     "Ninataka kunywa chai.",
     "I want to drink tea."
    ],
    [
     "Ningependa kutazama filamu ya sita ya Harry Potter.",
     "I'd like to see the sixth film of Harry Potter."
    ],
    [
     "Tafadhali, niletee matunda.",
     "Please bring me fruit."
    ],
    [
     "Samahani, unaweza kuniinulia sanduku tafadhali?",
     "Excuse me but, would you kindly lift that box for me?"
    ]
   ],
   "drills": [
    [
     "Say in Swahili (to a friend, plain): Do you want fruit?",
     [
      "Unataka matunda?"
     ]
    ],
    [
     "Say in Swahili (politely, to a guest): Would you like some fruit?",
     [
      "Ungependa matunda?"
     ]
    ],
    [
     "Say in Swahili (plain): I want to drink tea.",
     [
      "Ninataka kunywa chai."
     ]
    ],
    [
     "Say in Swahili (formal): I would like to give you a piece of advice.",
     [
      "Ningependa kukupa ushauri."
     ]
    ],
    [
     "Say in Swahili (polite request): Please bring me fruit.",
     [
      "Tafadhali, niletee matunda."
     ]
    ],
    [
     "Say in Swahili (polite request): Could I have the bill, please?",
     [
      "Naweza kupata bili, tafadhali?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At a table",
   "lines": [
    [
     "A",
     "Ungependa kahawa?",
     "Would you like coffee?"
    ],
    [
     "B",
     "Naweza kupata bili, tafadhali?",
     "Could I have the bill, please?"
    ],
    [
     "A",
     "Tafadhali subiri kidogo.",
     "Please wait a minute."
    ],
    [
     "B",
     "Samahani kwa kukufanya usubiri.",
     "We're sorry that we've kept you waiting."
    ],
    [
     "A",
     "Unataka matunda?",
     "Do you want fruit?"
    ],
    [
     "B",
     "Ninataka kunywa chai.",
     "I want to drink tea."
    ]
   ],
   "qs": [
    {
     "q": "Which wording does A use for the first offer?",
     "a": [
      "Ungependa (polite)",
      "Ungependa kahawa"
     ]
    }
   ]
  },
  "text": {
   "title": "Plain and polite",
   "kind": "Letter",
   "paras": [
    [
     "Unataka matunda? Ninataka kunywa chai.",
     "Do you want fruit? I want to drink tea."
    ],
    [
     "Ungependa matunda? Ningependa kutazama filamu ya sita ya Harry Potter.",
     "Would you like some fruit? I'd like to see the sixth film of Harry Potter."
    ],
    [
     "Ningependa kukupa ushauri. Ningependa kukujulisha kwa rafiki yangu Luis.",
     "I would like to give you a piece of advice. I'd like to introduce my good friend Luis."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph uses ningependa for formal wishes?",
     "a": [
      "The second and the third",
      "Ningependa"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to six sentences: offer a friend something to eat and say that you want tea (plain wording), then politely offer a guest coffee and ask for the bill with tafadhali.",
   "sub": "Friend part uses unataka and ninataka; guest part uses ungependa, ningependa or tafadhali.",
   "use": [
    "kikombe",
    "matunda"
   ],
   "model": [
    "Unataka matunda? Ninataka kunywa chai. Je, ungependa kikombe kingine cha kahawa? Naweza kupata bili, tafadhali?",
    "Do you want fruit? I want to drink tea. Would you like another cup of coffee? Could I have the bill, please? (The model keeps plain wording for the friend and polite wording for the guest)"
   ]
  },
  "situations": [
   {
    "prompt": "A guest sits at your table. Politely ask whether they would like coffee.",
    "criteria": [
     "Uses ungependa, not unataka",
     "Offers kahawa"
    ],
    "model": [
     "Ungependa kahawa?",
     "Would you like coffee?"
    ],
    "evidence": [
     "Ungependa kahawa?",
     "Would you like coffee?"
    ]
   },
   {
    "prompt": "Your close friend sits beside you. Ask in plain wording whether they want fruit.",
    "criteria": [
     "Uses unataka, not ungependa",
     "Asks about matunda"
    ],
    "model": [
     "Unataka matunda?",
     "Do you want fruit?"
    ],
    "evidence": [
     "Unataka matunda?",
     "Do you want fruit?"
    ]
   },
   {
    "prompt": "You are at a restaurant and want to ask the waiter politely for the bill.",
    "criteria": [
     "Uses tafadhali",
     "Asks with Naweza kupata"
    ],
    "model": [
     "Naweza kupata bili, tafadhali?",
     "Could I have the bill, please?"
    ],
    "evidence": [
     "Naweza kupata bili, tafadhali?",
     "Could I have the bill, please?"
    ]
   },
   {
    "prompt": "You are a host: ask a visitor politely to wait a minute.",
    "criteria": [
     "Uses tafadhali",
     "Uses subiri"
    ],
    "model": [
     "Tafadhali subiri kidogo.",
     "Please wait a minute."
    ],
    "evidence": [
     "Tafadhali subiri kidogo.",
     "Please wait a minute."
    ]
   },
   {
    "prompt": "In one task: ask a friend if they want fruit (plain), then politely ask a guest if they would like another cup of coffee.",
    "criteria": [
     "Friend part uses unataka",
     "Guest part uses ungependa",
     "Does not mix the two registers"
    ],
    "model": [
     "Unataka matunda? Je, ungependa kikombe kingine cha kahawa?",
     "Do you want fruit? Would you like another cup of coffee?"
    ],
    "evidence": [
     "Je, ungependa kikombe kingine cha kahawa?",
     "Would you like another cup of coffee?"
    ]
   }
  ]
 }
]);
