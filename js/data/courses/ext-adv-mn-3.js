import { advBlock } from './_adv.js';

// Mongolian B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MN_3 = advBlock('mn', 35, [
 {
  "level": "C1",
  "title": "Register in practice: чи and та across a whole exchange",
  "goal": "Keep чи or та consistent in pronoun, linked form and request ending through a whole exchange, and switch when the listener changes.",
  "can": [
   "I can ask Чи зүгээр үү? to a friend and Та зүгээр үү? politely.",
   "I can say Би чамд итгэдэг. and Би танд итгэж байна., and ask Та надад тусалж болох уу?",
   "I can soften a request with -аарай / -ээрэй: Түр хүлээгээрэй. and switch register inside one task."
  ],
  "words": [
   [
    "итгэх",
    "to trust, to believe",
    "v",
    "itgex"
   ],
   [
    "туслах",
    "to help",
    "v",
    "tuslax"
   ],
   [
    "тусалж",
    "helping (converb)",
    "v",
    "tusalj"
   ],
   [
    "уучлаарай",
    "please forgive, excuse me",
    "v",
    "uučlaarai"
   ],
   [
    "англиар",
    "in English",
    "adv",
    "angliar"
   ],
   [
    "ярьдаг",
    "speaks, habitually speaks",
    "v",
    "yardag"
   ],
   [
    "зүгээр",
    "all right, fine",
    "adj",
    "zügeer"
   ],
   [
    "хаагаарай",
    "please close",
    "v",
    "khaagaarai"
   ],
   [
    "хаалга",
    "door",
    "n",
    "xaalga"
   ],
   [
    "байшин",
    "house",
    "n",
    "baišin"
   ],
   [
    "түр",
    "for a moment",
    "adv",
    "tür"
   ]
  ],
  "grammar": {
   "title": "Choosing чи or та across a whole exchange",
   "summary": "Чи зүгээр үү? asks a friend and Та зүгээр үү? asks someone addressed politely.",
   "body": [
    "The course already teaches informal **чи** and polite **та** and their linked forms. This unit applies them to a whole exchange, where the pronoun, the case form and the request ending must all agree with the listener. Compare **Чи зүгээр үү?** (Are you all right?, informal) with **Та зүгээр үү?** (polite), and **Чи хаана байна вэ?** with **Та хаана байна вэ?** (Where are you?).",
    "The linked forms follow the pronoun: **Би чамд итгэдэг.** (I trust you.) uses чамд with чи, while **Би танд итгэж байна.** uses танд with та. In the same way a polite offer or request uses та and its forms: **Би танд туслах уу?** (Shall I help you?), **Та надад тусалж болох уу?** (Could you help me?), **Та англиар ярьдаг уу?** (Do you speak English?).",
    "Requests are softened with the endings taught earlier: **Түр хүлээгээрэй.** (Please wait a moment.) and **Хаалга хаагаарай.** (Please close the door.) use -ээрэй / -аарай, as does **Намайг уучлаарай.** (Excuse me.).",
    "When one task has two listeners, choose the form for each sentence and do not mix them: чи and чамд with a friend, та and танд with a person you address politely."
   ],
   "ex": [
    [
     "Чи зүгээр үү?",
     "chi zügeer üü? — Are you all right? (informal)"
    ],
    [
     "Та зүгээр үү?",
     "ta zügeer üü? — Are you all right? (polite)"
    ],
    [
     "Чи хаана байна вэ?",
     "chi khaana baina ve? — Where are you? (informal)"
    ],
    [
     "Та хаана байна вэ?",
     "ta khaana baina ve? — Where are you? (polite)"
    ],
    [
     "Би чамд итгэдэг.",
     "bi chamd itgedeg. — I trust you. (informal)"
    ],
    [
     "Би танд итгэж байна.",
     "bi tand itgej baina. — I trust you. (polite)"
    ],
    [
     "Түр хүлээгээрэй.",
     "tür khüleegeerei. — Please wait a moment. (polite request with -ээрэй)"
    ]
   ],
   "drills": [
    [
     "Ask a friend: Are you all right?",
     [
      "Чи зүгээр үү?"
     ]
    ],
    [
     "Ask a person politely: Where are you?",
     [
      "Та хаана байна вэ?"
     ]
    ],
    [
     "Tell a friend: I trust you.",
     [
      "Би чамд итгэдэг."
     ]
    ],
    [
     "Tell a person politely: I trust you.",
     [
      "Би танд итгэж байна."
     ]
    ],
    [
     "Ask a person politely: Could you help me?",
     [
      "Та надад тусалж болох уу?"
     ]
    ],
    [
     "Ask a person politely: Shall I help you?",
     [
      "Би танд туслах уу?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Asking a stranger for help",
   "lines": [
    [
     "A",
     "Намайг уучлаарай.",
     "namaig uuchlaarai. — Excuse me. (polite request with -аарай)"
    ],
    [
     "B",
     "Та зүгээр үү?",
     "ta zügeer üü? — Are you all right? (polite)"
    ],
    [
     "A",
     "Та надад тусалж болох уу?",
     "ta nadad tusalj bolokh uu? — Could you help me? (polite)"
    ],
    [
     "B",
     "Тийм. Түр хүлээгээрэй.",
     "tiim. tür khüleegeerei. — Yes. Please wait a moment."
    ],
    [
     "A",
     "Та англиар ярьдаг уу?",
     "ta angliar yardag uu? — Do you speak English? (polite)"
    ],
    [
     "B",
     "Тийм.",
     "tiim. — Yes."
    ],
    [
     "A",
     "Би танд итгэж байна.",
     "bi tand itgej baina. — I trust you. (polite)"
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun does the first speaker use for the other person?",
     "a": [
      "та",
      "ta"
     ]
    },
    {
     "q": "What does the second speaker ask the first to do?",
     "a": [
      "wait a moment",
      "to wait"
     ]
    }
   ]
  },
  "text": {
   "title": "Three short notes: a friend, a guest and a request",
   "kind": "Letter",
   "paras": [
    [
     "Чи зүгээр үү? Чи хаана байна вэ?",
     "chi zügeer üü? chi khaana baina ve? — Are you all right? (informal) Where are you? (informal)"
    ],
    [
     "Та зүгээр үү? Та хаана байна вэ?",
     "ta zügeer üü? ta khaana baina ve? — Are you all right? (polite) Where are you? (polite)"
    ],
    [
     "Намайг уучлаарай. Түр хүлээгээрэй.",
     "namaig uuchlaarai. tür khüleegeerei. — Excuse me. (polite request with -аарай) Please wait a moment. (polite request with -ээрэй)"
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
     "q": "Which ending marks the polite request in the third note?",
     "a": [
      "-ээрэй",
      "хүлээгээрэй"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 120–150 words in two parts. First tell a friend you trust him and ask if he is all right, with чи forms. Then speak politely to an older guest: ask if she is all right, say you trust her, and ask her to wait a moment.",
   "sub": "A good answer keeps чи and чамд for the friend, uses та and танд for the guest, and ends the request with -ээрэй.",
   "use": [
    "түр",
    "итгэх"
   ],
   "model": [
    "Сайн уу, Бат аа? Чи зүгээр үү? Чи өнөөдөр бараг юм ярьсангүй. Чамд ямар нэгэн асуудал байвал надад хэл. Би чамд итгэдэг. Чамд итгэх амархан, учир нь чи үргэлж үнэнээ хэлдэг. Чи ч бас надад итгэж болно, би хэнд ч хэлэхгүй. Маргааш чи завтай юу? Манай гэрт ир, хамт хоол идье. Битгий санаа зов, бүх зүйл сайхан болно. Сайн байна уу, Дулмаа гуай? Манай буудалд тавтай морилно уу. Та хол замаас ирсэн байна. Та зүгээр үү? Та ядарсангүй юу? Та энд суугаарай, би танд халуун цай авчирч өгье. Та өрөөнийхөө мөнгийг маргааш төлж болно. Би танд итгэж байна. Таны цүнхийг би өрөөнд тань оруулж өгье. Танд өөр юм хэрэгтэй бол надад хэлээрэй. Одоо таны өрөөг цэвэрлэж байна. Уучлаарай, та энд түр хүлээгээрэй.",
    "The first part keeps чи, чамд and bare commands (хэл, ир) for the friend; the second switches to гуай, та, танд, таны and polite -аарай/-ээрэй requests for the guest."
   ]
  },
  "situations": [
   {
    "prompt": "You are at an office and speak to an older stranger. Ask her politely whether she could help you.",
    "criteria": [
     "Uses the polite pronoun та",
     "Uses надад with the polite question"
    ],
    "model": [
     "Та надад тусалж болох уу?",
     "ta nadad tusalj bolokh uu? — Could you help me? (polite)"
    ],
    "evidence": [
     "Та надад тусалж болох уу?",
     "ta nadad tusalj bolokh uu? — Could you help me? (polite)"
    ]
   },
   {
    "prompt": "Your friend has just arrived. Ask him where he is.",
    "criteria": [
     "Uses the informal pronoun чи",
     "Does not use the polite та"
    ],
    "model": [
     "Чи хаана байна вэ?",
     "chi khaana baina ve? — Where are you? (informal)"
    ],
    "evidence": [
     "Чи хаана байна вэ?",
     "chi khaana baina ve? — Where are you? (informal)"
    ]
   },
   {
    "prompt": "Tell a friend that you trust him, then politely offer help to an older stranger.",
    "criteria": [
     "Uses чамд for the friend",
     "Uses танд for the stranger",
     "Switches register between the two sentences"
    ],
    "model": [
     "Би чамд итгэдэг. Би танд туслах уу?",
     "bi chamd itgedeg. bi tand tuslakh uu? — I trust you. (informal) Shall I help you? (polite)"
    ],
    "evidence": [
     "Би чамд итгэдэг. Би танд туслах уу?",
     "bi chamd itgedeg. bi tand tuslakh uu? — I trust you. (informal) Shall I help you? (polite)"
    ]
   }
  ]
 }
]);
