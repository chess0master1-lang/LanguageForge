import { advBlock } from './_adv.js';

// Belarusian B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_BE_3 = advBlock('be', 40, [
 {
  "level": "C1",
  "title": "Polite and informal register under pressure: friend, guest and customer service",
  "goal": "Choose between the informal imperatives and табе for a friend and the polite -це imperatives and Вам for guests, customers and officials, and switch between them within one task.",
  "can": [
   "Ask a friend Калі ласка, пачакай паўгадзіны. and a guest Калі ласка, скажыце яму пачакаць.",
   "Offer help politely with Чым я магу Вам дапамагчы? and thank with Дзякуй за Ваш ліст.",
   "Switch between Прабач and Прабачце, прыйшоў and прыйшлі, табе and Вам inside one task"
  ],
  "words": [
   [
    "паўгадзіны",
    "half an hour",
    "n"
   ],
   [
    "скажыце",
    "tell (polite)",
    "v"
   ],
   [
    "пачакаць",
    "to wait",
    "v"
   ],
   [
    "уключы",
    "turn on (informal)",
    "v"
   ],
   [
    "тэлевізар",
    "television",
    "n"
   ],
   [
    "пакажыце",
    "show (polite)",
    "v"
   ],
   [
    "іншы",
    "another",
    "adj"
   ],
   [
    "прыйшоў",
    "came (masculine, informal)",
    "v"
   ],
   [
    "прыйшлі",
    "came (plural or polite)",
    "v"
   ],
   [
    "прабач",
    "sorry (informal)",
    "v"
   ],
   [
    "прабачце",
    "sorry; excuse me (polite)",
    "v"
   ],
   [
    "магу",
    "I can",
    "v"
   ],
   [
    "можам",
    "we can",
    "v"
   ],
   [
    "запішыце",
    "write down (polite)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Polite -це and Вам against informal imperatives and табе",
   "summary": "A friend gets Калі ласка, пачакай паўгадзіны. and Мы можам табе дапамагчы.; a guest or customer gets Калі ласка, скажыце яму пачакаць. and Чым я магу Вам дапамагчы?",
   "body": [
    "The course teaches the pair in requests: **калі ласка** (please) with an informal imperative for a friend, and a more polite way for a stranger. **Калі ласка, пачакай паўгадзіны.** (Please wait half an hour) and **Калі ласка, уключы тэлевізар.** (Please turn on the TV) are addressed to one friend. **Калі ласка, скажыце яму пачакаць.** (Please tell him to wait), **Калі ласка, пакажыце мне іншы.** (Please show me another one) and **Калі ласка, запішыце, што я скажу.** (Please write down what I am going to say) end in **-це**.",
    "Thanks and apologies show the pair too: **Дзякуй, што прыйшоў.** (Thank you for coming, to one man) against **Дзякуй, што прыйшлі.** (the same, polite or plural), and **Прабач, што я пацалаваў Тома.** against **Прабачце, мне гэта не цікава.** (Sorry, I'm not interested). A stranger is asked **Прабачце, хто гэтая кабета?** (Excuse me, who is this woman?).",
    "With polite **Вы** the pronoun is capitalised as the course teaches: **Чым я магу Вам дапамагчы?** (How can I help you?), **Дзякуй за Ваш ліст.** (Thank you for your letter), **Можна паглядзець на Вашу газету?** (Can I have a look at your newspaper?) and **Добры вечар, як Вашы справы?** (Good evening, how are you?). With a friend it is **Мы можам табе дапамагчы.** (We can help you). The softest request is the question **Вы не маглі б мне дапамагчы?** (Can you help me?).",
    "A harder task changes listener inside one turn: ask the guest with **Вам** and **-це**, then turn to the friend and use **табе** and the bare imperative. Do not mix: pronoun, verb and 'please' follow the same choice."
   ],
   "ex": [
    [
     "Калі ласка, пачакай паўгадзіны.",
     "Please wait half an hour. (informal, to a friend)"
    ],
    [
     "Калі ласка, скажыце яму пачакаць.",
     "Please tell him to wait. (polite)"
    ],
    [
     "Дзякуй, што прыйшоў.",
     "Thank you for coming. (informal прыйшоў)"
    ],
    [
     "Дзякуй, што прыйшлі.",
     "Thank you for coming. (polite or plural прыйшлі)"
    ],
    [
     "Чым я магу Вам дапамагчы?",
     "How can I help you? (polite Вам)"
    ],
    [
     "Мы можам табе дапамагчы.",
     "We can help you. (informal табе)"
    ]
   ],
   "drills": [
    [
     "Say to a friend: Please wait half an hour.",
     [
      "Калі ласка, пачакай паўгадзіны."
     ]
    ],
    [
     "Say politely: Please tell him to wait.",
     [
      "Калі ласка, скажыце яму пачакаць."
     ]
    ],
    [
     "Say to a friend: Please turn on the TV.",
     [
      "Калі ласка, уключы тэлевізар."
     ]
    ],
    [
     "Say politely: Please show me another one.",
     [
      "Калі ласка, пакажыце мне іншы."
     ]
    ],
    [
     "Say politely to a customer: How can I help you?",
     [
      "Чым я магу Вам дапамагчы?"
     ]
    ],
    [
     "Say to a friend: We can help you.",
     [
      "Мы можам табе дапамагчы."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A friend and a customer",
   "lines": [
    [
     "A",
     "Чым я магу Вам дапамагчы?",
     "How can I help you? (polite Вам)"
    ],
    [
     "B",
     "Калі ласка, пакажыце мне іншы.",
     "Please show me another one. (polite)"
    ],
    [
     "A",
     "Дзякуй, што прыйшлі.",
     "Thank you for coming. (polite or plural прыйшлі)"
    ],
    [
     "B",
     "Калі ласка, пачакай паўгадзіны.",
     "Please wait half an hour. (informal, to a friend)"
    ],
    [
     "A",
     "Мы можам табе дапамагчы.",
     "We can help you. (informal табе)"
    ],
    [
     "B",
     "Дзякуй за Ваш ліст.",
     "Thank you for your letter."
    ]
   ],
   "qs": [
    {
     "q": "Which line offers help politely?",
     "a": [
      "Чым я магу Вам дапамагчы",
      "How can I help you"
     ]
    },
    {
     "q": "Which line asks a friend to wait?",
     "a": [
      "Калі ласка, пачакай паўгадзіны",
      "Please wait half an hour"
     ]
    }
   ]
  },
  "text": {
   "title": "Вам and табе",
   "kind": "Article",
   "paras": [
    [
     "Калі ласка, пачакай паўгадзіны. Калі ласка, скажыце яму пачакаць.",
     "Please wait half an hour. (informal, to a friend) Please tell him to wait. (polite)"
    ],
    [
     "Дзякуй, што прыйшоў. Дзякуй, што прыйшлі.",
     "Thank you for coming. (informal прыйшоў) Thank you for coming. (polite or plural прыйшлі)"
    ],
    [
     "Прабач, што я пацалаваў Тома. Прабачце, мне гэта не цікава.",
     "I'm sorry that I kissed Tom. (informal прабач) Sorry, I'm not interested. (polite прабачце)"
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph contrasts an informal and a polite request to wait?",
     "a": [
      "the first"
     ]
    },
    {
     "q": "Which paragraph contrasts informal and polite apologies?",
     "a": [
      "the third"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short scene with two parts (120–150 words). First greet a customer, offer help politely and ask politely that he show you another one. Then speak to a friend: ask him to wait and tell him you can help him. Keep the polite and informal forms apart.",
   "sub": "A good answer uses Вам and -це imperatives for the customer, and табе and the bare imperative for the friend.",
   "use": [
    "пакажыце",
    "пачакаць"
   ],
   "model": [
    "1) У майстэрні. — Добры дзень! Праходзьце, калі ласка. Чым я магу Вам дапамагчы? — Вітаю! У мяне зламаўся гадзіннік. Ён спыніўся ўчора ўвечары. Вось чэк. — Дзякуй. На жаль, гэта не той чэк. Калі ласка, пакажыце мне іншы. — Прабачце, вось ён. — Цяпер усё добра. Рамонт будзе для Вас бясплатны. Пакіньце, калі ласка, свой нумар тэлефона, і мы Вам патэлефануем, калі гадзіннік будзе гатовы. — Вялікі дзякуй! — Калі ласка. Усяго Вам добрага!  2) Праз хвіліну заходзіць сябар. — Прывітанне, Антось! Што здарылася? — Прывітанне! Мой тэлефон не працуе, а праз дзве гадзіны ў мяне цягнік. — Не хвалюйся, мы можам табе дапамагчы. Толькі табе трэба крыху пачакаць: спачатку я павінен скончыць іншую працу. Калі ласка, пачакай паўгадзіны. Сядай вось тут і выпі кавы. — А ты паспееш? — Вядома, паспею. Дай мне тэлефон і адпачні!",
    "The model keeps the customer polite with Вам and -це forms, and the friend informal with табе and the bare imperative."
   ]
  },
  "situations": [
   {
    "prompt": "A customer arrives at your desk. Offer help politely.",
    "criteria": [
     "Uses Вам",
     "Uses a polite form"
    ],
    "model": [
     "Чым я магу Вам дапамагчы?",
     "How can I help you? (polite Вам)"
    ],
    "evidence": [
     "Чым я магу Вам дапамагчы?",
     "How can I help you? (polite Вам)"
    ]
   },
   {
    "prompt": "You ask a stranger to show you another one. Be polite.",
    "criteria": [
     "Uses калі ласка",
     "Uses the -це form пакажыце"
    ],
    "model": [
     "Калі ласка, пакажыце мне іншы.",
     "Please show me another one. (polite)"
    ],
    "evidence": [
     "Калі ласка, пакажыце мне іншы.",
     "Please show me another one. (polite)"
    ]
   },
   {
    "prompt": "You apologise to a stranger politely for not being interested.",
    "criteria": [
     "Uses Прабачце",
     "Does not use Прабач"
    ],
    "model": [
     "Прабачце, мне гэта не цікава.",
     "Sorry, I'm not interested. (polite прабачце)"
    ],
    "evidence": [
     "Прабачце, мне гэта не цікава.",
     "Sorry, I'm not interested. (polite прабачце)"
    ]
   },
   {
    "prompt": "You ask a friend to wait half an hour, then politely ask a guest to tell him to wait, in one scene.",
    "criteria": [
     "Uses пачакай for the friend",
     "Uses скажыце for the guest",
     "Switches register inside one task"
    ],
    "model": [
     "Калі ласка, пачакай паўгадзіны. Калі ласка, скажыце яму пачакаць.",
     "Please wait half an hour. (informal, to a friend) Please tell him to wait. (polite)"
    ],
    "evidence": [
     "Калі ласка, пачакай паўгадзіны. Калі ласка, скажыце яму пачакаць.",
     "Please wait half an hour. (informal, to a friend) Please tell him to wait. (polite)"
    ]
   }
  ]
 }
]);
