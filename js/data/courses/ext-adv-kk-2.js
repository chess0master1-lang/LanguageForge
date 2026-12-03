import { advBlock } from './_adv.js';

// Kazakh B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KK_2 = advBlock('kk', 33, [
 {
  "level": "A1",
  "title": "Saying not: емес and the negative -ма-",
  "goal": "Say that something is not so and that you do not do, know or have something.",
  "can": [
   "Say a noun or adjective is not so with емес (Су суық емес)",
   "Say I am not with емеспін (Мен дәрігер емеспін)",
   "Negate a verb with -ма-/-ме- (білмеймін, алмаймын)"
  ],
  "words": [
   [
    "емес",
    "not (is not)",
    "particle",
    "emes"
   ],
   [
    "білмеймін",
    "I don't know",
    "v",
    "bilmeimin"
   ],
   [
    "алмаймын",
    "I don't take, I'm not paid",
    "v",
    "almaimyn"
   ],
   [
    "сөйлей",
    "speak (linked form)",
    "v",
    "söilei"
   ],
   [
    "қазақша",
    "in Kazakh",
    "adv",
    "qazaqşa"
   ],
   [
    "қытай",
    "Chinese",
    "adj",
    "qıtay"
   ],
   [
    "жаста",
    "at the age of",
    "n",
    "jasta"
   ],
   [
    "кітабым",
    "my book",
    "n",
    "kitabym"
   ],
   [
    "сөзім",
    "my word",
    "n",
    "sözim"
   ]
  ],
  "grammar": {
   "title": "Saying not: емес and -ма-",
   "summary": "Put емес after a noun or adjective, and -ма-/-ме- inside the verb: Ол қытай емес (Ol qytai emes) means “He is not Chinese”.",
   "body": [
    "To say a thing or person **is not** something, put **емес** after the noun or adjective: **Су суық емес** (“The water isn’t cold”) and **Ол қытай емес** (“He is not Chinese”).",
    "With I and you, the personal ending goes on емес, just as it goes on a noun in “I am a teacher”: **Мен дәрігер емеспін** (“I’m not a doctor”) and **Мұғалім емеспін** (“I’m not a teacher”).",
    "A verb is negated by putting **-ма-/-ме-** between the stem and the ending, with the vowel following the stem: **Мен білмеймін** (“I don’t know”), **Мен көп жалақы алмаймын** (“I’m not paid much”) and **Мен қазақша сөйлей алмаймын** (“I don’t speak Kazakh”).",
    "**Жоқ** is the answer “No” and also means “there is none”: **Жоқ, ол он жаста емес** (“No, she isn’t ten years old”). Do not use жоқ for “is not” before a noun; use емес."
   ],
   "ex": [
    [
     "Су суық емес.",
     "Su suyq emes. — The water isn’t cold."
    ],
    [
     "Ол қытай емес.",
     "Ol qytai emes. — He is not Chinese."
    ],
    [
     "Мен дәрігер емеспін.",
     "Men däriger emespin. — I’m not a doctor."
    ],
    [
     "Мен білмеймін.",
     "Men bilmeimin. — I don’t know."
    ],
    [
     "Мен көп жалақы алмаймын.",
     "Men köp jalaqy almaimyn. — I’m not paid much."
    ],
    [
     "Жоқ, ол он жаста емес.",
     "Joq, ol on jasta emes. — No, she isn’t ten years old."
    ]
   ],
   "drills": [
    [
     "Say in Kazakh: The water isn’t cold.",
     [
      "Су суық емес."
     ]
    ],
    [
     "Say in Kazakh: He is not Chinese.",
     [
      "Ол қытай емес."
     ]
    ],
    [
     "Say in Kazakh: I’m not a doctor.",
     [
      "Мен дәрігер емеспін."
     ]
    ],
    [
     "Say in Kazakh: I’m not a teacher.",
     [
      "Мұғалім емеспін."
     ]
    ],
    [
     "Say in Kazakh: I don’t know.",
     [
      "Мен білмеймін."
     ]
    ],
    [
     "Say in Kazakh: I’m not paid much.",
     [
      "Мен көп жалақы алмаймын."
     ]
    ]
   ],
   "mistake": [
    "Мен дәрігер жоқ",
    "Мен дәрігер емеспін",
    "Use емес with the personal ending to say you are not something; жоқ means no or there is none."
   ]
  },
  "dialogue": {
   "title": "Is he Chinese?",
   "lines": [
    [
     "A",
     "Ол қытай ма?",
     "Ol qytai ma? — Is he Chinese?"
    ],
    [
     "B",
     "Жоқ, ол қытай емес.",
     "Joq, ol qytai emes. — No, he is not Chinese."
    ],
    [
     "A",
     "Ол он жаста ма?",
     "Ol on jasta ma? — Is he ten years old?"
    ],
    [
     "B",
     "Жоқ, ол он жаста емес.",
     "Joq, ol on jasta emes. — No, he isn’t ten years old."
    ],
    [
     "A",
     "Су суық па?",
     "Su suyq pa? — Is the water cold?"
    ],
    [
     "B",
     "Су суық емес.",
     "Su suyq emes. — The water isn’t cold."
    ]
   ],
   "qs": [
    {
     "q": "Is the boy Chinese?",
     "a": [
      "No",
      "He is not Chinese"
     ]
    },
    {
     "q": "Is the water cold?",
     "a": [
      "No",
      "It isn’t cold"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write three or four short sentences saying what you are not and what you do not do: a job you do not have, something you do not know, and a language you cannot speak.",
   "sub": "A good answer uses емеспін for what you are not and -ма- on verbs.",
   "use": [
    "емес",
    "білмеймін"
   ],
   "model": [
    "Мен дәрігер емеспін. Мен білмеймін. Мен қазақша сөйлей алмаймын. Мен көп жалақы алмаймын.",
    "The model uses емеспін once and the negative -ма- on three verbs, all from attested patterns."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Informal and polite you: сен and сіз",
  "goal": "Choose between сен and сіз in questions, possessives and greetings.",
  "can": [
   "Ask Do you need them? with Саған олар керек пе? (informal) and Сізге олар керек пе? (polite)",
   "Ask Who are you? politely with Сіз кімсіз?",
   "Use -ың with сен and -ыңыз with сіз (атың, жасыңыз)"
  ],
  "words": [
   [
    "сен",
    "you (informal)",
    "pron",
    "sen"
   ],
   [
    "сіз",
    "you (polite)",
    "pron",
    "siz"
   ],
   [
    "саған",
    "to you (informal)",
    "pron",
    "sağan"
   ],
   [
    "сізге",
    "to you (polite)",
    "pron",
    "sizge"
   ],
   [
    "сенің",
    "your (informal)",
    "pron",
    "seniñ"
   ],
   [
    "сіздің",
    "your (polite)",
    "pron",
    "sizdiñ"
   ],
   [
    "кімсіз",
    "who are you (polite)",
    "pron",
    "kimsiz"
   ],
   [
    "білесің",
    "you know (informal)",
    "v",
    "bilesiñ"
   ],
   [
    "атың",
    "your name (informal)",
    "n",
    "atyñ"
   ],
   [
    "жасыңыз",
    "your age (polite)",
    "n",
    "jasyñyz"
   ],
   [
    "нешеде",
    "at how many",
    "adv",
    "neşede"
   ],
   [
    "қаліңіз",
    "your condition (polite)",
    "n",
    "qaliñiz"
   ],
   [
    "тіліңізді",
    "your language (object, polite)",
    "n",
    "tiliñizdi"
   ]
  ],
  "grammar": {
   "title": "Informal and polite you: сен and сіз",
   "summary": "Kazakh has an informal and a polite you: Саған олар керек пе? (Sağan olar kerek pe?) to a friend and Сізге олар керек пе? (Sizge olar kerek pe?) to someone you respect.",
   "body": [
    "The two questions in the corpus mean the same, “Do you need them?”: **Саған олар керек пе?** with **сен** (dative **саған**) and **Сізге олар керек пе?** with **сіз** (dative **сізге**). The only change is the pronoun.",
    "The pronoun also decides the verb or noun ending. With сен: **Сен оны білесің бе?** (“Do you know him?”) and **Бұл сенің атың ба?** (“Is this your name?”). With сіз: **Сіз кімсіз?** (“Who are you?”) and **Сіздің жасыңыз нешеде?** (“How old are you?”). Compare **-сің** with **-сіз**, and **-ың** with **-ыңыз**.",
    "The polite possessive ending appears on any noun, even without the pronoun: **Қаліңіз қалай?** (“How are you?”) and **Тіліңізді ұнатамын** (“I like your language”).",
    "The greeting follows the same split: **Сәлем** is a plain “Hello”, while **Сәлеметсіз бе!** (“How do you do?”) carries the polite ending **-сіз**. Use the polite set with strangers, elders and in shops; use сен with friends, family and children."
   ],
   "ex": [
    [
     "Саған олар керек пе?",
     "Sağan olar kerek pe? — Do you need them? (informal)"
    ],
    [
     "Сізге олар керек пе?",
     "Sizge olar kerek pe? — Do you need them? (polite)"
    ],
    [
     "Сен оны білесің бе?",
     "Sen ony bilesiñ be? — Do you know him?"
    ],
    [
     "Сіз кімсіз?",
     "Siz kimsiz? — Who are you?"
    ],
    [
     "Бұл сенің атың ба?",
     "Bul seniñ atyñ ba? — Is this your name?"
    ],
    [
     "Сіздің жасыңыз нешеде?",
     "Sizdiñ jasyñyz neşede? — How old are you?"
    ]
   ],
   "drills": [
    [
     "Say in Kazakh to a friend: Do you need them?",
     [
      "Саған олар керек пе?"
     ]
    ],
    [
     "Say in Kazakh to an elder: Do you need them?",
     [
      "Сізге олар керек пе?"
     ]
    ],
    [
     "Say in Kazakh to a friend: Do you know him?",
     [
      "Сен оны білесің бе?"
     ]
    ],
    [
     "Say in Kazakh to a stranger: Who are you?",
     [
      "Сіз кімсіз?"
     ]
    ],
    [
     "Say in Kazakh to a friend: Is this your name?",
     [
      "Бұл сенің атың ба?"
     ]
    ],
    [
     "Say in Kazakh to an elder: How old are you?",
     [
      "Сіздің жасыңыз нешеде?"
     ]
    ]
   ],
   "mistake": [
    "Сіз кімсің?",
    "Сіз кімсіз?",
    "The polite pronoun сіз takes the polite ending -сіз; -сің belongs to сен."
   ]
  },
  "dialogue": {
   "title": "Meeting an elder and a friend",
   "lines": [
    [
     "A",
     "Сәлеметсіз бе! Қаліңіз қалай?",
     "Sälemetsiz be! Qaliñiz qalai? — How do you do? How are you?"
    ],
    [
     "B",
     "Рақмет, жақсы. Сіз кімсіз?",
     "Raqmet, jaqsy. Siz kimsiz? — Fine, thank you. Who are you?"
    ],
    [
     "A",
     "Менің атым Джек.",
     "Meniñ atym Djek. — My name is Jack."
    ],
    [
     "B",
     "Сізге көмек керек пе?",
     "Sizge kömek kerek pe? — Do you need help?"
    ],
    [
     "A",
     "Иә, маған көмек керек.",
     "Iä, mağan kömek kerek. — Yes, I need help."
    ],
    [
     "B",
     "Саған көмек керек пе, Том?",
     "Sağan kömek kerek pe, Tom? — Do you need help, Tom? (to a friend)"
    ]
   ],
   "qs": [
    {
     "q": "How does B ask Jack if he needs help?",
     "a": [
      "Politely, with Сізге",
      "With сіз"
     ]
    },
    {
     "q": "What is Jack’s name?",
     "a": [
      "Jack"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four short questions: two to an elder (polite) and two to a friend (informal). Ask who they are, whether they need something, and whether they know someone.",
   "sub": "A good answer keeps сіз with -сіз and -ыңыз, and сен with -сің and -ың.",
   "use": [
    "сіз",
    "сен"
   ],
   "model": [
    "Сіз кімсіз? Сізге олар керек пе? Сен оны білесің бе? Саған олар керек пе? Бұл сенің атың ба?",
    "The model asks two polite questions with сіз forms and two informal ones with сен forms."
   ]
  },
  "situations": [
   {
    "prompt": "You meet an older stranger and want to ask politely whether he needs them (the tools).",
    "criteria": [
     "Uses сізге, not саған",
     "Keeps the question particle пе"
    ],
    "model": [
     "Сізге олар керек пе?",
     "Sizge olar kerek pe? — Do you need them?"
    ],
    "evidence": [
     "Саған олар керек пе?",
     "Sağan olar kerek pe? — Do you need them? (informal)"
    ]
   },
   {
    "prompt": "Your friend Tom is holding some tools. Ask him, informally, whether he needs them.",
    "criteria": [
     "Uses саған, not сізге",
     "Keeps the question particle пе"
    ],
    "model": [
     "Саған олар керек пе?",
     "Sağan olar kerek pe? — Do you need them?"
    ],
    "evidence": [
     "Сізге олар керек пе?",
     "Sizge olar kerek pe? — Do you need them? (polite)"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Formal and informal obligation and conditions: -уың керек and -уыңыз керек",
  "goal": "Tell a friend or a respected reader what they must do, and set conditions, with the right form of you.",
  "can": [
   "Say what a friend must do with -уың керек (мойындауың керек)",
   "Say what a polite reader must do with -уыңыз керек or қажет (таңдауыңыз керек)",
   "Make a condition with Егер сен …-сең or Егер сіз …-сеңіз"
  ],
  "words": [
   [
    "мойындауың",
    "your admitting",
    "n",
    "moiyndauyñ"
   ],
   [
    "қателессең",
    "if you make a mistake",
    "v",
    "qatelessеñ"
   ],
   [
    "брондауыңыз",
    "your booking (polite)",
    "n",
    "brondauyñyz"
   ],
   [
    "таңдауыңыз",
    "your choosing (polite)",
    "n",
    "tañdauyñyz"
   ],
   [
    "көрсетсеңіз",
    "if you show (polite)",
    "v",
    "körsetseñiz"
   ],
   [
    "барсаңыз",
    "if you go (polite)",
    "v",
    "barsañyz"
   ],
   [
    "білсеңіз",
    "if you know (polite)",
    "v",
    "bilseñiz"
   ],
   [
    "қажет",
    "necessary",
    "adj",
    "qajet"
   ],
   [
    "мұқият",
    "carefully",
    "adv",
    "muqıyat"
   ],
   [
    "тікелей",
    "directly",
    "adv",
    "tikeley"
   ],
   [
    "ілтипаттарды",
    "courtesies (object)",
    "n",
    "iltipattardy"
   ],
   [
    "виза",
    "visa",
    "n",
    "vıyza"
   ],
   [
    "жағдайда",
    "in the case",
    "n",
    "jağdaida"
   ]
  ],
  "grammar": {
   "title": "Formal and informal obligation and conditions",
   "summary": "Add -уың керек for сен and -уыңыз керек for сіз: Егер сен қателессең, оны мойындауың керек (“When you’re wrong, you should admit it”).",
   "body": [
    "To tell a friend what they must do, make an -у noun with the informal possessive and add **керек**: **Егер сен қателессең, оны мойындауың керек** (“When you’re wrong, you should admit it”). The ending is **-уың** (or **-үің**).",
    "To address a polite reader, use the polite possessive: **-уыңыз** with **керек** or **қажет**. **Одақтағы жиі ұшушы авиакомпаниясын мұқият таңдауыңыз керек** (“You should choose your Frequent Flyer airline in an alliance carefully”) and **Кез келген жағдайда әуе компаниясына тікелей телефон соғып, брондауыңыз қажет** (“In all cases, you must book by phone directly with the airline”).",
    "Conditions follow the same split. With сен the ending is **-сең**: **Егер сен қателессең** (“If you make a mistake”). With сіз it is **-сеңіз**: **Егер сіз кейбір қарапайым ілтипаттарды көрсетсеңіз** and **Бар болғаны кеме экскурсиялары арқылы жағаға барсаңыз, сізге бөлек виза қажет болмайды**.",
    "Guidebooks and notices address the reader with the polite forms; talk to friends with the informal ones. Do not mix: with сен use -ың and -сең, with сіз use -ыңыз and -сеңіз."
   ],
   "ex": [
    [
     "Егер сен қателессең, оны мойындауың керек.",
     "Eger sen qatelessеñ, ony moiyndauyñ kerek. — When you’re wrong, you should admit it. (informal)"
    ],
    [
     "Одақтағы жиі ұшушы авиакомпаниясын мұқият таңдауыңыз керек.",
     "Odaqtağy jii ūşuşy aviakompaniiasyn mūqiyat tañdauyñyz kerek. — You should choose your Frequent Flyer airline in an alliance carefully. (polite)"
    ],
    [
     "Кез келген жағдайда әуе компаниясына тікелей телефон соғып, брондауыңыз қажет.",
     "Kez kelgen jağdaida äue kompaniiasyna tikelei telefon soğyp, brondauyñyz qajet. — In all cases, you must book by phone directly with the airline. (polite)"
    ],
    [
     "Бар болғаны кеме экскурсиялары арқылы жағаға барсаңыз, сізге бөлек виза қажет болмайды (2009 жылдан).",
     "Bar bolğany keme ekskursiialary arqyly jağağa barsañyz, sizge bölek viza qajet bolmaidy (2009 jyldan). — If you only go ashore using shipboard excursions, you will not need a separate visa (from 2009). (polite)"
    ]
   ],
   "drills": [
    [
     "Say in Kazakh to a friend: When you’re wrong, you should admit it.",
     [
      "Егер сен қателессең, оны мойындауың керек."
     ]
    ],
    [
     "Say in Kazakh to a polite reader: You should choose your Frequent Flyer airline in an alliance carefully.",
     [
      "Одақтағы жиі ұшушы авиакомпаниясын мұқият таңдауыңыз керек."
     ]
    ],
    [
     "Say in Kazakh to a polite reader: In all cases, you must book by phone directly with the airline.",
     [
      "Кез келген жағдайда әуе компаниясына тікелей телефон соғып, брондауыңыз қажет."
     ]
    ],
    [
     "Say in Kazakh to a polite reader: If you only go ashore using shipboard excursions, you will not need a separate visa (from 2009).",
     [
      "Бар болғаны кеме экскурсиялары арқылы жағаға барсаңыз, сізге бөлек виза қажет болмайды (2009 жылдан)."
     ]
    ]
   ],
   "mistake": [
    "Егер сен қателессеңіз, оны мойындауың керек.",
    "Егер сен қателессең, оны мойындауың керек.",
    "Keep one register: сен goes with -сең and -уың, сіз with -сеңіз and -уыңыз."
   ]
  },
  "dialogue": {
   "title": "A friend and a traveller",
   "lines": [
    [
     "A",
     "Саған көмек керек пе?",
     "Sağan kömek kerek pe? — Do you need help? (to a friend)"
    ],
    [
     "B",
     "Иә, маған көмек керек.",
     "Iä, mağan kömek kerek. — Yes, I need help."
    ],
    [
     "A",
     "Егер сен қателессең, оны мойындауың керек.",
     "Eger sen qatelessеñ, ony moiyndauyñ kerek. — When you’re wrong, you should admit it."
    ],
    [
     "B",
     "Әрине.",
     "Ärine. — Of course."
    ],
    [
     "A",
     "Кез келген жағдайда әуе компаниясына тікелей телефон соғып, брондауыңыз қажет.",
     "Kez kelgen jağdaida äue kompaniiasyna tikelei telefon soğyp, brondauyñyz qajet. — In all cases, you must book by phone directly with the airline. (to a traveller)"
    ],
    [
     "B",
     "Рақмет.",
     "Raqmet. — Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What should a friend do when wrong?",
     "a": [
      "Admit it"
     ]
    },
    {
     "q": "How must the traveller book?",
     "a": [
      "By phone directly with the airline"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write two pieces of advice, one to a friend and one to a reader you address politely. Use -уың керек for the friend and -уыңыз керек or қажет for the polite reader.",
   "sub": "A good answer keeps each register consistent.",
   "use": [
    "мойындауың",
    "таңдауыңыз",
    "мұқият"
   ],
   "model": [
    "Егер сен қателессең, оны мойындауың керек. Одақтағы жиі ұшушы авиакомпаниясын мұқият таңдауыңыз керек.",
    "The model gives one informal and one polite obligation, each with its own ending."
   ]
  },
  "situations": [
   {
    "prompt": "You advise a friend who has made a mistake. Say that when he is wrong he should admit it.",
    "criteria": [
     "Uses сен and -сең",
     "Uses -уың керек"
    ],
    "model": [
     "Егер сен қателессең, оны мойындауың керек.",
     "Eger sen qatelessеñ, ony moiyndauyñ kerek. — When you are wrong, you should admit it."
    ],
    "evidence": [
     "Егер сен қателессең, оны мойындауың керек.",
     "Eger sen qatelessеñ, ony moiyndauyñ kerek. — When you are wrong, you should admit it."
    ]
   },
   {
    "prompt": "You write a guidebook note telling a polite reader to choose an airline carefully.",
    "criteria": [
     "Uses the polite -уыңыз",
     "Ends with керек"
    ],
    "model": [
     "Одақтағы жиі ұшушы авиакомпаниясын мұқият таңдауыңыз керек.",
     "Odaqtağy jii ūşuşy aviakompaniiasyn mūqiyat tañdauyñyz kerek. — You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    "evidence": [
     "Одақтағы жиі ұшушы авиакомпаниясын мұқият таңдауыңыз керек.",
     "You should choose your Frequent Flyer airline in an alliance carefully."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal register in instructions: -іңіз and -ыңыз versus the informal imperative",
  "goal": "Recognise and use the polite instruction and possessive forms that guidebooks and notices use, and contrast them with the informal forms.",
  "can": [
   "Give a polite instruction with -іңіз / -ыңыз (тексеріңіз, толтырыңыз)",
   "Use the polite possessive (үйіңізді, төлқұжатыңыз)",
   "Contrast with informal forms (ден қой, көңіліңді бөл, Қош бол!)"
  ],
  "words": [
   [
    "тексеріңіз",
    "check (polite)",
    "v",
    "tekseriñiz"
   ],
   [
    "толтырыңыз",
    "fill (polite)",
    "v",
    "tolтyryñyz"
   ],
   [
    "көріңіз",
    "try, look (polite)",
    "v",
    "köriñiz"
   ],
   [
    "қойыңыз",
    "put (polite)",
    "v",
    "qoiyñyz"
   ],
   [
    "үйіңізді",
    "your home (object, polite)",
    "n",
    "üiiñizdi"
   ],
   [
    "төлқұжатыңыз",
    "your passport (polite)",
    "n",
    "tölqūjatyñyz"
   ],
   [
    "көңіліңді",
    "your attention (informal)",
    "n",
    "köñiliñdi"
   ],
   [
    "бөл",
    "give, share (informal)",
    "v",
    "böl"
   ],
   [
    "қой",
    "put, set (informal)",
    "v",
    "qoy"
   ],
   [
    "тапсырмаға",
    "to the task",
    "n",
    "tapsyrmağa"
   ],
   [
    "ден",
    "attention",
    "n",
    "den"
   ],
   [
    "кешіріңіз",
    "excuse me (polite)",
    "v",
    "keširiŋiz"
   ],
   [
    "қош",
    "well, good (in greetings)",
    "particle",
    "qoš"
   ]
  ],
  "grammar": {
   "title": "Formal register in instructions: -іңіз and -ыңыз",
   "summary": "Guides and notices use -іңіз / -ыңыз: Затбелгісін тексеріңіз (“Check the label”), while a friend gets the bare form: Қош бол! (“Goodbye!”).",
   "body": [
    "Written instructions to a reader use the polite imperative ending **-іңіз / -ыңыз**: **Осы нақты улы затқа арналған алғашқы көмек нұсқауларының затбелгісін тексеріңіз** (“Check the label for specific first aid instructions for that specific poison”) and **Шаңғы тебу бағытын жаяу жүру бағытына ұқсас түрде елестетіп көріңіз** (“Think of the skiing route as a similar hiking route”).",
    "Friends are told things with the bare stem or the informal possessive: **Қолдағы тапсырмаға ден қой** (“Focus on the task at hand”) and **Қазіргі сәтке көңіліңді бөл** (“Focus on the present moment”). Compare **-ың / -ді** here with **-ыңыз / -ді** in the polite possessives.",
    "The polite possessive appears in guides even without a command: **Таңда үйіңізді қанық кофемен және түнде біраз босаңсытатын раушан шайымен толтырыңыз** shows both **үйіңізді** and **толтырыңыз**.",
    "Fixed expressions keep the split: **Қош бол!** (“Goodbye!”) to one friend, **Қош келдіңіздер!** (“Welcome.”) with the plural polite ending, **Кешіріңіз...** (“Sorry...”) for excuse me. Choose the register to fit the reader."
   ],
   "ex": [
    [
     "Қолдағы тапсырмаға ден қой.",
     "Qoldağy tapsyrmağa den qoi. — Focus on the task at hand. (informal)"
    ],
    [
     "Қазіргі сәтке көңіліңді бөл.",
     "Qazirgi sätke köñiliñdi böl. — Focus on the present moment. (informal)"
    ],
    [
     "Осы нақты улы затқа арналған алғашқы көмек нұсқауларының затбелгісін тексеріңіз.",
     "Osy naqty ulу zatqa arnalğan alğaşqy kömek nūsqaularynyñ zatbelgisin tekseriñiz. — Check the label for specific first aid instructions for that specific poison. (polite)"
    ],
    [
     "Шаңғы тебу бағытын жаяу жүру бағытына ұқсас түрде елестетіп көріңіз.",
     "Şañğy tebu bağytyn jaiau juru bağytyna ūqsas türde elestetip köriñiz. — Think of the skiing route as of a similar hiking route. (polite)"
    ],
    [
     "Қош бол!",
     "Qoş bol! — Goodbye! (informal)"
    ],
    [
     "Қош келдіңіздер!",
     "Qoş keldiñizder! — Welcome. (polite plural)"
    ]
   ],
   "drills": [
    [
     "Say in Kazakh to a friend: Focus on the task at hand.",
     [
      "Қолдағы тапсырмаға ден қой."
     ]
    ],
    [
     "Say in Kazakh to a friend: Focus on the present moment.",
     [
      "Қазіргі сәтке көңіліңді бөл."
     ]
    ],
    [
     "Say in Kazakh to a polite reader: Check the label for specific first aid instructions for that specific poison.",
     [
      "Осы нақты улы затқа арналған алғашқы көмек нұсқауларының затбелгісін тексеріңіз."
     ]
    ],
    [
     "Say in Kazakh to a polite reader: Think of the skiing route as of a similar hiking route.",
     [
      "Шаңғы тебу бағытын жаяу жүру бағытына ұқсас түрде елестетіп көріңіз."
     ]
    ],
    [
     "Say goodbye to a friend in Kazakh.",
     [
      "Қош бол!"
     ]
    ],
    [
     "Welcome several guests politely in Kazakh.",
     [
      "Қош келдіңіздер!"
     ]
    ]
   ],
   "mistake": [
    "Қош болыңыз, Том!",
    "Қош бол, Том!",
    "With a friend use the bare informal form; -ыңыз belongs to the polite register."
   ]
  },
  "dialogue": {
   "title": "Welcome and goodbye",
   "lines": [
    [
     "A",
     "Сәлеметсіз бе! Қош келдіңіздер!",
     "Sälemetsiz be! Qoş keldiñizder! — How do you do? Welcome."
    ],
    [
     "B",
     "Сәлеметсіз бе! Қаліңіз қалай?",
     "Sälemetsiz be! Qaliñiz qalai? — How do you do? How are you?"
    ],
    [
     "A",
     "Рақмет, жақсы. Тіліңізді ұнатамын.",
     "Raqmet, jaqsy. Tiliñizdi ūnatamyn. — Fine, thank you. I like your language."
    ],
    [
     "B",
     "Кешіріңіз...",
     "Keşiriñiz... — Sorry..."
    ],
    [
     "A",
     "Рақмет!",
     "Raqmet! — Thanks!"
    ],
    [
     "B",
     "Қош бол!",
     "Qoş bol! — Goodbye! (to a friend leaving)"
    ]
   ],
   "qs": [
    {
     "q": "Which greeting does the host use for the guests?",
     "a": [
      "Қош келдіңіздер",
      "Welcome"
     ]
    },
    {
     "q": "What does B say to a friend leaving?",
     "a": [
      "Қош бол",
      "Goodbye"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write two short instructions: one to a friend and one in the polite style of a guidebook. Use the informal form for the friend and -іңіз or -ыңыз for the polite reader.",
   "sub": "A good answer keeps the friend’s sentence informal and the guidebook sentence polite.",
   "use": [
    "тексеріңіз",
    "қой"
   ],
   "model": [
    "Қолдағы тапсырмаға ден қой. Осы нақты улы затқа арналған алғашқы көмек нұсқауларының затбелгісін тексеріңіз.",
    "The model pairs one informal command with one polite instruction, each in its own register."
   ]
  },
  "situations": [
   {
    "prompt": "You say goodbye to a close friend who is leaving.",
    "criteria": [
     "Uses the informal form",
     "Does not use -ыңыз"
    ],
    "model": [
     "Қош бол!",
     "Qoş bol! — Goodbye!"
    ],
    "evidence": [
     "Қош келдіңіздер!",
     "Qoş keldiñizder! — Welcome."
    ]
   },
   {
    "prompt": "You write a notice telling readers politely to check the label on a poison.",
    "criteria": [
     "Uses the polite -іңіз ending",
     "Addresses the reader formally"
    ],
    "model": [
     "Осы нақты улы затқа арналған алғашқы көмек нұсқауларының затбелгісін тексеріңіз.",
     "Osy naqty ulу zatqa arnalğan alğaşqy kömek nūsqaularynyñ zatbelgisin tekseriñiz. — Check the label for specific first aid instructions for that specific poison."
    ],
    "evidence": [
     "Осы нақты улы затқа арналған алғашқы көмек нұсқауларының затбелгісін тексеріңіз.",
     "Check the label for specific first aid instructions for that specific poison."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Describing figures and trends: есе өсті, кем дегенде, болжам бар",
  "goal": "Report growth, minimum figures and forecasts with precise figures in the way news Kazakh does.",
  "can": [
   "Report growth with есе өсті",
   "State a minimum with кем дегенде or кемінде",
   "Mark a forecast with … деген болжам бар"
  ],
  "words": [
   [
    "өсті",
    "grew",
    "v",
    "östi"
   ],
   [
    "есе",
    "times, fold",
    "n",
    "ese"
   ],
   [
    "экономикасының",
    "of the economy",
    "n",
    "ekonomikasynyñ"
   ],
   [
    "өлшемі",
    "its size",
    "n",
    "ölşemi"
   ],
   [
    "кем дегенде",
    "at least",
    "adv",
    "kem degende"
   ],
   [
    "кемінде",
    "at least",
    "adv",
    "keminde"
   ],
   [
    "болжам",
    "forecast, guess",
    "n",
    "boljam"
   ],
   [
    "көрсеткіш",
    "indicator, figure",
    "n",
    "körsetkiš"
   ],
   [
    "артады",
    "will increase",
    "v",
    "artady"
   ],
   [
    "жетті",
    "reached",
    "v",
    "jetti"
   ],
   [
    "қаза",
    "death",
    "n",
    "qaza"
   ],
   [
    "құтқарылды",
    "were rescued",
    "v",
    "qūtqarylды"
   ],
   [
    "белгілі",
    "known",
    "adj",
    "belgili"
   ],
   [
    "метр",
    "metre",
    "n",
    "metr"
   ]
  ],
  "grammar": {
   "title": "Describing figures and trends in news Kazakh",
   "summary": "Say how much something grew with есе өсті: Содан бері Қытай экономикасының өлшемі 90 есе өсті (“Since then, China’s economic size has grown by 90 times”).",
   "body": [
    "Growth is stated with a figure, **есе** (“times”) and the verb **өсті**: **Содан бері Қытай экономикасының өлшемі 90 есе өсті**. The time frame **Содан бері** (“since then”) opens the sentence.",
    "A floor is marked with **кем дегенде** or **кемінде** (“at least”): **Қаза тапқандар саны кем дегенде 15-ке жетті** (“The death toll is at least 15”) and **кемінде алты тұтқынның қаза тапқаны белгілі** (“at least six hostages are known to have died”). The suffix **-ке** on the figure marks the point reached, with the verb **жетті**.",
    "A forecast is a clause closed with **деген** and the noun **болжам**: **…, бірақ бұл көрсеткіш әлі артады деген болжам бар** (“a figure which is expected to rise”). The verb in the clause is future-habitual: **артады**.",
    "Precise measures are given with the unit after the number: **Екі мұнара 83 метр биіктікке көтеріледі, оның ұзындығы 378 метр және ені 3,50 м екі жолағы бар**."
   ],
   "ex": [
    [
     "Содан бері Қытай экономикасының өлшемі 90 есе өсті.",
     "Sodan beri Qytai ekonomikasynyñ ölşemi 90 ese östi. — Since then, China’s economic size has grown by 90 times."
    ],
    [
     "Қаза тапқандар саны кем дегенде 15-ке жетті, бірақ бұл көрсеткіш әлі артады деген болжам бар.",
     "Qaza tapqandar sany kem degende 15-ke jetti, biraq bul körsetkiş äli artady degen boljam bar. — The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "Бірнеше тұтқындар құтқарылды, нақты уақытта кемінде алты тұтқынның қаза тапқаны белгілі.",
     "Birneşe tūtqyndar qūtqarylды, naqty uaqytta keminde alty tūtqynnyñ qaza tapqany belgili. — Several hostages have been rescued and at least six are known to have died."
    ],
    [
     "Екі мұнара 83 метр биіктікке көтеріледі, оның ұзындығы 378 метр және ені 3,50 м екі жолағы бар.",
     "Eki mūnara 83 metr biiktikke köteriledі, onyñ ūzyndyğy 378 metr jäne eni 3,50 m eki jolağy bar. — The two towers rise to a height of 83 meters, it’s 378 meters long and it has two lanes of 3.50 m wide."
    ]
   ],
   "drills": [
    [
     "Say in Kazakh: Since then, China’s economic size has grown by 90 times.",
     [
      "Содан бері Қытай экономикасының өлшемі 90 есе өсті."
     ]
    ],
    [
     "Say in Kazakh: The death toll is at least 15, a figure which is expected to rise.",
     [
      "Қаза тапқандар саны кем дегенде 15-ке жетті, бірақ бұл көрсеткіш әлі артады деген болжам бар."
     ]
    ],
    [
     "Say in Kazakh: Several hostages have been rescued and at least six are known to have died.",
     [
      "Бірнеше тұтқындар құтқарылды, нақты уақытта кемінде алты тұтқынның қаза тапқаны белгілі."
     ]
    ],
    [
     "Say in Kazakh: The two towers rise to a height of 83 meters.",
     [
      "Екі мұнара 83 метр биіктікке көтеріледі, оның ұзындығы 378 метр және ені 3,50 м екі жолағы бар."
     ]
    ]
   ],
   "mistake": [
    "Қытай экономикасының өлшемі 90 есе болжам бар",
    "Содан бері Қытай экономикасының өлшемі 90 есе өсті.",
    "Growth uses есе өсті; болжам бар belongs to a forecast clause ending in деген."
   ]
  },
  "dialogue": {
   "title": "A news exchange",
   "lines": [
    [
     "A",
     "Қаза тапқандар саны қанша?",
     "Qaza tapqandar sany qanşa? — How many have died?"
    ],
    [
     "B",
     "Қаза тапқандар саны кем дегенде 15-ке жетті, бірақ бұл көрсеткіш әлі артады деген болжам бар.",
     "Qaza tapqandar sany kem degende 15-ke jetti, biraq bul körsetkiş äli artady degen boljam bar. — The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "A",
     "Тұтқындар ше?",
     "Tūtqyndar şe? — And the hostages?"
    ],
    [
     "B",
     "Бірнеше тұтқындар құтқарылды, нақты уақытта кемінде алты тұтқынның қаза тапқаны белгілі.",
     "Birneşe tūtqyndar qūtqarylды, naqty uaqytta keminde alty tūtqynnyñ qaza tapqany belgili. — Several hostages have been rescued and at least six are known to have died."
    ],
    [
     "A",
     "Содан бері Қытай экономикасының өлшемі 90 есе өсті.",
     "Sodan beri Qytai ekonomikasynyñ ölşemi 90 ese östi. — Since then, China’s economic size has grown by 90 times."
    ]
   ],
   "qs": [
    {
     "q": "What is the forecast for the death toll?",
     "a": [
      "It will rise",
      "At least 15 and expected to rise"
     ]
    },
    {
     "q": "How many hostages are known to have died?",
     "a": [
      "At least six"
     ]
    }
   ]
  },
  "text": {
   "title": "Figures in the news",
   "kind": "Article",
   "paras": [
    [
     "Содан бері Қытай экономикасының өлшемі 90 есе өсті.",
     "Sodan beri Qytai ekonomikasynyñ ölşemi 90 ese östi. — Since then, China’s economic size has grown by 90 times."
    ],
    [
     "Қаза тапқандар саны кем дегенде 15-ке жетті, бірақ бұл көрсеткіш әлі артады деген болжам бар.",
     "Qaza tapqandar sany kem degende 15-ke jetti, biraq bul körsetkiş äli artady degen boljam bar. — The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "Бірнеше тұтқындар құтқарылды, нақты уақытта кемінде алты тұтқынның қаза тапқаны белгілі.",
     "Birneşe tūtqyndar qūtqarylды, naqty uaqytta keminde alty tūtqynnyñ qaza tapqany belgili. — Several hostages have been rescued and at least six are known to have died."
    ]
   ],
   "qs": [
    {
     "q": "By how much did China’s economic size grow?",
     "a": [
      "90 times"
     ]
    },
    {
     "q": "What are at least six hostages known to have done?",
     "a": [
      "Died"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news-style summary of three sentences: a growth with a multiplier, a minimum figure and a forecast.",
   "sub": "A good answer uses есе өсті, кем дегенде or кемінде, and … деген болжам бар.",
   "use": [
    "өсті",
    "кем дегенде",
    "болжам"
   ],
   "model": [
    "Содан бері Қытай экономикасының өлшемі 90 есе өсті. Қаза тапқандар саны кем дегенде 15-ке жетті, бірақ бұл көрсеткіш әлі артады деген болжам бар.",
    "The model reports a past growth and then a minimum figure with a forecast, in attested news patterns."
   ]
  }
 }
]);
