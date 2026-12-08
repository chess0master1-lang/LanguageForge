import { advBlock } from './_adv.js';

// Macedonian B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MK_3 = advBlock('mk', 40, [
 {
  "level": "C1",
  "title": "Register at C1: Ти and Вие in thanks, requests and apologies with clauses",
  "goal": "Keep Ти forms with a friend and Вие forms with a stranger through thanks with што, requests with молам and apologies, and switch between them in one task.",
  "can": [
   "I can thank a friend Фала ти што го направи ова, Том. and a respected person Ви благодарам што ме поканивте тука.",
   "I can ask a friend Те молам, не го прашувај Том. and a guest Потпишете се доле, Ве молам.",
   "I can apologise to a friend with Извини, но морам да си одам дома. and to a stranger with Извинете, но затворени сме."
  ],
  "words": [
   [
    "доле",
    "down, at the bottom",
    "adv",
    "dóle"
   ],
   [
    "прашувај",
    "ask (to a friend)",
    "v",
    "prašuvaj"
   ],
   [
    "ракувајте",
    "shake hands (polite)",
    "v",
    "rakuvajte"
   ],
   [
    "подарокот",
    "the gift",
    "n",
    "podarokot"
   ],
   [
    "бакшишот",
    "the tip",
    "n",
    "bakšišot"
   ],
   [
    "викни",
    "call, send for",
    "v",
    "vikni"
   ],
   [
    "довршам",
    "I finish",
    "v",
    "dovršam"
   ],
   [
    "престани",
    "stop (to a friend)",
    "v",
    "prestani"
   ],
   [
    "извинувам",
    "I apologise",
    "v",
    "izvinuvam"
   ],
   [
    "помош",
    "help",
    "n",
    "pomoš"
   ]
  ],
  "grammar": {
   "title": "Register at C1: Ти forms and Вие forms in longer sentences",
   "summary": "The friend forms Фала ти што го направи ова and Те молам, не го прашувај Том. have polite partners Ви благодарам што ме поканивте тука. and Потпишете се доле, Ве молам.",
   "body": [
    "The A2 and B1 units taught Ти and Вие pairs: Ти благодарам and Ви благодарам, Те молам and Ве молам, Извини and Извинете. At C1 the demand is to keep the pairs consistent inside longer sentences that contain a што clause or a command. A friend is thanked with **Фала ти што го направи ова, Том.** (Thank you for doing this, Tom.), a respected person with **Ви благодарам што ме поканивте тука.** (Thank you for inviting me here.). The verb in the clause changes too: направи for a friend, поканивте for a polite listener.",
    "Requests follow the same split. To a friend: **Те молам, не го прашувај Том.** (Please don't ask Tom.) and **Те молам, не се лути.** (Please don't be mad.). To a guest or stranger: **Потпишете се доле, Ве молам.** (Sign at the bottom, please.) and **Ве молам ракувајте се.** (Please shake hands.). The command ends in -ете for the polite listener and not for a friend, and Ве молам replaces Те молам.",
    "Apologies work the same way: **Извини, но морам да си одам дома.** (I'm sorry, but I have to go home.) to a friend, **Извинете, но затворени сме.** (I'm sorry, but we're closed.) to a customer. Polite thanks to a group may use the plural form: **Дами и господа, навистина многу Ви благодариме.** (Ladies and gentlemen, thank you very much indeed.).",
    "Do not mix the two sets inside one sentence. In a task with two listeners, such as a friend and a customer, pick Ти forms for the first and Вие forms for the second, as in the situations below."
   ],
   "ex": [
    [
     "Фала ти што го направи ова, Том.",
     "Fala ti što go napravi ova, Tom. — Thank you for doing this, Tom."
    ],
    [
     "Ви благодарам што ме поканивте тука.",
     "Vi blagodaram što me pokanivte tuka. — Thank you for inviting me here."
    ],
    [
     "Те молам, не го прашувај Том.",
     "Te molam, ne go prašuvaj Tom. — Please don't ask Tom."
    ],
    [
     "Потпишете се доле, Ве молам.",
     "Potpišete se dole, Ve molam. — Sign at the bottom, please."
    ],
    [
     "Извини, но морам да си одам дома.",
     "Izvini, no moram da si odam doma. — I'm sorry, but I have to go home."
    ],
    [
     "Извинете, но затворени сме.",
     "Izvinete, no zatvoreni sme. — I'm sorry, but we're closed."
    ]
   ],
   "drills": [
    [
     "Thank your friend Tom for doing this.",
     [
      "Фала ти што го направи ова, Том."
     ]
    ],
    [
     "Politely thank a respected person for inviting you here.",
     [
      "Ви благодарам што ме поканивте тука."
     ]
    ],
    [
     "Ask a friend not to ask Tom.",
     [
      "Те молам, не го прашувај Том."
     ]
    ],
    [
     "Politely ask guests to sign at the bottom.",
     [
      "Потпишете се доле, Ве молам."
     ]
    ],
    [
     "Tell a friend you are sorry but have to go home.",
     [
      "Извини, но морам да си одам дома."
     ]
    ],
    [
     "Tell a customer you are sorry but you are closed.",
     [
      "Извинете, но затворени сме."
     ]
    ]
   ],
   "mistake": [
    "Те молам, потпишете се доле. (to a stranger)",
    "Потпишете се доле, Ве молам.",
    "Те молам and the bare command belong to a friend; a stranger gets Ве молам and the -ете form."
   ]
  },
  "dialogue": {
   "title": "A host, a guest and a friend",
   "lines": [
    [
     "A",
     "Дами и господа, навистина многу Ви благодариме.",
     "Dami i gospoda, navistina mnogu Vi blagodarime. — Ladies and gentlemen, thank you very much indeed."
    ],
    [
     "B",
     "Ви благодарам што ме поканивте тука.",
     "Vi blagodaram što me pokanivte tuka. — Thank you for inviting me here."
    ],
    [
     "A",
     "Потпишете се доле, Ве молам.",
     "Potpišete se dole, Ve molam. — Sign at the bottom, please."
    ],
    [
     "B",
     "Извинете ме накратко.",
     "Izvinete me nakratko. — Excuse me a minute."
    ],
    [
     "A",
     "Те молам наваму, Том.",
     "Te molam navamu, Tom. — This way please, Tom."
    ],
    [
     "B",
     "Фала ти ептен.",
     "Fala ti epten. — Thanks a bunch."
    ]
   ],
   "qs": [
    {
     "q": "Which line asks a guest politely to sign?",
     "a": [
      "the third line",
      "line 3",
      "Потпишете се доле, Ве молам"
     ]
    },
    {
     "q": "Who is addressed with Те молам?",
     "a": [
      "Tom",
      "a friend"
     ]
    }
   ]
  },
  "text": {
   "title": "A formal thank-you and a note to a friend",
   "kind": "Letter",
   "paras": [
    [
     "Дами и господа, навистина многу Ви благодариме. Потпишете се доле, Ве молам.",
     "Dami i gospoda, navistina mnogu Vi blagodarime. Potpišete se dole, Ve molam. — Ladies and gentlemen, thank you very much indeed. Sign at the bottom, please."
    ],
    [
     "Те молам, не се лути. Фала ти што го направи ова, Том.",
     "Te molam, ne se luti. Fala ti što go napravi ova, Tom. — Please don't be mad. Thank you for doing this, Tom."
    ],
    [
     "Извинете, но затворени сме. Извини, но морам да си одам дома.",
     "Izvinete, no zatvoreni sme. Izvini, no moram da si odam doma. — I'm sorry, but we're closed. I'm sorry, but I have to go home."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph is addressed to a friend?",
     "a": [
      "the second",
      "second"
     ]
    },
    {
     "q": "What does the first paragraph ask the guests to do?",
     "a": [
      "sign at the bottom",
      "sign"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short thank-you message in two parts. First thank a respected host, using Вие forms, for inviting you, and politely ask the guests to sign at the bottom with Ве молам. Then write to your friend Tom with Ти forms: ask him not to be mad and thank him for doing this. Keep Вие forms for the host and Ти forms for the friend and do not mix them inside one sentence. Write 120–150 words, using frames from this unit and the examples. A good answer picks Ви and Ве for the host and ти and те for the friend.",
   "sub": "Uses Ви благодарам and Ве молам for the host and Фала ти and Те молам for Tom.",
   "use": [
    "доле",
    "ракувајте"
   ],
   "model": [
    "Почитувана госпоѓо Петровска, Ви благодарам што ме поканивте на вечера во Вашиот дом. Ви благодарам и што ме запознавте со Вашите пријатели. Ве молам да ми простите што морам да си одам порано, бидејќи имам воз. Ќе ми биде мило ако и Вие дојдете кај мене на гости. Драги гости, ве молам, потпишете се доле, под мојата порака, за да ѝ заблагодариме на домаќинката сите заедно. На крајот, ве молам, ракувајте се со неа и поздравете ја и од мое име. Со почит, Марко.  Здраво, Том! Те молам, не се лути што си одам без тебе. Знам дека ти ветив дека ќе си одиме заедно, но возот тргнува во десет. Фала ти што го направи ова за мене: без твојата помош немаше да најдам убав подарок за домаќинката. Ако имаш време во сабота, дојди кај мене, па ќе ти раскажам сѐ. Поздрав, Марко.",
    "The model uses Ви благодарам and Ве молам for the host and Те молам and Фала ти for the friend Tom. Polite Вие to one person takes a capital; ве молам to several guests does not."
   ]
  },
  "situations": [
   {
    "prompt": "An older host you have just met invited you to a dinner. Thank her politely for inviting you here.",
    "criteria": [
     "Uses Ви благодарам",
     "Names the invitation with што ме поканивте"
    ],
    "model": [
     "Ви благодарам што ме поканивте тука.",
     "Vi blagodaram što me pokanivte tuka. — Thank you for inviting me here."
    ],
    "evidence": [
     "Ви благодарам што ме поканивте тука.",
     "Vi blagodaram što me pokanivte tuka. — Thank you for inviting me here."
    ]
   },
   {
    "prompt": "You are at the front desk and guests you do not know must sign the register. Politely ask them to sign at the bottom.",
    "criteria": [
     "Uses the polite command потпишете",
     "Adds Ве молам, not Те молам"
    ],
    "model": [
     "Потпишете се доле, Ве молам.",
     "Potpišete se dole, Ve molam. — Sign at the bottom, please."
    ],
    "evidence": [
     "Потпишете се доле, Ве молам.",
     "Potpišete se dole, Ve molam. — Sign at the bottom, please."
    ]
   },
   {
    "prompt": "Your friend Tom has just helped you and then a customer arrives after closing time. Thank Tom, then tell the customer politely that you are closed.",
    "criteria": [
     "Uses Фала ти for Tom",
     "Uses Извинете for the customer",
     "Switches from Ти forms to Вие forms between the sentences"
    ],
    "model": [
     "Фала ти што го направи ова, Том. Извинете, но затворени сме.",
     "Fala ti što go napravi ova, Tom. Izvinete, no zatvoreni sme. — Thank you for doing this, Tom. I'm sorry, but we're closed."
    ],
    "evidence": [
     "Извинете, но затворени сме.",
     "Izvinete, no zatvoreni sme. — I'm sorry, but we're closed."
    ]
   }
  ]
 }
]);
