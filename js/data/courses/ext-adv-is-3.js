import { advBlock } from './_adv.js';

// Icelandic B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_IS_3 = advBlock('is', 38, [
 {
  "level": "C1",
  "title": "Polite and blunt register under pressure: bare commands, vinsamlegast and softened requests",
  "goal": "Choose between a bare command to a close friend, vinsamlegast plus an imperative, and a softened question with Gætirðu or Mundirðu for colleagues and strangers, and switch between them within one task.",
  "can": [
   "Tell a close friend Komdu hingað. and Komdu strax. but ask others Vinsamlegast komdu. or Vinsamlegast opnaðu dyrnar.",
   "Soften requests with Mundirðu vinsamlegast opna dyrnar?, Gætirðu hjálpað mér? and Gæti ég vinsamlegast fengið annan bjór?",
   "Use Afsakið, Gjörið svo vel and Má ég for strangers and groups, and switch register within one task"
  ],
  "words": [
   [
    "hingað",
    "here (to)",
    "adv"
   ],
   [
    "strax",
    "immediately",
    "adv"
   ],
   [
    "opnaðu",
    "open (imperative)",
    "v"
   ],
   [
    "dyrnar",
    "the door",
    "n"
   ],
   [
    "mundirðu",
    "would you",
    "v"
   ],
   [
    "opna",
    "to open",
    "v"
   ],
   [
    "gætirðu",
    "could you",
    "v"
   ],
   [
    "bjór",
    "beer",
    "n"
   ],
   [
    "salernið",
    "the toilet",
    "n"
   ],
   [
    "standa",
    "to stand",
    "v"
   ],
   [
    "fætur",
    "feet",
    "n"
   ],
   [
    "gjörðu",
    "do (singular, in the polite formula)",
    "v"
   ],
   [
    "geturðu",
    "can you",
    "v"
   ],
   [
    "klukkan",
    "the time; the clock",
    "n"
   ]
  ],
  "grammar": {
   "title": "Bare, vinsamlegast and softened requests together",
   "summary": "A bare Komdu hingað. is blunt, Vinsamlegast komdu. is polite, and Mundirðu vinsamlegast opna dyrnar? is a softened request for a stranger.",
   "body": [
    "The course shows the bare imperative as blunt: **Komdu hingað.** (Come here) and **Komdu strax.** (Come now) give an order with nothing to soften it. Adding **vinsamlegast** (please) makes the same kind of command polite: **Vinsamlegast komdu.** (Please come) and **Vinsamlegast opnaðu dyrnar.** (Open the door, please). **Vinsamlegast ekki tala svona hratt.** (Please don't speak so fast) keeps it polite when the order is negative.",
    "A request can be softened further by turning it into a question. **Mundirðu vinsamlegast opna dyrnar?** (Would you please open the door?) and **Gætirðu hjálpað mér?** (Can you help me?) use **Mundirðu** and **Gætirðu**, and **Gæti ég vinsamlegast fengið annan bjór?** (Could I get one more beer, please?) asks for something rather than commanding. With strangers the course adds **Afsakið**: **Afsakið en geturðu hjálpað mér?** (Excuse me, but can you help me?) and **Afsakið mig, hvað er klukkan?** (Excuse me, what time is it?).",
    "The polite formula **Gjörið svo vel að standa á fætur.** (Stand up, please) uses the plural ending **-ið** that the course teaches for guests and groups, while **Gjörðu svo vel að fá þér sæti.** (Please have a seat) has **Gjörðu**, the singular form with **þér**. A group is also asked with **Vinsamlegast komið inn eitt af öðru.** (Please come in one by one). **Gæti ég vinsamlegast fengið að nota salernið hjá ykkur?** (Can I use your toilet, please?) is a polite request to a household.",
    "A harder task changes the listener inside one turn. To a close friend a bare **Komdu hingað.** is acceptable; to a waiter or a colleague, switch to **vinsamlegast** or a question with **Gæti ég** and **Gætirðu**. Choose the form from who you address and keep it for the whole turn."
   ],
   "ex": [
    [
     "Komdu hingað.",
     "Come here. (bare command)"
    ],
    [
     "Vinsamlegast opnaðu dyrnar.",
     "Open the door, please."
    ],
    [
     "Mundirðu vinsamlegast opna dyrnar?",
     "Would you please open the door?"
    ],
    [
     "Gæti ég vinsamlegast fengið annan bjór?",
     "Could I get one more beer, please?"
    ],
    [
     "Gjörið svo vel að standa á fætur.",
     "Stand up, please."
    ],
    [
     "Afsakið en geturðu hjálpað mér?",
     "Excuse me, but can you help me?"
    ]
   ],
   "drills": [
    [
     "Say bluntly to a friend: Come here.",
     [
      "Komdu hingað."
     ]
    ],
    [
     "Say politely: Please come.",
     [
      "Vinsamlegast komdu."
     ]
    ],
    [
     "Ask a stranger politely: Would you please open the door?",
     [
      "Mundirðu vinsamlegast opna dyrnar?"
     ]
    ],
    [
     "Ask a waiter: Could I get one more beer, please?",
     [
      "Gæti ég vinsamlegast fengið annan bjór?"
     ]
    ],
    [
     "Say politely to a group: Please come in one by one.",
     [
      "Vinsamlegast komið inn eitt af öðru."
     ]
    ],
    [
     "Say to a stranger: Excuse me, what time is it?",
     [
      "Afsakið mig, hvað er klukkan?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A friend, a waiter and a stranger",
   "lines": [
    [
     "A",
     "Afsakið en geturðu hjálpað mér?",
     "Excuse me, but can you help me?"
    ],
    [
     "B",
     "Gætirðu hjálpað mér?",
     "Can you help me?"
    ],
    [
     "A",
     "Gæti ég vinsamlegast fengið annan bjór?",
     "Could I get one more beer, please?"
    ],
    [
     "B",
     "Komdu hingað.",
     "Come here. (bare command)"
    ],
    [
     "A",
     "Mundirðu vinsamlegast opna dyrnar?",
     "Would you please open the door?"
    ],
    [
     "B",
     "Gætirðu sagt mér hvað klukkan er?",
     "Can you tell me the time, please?"
    ]
   ],
   "qs": [
    {
     "q": "Which line is a bare command?",
     "a": [
      "Komdu hingað",
      "Come here"
     ]
    },
    {
     "q": "Which line politely asks for a drink?",
     "a": [
      "Gæti ég vinsamlegast fengið annan bjór",
      "Could I get one more beer, please"
     ]
    }
   ]
  },
  "text": {
   "title": "Blunt and polite",
   "kind": "Article",
   "paras": [
    [
     "Komdu hingað. Vinsamlegast komdu.",
     "Come here. (bare command) Please come."
    ],
    [
     "Vinsamlegast opnaðu dyrnar. Mundirðu vinsamlegast opna dyrnar?",
     "Open the door, please. Would you please open the door?"
    ],
    [
     "Afsakið en geturðu hjálpað mér? Afsakið mig, hvað er klukkan?",
     "Excuse me, but can you help me? Excuse me, what time is it?"
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph contrasts a bare command with a polite one?",
     "a": [
      "the first"
     ]
    },
    {
     "q": "Which paragraph shows Afsakið with a stranger?",
     "a": [
      "the third"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short scene (100–130 words). First tell a close friend to come here, bluntly. Then ask a stranger politely for the time, and ask a waiter politely for one more beer. Finish by asking your colleague, softly, to open the door. Keep the registers apart.",
   "sub": "A good answer uses a bare Komdu for the friend, Afsakið for the stranger, and Gæti ég vinsamlegast or Mundirðu vinsamlegast for the waiter and colleague.",
   "use": [
    "hingað",
    "dyrnar"
   ],
   "model": [
    "„Komdu hingað, Jón! Flýttu þér, við erum of sein!“ Jón er besti vinur minn, svo að ég þarf ekki að vera kurteis við hann. Úti á götu sé ég konu sem ég þekki ekki. „Afsakið mig, hvað er klukkan?“ „Hún er sjö.“ „Þakka þér kærlega fyrir.“ Síðan förum við á veitingastað og borðum fisk. Þjónninn kemur að borðinu. „Gæti ég vinsamlegast fengið annan bjór? Og gæti ég líka fengið reikninginn?“ Eftir matinn man ég að taskan mín er enn á skrifstofunni. Anna, sem vinnur með mér, er ennþá þar. „Fyrirgefðu að ég trufla þig, Anna. Mundirðu vinsamlegast opna dyrnar? Ég gleymdi lyklinum mínum heima.“ Hún opnar og brosir. Þá byrjar Jón að syngja. „Þegiðu, Jón! Sérðu ekki að hún er að vinna?“",
    "The model uses bare commands only for the friend, and Afsakið, Gæti ég vinsamlegast and Mundirðu vinsamlegast for everyone else."
   ]
  },
  "situations": [
   {
    "prompt": "A close friend is across the room. Tell him to come here, with nothing softening it.",
    "criteria": [
     "Uses the bare imperative Komdu",
     "Does not add vinsamlegast"
    ],
    "model": [
     "Komdu hingað.",
     "Come here. (bare command)"
    ],
    "evidence": [
     "Komdu hingað.",
     "Come here. (bare command)"
    ]
   },
   {
    "prompt": "You are in a cafe and want one more beer from the waiter. Ask politely.",
    "criteria": [
     "Uses Gæti ég",
     "Uses vinsamlegast"
    ],
    "model": [
     "Gæti ég vinsamlegast fengið annan bjór?",
     "Could I get one more beer, please?"
    ],
    "evidence": [
     "Gæti ég vinsamlegast fengið annan bjór?",
     "Could I get one more beer, please?"
    ]
   },
   {
    "prompt": "You ask a colleague you do not know well to open the door. Soften the request.",
    "criteria": [
     "Uses Mundirðu",
     "Includes vinsamlegast"
    ],
    "model": [
     "Mundirðu vinsamlegast opna dyrnar?",
     "Would you please open the door?"
    ],
    "evidence": [
     "Mundirðu vinsamlegast opna dyrnar?",
     "Would you please open the door?"
    ]
   },
   {
    "prompt": "You first order a friend to come here, then ask the waiter politely for a beer, in one scene.",
    "criteria": [
     "Uses Komdu for the friend",
     "Uses Gæti ég vinsamlegast for the waiter",
     "Switches register inside one task"
    ],
    "model": [
     "Komdu hingað. Gæti ég vinsamlegast fengið annan bjór?",
     "Come here. (bare command) Could I get one more beer, please?"
    ],
    "evidence": [
     "Komdu hingað. Gæti ég vinsamlegast fengið annan bjór?",
     "Come here. (bare command) Could I get one more beer, please?"
    ]
   }
  ]
 }
]);
