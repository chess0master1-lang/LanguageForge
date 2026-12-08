import { advBlock } from './_adv.js';

// Azerbaijani B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_AZ_3 = advBlock('az', 39, [
 {
  "level": "C1",
  "title": "Register at C1: bare commands and -ın commands with zəhmət olmasa, sən and siz",
  "goal": "Choose the bare imperative with a friend and the -ın / -in imperative with a stranger in requests with zəhmət olmasa, keep sən or siz in clauses, and switch between them in one task.",
  "can": [
   "I can ask a friend Zəhmət olmasa, mənə bir fincan çay gətir. and a stranger Zəhmət olmasa, mənə külqabı verin.",
   "I can ask Zəhmət olmasa, gülləri sula. of a friend and Zəhmət olmasa, adınızı daxil edin. of a stranger.",
   "I can say Mən bilirəm ki, sən də bilmirsən. to a friend and Mən bilirəm ki, siz də bilmirsiniz. politely."
  ],
  "words": [
   [
    "fincan",
    "cup",
    "n"
   ],
   [
    "külqabı",
    "ashtray",
    "n"
   ],
   [
    "gətir",
    "bring (to a friend)",
    "v"
   ],
   [
    "sula",
    "water (to a friend)",
    "v"
   ],
   [
    "daxil",
    "entering, in",
    "adj"
   ],
   [
    "adınızı",
    "your name (polite)",
    "n"
   ],
   [
    "gülləri",
    "the flowers",
    "n"
   ],
   [
    "bilmirsiniz",
    "you (polite) don't know",
    "v"
   ],
   [
    "məmuniyyətlə",
    "gladly",
    "adv"
   ],
   [
    "yedizdir",
    "feed (to a friend)",
    "v"
   ],
   [
    "güvənirəm",
    "I trust",
    "v"
   ],
   [
    "xəyanət",
    "betrayal",
    "n"
   ],
   [
    "dinləyin",
    "listen (polite)",
    "v"
   ],
   [
    "içəridə",
    "inside",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Register at C1: the bare command and the -ın command with zəhmət olmasa",
   "summary": "Zəhmət olmasa, mənə bir fincan çay gətir. to a friend becomes Zəhmət olmasa, mənə külqabı verin. to a stranger.",
   "body": [
    "The A2 units taught zəhmət olmasa with gözlə to a friend and gözləyin politely, and the pairs sən and siz, sənə and sizə. At C1 you meet longer requests and clauses and must hold the level through the whole sentence. Compare **Zəhmət olmasa, mənə bir fincan çay gətir.** (Please bring me a cup of tea.) with **Zəhmət olmasa, mənə külqabı verin.** (Please give me an ashtray.). The friend form is the bare stem (gətir), the polite form adds -in (verin).",
    "The same split appears with other verbs: **Zəhmət olmasa, gülləri sula.** (Please water the flowers.) to a friend, **Zəhmət olmasa, adınızı daxil edin.** (Please enter your name.) to a stranger, where the possessive -ınız also marks the polite listener. A stranger can also be told **Zəhmət olmasa, içəridə qalın.** (Please stay inside.).",
    "Inside a clause the pronoun and the verb ending move together: **Mən bilirəm ki, sən də bilmirsən.** (I know you don't know either.) with sən and -sən, against **Mən bilirəm ki, siz də bilmirsiniz.** with siz and -siniz. A polite offer can use the same polite level: **Mən məmuniyyətlə sizə kömək edərəm.** (I will gladly help you.).",
    "Do not mix the two sets inside one sentence. In a task with two listeners, such as a friend at home and a guest at the desk, use the bare command and sən for the friend and the -ın command and siz for the guest."
   ],
   "ex": [
    [
     "Zəhmət olmasa, mənə bir fincan çay gətir.",
     "Please bring me a cup of tea."
    ],
    [
     "Zəhmət olmasa, mənə külqabı verin.",
     "Please give me an ashtray."
    ],
    [
     "Zəhmət olmasa, gülləri sula.",
     "Please water the flowers."
    ],
    [
     "Zəhmət olmasa, adınızı daxil edin.",
     "Please enter your name."
    ],
    [
     "Mən bilirəm ki, sən də bilmirsən.",
     "I know you don't know either."
    ],
    [
     "Mən bilirəm ki, siz də bilmirsiniz.",
     "I know you don't know either."
    ]
   ],
   "drills": [
    [
     "Ask a friend to bring you a cup of tea.",
     [
      "Zəhmət olmasa, mənə bir fincan çay gətir."
     ]
    ],
    [
     "Ask a stranger politely to give you an ashtray.",
     [
      "Zəhmət olmasa, mənə külqabı verin."
     ]
    ],
    [
     "Ask a friend to water the flowers.",
     [
      "Zəhmət olmasa, gülləri sula."
     ]
    ],
    [
     "Politely ask a stranger to enter his name.",
     [
      "Zəhmət olmasa, adınızı daxil edin."
     ]
    ],
    [
     "Tell a friend that you know he does not know either.",
     [
      "Mən bilirəm ki, sən də bilmirsən."
     ]
    ],
    [
     "Tell a stranger politely that you know he does not know either.",
     [
      "Mən bilirəm ki, siz də bilmirsiniz."
     ]
    ]
   ],
   "mistake": [
    "Zəhmət olmasa, mənə külqabı ver. (to a stranger)",
    "Zəhmət olmasa, mənə külqabı verin.",
    "A stranger is addressed with the polite -in ending; the bare stem is for a friend."
   ]
  },
  "dialogue": {
   "title": "A hotel desk and a friend",
   "lines": [
    [
     "A",
     "Zəhmət olmasa, adınızı daxil edin.",
     "Please enter your name."
    ],
    [
     "B",
     "Zəhmət olmasa, mənə külqabı verin.",
     "Please give me an ashtray."
    ],
    [
     "A",
     "Mən məmuniyyətlə sizə kömək edərəm.",
     "I will gladly help you."
    ],
    [
     "B",
     "Zəhmət olmasa, mənə bir fincan çay gətir.",
     "Please bring me a cup of tea."
    ],
    [
     "A",
     "Zəhmət olmasa, dinləyin.",
     "Please listen."
    ],
    [
     "B",
     "Mən bilirəm ki, siz də bilmirsiniz.",
     "I know you don't know either."
    ]
   ],
   "qs": [
    {
     "q": "Which line is a request to a friend with the bare stem?",
     "a": [
      "line 4",
      "the fourth",
      "Zəhmət olmasa, mənə bir fincan çay gətir"
     ]
    },
    {
     "q": "What does A offer in line 3?",
     "a": [
      "to help",
      "to help gladly"
     ]
    }
   ]
  },
  "text": {
   "title": "Notes to a guest and to a friend",
   "kind": "Letter",
   "paras": [
    [
     "Zəhmət olmasa, adınızı daxil edin. Zəhmət olmasa, içəridə qalın.",
     "Please enter your name. Please stay inside."
    ],
    [
     "Zəhmət olmasa, mənə bir fincan çay gətir. Zəhmət olmasa, gülləri sula.",
     "Please bring me a cup of tea. Please water the flowers."
    ],
    [
     "Mən bilirəm ki, sən də bilmirsən. Mən bilirəm ki, siz də bilmirsiniz.",
     "I know you don't know either. I know you don't know either."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph asks a friend for things with bare commands?",
     "a": [
      "the second",
      "second"
     ]
    },
    {
     "q": "Which two words differ in the sentences of the third paragraph?",
     "a": [
      "sən and siz",
      "sən bilmirsən and siz bilmirsiniz"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a note of 120–150 words in two parts. First write to a guest you do not know: ask him politely to enter his name and to give you an ashtray, using zəhmət olmasa and the -ın command. Then write to a friend with the bare command and sən: ask him to water the flowers and tell him that you know he does not know either. Keep the polite level for the guest and the bare level for the friend and do not mix them inside one sentence. Write short sentences using frames from this unit and the examples. A good answer chooses the level from the listener.",
   "sub": "Uses -ın commands and adınızı for the guest and the bare command and sən for the friend.",
   "use": [
    "külqabı",
    "gülləri"
   ],
   "model": [
    "1) Hörmətli qonaq, xoş gəlmisiniz! Zəhmət olmasa, adınızı daxil edin. Sonra telefon nömrənizi yazın. Zəhmət olmasa, mənə külqabı verin. O, sizin otağınızda, masanın üstündədir. Evdə siqaret çəkməyin, balkona çıxın. Mən külqabını ora qoyacağam. Açarı özünüzdə saxlayın və çıxanda qapını bağlayın. Səhər yeməyi saat səkkizdə hazır olacaq. Sizə bir şey lazım olsa, mənə zəng edin. Yaxşı istirahət edin!  2) Salam, Elçin! Mən bu gün evə gec gələcəyəm. Zəhmət olmasa, gülləri sula. Böyük gülə çox su vermə. Sonra pəncərəni aç, amma pişiyi bayıra buraxma. Evdə yeni qonaq var. Onunla tanış ol və ona çay ver. O nə vaxt gedəcək? Mən bunu bilmirəm. Mən bilirəm ki, sən də bilmirsən. Ona görə axşam ondan soruş və mənə yaz. Soyuducuda yemək var, ac qalma. Pişiyə də yemək verməyi unutma. Mən gələndə birlikdə çay içərik. Sağ ol, dostum!",
    "The model uses the -ın command and adınızı for the guest and the bare command and sən for the friend."
   ]
  },
  "situations": [
   {
    "prompt": "You work at a hotel desk and a guest you do not know has arrived. Politely ask him to enter his name.",
    "criteria": [
     "Uses zəhmət olmasa",
     "Uses the polite -in ending and adınızı"
    ],
    "model": [
     "Zəhmət olmasa, adınızı daxil edin.",
     "Please enter your name."
    ],
    "evidence": [
     "Zəhmət olmasa, adınızı daxil edin.",
     "Please enter your name."
    ]
   },
   {
    "prompt": "You are a guest and want an ashtray from a waiter you do not know. Ask him politely to give you one.",
    "criteria": [
     "Uses zəhmət olmasa",
     "Uses the polite command verin, not ver"
    ],
    "model": [
     "Zəhmət olmasa, mənə külqabı verin.",
     "Please give me an ashtray."
    ],
    "evidence": [
     "Zəhmət olmasa, mənə külqabı verin.",
     "Please give me an ashtray."
    ]
   },
   {
    "prompt": "You are at home with a friend when a stranger from the hotel arrives. Ask your friend to water the flowers, then ask the stranger politely to enter his name.",
    "criteria": [
     "Uses the bare command sula for the friend",
     "Uses edin and adınızı for the stranger",
     "Switches level between the two sentences"
    ],
    "model": [
     "Zəhmət olmasa, gülləri sula. Zəhmət olmasa, adınızı daxil edin.",
     "Please water the flowers. Please enter your name."
    ],
    "evidence": [
     "Zəhmət olmasa, adınızı daxil edin.",
     "Please enter your name."
    ]
   }
  ]
 }
]);
