import { advBlock } from './_adv.js';

// Welsh B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_CY_2 = advBlock('cy', 52, [
 {
  "level": "A1",
  "title": "Dw i ddim yn, nid, does … ddim: saying no",
  "goal": "Say what you do not do, do not know or do not have, and say who you are not.",
  "can": [
   "Say I don't with Dw i ddim yn deall and Dydw i ddim yn cysgu.",
   "Say they don't with Dydyn nhw ddim yn dod, and I don't have with Does gen i ddim arian.",
   "Say I'm not … with Nid Tom ydw i and answer Dim, diolch."
  ],
  "words": [
   [
    "dim",
    "no, none, not any",
    "particle"
   ],
   [
    "nid",
    "not (before a name or noun)",
    "particle"
   ],
   [
    "dydw i ddim",
    "I am not",
    "phrase"
   ],
   [
    "dw i ddim",
    "I am not, I do not",
    "phrase"
   ],
   [
    "dydyn nhw ddim",
    "they are not",
    "phrase"
   ],
   [
    "does gen i ddim",
    "I do not have",
    "phrase"
   ],
   [
    "neb",
    "nobody, no one",
    "pron"
   ],
   [
    "deall",
    "to understand",
    "v"
   ],
   [
    "gwybod",
    "to know",
    "v"
   ],
   [
    "cysgu",
    "to sleep",
    "v"
   ],
   [
    "brys",
    "hurry, rush",
    "n"
   ],
   [
    "cwrw",
    "beer",
    "n"
   ],
   [
    "dwpsyn",
    "an idiot",
    "n"
   ]
  ],
  "grammar": {
   "title": "Saying no: dw i ddim yn, nid and does … ddim",
   "summary": "To say you do not do something put ddim before yn: Dw i ddim yn deall. (I don't understand.)",
   "body": [
    "To say what you **do not do**, put **ddim** after the subject and before **yn**: **Dw i ddim yn deall.** (I don't understand.) and **Dw i ddim yn gwybod.** (I don't know.) A longer form begins **Dydw i ddim yn …**: **Dydw i ddim yn cysgu.** (I'm not sleeping.)",
    "For other subjects the first word changes but **ddim yn** stays: **Dydyn nhw ddim yn dod.** (They are not coming.) And with **Dan ni**: **Dan ni ddim yn yfed llaeth.** (We don't drink milk.)",
    "To say **who or what you are not**, use **nid** before the noun: **Nid Tom ydw i.** (I'm not Tom.) **Nid oes cwrw yma.** (There is no beer here.)",
    "To say you **have nothing**, use **Does gen i ddim …**: **Does gen i ddim arian.** (I don't have money.) **Doedd neb yn gwybod.** (No one knew.) A short refusal is **Dim, diolch.** (No, thank you.)"
   ],
   "ex": [
    [
     "Dw i ddim yn deall.",
     "I don't understand."
    ],
    [
     "Dw i ddim yn gwybod.",
     "I don't know."
    ],
    [
     "Dydw i ddim yn cysgu.",
     "I'm not sleeping."
    ],
    [
     "Dydyn nhw ddim yn dod.",
     "They are not coming."
    ],
    [
     "Nid Tom ydw i.",
     "I'm not Tom."
    ],
    [
     "Does gen i ddim arian.",
     "I don't have money."
    ]
   ],
   "drills": [
    [
     "Say in Welsh: I don't understand.",
     [
      "Dw i ddim yn deall."
     ]
    ],
    [
     "Say in Welsh: I don't know.",
     [
      "Dw i ddim yn gwybod."
     ]
    ],
    [
     "Say in Welsh (long form): I'm not sleeping.",
     [
      "Dydw i ddim yn cysgu."
     ]
    ],
    [
     "Say in Welsh: They are not coming.",
     [
      "Dydyn nhw ddim yn dod."
     ]
    ],
    [
     "Say in Welsh: I'm not Tom.",
     [
      "Nid Tom ydw i."
     ]
    ],
    [
     "Say in Welsh: I don't have money.",
     [
      "Does gen i ddim arian."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Dim, diolch",
   "lines": [
    [
     "A",
     "Wyt ti'n deall?",
     "Do you understand?"
    ],
    [
     "B",
     "Dw i ddim yn deall.",
     "I don't understand."
    ],
    [
     "A",
     "Wyt ti'n cysgu?",
     "Are you sleeping?"
    ],
    [
     "B",
     "Dydw i ddim yn cysgu.",
     "I'm not sleeping."
    ],
    [
     "A",
     "Oes gen ti arian?",
     "Do you have money?"
    ],
    [
     "B",
     "Does gen i ddim arian.",
     "I don't have money."
    ],
    [
     "A",
     "Dim brys.",
     "There's no rush."
    ],
    [
     "B",
     "Dim, diolch.",
     "No, thank you."
    ]
   ],
   "qs": [
    {
     "q": "Is B sleeping?",
     "a": [
      "no",
      "B is not sleeping"
     ]
    },
    {
     "q": "Does B have money?",
     "a": [
      "no",
      "B does not have money"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to six short sentences saying what you do not do. Say one thing you do not understand or know, one thing you are not doing, and one thing you do not have. Use only the patterns of this unit.",
   "sub": "A good answer uses dw i ddim yn or dydw i ddim yn for what you do not do, and does gen i ddim for what you do not have.",
   "use": [
    "dw i ddim",
    "does gen i ddim"
   ],
   "model": [
    "Dw i ddim yn deall. Dw i ddim yn gwybod. Dydw i ddim yn cysgu. Does gen i ddim arian. Dim brys.",
    "The model uses dw i ddim yn twice, the long form dydw i ddim yn and does gen i ddim."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Ti or chi: informal and polite questions",
  "goal": "Choose the informal ti or the polite chi forms when you ask someone a question.",
  "can": [
   "Ask an informal question with wyt ti: Sut wyt ti? Wyt ti'n siarad Saesneg?",
   "Ask a polite question with ydych chi or dych chi: Sut dych chi? Ydych chi'n siarad Saesneg?",
   "Ask about possession in both registers: Oes gen ti …? Oes gennych chi …?"
  ],
  "words": [
   [
    "wyt ti",
    "you are (informal)",
    "phrase"
   ],
   [
    "ydych chi",
    "you are (polite)",
    "phrase"
   ],
   [
    "dych chi",
    "you are (polite, short form)",
    "phrase"
   ],
   [
    "dach chi",
    "you are (polite, short form)",
    "phrase"
   ],
   [
    "gen ti",
    "you have (informal)",
    "phrase"
   ],
   [
    "gennych chi",
    "you have (polite)",
    "phrase"
   ],
   [
    "Saesneg",
    "English (language)",
    "n"
   ],
   [
    "cerddoriaeth",
    "music",
    "n"
   ],
   [
    "garddio",
    "gardening",
    "v"
   ],
   [
    "gofod",
    "space",
    "n"
   ],
   [
    "adnabod",
    "to know (a person)",
    "v"
   ],
   [
    "unrhyw lyfrau",
    "any books",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Informal and polite “you” in questions: ti and chi",
   "summary": "The informal Sut wyt ti? becomes polite as Sut dych chi? (How are you?)",
   "body": [
    "Welsh has an informal “you”, **ti**, and a polite “you”, **chi**; the corpus shows the same question in both registers. Informal: **Sut wyt ti?** Polite: **Sut dych chi?** Both mean “How are you?”",
    "In yes/no questions the verb changes with the pronoun. Informal: **Wyt ti'n siarad Saesneg?** Polite: **Ydych chi'n siarad Saesneg?** (Do you speak English?) Similarly **Wyt ti'n hoffi garddio?** and **Dych chi'n hoffi garddio?** (Do you like gardening?)",
    "For “do you have”, informal uses **gen ti** and polite uses **gennych chi**: **Oes gen ti unrhyw lyfrau am Armenia?** and **Oes gennych chi unrhyw lyfrau am Armenia?**",
    "Keep the same register throughout a conversation: **wyt ti** goes with **ti**, and **ydych / dych chi** goes with **chi**. Politeness in Welsh pronouns is a two-way distinction (WALS), so choose one."
   ],
   "ex": [
    [
     "Sut wyt ti?",
     "How are you?"
    ],
    [
     "Sut dych chi?",
     "How are you?"
    ],
    [
     "Wyt ti'n siarad Saesneg?",
     "Do you speak English?"
    ],
    [
     "Ydych chi'n siarad Saesneg?",
     "Do you speak English?"
    ],
    [
     "Oes gen ti unrhyw lyfrau am Armenia?",
     "Do you have any books about Armenia?"
    ],
    [
     "Oes gennych chi unrhyw lyfrau am Armenia?",
     "Do you have any books about Armenia?"
    ]
   ],
   "drills": [
    [
     "Ask a friend (informal): How are you?",
     [
      "Sut wyt ti?"
     ]
    ],
    [
     "Ask politely (chi): How are you?",
     [
      "Sut dych chi?"
     ]
    ],
    [
     "Ask a friend (informal): Do you speak English?",
     [
      "Wyt ti'n siarad Saesneg?"
     ]
    ],
    [
     "Ask politely (chi): Do you speak English?",
     [
      "Ydych chi'n siarad Saesneg?"
     ]
    ],
    [
     "Ask a friend (informal): Do you have any books about Armenia?",
     [
      "Oes gen ti unrhyw lyfrau am Armenia?"
     ]
    ],
    [
     "Ask politely (chi): Do you have any books about Armenia?",
     [
      "Oes gennych chi unrhyw lyfrau am Armenia?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Esgusodwch fi: a polite exchange",
   "lines": [
    [
     "A",
     "Esgusodwch fi. Ydych chi'n siarad Saesneg?",
     "Excuse me. Do you speak English?"
    ],
    [
     "B",
     "Dw i'n siarad Cymraeg.",
     "I speak Welsh."
    ],
    [
     "A",
     "Un o ble dych chi?",
     "Where are you from?"
    ],
    [
     "B",
     "Dw i'n byw yn Nhokyo.",
     "I live in Tokyo."
    ],
    [
     "A",
     "Dych chi'n hoffi garddio?",
     "Do you like gardening?"
    ],
    [
     "B",
     "Dw i'n hoffi garddio. Ydych chi'n hoffi garddio?",
     "I like gardening. Do you like gardening?"
    ]
   ],
   "qs": [
    {
     "q": "Which register does A use?",
     "a": [
      "polite",
      "chi"
     ]
    },
    {
     "q": "Where does B live?",
     "a": [
      "Tokyo"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You meet an older stranger at a reception and ask how they are.",
    "criteria": [
     "Uses the polite pronoun chi",
     "Uses the verb form dych, not wyt"
    ],
    "model": [
     "Sut dych chi?",
     "How are you?"
    ],
    "evidence": [
     "Sut dych chi?",
     "How are you?"
    ]
   },
   {
    "prompt": "You ask a friend your own age whether they speak English.",
    "criteria": [
     "Uses the informal pronoun ti",
     "Uses wyt, not ydych"
    ],
    "model": [
     "Wyt ti'n siarad Saesneg?",
     "Do you speak English?"
    ],
    "evidence": [
     "Wyt ti'n siarad Saesneg?",
     "Do you speak English?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Ti or chi: informal and polite past, advice and possession",
  "goal": "Use the informal or polite form for what you saw, what someone should do and what someone has.",
  "can": [
   "Say you saw in both registers: Gwelaist ti / Gwelsoch chi.",
   "Give advice in both registers: Dylet ti / Dylech chi wrando.",
   "Use dy (informal) or eich (polite) before a noun: dy waith cartref / eich gwaith cartref."
  ],
  "words": [
   [
    "gwelaist ti",
    "you saw (informal)",
    "phrase"
   ],
   [
    "gwelsoch chi",
    "you saw (polite)",
    "phrase"
   ],
   [
    "dylet ti",
    "you should (informal)",
    "phrase"
   ],
   [
    "dylech chi",
    "you should (polite)",
    "phrase"
   ],
   [
    "gyrhaeddaist ti",
    "you arrived (informal)",
    "phrase"
   ],
   [
    "gyraeddasoch chi",
    "you arrived (polite)",
    "phrase"
   ],
   [
    "ormod o ffilmiau",
    "too many films",
    "phrase"
   ],
   [
    "gwlad dramor",
    "a foreign country",
    "phrase"
   ],
   [
    "erioed",
    "ever",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Informal and polite “you” in the past, advice and possession",
   "summary": "Gwelaist ti ormod o ffilmiau. becomes polite as Gwelsoch chi ormod o ffilmiau. (You've seen too many movies.)",
   "body": [
    "The informal and polite registers differ in the past tense endings. Informal ends in **-aist** with **ti**: **Gwelaist ti ormod o ffilmiau.** Polite ends in **-soch** with **chi**: **Gwelsoch chi ormod o ffilmiau.** (You've seen too many movies.) The same split appears in **Pryd gyrhaeddaist ti yno?** and **Pryd gyraeddasoch chi yno?** (When did you arrive there?)",
    "For advice the informal form is **dylet ti** and the polite form is **dylech chi**: **Dylet ti wrando ar dy imâm.** and **Dylech chi wrando ar eich imâm.** (You should listen to your imam.)",
    "The word for “your” also changes: **dy** is informal and **eich** is polite. Compare **dy imâm** with **eich imâm**, and **Cyflwyna dy waith cartref ar ddydd Llun.** with **Cyflwynwch eich gwaith cartref ar ddydd Llun.** (Submit your homework on Monday.)",
    "In the present perfect the verb is **wyt ti** or **dych chi**: **Wyt ti erioed wedi ymweld â gwlad dramor?** and **Dych chi erioed wedi ymweld â gwlad dramor?** (Have you ever visited a foreign country?) Choose one register and keep it in the whole sentence."
   ],
   "ex": [
    [
     "Gwelaist ti ormod o ffilmiau.",
     "You've seen too many movies."
    ],
    [
     "Gwelsoch chi ormod o ffilmiau.",
     "You've seen too many movies."
    ],
    [
     "Dylet ti wrando ar dy imâm.",
     "You should listen to your imam."
    ],
    [
     "Dylech chi wrando ar eich imâm.",
     "You should listen to your imam."
    ],
    [
     "Wyt ti erioed wedi ymweld â gwlad dramor?",
     "Have you ever visited a foreign country?"
    ],
    [
     "Dych chi erioed wedi ymweld â gwlad dramor?",
     "Have you ever visited a foreign country?"
    ]
   ],
   "drills": [
    [
     "Say to a friend (informal): You've seen too many movies.",
     [
      "Gwelaist ti ormod o ffilmiau."
     ]
    ],
    [
     "Say politely (chi): You've seen too many movies.",
     [
      "Gwelsoch chi ormod o ffilmiau."
     ]
    ],
    [
     "Say to a friend (informal): You should listen to your imam.",
     [
      "Dylet ti wrando ar dy imâm."
     ]
    ],
    [
     "Say politely (chi): You should listen to your imam.",
     [
      "Dylech chi wrando ar eich imâm."
     ]
    ],
    [
     "Ask a friend (informal): Have you ever visited a foreign country?",
     [
      "Wyt ti erioed wedi ymweld â gwlad dramor?"
     ]
    ],
    [
     "Ask politely (chi): Have you ever visited a foreign country?",
     [
      "Dych chi erioed wedi ymweld â gwlad dramor?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Rhwng ffrindiau: between friends",
   "lines": [
    [
     "A",
     "Gwelaist ti ormod o ffilmiau.",
     "You've seen too many movies."
    ],
    [
     "B",
     "Dw i'n deall.",
     "I understand."
    ],
    [
     "A",
     "Dylet ti wneud dy waith cartref nawr.",
     "You should do your homework now."
    ],
    [
     "B",
     "Oes gen ti unrhyw lyfrau am Armenia?",
     "Do you have any books about Armenia?"
    ],
    [
     "A",
     "Oes.",
     "Yes."
    ],
    [
     "B",
     "Diolch.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What should B do now?",
     "a": [
      "homework",
      "do his homework"
     ]
    },
    {
     "q": "Which register do the speakers use?",
     "a": [
      "informal",
      "ti"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You tell your younger brother that he should listen to his imam.",
    "criteria": [
     "Uses dylet ti",
     "Uses dy, not eich"
    ],
    "model": [
     "Dylet ti wrando ar dy imâm.",
     "You should listen to your imam."
    ],
    "evidence": [
     "Dylet ti wrando ar dy imâm.",
     "You should listen to your imam."
    ]
   },
   {
    "prompt": "You advise a respected elderly visitor that he should listen to his imam.",
    "criteria": [
     "Uses dylech chi",
     "Uses eich, not dy"
    ],
    "model": [
     "Dylech chi wrando ar eich imâm.",
     "You should listen to your imam."
    ],
    "evidence": [
     "Dylech chi wrando ar eich imâm.",
     "You should listen to your imam."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Register: full and short spoken forms",
  "goal": "Recognise and choose between the full forms and the short spoken forms of the same sentence.",
  "can": [
   "Choose between ydych chi, dych chi and dach chi: Ydych chi eisiau mynd i'r gofod? / Dych chi eisiau mynd i'r gofod?",
   "Contrast the formal Mae gennyf lyfr with the spoken Mae llyfr gen i.",
   "Contrast Rwy'n and Dw i'n: Rwy'n gweithio mewn banc."
  ],
  "words": [
   [
    "gennyf",
    "I have (formal)",
    "phrase"
   ],
   [
    "gen i",
    "I have (spoken)",
    "phrase"
   ],
   [
    "rwy'n",
    "I am (formal)",
    "phrase"
   ],
   [
    "rydw i'n",
    "I am (full form)",
    "phrase"
   ],
   [
    "dw i'n",
    "I am (short spoken form)",
    "phrase"
   ],
   [
    "dan ni",
    "we are (short spoken form)",
    "phrase"
   ],
   [
    "dyn ni",
    "we are (short spoken form)",
    "phrase"
   ],
   [
    "yr Eidal",
    "Italy",
    "n"
   ]
  ],
  "grammar": {
   "title": "Register: full forms and short spoken forms",
   "summary": "Ydych chi eisiau mynd i'r gofod? (full form) can be said as Dych chi eisiau mynd i'r gofod? or Dach chi eisiau mynd i'r gofod? (Do you want to go to space?)",
   "body": [
    "The same sentence exists in a full form and in shorter spoken forms. For the polite “you are” the full form is **ydych chi** and the spoken forms are **dych chi** and **dach chi**. The corpus gives all three: **Ydych chi eisiau mynd i'r gofod?**, **Dych chi eisiau mynd i'r gofod?** and **Dach chi eisiau mynd i'r gofod?** (Do you want to go to space?) The spoken forms drop the opening **yd-**.",
    "The same applies to a question word: **Pryd ydych chi'n mynd yn ôl i'r Eidal?** (full form) and **Pryd dach chi'n mynd yn ôl i'r Eidal?** or **Pryd dych chi'n mynd yn ôl i'r Eidal?** (When are you going back to Italy?)",
    "For “I”, **Rydw i'n** and **Rwy'n** are the fuller forms and **Dw i'n** is the short spoken form: **Rwy'n gweithio mewn banc.** (I work in a bank.) and **Dw i'n gweithio mewn ysgol Gymraeg.** (I work in a Welsh school.) For “we” the short forms are **Dyn ni** and **Dan ni**: **Dyn ni'n chwarae yn yr ardd.** (We're playing in the garden.)",
    "“I have” shows the same split. The formal construction is **Mae gennyf lyfr.** and the spoken one is **Mae llyfr gen i.** (I have a book.) Use the full forms in careful writing and the short forms in speech, and do not mix them in one sentence."
   ],
   "ex": [
    [
     "Ydych chi eisiau mynd i'r gofod?",
     "Do you want to go to space?"
    ],
    [
     "Dych chi eisiau mynd i'r gofod?",
     "Do you want to go to space?"
    ],
    [
     "Dach chi eisiau mynd i'r gofod?",
     "Do you want to go to space?"
    ],
    [
     "Pryd ydych chi'n mynd yn ôl i'r Eidal?",
     "When are you going back to Italy?"
    ],
    [
     "Mae gennyf lyfr.",
     "I have a book."
    ],
    [
     "Mae llyfr gen i.",
     "I have a book."
    ]
   ],
   "drills": [
    [
     "Ask in the full form (ydych): Do you want to go to space?",
     [
      "Ydych chi eisiau mynd i'r gofod?"
     ]
    ],
    [
     "Ask in the short form with dych: Do you want to go to space?",
     [
      "Dych chi eisiau mynd i'r gofod?"
     ]
    ],
    [
     "Ask in the short form with dach: Do you want to go to space?",
     [
      "Dach chi eisiau mynd i'r gofod?"
     ]
    ],
    [
     "Ask in the full form (ydych): When are you going back to Italy?",
     [
      "Pryd ydych chi'n mynd yn ôl i'r Eidal?"
     ]
    ],
    [
     "Say in the formal construction (gennyf): I have a book.",
     [
      "Mae gennyf lyfr."
     ]
    ],
    [
     "Say in the spoken construction (gen i): I have a book.",
     [
      "Mae llyfr gen i."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Pwy ydych chi?",
   "lines": [
    [
     "A",
     "Esgusodwch fi, ond pwy ydych chi?",
     "Excuse me, who are you?"
    ],
    [
     "B",
     "Tom dw i.",
     "I'm Tom."
    ],
    [
     "A",
     "Sut dych chi, Tom?",
     "How are you, Tom?"
    ],
    [
     "B",
     "Dw i'n teimlo'n hapus.",
     "I feel happy."
    ],
    [
     "A",
     "Ydych chi'n deall?",
     "Do you understand?"
    ],
    [
     "B",
     "Dw i'n deall.",
     "I understand."
    ]
   ],
   "qs": [
    {
     "q": "Which form does A use in the first line: full or short?",
     "a": [
      "full",
      "ydych"
     ]
    },
    {
     "q": "Which form does A use in the third line: full or short?",
     "a": [
      "short",
      "dych"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100–130 words in short sentences: what you say when you meet a stranger on a train. First greet the stranger politely, asking where they are from and whether they speak Welsh. Then say several things about yourself in the spoken form, and ask two more polite questions. Use only the patterns of this unit.",
   "sub": "A good answer uses ydych chi or dych chi consistently for the stranger, and dw i'n for yourself, and does not mix registers within a sentence.",
   "use": [],
   "model": [
    "Bore da. Esgusodwch fi, ond o ble ydych chi'n dod? Ydych chi'n siarad Cymraeg? Mae'n braf cwrdd â chi. Tom dw i. Dw i'n dod o Loegr, ond nawr dw i'n byw yng Nghaerdydd. Dw i'n gweithio mewn banc yn y ddinas. Dw i'n dysgu Cymraeg bob dydd ar y trên, ac mae llyfr newydd gen i. Dw i'n hoffi siarad Cymraeg gyda phobl newydd. Dw i'n hoffi garddio hefyd, ac mae gardd fach gen i. Ydych chi'n hoffi garddio? Oes gennych chi ardd? Dw i'n hoffi cerddoriaeth, ac mae cyngerdd yn y dref heno. Dw i'n mynd gyda ffrind. Ydych chi'n hoffi cerddoriaeth? Dw i'n mynd i'r gwaith nawr. Diolch yn fawr am siarad gyda fi. Da bo chi!",
    "The model keeps ydych chi and gennych chi for every question to the stranger and the spoken dw i'n and gen i for every sentence about the speaker."
   ]
  },
  "situations": [
   {
    "prompt": "You write a careful, formal note to a stranger asking whether they want to go to space.",
    "criteria": [
     "Uses the full form ydych",
     "Does not shorten to dych or dach"
    ],
    "model": [
     "Ydych chi eisiau mynd i'r gofod?",
     "Do you want to go to space?"
    ],
    "evidence": [
     "Ydych chi eisiau mynd i'r gofod?",
     "Do you want to go to space?"
    ]
   },
   {
    "prompt": "You are chatting casually and tell a friend that you own a book, using the relaxed spoken pattern.",
    "criteria": [
     "Uses the spoken construction with gen i",
     "Does not use gennyf"
    ],
    "model": [
     "Mae llyfr gen i.",
     "I have a book."
    ],
    "evidence": [
     "Mae llyfr gen i.",
     "I have a book."
    ]
   }
  ]
 }
]);
