import { advBlock } from './_adv.js';

// Bulgarian B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_BG_3 = advBlock('bg', 41, [
 {
  "level": "C1",
  "title": "Informal ти and polite вие: pronouns after the verb, thanks and commands",
  "goal": "Keep ти or вие consistent through the pronoun, the verb ending, the possessive and the command in longer sentences.",
  "can": [
   "Say Вярвам ти to a friend and Вярвам ви politely",
   "Choose Моля те, кажи or Моля ви, кажете",
   "Switch register inside one task"
  ],
  "words": [
   [
    "вратовръзка",
    "necktie",
    "n",
    "vratovrắzka"
   ],
   [
    "отива",
    "suits (someone)",
    "v",
    "otiva"
   ],
   [
    "стои",
    "suits, stands",
    "v",
    "stoi"
   ],
   [
    "представа",
    "idea",
    "n",
    "predstáva"
   ],
   [
    "разбрах",
    "I understood",
    "v",
    "razbrah"
   ],
   [
    "вярвам",
    "I believe",
    "v",
    "vjárvam"
   ],
   [
    "кара",
    "drives",
    "v",
    "kara"
   ],
   [
    "учиш",
    "you study (informal)",
    "v",
    "uchish"
   ],
   [
    "всичко",
    "everything",
    "n",
    "vsíčko"
   ]
  ],
  "grammar": {
   "title": "Ти / ви, твоят / Ваш and imperatives in longer sentences",
   "summary": "A friend hears Вярвам ти and a person you address politely hears Вярвам ви (I believe you).",
   "body": [
    "The course already teaches ти (informal) and вие (polite). At this level the register runs through every part of the sentence. Compare **Вярвам ти** with **Вярвам ви**, and **Благодаря ти за всичко** with **Много ви благодаря!**: the pronoun after the verb changes from ти to ви.",
    "The subject pronoun follows the same split. **Нямам представа кой си ти** (friend) becomes **Нямам представа коя сте Вие** (polite), and the verb changes from си to сте. **Знаеш ли как се кара кола?** is informal; **Можете ли да говорите френски добре?** is polite.",
    "Possessives and compliments follow: **Къде е твоят баща?** and **Онази вратовръзка ти стои наистина добре** to a friend; **Къде е баща Ви?** and **Онази вратовръзка наистина Ви отива** politely.",
    "Commands: **Моля те, кажи истината** to a friend, **Моля ви, кажете истината** to a stranger or several people. In one task with two people, keep each person's forms apart."
   ],
   "ex": [
    [
     "Вярвам ти.",
     "Vyarvam ti. — I believe you."
    ],
    [
     "Вярвам ви.",
     "Vyarvam vi. — I believe you."
    ],
    [
     "Моля те, кажи истината.",
     "Molya te, kazhi istinata. — Please tell the truth."
    ],
    [
     "Моля ви, кажете истината.",
     "Molya vi, kazhete istinata. — Please tell the truth."
    ],
    [
     "Нямам представа кой си ти.",
     "Nyamam predstava koĭ si ti. — I have no idea who you are."
    ],
    [
     "Нямам представа коя сте Вие.",
     "Nyamam predstava koya ste Vie. — I have no idea who you are."
    ]
   ],
   "drills": [
    [
     "Say in Bulgarian (to a friend): I believe you.",
     [
      "Вярвам ти."
     ]
    ],
    [
     "Say in Bulgarian (politely): I believe you.",
     [
      "Вярвам ви."
     ]
    ],
    [
     "Say in Bulgarian (to a friend): Please tell the truth.",
     [
      "Моля те, кажи истината."
     ]
    ],
    [
     "Say in Bulgarian (politely): Please tell the truth.",
     [
      "Моля ви, кажете истината."
     ]
    ],
    [
     "Say in Bulgarian (to a friend): That tie really suits you.",
     [
      "Онази вратовръзка ти стои наистина добре."
     ]
    ],
    [
     "Say in Bulgarian (politely): That tie really suits you.",
     [
      "Онази вратовръзка наистина Ви отива."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A friend and a stranger",
   "lines": [
    [
     "A",
     "Знаеш ли как се кара кола?",
     "Znaesh li kak se kara kola? — Do you know how to drive a car?"
    ],
    [
     "B",
     "Къде искаш да учиш?",
     "Kŭde iskash da uchish? — Where do you want to study?"
    ],
    [
     "A",
     "Благодаря ти за всичко.",
     "Blagodarya ti za vsichko. — Thank you for everything."
    ],
    [
     "B",
     "Можете ли да говорите френски добре?",
     "Mozhete li da govorite frenski dobre? — Can you speak French well?"
    ],
    [
     "A",
     "Много ви благодаря!",
     "Mnogo vi blagodarya! — Thank you very much!"
    ],
    [
     "B",
     "Не ви разбрах.",
     "Ne vi razbrah. — I didn't understand you."
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun is used in the first line?",
     "a": [
      "ти (informal)",
      "Znaesh"
     ]
    },
    {
     "q": "Does the second speaker end by thanking or by saying they did not understand?",
     "a": [
      "Saying they did not understand",
      "Ne vi razbrah"
     ]
    }
   ]
  },
  "text": {
   "title": "Ти and ви",
   "kind": "Letter",
   "paras": [
    [
     "Вярвам ти. Моля те, кажи истината.",
     "Vyarvam ti. Molya te, kazhi istinata. — I believe you. Please tell the truth."
    ],
    [
     "Вярвам ви. Моля ви, кажете истината.",
     "Vyarvam vi. Molya vi, kazhete istinata. — I believe you. Please tell the truth."
    ],
    [
     "Онази вратовръзка ти стои наистина добре. Онази вратовръзка наистина Ви отива.",
     "Onazi vratovrŭzka ti stoi naistina dobre. Onazi vratovrŭzka naistina Vi otiva. — That tie really suits you. That tie really suits you."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph asks a stranger to tell the truth?",
     "a": [
      "The second",
      "Моля ви"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write two short messages, 120–150 words together: thank a friend and tell the friend you believe them (use ти), then thank a stranger you address politely and say you believe them (use ви).",
   "sub": "Friend part uses ти forms; stranger part uses ви forms; no mixing.",
   "use": [
    "вярвам",
    "всичко"
   ],
   "model": [
    "Здравей, Елена! Благодаря ти за всичко, което направи за мен миналата седмица. Без твоята помощ нямаше да се справя. Иван твърди, че ти си забравила да изпратиш писмото, но аз ти вярвам. Моля те, кажи му истината и не се притеснявай какво мислят другите. Ако искаш, ще дойда с теб. Обади ми се довечера! Добър ден, господине! Много Ви благодаря, че намерихте чантата ми и я донесохте в хотела. Вътре беше всичко, от което имам нужда за пътуването. Чух, че един служител на хотела Ви е задал неприятни въпроси, и много съжалявам за това. Искам да знаете, че аз Ви вярвам напълно. Моля Ви, кажете му къде намерихте чантата, за да няма недоразумения. Ако имате време, позволете ми да Ви поканя на кафе. Още веднъж благодаря за помощта Ви!",
    "Two complete messages: ти, те, твоята, кажи and обади се to the friend; Ви, намерихте, знаете, кажете and позволете to the stranger. Each thanks, says вярвам with the right pronoun and asks for the truth to be told."
   ]
  },
  "situations": [
   {
    "prompt": "A stranger tells you something. Say that you believe them, politely.",
    "criteria": [
     "Uses ви, not ти",
     "Uses вярвам"
    ],
    "model": [
     "Вярвам ви.",
     "Vyarvam vi. — I believe you."
    ],
    "evidence": [
     "Вярвам ви.",
     "Vyarvam vi. — I believe you."
    ]
   },
   {
    "prompt": "A close friend tells you something. Say that you believe them.",
    "criteria": [
     "Uses ти, not ви",
     "Uses вярвам"
    ],
    "model": [
     "Вярвам ти.",
     "Vyarvam ti. — I believe you."
    ],
    "evidence": [
     "Вярвам ти.",
     "Vyarvam ti. — I believe you."
    ]
   },
   {
    "prompt": "You ask an older stranger to tell the truth, politely.",
    "criteria": [
     "Uses Моля ви",
     "Uses the -те command кажете"
    ],
    "model": [
     "Моля ви, кажете истината.",
     "Molya vi, kazhete istinata. — Please tell the truth."
    ],
    "evidence": [
     "Моля ви, кажете истината.",
     "Molya vi, kazhete istinata. — Please tell the truth."
    ]
   },
   {
    "prompt": "You ask your friend to tell the truth.",
    "criteria": [
     "Uses Моля те",
     "Uses the command кажи, not кажете"
    ],
    "model": [
     "Моля те, кажи истината.",
     "Molya te, kazhi istinata. — Please tell the truth."
    ],
    "evidence": [
     "Моля те, кажи истината.",
     "Molya te, kazhi istinata. — Please tell the truth."
    ]
   },
   {
    "prompt": "In one task: tell your friend that you believe them, then thank a stranger very much politely.",
    "criteria": [
     "Friend part uses ти",
     "Stranger part uses ви",
     "Does not mix the two"
    ],
    "model": [
     "Вярвам ти. Много ви благодаря!",
     "Vyarvam ti. Mnogo vi blagodarya! — I believe you. Thank you very much!"
    ],
    "evidence": [
     "Много ви благодаря!",
     "Mnogo vi blagodarya! — Thank you very much!"
    ]
   }
  ]
 }
]);
