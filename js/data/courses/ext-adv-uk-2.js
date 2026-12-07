import { advBlock } from './_adv.js';

// Ukrainian B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_UK_2 = advBlock('uk', 39, [
 {
  "level": "A1",
  "title": "Не, ні, ніколи не: saying no",
  "goal": "Say no and negate a sentence with ні, не and ніколи не.",
  "can": [
   "Say Я не їм and Я не Том with не before the word",
   "Answer Просто скажи «ні»",
   "Say Я ніколи не перемагаю for never"
  ],
  "words": [
   [
    "не",
    "not",
    "particle",
    "ne"
   ],
   [
    "ніколи",
    "never",
    "adv",
    "nikóly"
   ],
   [
    "їм",
    "I eat",
    "v",
    "jim"
   ],
   [
    "п'ю",
    "I drink",
    "v",
    "piu"
   ],
   [
    "перемагаю",
    "I win",
    "v",
    "peremahaiu"
   ],
   [
    "скажи",
    "say (command)",
    "v",
    "skazhy"
   ],
   [
    "просто",
    "just",
    "adv",
    "prósto"
   ],
   [
    "гладкий",
    "fat",
    "adj",
    "hládkyj"
   ],
   [
    "ми",
    "we",
    "pron",
    "my"
   ],
   [
    "Том",
    "Tom",
    "n",
    "Tom"
   ]
  ],
  "grammar": {
   "title": "Saying no with не, ні and ніколи не",
   "summary": "Put не before the word you negate: Я не їм means I am not eating.",
   "body": [
    "To negate a verb, place **не** right before it: **Я не їм** (I am not eating) and **Я не п'ю** (I'm not drinking). The same word negates a noun or pronoun after it: **Я не Том** (I'm not Tom), **Це не ми** (It's not us).",
    "The one-word answer no is **ні**: **Просто скажи «ні»** (Just say no) and **Думаю, ні** (I guess not).",
    "For never, add **ніколи** and keep не before the verb: **Я ніколи не перемагаю** (I never win). Ukrainian needs both words, ніколи and не."
   ],
   "ex": [
    [
     "Я не їм.",
     "Ya ne yim. — I am not eating."
    ],
    [
     "Я не п'ю.",
     "Ya ne piu. — I'm not drinking."
    ],
    [
     "Це не ми.",
     "Tse ne my. — It's not us."
    ],
    [
     "Я не Том.",
     "Ya ne Tom. — I'm not Tom."
    ],
    [
     "Просто скажи \"ні\".",
     "Prosto skazhy \"ni\". — Just say no."
    ],
    [
     "Я ніколи не перемагаю.",
     "Ya nikoly ne peremahaiu. — I never win."
    ]
   ],
   "drills": [
    [
     "Say in Ukrainian: I am not eating.",
     [
      "Я не їм."
     ]
    ],
    [
     "Say in Ukrainian: I'm not drinking.",
     [
      "Я не п'ю."
     ]
    ],
    [
     "Say in Ukrainian: It's not us.",
     [
      "Це не ми."
     ]
    ],
    [
     "Say in Ukrainian: I'm not Tom.",
     [
      "Я не Том."
     ]
    ],
    [
     "Say in Ukrainian: Just say no.",
     [
      "Просто скажи \"ні\"."
     ]
    ],
    [
     "Say in Ukrainian: I never win.",
     [
      "Я ніколи не перемагаю."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ні, не я",
   "lines": [
    [
     "A",
     "Ви Том?",
     "Vy Tom? — Are you Tom?"
    ],
    [
     "B",
     "Я не Том.",
     "Ya ne Tom. — I'm not Tom."
    ],
    [
     "A",
     "Ви лікар?",
     "Vy likar? — Are you a doctor?"
    ],
    [
     "B",
     "Думаю, ні.",
     "Dumaiu, ni. — I guess not."
    ],
    [
     "A",
     "Я не їм.",
     "Ya ne yim. — I am not eating."
    ],
    [
     "B",
     "Просто скажи \"ні\".",
     "Prosto skazhy \"ni\". — Just say no."
    ]
   ],
   "qs": [
    {
     "q": "Is B Tom?",
     "a": [
      "no"
     ]
    },
    {
     "q": "What does A say about eating?",
     "a": [
      "A is not eating"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5–6 short sentences about what you are not and never do. Use не before the word and ніколи не for never.",
   "sub": "A good answer puts не directly before the word negated and uses ніколи не at least once.",
   "use": [
    "не",
    "ніколи"
   ],
   "model": [
    "Я не Том. Я не лікар. Я не їм м'яса. Я не п'ю кави. Я ніколи не палю. Я ніколи не запізнююся.",
    "Each sentence negates with не, and the last two use ніколи не."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Ти and Ви: informal and polite you",
  "goal": "Choose between ти and Ви by the situation and use the matching verb forms знаєш and знаєте.",
  "can": [
   "Say Ти знаєш, хто я? to a friend",
   "Say Ви знаєте, де я живу to one person you address politely",
   "Use Ви with a singular adjective: Ви зайнята?"
  ],
  "words": [
   [
    "ти",
    "you (informal, one person)",
    "pron",
    "ty"
   ],
   [
    "ви",
    "you (polite, one person; also several)",
    "pron",
    "vy"
   ],
   [
    "знаєш",
    "you know (informal)",
    "v",
    "znaiesh"
   ],
   [
    "знаєте",
    "you know (polite)",
    "v",
    "znaiete"
   ],
   [
    "маєш",
    "you have (informal)",
    "v",
    "maiesh"
   ],
   [
    "зайнята",
    "busy (feminine)",
    "adj",
    "zainiata"
   ],
   [
    "добра",
    "good (feminine)",
    "adj",
    "dobra"
   ],
   [
    "людина",
    "person",
    "n",
    "ljudýna"
   ],
   [
    "дружина",
    "wife",
    "n",
    "družýna"
   ],
   [
    "мати",
    "mother",
    "n",
    "maty"
   ]
  ],
  "grammar": {
   "title": "Ти and Ви: informal and polite address",
   "summary": "Use ти with -єш verbs for a friend and Ви with -єте verbs for one person you address politely: Ти знаєш, хто я? and Ви знаєте, де я живу.",
   "body": [
    "Ukrainian has two ways to say you to one person. To a friend use **ти** with a verb in -ш: **Ти знаєш, хто я?** (Do you know who I am?) and **Ти маєш телефон** (You have a telephone). To someone you address politely use **Ви** with the verb in -те: **Ви знаєте, де я живу** (You know where I live).",
    "Ви can mean one person. The attested sentences prove it: **Ви зайнята?** (Are you busy?) uses a feminine singular adjective, and **Ви добра людина, Томе** (You're a good man, Tom) addresses one person by name. Compare the informal **Ти добра мати** (You are a good mother) and **Ви добра дружина** (You're a good wife).",
    "The same pronoun Ви also means several people, so the situation decides. In **Ви маєте мені повірити, Томе** the vocative Томе shows that Ви addresses one person."
   ],
   "ex": [
    [
     "Ти знаєш, хто я?",
     "Ty znaiesh, khto ya? — Do you know who I am?"
    ],
    [
     "Ти маєш телефон.",
     "Ty maiesh telefon. — You have a telephone."
    ],
    [
     "Ви знаєте, де я живу.",
     "Vy znaiete, de ya zhyvu. — You know where I live."
    ],
    [
     "Ви зайнята?",
     "Vy zainiata? — Are you busy?"
    ],
    [
     "Ви добра людина, Томе.",
     "Vy dobra liudyna, Tome. — You're a good man, Tom."
    ],
    [
     "Ти добра мати.",
     "Ty dobra maty. — You are a good mother."
    ]
   ],
   "drills": [
    [
     "Say in Ukrainian to a friend: Do you know who I am?",
     [
      "Ти знаєш, хто я?"
     ]
    ],
    [
     "Say in Ukrainian politely to a stranger: You know where I live.",
     [
      "Ви знаєте, де я живу."
     ]
    ],
    [
     "Say in Ukrainian to a friend: You have a telephone.",
     [
      "Ти маєш телефон."
     ]
    ],
    [
     "Say in Ukrainian politely to a woman: Are you busy?",
     [
      "Ви зайнята?"
     ]
    ],
    [
     "Say in Ukrainian politely to Tom: You're a good man, Tom.",
     [
      "Ви добра людина, Томе."
     ]
    ],
    [
     "Say in Ukrainian to a friend: You are a good mother.",
     [
      "Ти добра мати."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ти чи Ви?",
   "lines": [
    [
     "A",
     "Доброго вечора, пані!",
     "Dobroho vechora, pani! — Good evening, madam!"
    ],
    [
     "B",
     "Доброго вечора. Ви Том?",
     "Dobroho vechora. Vy Tom? — Good evening. Are you Tom?"
    ],
    [
     "A",
     "Так. Ви зайнята?",
     "Tak. Vy zainiata? — Yes. Are you busy?"
    ],
    [
     "B",
     "Ні. Ви знаєте, де я живу.",
     "Ni. Vy znaiete, de ya zhyvu. — No. You know where I live."
    ],
    [
     "A",
     "Так, знаю.",
     "Tak, znaiu. — Yes, I know."
    ],
    [
     "B",
     "Ви добра людина, Томе.",
     "Vy dobra liudyna, Tome. — You're a good man, Tom."
    ]
   ],
   "qs": [
    {
     "q": "How does A greet B?",
     "a": [
      "Good evening, madam"
     ]
    },
    {
     "q": "What does B call A at the end?",
     "a": [
      "a good man"
     ]
    }
   ]
  },
  "text": {
   "title": "Ти і Ви",
   "kind": "Story",
   "paras": [
    [
     "Ти знаєш, хто я? Ти маєш телефон. Ти добра мати.",
     "Ty znaiesh, khto ya? Ty maiesh telefon. Ty dobra maty. — Do you know who I am? You have a telephone. You are a good mother."
    ],
    [
     "Ви Том? Ви знаєте, де я живу. Ви зайнята?",
     "Vy Tom? Vy znaiete, de ya zhyvu. Vy zainiata? — Are you Tom? You know where I live. Are you busy?"
    ],
    [
     "Ви добра людина, Томе. Ви маєте мені повірити, Томе.",
     "Vy dobra liudyna, Tome. Vy maiete meni poviryty, Tome. — You're a good man, Tom. You have to believe me, Tom."
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun is used with a friend in the first paragraph?",
     "a": [
      "ти"
     ]
    },
    {
     "q": "Who is addressed by name in the last paragraph?",
     "a": [
      "Tom"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short exchange of 6–8 sentences: first speak to a friend with ти, then speak politely to one person you do not know well with Ви. Use знаєш and знаєте.",
   "sub": "A good answer keeps ти with -ш verbs and Ви with -те verbs, and does not mix them in one sentence.",
   "use": [
    "знаєш",
    "знаєте",
    "зайнята"
   ],
   "model": [
    "Привіт, Томе! Ти знаєш, де живе Марія? Ти маєш її номер телефону? Дякую, ти справжній друг. Добрий день, пані Маріє! Ви зайнята? Ви знаєте, коли починається урок? Дуже дякую, Ви добра людина.",
    "The model uses ти with знаєш and маєш, then Ви with знаєте and a singular adjective."
   ]
  },
  "situations": [
   {
    "prompt": "You meet an older woman you do not know on the stairs and want to ask whether she is busy. Ask her politely.",
    "criteria": [
     "Uses Ви, not ти",
     "Uses the feminine singular зайнята"
    ],
    "model": [
     "Ви зайнята?",
     "Vy zainiata? — Are you busy?"
    ],
    "evidence": [
     "Ви зайнята?",
     "Vy zainiata? — Are you busy?"
    ]
   },
   {
    "prompt": "You meet a close friend from school and ask whether he knows who you are. Use the informal form.",
    "criteria": [
     "Uses the pronoun ти",
     "Uses the verb ending -ш: знаєш"
    ],
    "model": [
     "Ти знаєш, хто я?",
     "Ty znaiesh, khto ya? — Do you know who I am?"
    ],
    "evidence": [
     "Ти знаєш, хто я?",
     "Ty znaiesh, khto ya? — Do you know who I am?"
    ]
   },
   {
    "prompt": "At a clinic you meet an older man you have never met and ask politely whether he is your doctor.",
    "criteria": [
     "Uses Ви for one person you address politely",
     "Asks the question without ти forms"
    ],
    "model": [
     "Ви мій лікар?",
     "Vy mii likar? — Are you my doctor?"
    ],
    "evidence": [
     "Ви мій лікар?",
     "Vy mii likar? — Are you my doctor?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Polite requests: ви не могли би, перепрошую, вибачте",
  "goal": "Ask for a favour and apologise politely, choosing ти or Ви forms to match the person.",
  "can": [
   "Ask Чи не могли би ви подати мені солі? to a stranger",
   "Ask Ти не міг би, будь ласка, прийти завтра? to a friend",
   "Apologise with Перепрошую, Вибач or Вибачте"
  ],
  "words": [
   [
    "перепрошую",
    "excuse me, sorry",
    "phrase",
    "pereproshuiu"
   ],
   [
    "вибачте",
    "sorry (polite)",
    "phrase",
    "vybachte"
   ],
   [
    "вибач",
    "sorry (informal)",
    "phrase",
    "vybach"
   ],
   [
    "могли би",
    "could (you, polite)",
    "v",
    "mohly by"
   ],
   [
    "міг би",
    "could (you, informal, masculine)",
    "v",
    "mih by"
   ],
   [
    "подати",
    "pass, hand",
    "v",
    "podáty"
   ],
   [
    "солі",
    "salt",
    "n",
    "soli"
   ],
   [
    "повторити",
    "repeat",
    "v",
    "povtorýty"
   ],
   [
    "чекати",
    "wait",
    "v",
    "čekáty"
   ],
   [
    "змусив",
    "made",
    "v",
    "zmusyv"
   ]
  ],
  "grammar": {
   "title": "Polite requests and apologies",
   "summary": "Ask with не могли би for Ви and не міг би for ти: Чи не могли би ви подати мені солі?",
   "body": [
    "To ask a stranger or an older person, use **ви** and the plural verb: **Чи не могли би ви подати мені солі?** (Could you please pass me the salt?) and **Ви не могли би йти швидше, будь ласка?** (Can you walk faster, please?). The word **будь ласка** softens the request.",
    "To ask a friend, use **ти** and the singular: **Ти не міг би, будь ласка, прийти завтра?** (Would you please come tomorrow?) and **Перепрошую, ти не міг би повторити?** (I'm sorry, could you repeat that?). A woman is asked with могла би in the attested sentence **Перепрошую, ти не могла би це повторити?**",
    "To apologise, **Вибачте** goes with Ви and **Вибач** with ти: **Вибачте, що змусив вас чекати** (Sorry to have kept you waiting) and **Вибач, що не відповів на твоє повідомлення раніше, був зайнятий**. **Перепрошую** works with either."
   ],
   "ex": [
    [
     "Чи не могли би ви подати мені солі?",
     "Chy ne mohly by vy podaty meni soli? — Could you please pass me the salt?"
    ],
    [
     "Ви не могли би йти швидше, будь ласка?",
     "Vy ne mohly by yty shvydshe, bud’ laska? — Can you walk faster, please?"
    ],
    [
     "Ти не міг би, будь ласка, прийти завтра?",
     "Ty ne mih by, bud’ laska, pryity zavtra? — Would you please come tomorrow?"
    ],
    [
     "Перепрошую, ти не міг би повторити?",
     "Pereproshuiu, ty ne mih by povtoryty? — I'm sorry, could you repeat that?"
    ],
    [
     "Вибачте, що змусив вас чекати.",
     "Vybachte, shcho zmusyv vas chekaty. — Sorry to have kept you waiting."
    ],
    [
     "Вибач, що не відповів на твоє повідомлення раніше, був зайнятий.",
     "Vybach, shcho ne vidpoviv na tvoie povidomlennia ranishe, buv zainiatyi. — Sorry I didn't reply to your message earlier, I was busy."
    ]
   ],
   "drills": [
    [
     "Say in Ukrainian to a stranger: Could you please pass me the salt?",
     [
      "Чи не могли би ви подати мені солі?"
     ]
    ],
    [
     "Say in Ukrainian to an older person: Can you walk faster, please?",
     [
      "Ви не могли би йти швидше, будь ласка?"
     ]
    ],
    [
     "Say in Ukrainian to a friend: Would you please come tomorrow?",
     [
      "Ти не міг би, будь ласка, прийти завтра?"
     ]
    ],
    [
     "Say in Ukrainian to a friend: I'm sorry, could you repeat that?",
     [
      "Перепрошую, ти не міг би повторити?"
     ]
    ],
    [
     "Say in Ukrainian politely: Sorry to have kept you waiting.",
     [
      "Вибачте, що змусив вас чекати."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "За столом",
   "lines": [
    [
     "A",
     "Чи не могли би ви подати мені солі?",
     "Chy ne mohly by vy podaty meni soli? — Could you please pass me the salt?"
    ],
    [
     "B",
     "Вибачте, що змусив вас чекати.",
     "Vybachte, shcho zmusyv vas chekaty. — Sorry to have kept you waiting."
    ],
    [
     "A",
     "Ви не могли би йти швидше, будь ласка?",
     "Vy ne mohly by yty shvydshe, bud’ laska? — Can you walk faster, please?"
    ],
    [
     "B",
     "Перепрошую, ти не міг би повторити?",
     "Pereproshuiu, ty ne mih by povtoryty? — I'm sorry, could you repeat that?"
    ],
    [
     "A",
     "Ти не міг би, будь ласка, прийти завтра?",
     "Ty ne mih by, bud’ laska, pryity zavtra? — Would you please come tomorrow?"
    ],
    [
     "B",
     "Вибач, що не відповів на твоє повідомлення раніше, був зайнятий.",
     "Vybach, shcho ne vidpoviv na tvoie povidomlennia ranishe, buv zainiatyi. — Sorry I didn't reply to your message earlier, I was busy."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask to be passed?",
     "a": [
      "the salt"
     ]
    },
    {
     "q": "Why did B not reply earlier?",
     "a": [
      "B was busy"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "At a dinner you want an older guest you do not know to pass you the salt. Ask politely.",
    "criteria": [
     "Uses the pronoun ви",
     "Uses the plural могли би"
    ],
    "model": [
     "Чи не могли би ви подати мені солі?",
     "Chy ne mohly by vy podaty meni soli? — Could you please pass me the salt?"
    ],
    "evidence": [
     "Чи не могли би ви подати мені солі?",
     "Chy ne mohly by vy podaty meni soli? — Could you please pass me the salt?"
    ]
   },
   {
    "prompt": "A close friend speaks too quickly. Ask him informally to repeat what he said.",
    "criteria": [
     "Uses the pronoun ти",
     "Uses the singular міг би"
    ],
    "model": [
     "Перепрошую, ти не міг би повторити?",
     "Pereproshuiu, ty ne mih by povtoryty? — I'm sorry, could you repeat that?"
    ],
    "evidence": [
     "Перепрошую, ти не міг би повторити?",
     "Pereproshuiu, ty ne mih by povtoryty? — I'm sorry, could you repeat that?"
    ]
   },
   {
    "prompt": "You are an assistant who has kept an older client waiting. Apologise to the client.",
    "criteria": [
     "Uses Вибачте, not Вибач",
     "Uses вас for the client"
    ],
    "model": [
     "Вибачте, що змусив вас чекати.",
     "Vybachte, shcho zmusyv vas chekaty. — Sorry to have kept you waiting."
    ],
    "evidence": [
     "Вибачте, що змусив вас чекати.",
     "Vybachte, shcho zmusyv vas chekaty. — Sorry to have kept you waiting."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal address: пане, пані, дозвольте",
  "goal": "Address people formally with пане, пані and the titles, and use дозвольте instead of дозволь in polite speech.",
  "can": [
   "Say Як я вам можу допомогти, пане?",
   "Say Дозвольте мені представити Тома",
   "Greet an audience: Доброго ранку, пані та панове!"
  ],
  "words": [
   [
    "пане",
    "sir (form of address)",
    "n",
    "pane"
   ],
   [
    "пані",
    "madam, lady",
    "n",
    "páni"
   ],
   [
    "панове",
    "gentlemen",
    "n",
    "panove"
   ],
   [
    "дозвольте",
    "allow (polite)",
    "v",
    "dozvol’te"
   ],
   [
    "дозволь",
    "allow (informal)",
    "v",
    "dozvol’"
   ],
   [
    "представити",
    "introduce",
    "v",
    "predstávyty"
   ],
   [
    "вибачити",
    "excuse",
    "v",
    "výbačyty"
   ],
   [
    "телефону",
    "telephone (genitive)",
    "n",
    "telefonu"
   ],
   [
    "відчиню",
    "I open",
    "v",
    "vidchyniu"
   ],
   [
    "Грін",
    "Green",
    "n",
    "Hrin"
   ]
  ],
  "grammar": {
   "title": "Formal address and дозвольте",
   "summary": "Address a person with пане or пані and use дозвольте: Дозвольте мені представити Тома means Allow me to introduce Tom.",
   "body": [
    "In formal speech a man is addressed as **пане** and a woman as **пані**, often with the surname: **Пане Грін, вас до телефону** (Mr. Green, you are wanted on the phone) and **Як я вам можу допомогти, пане?** (How can I help you, sir?). Панове is used for several men, and **Доброго ранку, пані та панове!** greets an audience.",
    "The informal **Дозволь мені зробити це для тебе** (Allow me to do that for you) becomes **Дозвольте мені** with a formal speaker: **Дозвольте мені представити Тома** (Allow me to introduce Tom) and **Дозвольте мені перевірити** (Let me check). The polite form ends in -те and goes with вам, вас.",
    "Requests for permission and apologies are also softened: **Вибачте, можна я відчиню вікно?** (Excuse me, but may I open the window?) and **Прошу мене вибачити** (May I be excused?). Compare the abrupt **Гей, пане, ви забули своє пальто!**, which still uses пане and ви."
   ],
   "ex": [
    [
     "Пане Грін, вас до телефону.",
     "Pane Hrin, vas do telefonu. — Mr. Green, you are wanted on the phone."
    ],
    [
     "Як я вам можу допомогти, пане?",
     "Yak ya vam mozhu dopomohty, pane? — How can I help you, sir?"
    ],
    [
     "Дозвольте мені представити Тома.",
     "Dozvol’te meni predstavyty Toma. — Allow me to introduce Tom."
    ],
    [
     "Дозволь мені зробити це для тебе.",
     "Dozvol’ meni zrobyty tse dlia tebe. — Allow me to do that for you."
    ],
    [
     "Вибачте, можна я відчиню вікно?",
     "Vybachte, mozhna ya vidchyniu vikno? — Excuse me, but may I open the window?"
    ],
    [
     "Доброго ранку, пані та панове!",
     "Dobroho ranku, pani ta panove! — Good morning, ladies and gentlemen!"
    ]
   ],
   "drills": [
    [
     "Say in Ukrainian to a man at the door: Mr. Green, you are wanted on the phone.",
     [
      "Пане Грін, вас до телефону."
     ]
    ],
    [
     "Say in Ukrainian to a customer: How can I help you, sir?",
     [
      "Як я вам можу допомогти, пане?"
     ]
    ],
    [
     "Say in Ukrainian at a formal event: Allow me to introduce Tom.",
     [
      "Дозвольте мені представити Тома."
     ]
    ],
    [
     "Say in Ukrainian to a friend: Allow me to do that for you.",
     [
      "Дозволь мені зробити це для тебе."
     ]
    ],
    [
     "Say in Ukrainian to a stranger: Excuse me, but may I open the window?",
     [
      "Вибачте, можна я відчиню вікно?"
     ]
    ],
    [
     "Say in Ukrainian to an audience: Good morning, ladies and gentlemen!",
     [
      "Доброго ранку, пані та панове!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "На прийомі",
   "lines": [
    [
     "A",
     "Доброго ранку, пані та панове!",
     "Dobroho ranku, pani ta panove! — Good morning, ladies and gentlemen!"
    ],
    [
     "B",
     "Дозвольте мені представити Тома.",
     "Dozvol’te meni predstavyty Toma. — Allow me to introduce Tom."
    ],
    [
     "A",
     "Пане Грін, вас до телефону.",
     "Pane Hrin, vas do telefonu. — Mr. Green, you are wanted on the phone."
    ],
    [
     "B",
     "Як я вам можу допомогти, пане?",
     "Yak ya vam mozhu dopomohty, pane? — How can I help you, sir?"
    ],
    [
     "A",
     "Вибачте, можна я відчиню вікно?",
     "Vybachte, mozhna ya vidchyniu vikno? — Excuse me, but may I open the window?"
    ],
    [
     "B",
     "Прошу мене вибачити.",
     "Proshu mene vybachyty. — May I be excused?"
    ]
   ],
   "qs": [
    {
     "q": "Who is introduced?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Who is wanted on the phone?",
     "a": [
      "Mr. Green"
     ]
    }
   ]
  },
  "text": {
   "title": "Вітання",
   "kind": "Letter",
   "paras": [
    [
     "Доброго ранку, пані та панове! Дозвольте мені представити Тома.",
     "Dobroho ranku, pani ta panove! Dozvol’te meni predstavyty Toma. — Good morning, ladies and gentlemen! Allow me to introduce Tom."
    ],
    [
     "Пане Грін, вас до телефону. Як я вам можу допомогти, пане?",
     "Pane Hrin, vas do telefonu. Yak ya vam mozhu dopomohty, pane? — Mr. Green, you are wanted on the phone. How can I help you, sir?"
    ]
   ],
   "qs": [
    {
     "q": "Who is addressed as Mr. Green?",
     "a": [
      "Грін",
      "a man on the phone"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write formal lines (80–150 words) for the opening of a reception: greet the guests, introduce a person, and offer help to a guest. Use пане or пані and дозвольте.",
   "sub": "A good answer uses a formal form of address and the polite дозвольте with вам or вас.",
   "use": [
    "дозвольте",
    "пане",
    "пані"
   ],
   "model": [
    "Добрий вечір, пані та панове! Дуже рада вітати вас на нашому святі. Дозвольте мені представити головного гостя, пана Тома Гріна. Пан Грін багато років працює лікарем, а сьогодні він розповість нам про свою нову книжку. Потім він відповість на ваші запитання. А тепер прошу всіх до столу!\n\nДозвольте вам допомогти, пані. Ваше пальто можна залишити тут. Пане Джексоне, ви когось шукаєте? Як я можу вам допомогти? Ваша дружина вже в залі, вона сидить біля вікна. Вона чекає на вас. Бажаю вам приємного вечора!",
    "The model addresses the guests formally and uses the polite дозвольте twice: to introduce a person and to offer help."
   ]
  },
  "situations": [
   {
    "prompt": "You work at a reception desk and a gentleman asks for help. Offer your help politely.",
    "criteria": [
     "Uses вам for the guest",
     "Addresses him as пане"
    ],
    "model": [
     "Як я вам можу допомогти, пане?",
     "Yak ya vam mozhu dopomohty, pane? — How can I help you, sir?"
    ],
    "evidence": [
     "Як я вам можу допомогти, пане?",
     "Yak ya vam mozhu dopomohty, pane? — How can I help you, sir?"
    ]
   },
   {
    "prompt": "At a formal event you present your colleague Tom to a guest of honour. Ask permission to introduce him.",
    "criteria": [
     "Uses дозвольте, not дозволь",
     "Names Tom with the verb представити"
    ],
    "model": [
     "Дозвольте мені представити Тома.",
     "Dozvol’te meni predstavyty Toma. — Allow me to introduce Tom."
    ],
    "evidence": [
     "Дозвольте мені представити Тома.",
     "Dozvol’te meni predstavyty Toma. — Allow me to introduce Tom."
    ]
   },
   {
    "prompt": "You open a conference and greet the room, women and men. Say the greeting.",
    "criteria": [
     "Uses the formal address пані та панове",
     "Uses the morning greeting Доброго ранку"
    ],
    "model": [
     "Доброго ранку, пані та панове!",
     "Dobroho ranku, pani ta panove! — Good morning, ladies and gentlemen!"
    ],
    "evidence": [
     "Доброго ранку, пані та панове!",
     "Dobroho ranku, pani ta panove! — Good morning, ladies and gentlemen!"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Ніколи не: strong warnings and word-order emphasis",
  "goal": "Give strong warnings with ніколи не + imperative and stress a word by moving it forward.",
  "can": [
   "Warn a friend: Ніколи не натискай на цю кнопку",
   "Warn several people or one person politely: Ніколи не довіряйте ворогові",
   "Stress who did something: Перша прийшла Джейн"
  ],
  "words": [
   [
    "натискай",
    "press (informal command)",
    "v",
    "natyskai"
   ],
   [
    "кнопку",
    "the button",
    "n",
    "knopku"
   ],
   [
    "відкривай",
    "open (informal command)",
    "v",
    "vidkryvai"
   ],
   [
    "двері",
    "door",
    "n",
    "dvéri"
   ],
   [
    "годуйте",
    "feed (polite or plural command)",
    "v",
    "hoduite"
   ],
   [
    "кішку",
    "the cat",
    "n",
    "kishku"
   ],
   [
    "собачим",
    "dog (adjective)",
    "adj",
    "sobachym"
   ],
   [
    "кормом",
    "food",
    "n",
    "kormom"
   ],
   [
    "перша",
    "first (feminine)",
    "adj",
    "persha"
   ],
   [
    "прийшла",
    "came (feminine)",
    "v",
    "pryishla"
   ]
  ],
  "grammar": {
   "title": "Ніколи не commands and emphasis",
   "summary": "Put ніколи не before the command: Ніколи не довіряйте ворогові means Never trust your enemy.",
   "body": [
    "For a strong warning put **ніколи не** before the imperative: **Ніколи не довіряйте ворогові** (Never trust your enemy) and **Ніколи не натискай на цю кнопку** (Never press this button). The imperative still shows who you address: -йте goes with ви or a group, -й with ти.",
    "Compare the two forms in the attested pairs: **Ніколи не годуйте кішку собачим кормом** (Never feed dog food to your cat, ви form) and **Ніколи не відкривай йому двері** (Never open the door for him, ти form). Both versions of the warning keep ніколи не unchanged.",
    "To stress who did something, move the doer after the verb and the key word to the front: **Перша прийшла Джейн** (It was Jane who came first). Warnings can also be encouragements: **Ніколи не бійся робити помилки** (Never be afraid to make mistakes)."
   ],
   "ex": [
    [
     "Ніколи не довіряйте ворогові.",
     "Nikoly ne doviriaite vorohovi. — Never trust your enemy."
    ],
    [
     "Ніколи не натискай на цю кнопку.",
     "Nikoly ne natyskai na tsiu knopku. — Never press this button."
    ],
    [
     "Ніколи не годуйте кішку собачим кормом.",
     "Nikoly ne hoduite kishku sobachym kormom. — Never feed dog food to your cat."
    ],
    [
     "Ніколи не відкривай йому двері.",
     "Nikoly ne vidkryvai yomu dveri. — Never open the door for him."
    ],
    [
     "Ніколи не бійся робити помилки.",
     "Nikoly ne biisia robyty pomylky. — Never be afraid to make mistakes."
    ],
    [
     "Перша прийшла Джейн.",
     "Persha pryishla Dzhein. — It was Jane who came first."
    ]
   ],
   "drills": [
    [
     "Say in Ukrainian politely: Never trust your enemy.",
     [
      "Ніколи не довіряйте ворогові."
     ]
    ],
    [
     "Say in Ukrainian to a friend: Never press this button.",
     [
      "Ніколи не натискай на цю кнопку."
     ]
    ],
    [
     "Say in Ukrainian politely: Never feed dog food to your cat.",
     [
      "Ніколи не годуйте кішку собачим кормом."
     ]
    ],
    [
     "Say in Ukrainian to a friend: Never open the door for him.",
     [
      "Ніколи не відкривай йому двері."
     ]
    ],
    [
     "Say in Ukrainian: It was Jane who came first.",
     [
      "Перша прийшла Джейн."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Правила",
   "lines": [
    [
     "A",
     "Ніколи не довіряйте ворогові.",
     "Nikoly ne doviriaite vorohovi. — Never trust your enemy."
    ],
    [
     "B",
     "Ніколи не натискай на цю кнопку.",
     "Nikoly ne natyskai na tsiu knopku. — Never press this button."
    ],
    [
     "A",
     "Ніколи не відкривай йому двері.",
     "Nikoly ne vidkryvai yomu dveri. — Never open the door for him."
    ],
    [
     "B",
     "Ніколи не бійся робити помилки.",
     "Nikoly ne biisia robyty pomylky. — Never be afraid to make mistakes."
    ],
    [
     "A",
     "Хто прийшов першим?",
     "Khto pryishov pershym? — Who came first?"
    ],
    [
     "B",
     "Перша прийшла Джейн.",
     "Persha pryishla Dzhein. — It was Jane who came first."
    ]
   ],
   "qs": [
    {
     "q": "Who came first?",
     "a": [
      "Jane"
     ]
    },
    {
     "q": "What must you never press?",
     "a": [
      "this button"
     ]
    }
   ]
  },
  "text": {
   "title": "Правила для дому",
   "kind": "Opinion",
   "paras": [
    [
     "Ніколи не довіряйте ворогові. Ніколи не годуйте кішку собачим кормом.",
     "Nikoly ne doviriaite vorohovi. Nikoly ne hoduite kishku sobachym kormom. — Never trust your enemy. Never feed dog food to your cat."
    ],
    [
     "Ніколи не натискай на цю кнопку. Ніколи не бійся робити помилки.",
     "Nikoly ne natyskai na tsiu knopku. Nikoly ne biisia robyty pomylky. — Never press this button. Never be afraid to make mistakes."
    ]
   ],
   "qs": [
    {
     "q": "What must never be fed to the cat?",
     "a": [
      "dog food"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five rules for a house (100–130 words), with a short reason for each, using ніколи не and the imperative. Use the ти form for a friend and the ви form for guests.",
   "sub": "A good answer keeps ніколи не before every imperative and does not mix ти and ви forms in one sentence.",
   "use": [
    "натискай"
   ],
   "model": [
    "Томе, ти житимеш у моєму домі цілий місяць, тому ось три правила для тебе. Ніколи не натискай на червону кнопку біля дверей, бо тоді в усьому будинку зникне світло. Ніколи не відчиняй двері людям, яких ти не знаєш, навіть якщо вони усміхаються. Ніколи не бійся дзвонити мені, якщо маєш запитання: я завжди знайду для тебе час.\n\nДорогі гості, для вас є ще два правила. Ніколи не годуйте кішку собачим кормом, навіть якщо вона дуже голодна. Ніколи не залишайте вікна відчиненими вночі, бо взимку в нас дуже холодно. Якщо ви все-таки щось розіб'єте, нічого страшного. Чай, каву й печиво на кухні можна брати без дозволу. Сподіваюся, що вам тут буде так само добре, як і мені.",
    "The model uses ти forms for the friend and ви forms for the guests; every imperative stands after ніколи не, and everything else is said without an imperative."
   ]
  }
 }
]);
