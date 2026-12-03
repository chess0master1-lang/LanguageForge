import { advBlock } from './_adv.js';

// Tajik B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TG_2 = advBlock('tg', 33, [
 {
  "level": "A1",
  "title": "Нест, не, на-: saying no",
  "goal": "Say that something is not so, and that you do not have or do not love something.",
  "can": [
   "Say нест, нестем, нестанд for \"is not\", \"are not\"",
   "Put на- before a verb: надорам, намедорам",
   "Answer не and ask ... ё не?"
  ],
  "words": [
   [
    "нест",
    "is not",
    "v",
    "nest"
   ],
   [
    "нестем",
    "we are not",
    "v",
    "nestem"
   ],
   [
    "нестанд",
    "they are not",
    "v",
    "nestand"
   ],
   [
    "надорам",
    "I do not have",
    "v",
    "nadoram"
   ],
   [
    "надорад",
    "he or she does not have",
    "v",
    "nadorad"
   ],
   [
    "намедорам",
    "I do not love (in дӯст намедорам)",
    "v",
    "namedoram"
   ],
   [
    "ҳеҷ",
    "no, not any",
    "adv",
    "hech"
   ],
   [
    "кас",
    "person",
    "n",
    "kas"
   ],
   [
    "ҳавлӣ",
    "garden, yard",
    "n",
    "havli"
   ],
   [
    "китобам",
    "my book",
    "n",
    "kitobam"
   ],
   [
    "бозӣ",
    "game",
    "n",
    "bozi"
   ]
  ],
  "grammar": {
   "title": "Saying no: нест, не and на-",
   "summary": "Том хона нест. means Tom is not home: нест is the negative of аст.",
   "body": [
    "To say that something is not so, replace **аст** with **нест**. Compare the positive Ин хона калон аст with the negative **Том хона нест** (Tom's not home) and **Ин хуб нест** (This is not good). The same word carries the meaning of \"is not\" in all of these.",
    "The ending follows the subject, as with аст. For \"we\" the form is **нестем** (**Мо донишҷӯ нестем**, We're not students) and for \"they\" it is **нестанд** (**Онҳо дар хона нестанд**, They are not at home).",
    "For other verbs, put **на-** at the front of the verb. **Хоҳарам мошин надорад** (My sister doesn't have a car) negates дорад as **надорад**, and **Ман туро дӯст намедорам** (I don't love you) shows на- before the ме- of the present. This matches the documented pattern for Tajik: a negative affix attached to the verb.",
    "The short answer \"no\" is **не**, and **ё не?** at the end of a question means \"or not?\": **Маро дӯст медорӣ ё не?** (Do you love me or not?). With **ҳеҷ кас** (nobody) the verb is still negative: **Чаро ҳеҷ кас маро дӯст намедорад?** (Why does nobody love me?)."
   ],
   "ex": [
    [
     "Том хона нест.",
     "Tom nest — Tom's not home."
    ],
    [
     "Онҳо дар хона нестанд.",
     "Onhō dar xona nestand — They are not at home."
    ],
    [
     "Хоҳарам мошин надорад.",
     "Xoharam moshin nadorad — My sister doesn't have a car."
    ],
    [
     "Ман туро дӯст намедорам.",
     "Man turo dūst namedoram — I don't love you."
    ],
    [
     "Маро дӯст медорӣ ё не?",
     "Maro dūst medorī yo ne? — Do you love me or not?"
    ],
    [
     "Чаро ҳеҷ кас маро дӯст намедорад?",
     "Charo hech kas maro dūst namedorad? — Why does nobody love me?"
    ]
   ],
   "drills": [
    [
     "Say in Tajik: Tom's not home.",
     [
      "Том хона нест."
     ]
    ],
    [
     "Say in Tajik: We're not students.",
     [
      "Мо донишҷӯ нестем."
     ]
    ],
    [
     "Say in Tajik: My sister doesn't have a car.",
     [
      "Хоҳарам мошин надорад."
     ]
    ],
    [
     "Say in Tajik: I don't love you (informal).",
     [
      "Ман туро дӯст намедорам."
     ]
    ],
    [
     "Say in Tajik: They are not at home.",
     [
      "Онҳо дар хона нестанд."
     ]
    ],
    [
     "Say in Tajik: I don't have time today.",
     [
      "Имрӯз вақт надорам."
     ]
    ]
   ],
   "mistake": [
    "Мо донишҷӯ нест.",
    "Мо донишҷӯ нестем.",
    "нест must agree with the subject: for мо (we) it becomes нестем, as in Мо донишҷӯ нестем."
   ]
  },
  "dialogue": {
   "title": "Не, надорам",
   "lines": [
    [
     "A",
     "Салом, Том.",
     "Salom, Tom. — Hello, Tom."
    ],
    [
     "B",
     "Салом.",
     "Salom. — Hello."
    ],
    [
     "A",
     "Ту мошин дорӣ?",
     "Tu moshin dorī? — Do you have a car?"
    ],
    [
     "B",
     "Не, мошин надорам. Хоҳарам мошин надорад.",
     "Ne, moshin nadoram. Xoharam moshin nadorad. — No, I don't have a car. My sister doesn't have a car."
    ],
    [
     "A",
     "Имрӯз вақт дорӣ?",
     "Imrūz vaqt dorī? — Do you have time today?"
    ],
    [
     "B",
     "Не, имрӯз вақт надорам.",
     "Ne, imrūz vaqt nadoram. — No, I don't have time today."
    ],
    [
     "A",
     "Ин хуб нест.",
     "In xub nest. — This is not good."
    ]
   ],
   "qs": [
    {
     "q": "Does B have a car?",
     "a": [
      "No",
      "No, B does not have a car"
     ]
    },
    {
     "q": "Does B have time today?",
     "a": [
      "No",
      "No, not today"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences saying what you and people close to you do not have and where they are not today. Use нест or на- at least twice. Aim for about 80 words if you can; short and correct is better than long.",
   "sub": "A good answer uses нест with a subject and a place, uses надорам or надорад with a noun, and keeps each sentence simple.",
   "use": [
    "надорам",
    "нест"
   ],
   "model": [
    "Ман донишҷӯям. Ман мошин надорам. Хоҳарам мошин надорад. Имрӯз вақт надорам. Том хона нест.",
    "The model uses надорам and надорад with a noun, and нест for a person's absence, all from attested sentences."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Informal ту and polite Шумо: register in address",
  "goal": "Choose between informal ту and polite Шумо forms when greeting, asking and thanking.",
  "can": [
   "Ask Ту чӣ хел? to a friend and Шумо чӣ хел? politely",
   "Match the verb ending to the pronoun: дорӣ, доред; солаӣ, солаед",
   "Use туро or шуморо and the courtesy phrase Ман аз дидори Шумо шодам"
  ],
  "words": [
   [
    "шодам",
    "I am glad",
    "adj",
    "shodam"
   ],
   [
    "дидор",
    "meeting, sight",
    "n",
    "didor"
   ],
   [
    "навбат",
    "turn",
    "n",
    "navbat"
   ],
   [
    "гурусна",
    "hungry",
    "adj",
    "gurusna"
   ],
   [
    "модарҷон",
    "dear mother",
    "n",
    "modarjon"
   ],
   [
    "муборак",
    "blessed, congratulations",
    "adj",
    "muborak"
   ],
   [
    "ҳастед",
    "you are (polite or plural)",
    "v",
    "hasted"
   ],
   [
    "доред",
    "you have (polite or plural)",
    "v",
    "dored"
   ],
   [
    "хоҳаратон",
    "your sister",
    "n",
    "xoharaton"
   ],
   [
    "бародаратон",
    "your brother",
    "n",
    "barodaraton"
   ],
   [
    "солаед",
    "you are years old (polite)",
    "phrase",
    "solaed"
   ],
   [
    "солаӣ",
    "you are years old (informal)",
    "phrase",
    "solaī"
   ],
   [
    "омадед",
    "you came",
    "v",
    "omaded"
   ]
  ],
  "grammar": {
   "title": "Informal ту and polite Шумо",
   "summary": "Ту чӣ хел? is how you ask a friend, Шумо чӣ хел? is the polite form.",
   "body": [
    "Tajik has two ways of saying \"you\" to one person. The informal pronoun is **ту** and the polite one is **Шумо**. Compare **Ту чӣ хел?** and **Шумо чӣ хел?**, both \"How are you?\". Note that Шумо is also the ordinary plural, so the English gloss alone cannot always tell polite singular from plural; here we only treat cases that address one person.",
    "The verb ending changes with the pronoun. With ту the present of дорам ends in **-ӣ**: **Ту мошин дорӣ?**; with Шумо it ends in **-ед**: **Шумо хоҳар доред?** In the same way \"how old are you\" is **Ту чанд солаӣ?** and **Шумо чанд солаед?**, and \"are\" is **ҳастӣ** or **ҳастед** (**Шумо гурусна ҳастед?**).",
    "As an object, ту becomes **туро** and Шумо becomes **шуморо**: **Ман туро дӯст медорам** (informal) and **Ман шуморо дӯст медорам** (polite). For \"your\" the ending **-атон** goes with the polite form: **Хоҳаратон чӣ ном дорад?**; Шумо also stands after the noun with izofat: **Номи Шумо чист?**",
    "Courtesy phrases use Шумо: **Ман аз дидори Шумо шодам** (I am pleased to see you), **Раҳмат ба Шумо**, **Навбати Шумо**. The corpus writes Шумо with a capital letter in many of these phrases but also lower-case (**навбати шумост**), so treat the capital as a courtesy habit, not a rule. Use ту only with someone close."
   ],
   "ex": [
    [
     "Ту чӣ хел?",
     "Tu chī xel? — How are you? (informal)"
    ],
    [
     "Шумо чӣ хел?",
     "Shumo chī xel? — How are you? (polite)"
    ],
    [
     "Ту чанд солаӣ?",
     "Tu chand solaī? — How old are you? (informal)"
    ],
    [
     "Шумо чанд солаед?",
     "Shumo chand solaed? — How old are you? (polite)"
    ],
    [
     "Ман туро дӯст медорам.",
     "Man turo dūst medoram. — I love you. (informal)"
    ],
    [
     "Ман шуморо дӯст медорам.",
     "Man shumoro dūst medoram. — I love you. (polite)"
    ],
    [
     "Ман аз дидори Шумо шодам.",
     "Man az didori Shumo shodam. — I am pleased to see you."
    ]
   ],
   "drills": [
    [
     "Ask a close friend how they are (informal).",
     [
      "Ту чӣ хел?"
     ]
    ],
    [
     "Ask a person you address politely how they are.",
     [
      "Шумо чӣ хел?"
     ]
    ],
    [
     "Ask a friend how old they are (informal).",
     [
      "Ту чанд солаӣ?"
     ]
    ],
    [
     "Ask someone politely how old they are.",
     [
      "Шумо чанд солаед?"
     ]
    ],
    [
     "Ask a friend whether they have a car (informal).",
     [
      "Ту мошин дорӣ?"
     ]
    ],
    [
     "Ask someone politely whether they have a sister.",
     [
      "Шумо хоҳар доред?",
      "Оё Шумо хоҳар доред?"
     ]
    ],
    [
     "Say politely: I am pleased to see you.",
     [
      "Ман аз дидори Шумо шодам."
     ]
    ]
   ],
   "mistake": [
    "Шумо чанд солаӣ?",
    "Шумо чанд солаед?",
    "The ending must match the pronoun: солаӣ goes with ту, солаед with Шумо."
   ]
  },
  "dialogue": {
   "title": "Вохӯрии аввал",
   "lines": [
    [
     "A",
     "Салом! Шумо чӣ хел?",
     "Salom! Shumo chī xel? — Hello! How are you?"
    ],
    [
     "B",
     "Ман хуб ҳастам. Номи Шумо чист?",
     "Man xub hastam. Nomi Shumo chist? — I am fine. What is your name?"
    ],
    [
     "A",
     "Номи ман Анна аст. Ман аз дидори Шумо шодам.",
     "Nomi man Anna ast. Man az didori Shumo shodam. — My name is Anna. I am pleased to see you."
    ],
    [
     "B",
     "Раҳмат ба Шумо.",
     "Rahmat ba Shumo. — Thank you."
    ],
    [
     "A",
     "Шумо гурусна ҳастед?",
     "Shumo gurusna hasted? — Are you hungry?"
    ],
    [
     "B",
     "Не, раҳмат.",
     "Ne, rahmat. — No, thank you."
    ],
    [
     "A",
     "Хоҳаратон чӣ ном дорад?",
     "Xoharaton chī nom dorad? — What is your sister's name?"
    ]
   ],
   "qs": [
    {
     "q": "What is A's name?",
     "a": [
      "Anna"
     ]
    },
    {
     "q": "Is B hungry?",
     "a": [
      "No"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You meet an adult you have never spoken to, a colleague of your teacher, at a school event. Greet them by asking how they are.",
    "criteria": [
     "Uses the polite pronoun Шумо, not ту",
     "Asks how the person is (чӣ хел)"
    ],
    "model": [
     "Шумо чӣ хел?",
     "How are you? (polite)"
    ],
    "evidence": [
     "Ту чӣ хел?",
     "How are you? (informal)"
    ]
   },
   {
    "prompt": "Your closest childhood friend is next to you and you want to know how old they are.",
    "criteria": [
     "Uses the informal pronoun ту",
     "Uses the -ӣ verb ending that goes with ту (солаӣ), not -ед"
    ],
    "model": [
     "Ту чанд солаӣ?",
     "How old are you? (informal)"
    ],
    "evidence": [
     "Шумо чанд солаед?",
     "How old are you? (polite)"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal and informal register: аст or мебошад, гуфт or иброз дошт",
  "goal": "Recognise and choose plain or formal written forms for \"is\", \"said\" and polite requests.",
  "can": [
   "Contrast аст with the formal мебошад",
   "Contrast гуфт with the formal иброз дошт and изҳор дошт",
   "Contrast the request ending -кунед with the formal -намоед"
  ],
  "words": [
   [
    "мебошанд",
    "are (formal)",
    "v",
    "meboshand"
   ],
   [
    "иброз",
    "expression, statement",
    "n",
    "ibroz"
   ],
   [
    "изҳор",
    "statement",
    "n",
    "izhor"
   ],
   [
    "ҷаноби",
    "Mr, sir",
    "n",
    "janobi"
   ],
   [
    "оқои",
    "Mr",
    "n",
    "oqoi"
   ],
   [
    "мазкур",
    "aforementioned",
    "adj",
    "mazkur"
   ],
   [
    "намоед",
    "you do (formal, in мушоҳида намоед)",
    "v",
    "namoed"
   ],
   [
    "намоянд",
    "they do (formal)",
    "v",
    "namoyand"
   ],
   [
    "мушоҳида",
    "observation",
    "n",
    "mušohida"
   ],
   [
    "худдорӣ",
    "avoiding",
    "n",
    "xuddorī"
   ],
   [
    "ташриф",
    "visit",
    "n",
    "tashrif"
   ],
   [
    "хориҷиён",
    "foreigners",
    "n",
    "xorijiyon"
   ]
  ],
  "grammar": {
   "title": "Plain and formal register: аст or мебошад",
   "summary": "Прага ... аст and Белмопан ... мебошад both mean \"is\", but мебошад is the formal, written form.",
   "body": [
    "Everyday Tajik uses **аст** for \"is\": **Прага пойтахти Ҷумҳурии Чехия аст.** Official, news and encyclopaedic writing often uses **мебошад** (plural **мебошанд**) for the same meaning: **Белмопан пойтахти Белиз мебошад.** The meaning is the same; only the register changes. Use аст when speaking, мебошад when you want to sound official.",
    "The same split exists for \"said\". Plain speech has **гуфт**: **Ӯ гуфт, ки ӯ занги даре сохт, ки WiFi дорад.** News reports prefer a noun plus дошт: **Полис иброз дошт, ки онҳо ... гумонбар ҳастанд** (The police said that they are suspects of ...). The pattern **изҳор дошт** appears in the same way after a quotation.",
    "Polite requests to \"you\" show the same difference. A plain written request ends in **-кунед**: **... нусхаҳои қоидаҳо/тамосҳоро пешниҳод кунед.** A more formal sentence uses a noun with **намоед**: **... метавонед онҳоро ... дар хомӯшӣ мушоҳида намоед.** Compare also **хориҷиён бояд ... худдорӣ намоянд**, with намоянд for \"they\".",
    "Titles also signal respect in news style: **Ҷаноби Костелло гуфт, ки ...** or **изҳор дошт оқои Костелло**. Plain speech just uses a name, as in **Салом, Том.** Choose the form that fits who you address and where you write."
   ],
   "ex": [
    [
     "Прага пойтахти Ҷумҳурии Чехия аст.",
     "Praga poytaxti Jumhurii Chexiya ast. — Prague is the capital of the Czech Republic."
    ],
    [
     "Белмопан пойтахти Белиз мебошад.",
     "Belmopan poytaxti Beliz meboshad. — Belmopan is the capital of Belize."
    ],
    [
     "Ӯ гуфт, ки ӯ занги даре сохт, ки WiFi дорад.",
     "Ū guft, ki ū zangi dare soxt, ki WiFi dorad. — He built a WiFi door bell, he said."
    ],
    [
     "Полис иброз дошт, ки онҳо дар ҳамлаи мазкур аз даст доштани ҷангҷӯи эҳтимолии Доиш (ДИИШ) гумонбар ҳастанд.",
     "Polis ibroz dosht, ki onho dar hamlai mazkur az dast doshtani jangjūi ehtimolii Doish (DIISh) gumonbar hastand. — Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack."
    ],
    [
     "Инчунин ба ҳамсафарон ва хешовандон ё дӯстоне, ки майли кӯмакрасонӣ доранд, нусхаҳои қоидаҳо/тамосҳоро пешниҳод кунед.",
     "Inchunin ba hamsafaron va xeshovandon yo dūstone, ki mayli kūmakrasonī dorand, nusxahoi qoidaho/tamosҳoro peshnihod kuned. — Also give policy/contact copies to traveling companions and relatives or friends back home willing to help."
    ],
    [
     "Шумо метавонед пирамидаҳоро дар торикӣ дида, метавонед онҳоро пеш аз оғоз ёфтани намоиш дар хомӯшӣ мушоҳида намоед.",
     "Shumo metavoned piramidahoro dar torikī dida, metavoned onhoro pesh az ogoz yoftani namoish dar xomūshī mushohida namoed. — You can see the pyramids in the dark and you can see them in silence before the show begins."
    ]
   ],
   "drills": [
    [
     "Say in the plain style: Prague is the capital of the Czech Republic.",
     [
      "Прага пойтахти Ҷумҳурии Чехия аст."
     ]
    ],
    [
     "Say in the formal written style: Belmopan is the capital of Belize.",
     [
      "Белмопан пойтахти Белиз мебошад."
     ]
    ],
    [
     "Say in plain speech: He said he built a WiFi door bell.",
     [
      "Ӯ гуфт, ки ӯ занги даре сохт, ки WiFi дорад."
     ]
    ],
    [
     "Welcome someone you address politely (Шумо).",
     [
      "Хуш омадед!"
     ]
    ],
    [
     "Say: Thank you (to a person you address politely).",
     [
      "Раҳмат ба Шумо."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Хабар аз рӯзнома",
   "lines": [
    [
     "A",
     "Полис чӣ гуфт?",
     "Polis chī guft? — What did the police say?"
    ],
    [
     "B",
     "Полис иброз дошт, ки онҳо дар ҳамла гумонбар ҳастанд.",
     "Polis ibroz dosht, ki onho dar hamla gumonbar hastand. — The police said they are suspects in the attack."
    ],
    [
     "A",
     "Ҷаноби Костелло чӣ гуфт?",
     "Janobi Kostello chī guft? — What did Mr Costello say?"
    ],
    [
     "B",
     "Ҷаноби Костелло гуфт, ки ҳеҷ гуна эътирози принсипиалӣ вуҷуд надорад.",
     "Janobi Kostello guft, ki hech guna e'tirozi prinsipialī vujud nadorad. — Mr Costello said there is no objection in principle."
    ],
    [
     "A",
     "Ин хабар муҳим аст.",
     "In xabar muhim ast. — This news is important."
    ],
    [
     "B",
     "Ин дуруст аст!",
     "In durust ast! — That's right!"
    ]
   ],
   "qs": [
    {
     "q": "Who said there is no objection in principle?",
     "a": [
      "Mr Costello"
     ]
    },
    {
     "q": "What did the police say?",
     "a": [
      "That they are suspects in the attack"
     ]
    }
   ]
  },
  "text": {
   "title": "Маслиҳат ба сайёҳон",
   "kind": "Article",
   "paras": [
    [
     "Барои гирифтани раводид бақайдгирӣ ҳамчун талаботи иловагӣ ба шумор меравад. Дар баъзе кишварҳо шумо бояд ҳузур ва суроғаи зисти худро дар мақомоти маҳаллӣ ба қайд гиред.",
     "Baroi giriftani ravodid baqaydgirī hamchun talaboti ilovagī ba shumor meravad. Dar ba'ze kishvarho shumo bojad huzur va surogai zisti xudro dar maqomoti mahallī ba qayd gired. — Registration is an additional requirement for the visa process. In some countries, you must register your presence and address where you are staying with the local authorities."
    ],
    [
     "Гарчанде ки шумо метавонед ин калимаро аз одамони маҳаллии Гренландия шунавед, хориҷиён бояд аз истифодаи он худдорӣ намоянд.",
     "Garchande ki shumo metavoned in kalimaro az odamoni mahallii Grenlandiya shunaved, xorijiyon bojad az istifodai on xuddorī namoyand. — While you may hear the word used by Greenlandic Natives, its use should be avoided by foreigners."
    ],
    [
     "Ба ҳар ҳол, ба маслиҳати мақомот гӯш кунед ва ба ҳама нишонаҳо итоат карда, ба огоҳиҳои бехатарӣ диққати ҷиддӣ диҳед.",
     "Ba har hol, ba maslihati maqomot gūsh kuned va ba hama nishonaho itoat karda, ba ogohihoi bexatarī diqqati jiddī dihed. — Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ]
   ],
   "qs": [
    {
     "q": "What must you do with your address in some countries?",
     "a": [
      "Register it with the local authorities"
     ]
    },
    {
     "q": "Who should avoid using the word?",
     "a": [
      "Foreigners"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing an official, encyclopaedia-style entry and must state that Belmopan is the capital of Belize.",
    "criteria": [
     "Uses the formal word мебошад for \"is\", not аст",
     "States that Belmopan is the capital of Belize"
    ],
    "model": [
     "Белмопан пойтахти Белиз мебошад.",
     "Belmopan is the capital of Belize."
    ],
    "evidence": [
     "Прага пойтахти Ҷумҳурии Чехия аст.",
     "Prague is the capital of the Czech Republic."
    ]
   },
   {
    "prompt": "In casual conversation with a friend you say that Prague is the capital of the Czech Republic.",
    "criteria": [
     "Uses the everyday word аст for \"is\", not мебошад",
     "States that Prague is the capital of the Czech Republic"
    ],
    "model": [
     "Прага пойтахти Ҷумҳурии Чехия аст.",
     "Prague is the capital of the Czech Republic."
    ],
    "evidence": [
     "Белмопан пойтахти Белиз мебошад.",
     "Belmopan is the capital of Belize."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Describing data and trends: баробар аст, афзудааст, зиёдтар",
  "goal": "Describe a measurement, a range, a rise and a multiple with attested expressions.",
  "can": [
   "Give a measurement with ба ... баробар аст",
   "Describe a rise with афзудааст and a range with аз ... то ...",
   "State a multiple with даҳ маротиба зиёдтар"
  ],
  "words": [
   [
    "баробар",
    "equal",
    "adj",
    "barobar"
   ],
   [
    "афзудааст",
    "has increased",
    "v",
    "afzudaast"
   ],
   [
    "зиёдтар",
    "more",
    "adj",
    "ziyodtar"
   ],
   [
    "фисади",
    "percent of",
    "n",
    "fisadi"
   ],
   [
    "маротиба",
    "times",
    "n",
    "marotiba"
   ],
   [
    "шумора",
    "number",
    "n",
    "šumora"
   ],
   [
    "дарозӣ",
    "length",
    "n",
    "darozī"
   ],
   [
    "даромад",
    "income",
    "n",
    "daromad"
   ],
   [
    "арзиш",
    "value",
    "n",
    "arziš"
   ],
   [
    "нарх",
    "price",
    "n",
    "narx"
   ],
   [
    "дарё",
    "river",
    "n",
    "daryo"
   ],
   [
    "тилло",
    "gold",
    "n",
    "tillo"
   ],
   [
    "доллар",
    "dollar",
    "n",
    "dollar"
   ],
   [
    "соли",
    "year (in dates)",
    "n",
    "soli"
   ]
  ],
  "grammar": {
   "title": "Precise description of data and trends",
   "summary": "Дарозии дарё ба 6 387 км баробар аст. gives a measurement with ба ... баробар аст.",
   "body": [
    "To state a measurement, name the quantity with izofat and finish with **ба** + number + **баробар аст**: **Дарозии дарёи асосии Амазонка ба 6 387 км (3 980 мил) баробар аст.** The first noun (дарозии, the length of) is linked to дарё with the izofat -и.",
    "To describe a change up to now, use the perfect **афзудааст** (has increased) with a starting point introduced by **аз соли ... инҷониб** (since the year ...): **... аз соли 2008 инҷониб 8% афзудааст.** The amount comes before the verb.",
    "A range uses **аз ... то ...**: **аз 11000 то 22500 доллари амрикоӣ барои як унсия**. A multiple uses the number plus **маротиба** and the comparative in -тар, with аз for the thing compared: **аз арзиши тилло тақрибан даҳ маротиба зиёдтар мебошад** (about ten times more than the value of gold). Another comparison with аз and -тар appears in **Фотонҳо ... аз он чизҳое ... хурдтаранд!**",
    "A share is expressed with a number and **фисад**: **иқтисодиёти Эрон 80 фисади даромади хориҷии худро ба даст меорад**. In formal data writing, **мебошад** often replaces аст, as in the multiple above."
   ],
   "ex": [
    [
     "Дарозии дарёи асосии Амазонка ба 6 387 км (3 980 мил) баробар аст. Ба вай обҳои ҳазорҳо дарёҳои хурд ҷамъ шуда мерезанд.",
     "Darozii daryoi asosii Amazonka ba 6 387 km (3 980 mil) barobar ast. Ba vay obhoi hazorho daryohoi xurd jam' shuda merezand. — The main Amazon River is 6,387 km (3,980 miles). It collects water from thousands of smaller rivers."
    ],
    [
     "Аз 1400 нафари қабл аз интихоботи федералии соли 2010 пурсидашуда, шумораи нафарони зидди ҷумҳурӣ шудани Австралия баромадкунанда, аз соли 2008 инҷониб 8% афзудааст.",
     "Az 1400 nafari qabl az intixoboti federalii soli 2010 pursidashuda, shumorai nafaroni ziddi jumhurī shudani Avstraliya baromadkunanda, az soli 2008 injonib 8% afzudaast. — Out of 1,400 people polled prior to the 2010 federal election, those who oppose Australia becoming a republic grew by 8 per cent since 2008."
    ],
    [
     "Баъзе аз сангҳои хеле нодири рӯи заминро бо нархи аз 11000 то 22500 доллари амрикоӣ барои як унсия мефурӯшанд, ки он аз арзиши тилло тақрибан даҳ маротиба зиёдтар мебошад.",
     "Ba'ze az sanghoi xele nodiri rūi zaminro bo narxi az 11000 to 22500 dollari amrikoī baroi yak unsiya mefurūshand, ki on az arzishi tillo taqriban dah marotiba ziyodtar meboshad. — Some of the rocks, which are very rare on Earth, are being sold from US$11,000 to $22,500 per ounce, which is about ten times more than the cost of gold."
    ],
    [
     "Фотонҳо ҳатто аз он чизҳое, ки атомҳо аз он ташаккул ёфтаанд, хурдтаранд!",
     "Fotonho hatto az on chizhoe, ki atomho az on tashakkul yoftaand, xurdtarand! — Photons are even smaller than the stuff that makes up atoms!"
    ]
   ],
   "drills": [
    [
     "Say in Tajik: has increased by 8 percent since 2008.",
     [
      "аз соли 2008 инҷониб 8% афзудааст"
     ]
    ],
    [
     "Say in Tajik: about ten times more.",
     [
      "тақрибан даҳ маротиба зиёдтар"
     ]
    ],
    [
     "Say in Tajik: from 11000 to 22500 US dollars.",
     [
      "аз 11000 то 22500 доллари амрикоӣ"
     ]
    ],
    [
     "Say in Tajik: equals 6 387 km.",
     [
      "ба 6 387 км баробар аст"
     ]
    ],
    [
     "Say in Tajik: Photons are even smaller than the stuff that makes up atoms!",
     [
      "Фотонҳо ҳатто аз он чизҳое, ки атомҳо аз он ташаккул ёфтаанд, хурдтаранд!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Рақамҳо ва нархҳо",
   "lines": [
    [
     "A",
     "Дарозии дарё чанд аст?",
     "Darozii daryo chand ast? — How long is the river?"
    ],
    [
     "B",
     "Дарозии дарёи асосии Амазонка ба 6 387 км баробар аст.",
     "Darozii daryoi asosii Amazonka ba 6 387 km barobar ast. — The main Amazon River is 6,387 km."
    ],
    [
     "A",
     "Нархи сангҳои нодир чанд аст?",
     "Narxi sanghoi nodir chand ast? — What is the price of the rare rocks?"
    ],
    [
     "B",
     "Нарх аз 11000 то 22500 доллари амрикоӣ аст.",
     "Narx az 11000 to 22500 dollari amrikoī ast. — The price is from 11000 to 22500 US dollars."
    ],
    [
     "A",
     "Ин аз арзиши тилло зиёдтар аст?",
     "In az arzishi tillo ziyodtar ast? — Is this more than the value of gold?"
    ],
    [
     "B",
     "Ин аз арзиши тилло тақрибан даҳ маротиба зиёдтар мебошад.",
     "In az arzishi tillo taqriban dah marotiba ziyodtar meboshad. — It is about ten times more than the value of gold."
    ]
   ],
   "qs": [
    {
     "q": "How long is the main Amazon River?",
     "a": [
      "6,387 km",
      "6 387 km"
     ]
    },
    {
     "q": "How much more than gold are the rare rocks worth?",
     "a": [
      "About ten times more"
     ]
    }
   ]
  },
  "text": {
   "title": "Рақамҳо дар хабар",
   "kind": "Article",
   "paras": [
    [
     "Дарозии дарёи асосии Амазонка ба 6 387 км (3 980 мил) баробар аст. Ба вай обҳои ҳазорҳо дарёҳои хурд ҷамъ шуда мерезанд.",
     "Darozii daryoi asosii Amazonka ba 6 387 km (3 980 mil) barobar ast. Ba vay obhoi hazorho daryohoi xurd jam' shuda merezand. — The main Amazon River is 6,387 km (3,980 miles). It collects water from thousands of smaller rivers."
    ],
    [
     "Баъзе аз сангҳои хеле нодири рӯи заминро бо нархи аз 11000 то 22500 доллари амрикоӣ барои як унсия мефурӯшанд, ки он аз арзиши тилло тақрибан даҳ маротиба зиёдтар мебошад.",
     "Ba'ze az sanghoi xele nodiri rūi zaminro bo narxi az 11000 to 22500 dollari amrikoī baroi yak unsiya mefurūshand, ki on az arzishi tillo taqriban dah marotiba ziyodtar meboshad. — Some of the rocks, which are very rare on Earth, are being sold from US$11,000 to $22,500 per ounce, which is about ten times more than the cost of gold."
    ],
    [
     "Аз 1400 нафари қабл аз интихоботи федералии соли 2010 пурсидашуда, шумораи нафарони зидди ҷумҳурӣ шудани Австралия баромадкунанда, аз соли 2008 инҷониб 8% афзудааст.",
     "Az 1400 nafari qabl az intixoboti federalii soli 2010 pursidashuda, shumorai nafaroni ziddi jumhurī shudani Avstraliya baromadkunanda, az soli 2008 injonib 8% afzudaast. — Out of 1,400 people polled prior to the 2010 federal election, those who oppose Australia becoming a republic grew by 8 per cent since 2008."
    ]
   ],
   "qs": [
    {
     "q": "By how much did the share opposing a republic grow since 2008?",
     "a": [
      "8 per cent",
      "8%"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences describing a measurement, a price range, a multiple and a rise, in the style of a short news report. Use баробар аст, зиёдтар and афзудааст, and give the numbers. Aim for about 80 words if you can.",
   "sub": "A good answer gives each number with its unit, uses ба ... баробар аст for the measurement, аз ... то ... for the range, and афзудааст with аз соли ... инҷониб.",
   "use": [
    "баробар",
    "афзудааст",
    "зиёдтар"
   ],
   "model": [
    "Дарозии дарёи асосии Амазонка ба 6 387 км баробар аст. Нарх аз 11000 то 22500 доллари амрикоӣ аст. Ин аз арзиши тилло тақрибан даҳ маротиба зиёдтар мебошад. Шумораи нафарон аз соли 2008 инҷониб 8% афзудааст.",
    "The model gives a measurement, a range, a multiple and a rise, each reusing an attested pattern."
   ]
  }
 }
]);
