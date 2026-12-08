import { advBlock } from './_adv.js';

// Mongolian B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MN_2 = advBlock('mn', 32, [
 {
  "level": "A1",
  "title": "Saying no: биш, -хгүй and байхгүй",
  "goal": "Say that something is not so, that you do not do or know something, and that there is none.",
  "can": [
   "Say what is not so with биш: Би эмч биш.",
   "Say you do not or cannot do something with -хгүй: Би түүнийг мэдэхгүй.",
   "Say there is none with байхгүй and answer no with үгүй."
  ],
  "words": [
   [
    "биш",
    "is not (after a noun or adjective)",
    "particle",
    "biš"
   ],
   [
    "байхгүй",
    "there is not, none",
    "phrase",
    "baixgüi"
   ],
   [
    "мэдэхгүй",
    "do not know",
    "v",
    "medekhgüi"
   ],
   [
    "хэцүү",
    "difficult",
    "adj",
    "xecüü"
   ],
   [
    "олох",
    "to find",
    "v",
    "olox"
   ],
   [
    "хурдан",
    "fast",
    "adj",
    "xurdan"
   ],
   [
    "ийм",
    "such, like this",
    "adj",
    "iim"
   ],
   [
    "өөр",
    "other, different",
    "adj",
    "öör"
   ],
   [
    "арга",
    "way, method",
    "n",
    "arga"
   ],
   [
    "ганц",
    "only, just one",
    "adj",
    "ganc"
   ]
  ],
  "grammar": {
   "title": "Negation: биш, -хгүй and байхгүй",
   "summary": "Put биш after a noun or adjective to say it is not so: Би эмч биш. (I'm not a doctor.)",
   "body": [
    "To say that a noun or an adjective does not fit, put **биш** after it. **Би эмч биш.** means 'I'm not a doctor', and **Хүйтэн биш байна.** means 'It's not cold'. The adjective can also be followed by биш directly, as in **Томыг олох хэцүү биш.** ('Tom isn't hard to find').",
    "To negate a verb, the ending **-хгүй** is added to the verb. Compare the plain statement **Би түүнийг мэддэг.** ('I know her') with **Би түүнийг мэдэхгүй.** ('I don't know her'). The same ending turns болох into **болохгүй**: **Чи одоо зогсож болохгүй.** ('You can't stop now').",
    "**байхгүй** says that something does not exist or that there is none: **Өөр арга байхгүй.** ('No other way'). Use it where the positive sentence would say there is something, as in Чамд ус байна уу? ('Do you have any water?'), whose negative answer is ус байхгүй.",
    "As a short answer, **үгүй** means 'no': **Үгүй, баярлалаа.** ('No, thank you'). The two-part question **Тийм үү, үгүй юу?** ('Yes or no?') offers both answers."
   ],
   "ex": [
    [
     "Би эмч биш.",
     "Bi emch bish. — I'm not a doctor."
    ],
    [
     "Хүйтэн биш байна.",
     "Khüiten bish baina. — It's not cold."
    ],
    [
     "Би түүнийг мэдэхгүй.",
     "Bi tüünii medekhgüi. — I don't know her."
    ],
    [
     "Чи одоо зогсож болохгүй.",
     "Chi odoo zogsoj bolokhgüi. — You can't stop now."
    ],
    [
     "Өөр арга байхгүй.",
     "Öör arga baikhgüi. — No other way."
    ],
    [
     "Үгүй, баярлалаа.",
     "Ügüi, bayarlalaa. — No, thank you."
    ]
   ],
   "drills": [
    [
     "Say in Mongolian: I'm not a doctor.",
     [
      "Би эмч биш."
     ]
    ],
    [
     "Say in Mongolian: It's not cold.",
     [
      "Хүйтэн биш байна."
     ]
    ],
    [
     "Say in Mongolian: No other way (there is no other way).",
     [
      "Өөр арга байхгүй."
     ]
    ],
    [
     "Say in Mongolian: I don't know her.",
     [
      "Би түүнийг мэдэхгүй."
     ]
    ],
    [
     "Say in Mongolian: You can't stop now.",
     [
      "Чи одоо зогсож болохгүй."
     ]
    ],
    [
     "Say in Mongolian: No, thank you.",
     [
      "Үгүй, баярлалаа."
     ]
    ]
   ],
   "mistake": [
    "Би эмч байхгүй.",
    "Би эмч биш.",
    "байхгүй says that something is absent (Өөр арга байхгүй). To say that you are not something, put биш after the noun."
   ]
  },
  "dialogue": {
   "title": "Water and money",
   "lines": [
    [
     "A",
     "Чамд ус байна уу?",
     "Chamd us baina uu? — Do you have any water?"
    ],
    [
     "B",
     "Үгүй, ус байхгүй.",
     "Ügüi, us baikhgüi. — No, there is no water."
    ],
    [
     "A",
     "Чамд мөнгө байна уу?",
     "Chamd möngö baina uu? — Do you have money?"
    ],
    [
     "B",
     "Үгүй, надад мөнгө байхгүй.",
     "Ügüi, nadad möngö baikhgüi. — No, I have no money."
    ],
    [
     "A",
     "Өөр арга байхгүй.",
     "Öör arga baikhgüi. — No other way."
    ],
    [
     "B",
     "Ийм хурдан биш!",
     "Iim khurdan bish! — Not so fast!"
    ]
   ],
   "qs": [
    {
     "q": "Does B have any water?",
     "a": [
      "No",
      "No, there is no water"
     ]
    },
    {
     "q": "What does B say about money?",
     "a": [
      "B has no money",
      "No money"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in Mongolian about yourself: say what you are not, what you do not have and what you do not know. Use биш, байхгүй and мэдэхгүй at least once each, and finish with a polite no.",
   "sub": "A good answer uses биш after a noun or adjective, байхгүй for something absent, -хгүй on a verb, and ends with үгүй, баярлалаа.",
   "use": [
    "биш",
    "байхгүй",
    "мэдэхгүй"
   ],
   "model": [
    "Би эмч биш. Надад мөнгө байхгүй. Би түүнийг мэдэхгүй. Хүйтэн биш байна. Үгүй, баярлалаа.",
    "The model uses each negative once: биш after a noun and an adjective, байхгүй for absence, -хгүй on a verb, and үгүй for the final no."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Formal and informal “you”: та and чи",
  "goal": "Choose between чи and та, and between their linked forms, to address someone politely or familiarly.",
  "can": [
   "Ask the same question informally with чи and politely with та.",
   "Use the linked forms чиний, чамд, чамайг and таны, танай, танд.",
   "Recognise that written advice to readers uses та."
  ],
  "words": [
   [
    "чи",
    "you (informal)",
    "n",
    "či"
   ],
   [
    "та",
    "you (polite)",
    "n",
    "ta"
   ],
   [
    "чамд",
    "to you, you have (informal)",
    "n",
    "chamd"
   ],
   [
    "чиний",
    "your (informal)",
    "n",
    "činii"
   ],
   [
    "чамайг",
    "you (object, informal)",
    "n",
    "chamaig"
   ],
   [
    "таны",
    "your (polite)",
    "n",
    "tany"
   ],
   [
    "танай",
    "your (polite, of a family or home)",
    "n",
    "tanai"
   ],
   [
    "танд",
    "to you (polite)",
    "n",
    "tand"
   ],
   [
    "хайртай",
    "fond of, in love with",
    "adj",
    "khairtai"
   ],
   [
    "ээлж",
    "turn",
    "n",
    "eelž"
   ],
   [
    "сонссон",
    "heard",
    "v",
    "sonsson"
   ],
   [
    "хүүхдүүд",
    "children",
    "n",
    "khüükhdüüd"
   ],
   [
    "настай",
    "aged, years old",
    "adj",
    "nastai"
   ],
   [
    "алдаа",
    "mistake",
    "n",
    "aldaa"
   ]
  ],
  "grammar": {
   "title": "Formal and informal register: та and чи",
   "summary": "Mongolian has an informal чи and a polite та: Чи хаана байна? and Та хаана байна вэ? both mean 'Where are you?'",
   "body": [
    "Mongolian has two words for 'you'. **чи** is the familiar form, for people you know well; **та** is the polite form, for strangers, elders and formal situations. The corpus shows the same question in both registers: **Чи хаана байна?** and **Та хаана байна вэ?** both mean 'Where are you?'.",
    "The pronoun changes its linked forms too. 'Your' is **чиний** in **Чиний ээлж.** ('It's your turn') and **таны** in **Таны зөв.** ('You're right'); the polite 'your' for a family or home is **танай**: **Танай хүүхдүүд хэдэн настай вэ?** ('How old are your children?'). 'To you' or 'you have' is **чамд** in **Чамд мөнгө байна уу?** ('Do you have money?'); its polite counterpart is **танд**.",
    "Questions work the same way in both registers: **Чи ирэх үү?** ('Do you come?') is familiar, while **Та цанаар гулгаж чадах уу?** ('Can you ski?') and **Та үүнийг сонссон уу?** ('Have you heard that?') are polite. Only the pronoun and its forms mark the register; the rest of the sentence is built in the usual way.",
    "Written advice to readers uses **та**: **Хэрэв та асуудлаа шийдэж чадахгүй бол өөр аргыг туршиж үзээрэй.** ('If you cannot work out the problem, you had better try a different method'). The familiar **чи** appears in speech between people who know each other, as in **Чи магадгүй үүнийг сонссон байх.** ('You might have heard of it'). When unsure whom you are addressing, та is the safer choice."
   ],
   "ex": [
    [
     "Чи хаана байна?",
     "Chi khaana baina? — Where are you? (informal)"
    ],
    [
     "Та хаана байна вэ?",
     "Ta khaana baina ve? — Where are you? (polite)"
    ],
    [
     "Чамд мөнгө байна уу?",
     "Chamd möngö baina uu? — Do you have money? (informal)"
    ],
    [
     "Та үүнийг сонссон уу?",
     "Ta üünii sonsson uu? — Have you heard that? (polite)"
    ],
    [
     "Чиний ээлж.",
     "Chinii eelj. — It's your turn. (informal)"
    ],
    [
     "Танай хүүхдүүд хэдэн настай вэ?",
     "Tanai khüükhdüüd kheden nastai ve? — How old are your children? (polite)"
    ]
   ],
   "drills": [
    [
     "Say politely: Where are you?",
     [
      "Та хаана байна вэ?"
     ]
    ],
    [
     "Say informally to a friend: Who are you?",
     [
      "Чи хэн бэ?"
     ]
    ],
    [
     "Say politely: Have you heard that?",
     [
      "Та үүнийг сонссон уу?"
     ]
    ],
    [
     "Say informally: Do you have money?",
     [
      "Чамд мөнгө байна уу?"
     ]
    ],
    [
     "Say politely: How old are your children?",
     [
      "Танай хүүхдүүд хэдэн настай вэ?"
     ]
    ],
    [
     "Say informally: It's your turn.",
     [
      "Чиний ээлж."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A polite phone call",
   "lines": [
    [
     "A",
     "Та хаана байна вэ?",
     "Ta khaana baina ve? — Where are you?"
    ],
    [
     "B",
     "Би энд байна.",
     "Bi end baina. — I am here."
    ],
    [
     "A",
     "Та цанаар гулгаж чадах уу?",
     "Ta tsanaar gulgaj chadakh uu? — Can you ski?"
    ],
    [
     "B",
     "Үгүй, би цанаар гулгаж чадахгүй.",
     "Ügüi, bi tsanaar gulgaj chadakhgüi. — No, I cannot ski."
    ],
    [
     "A",
     "Та үүнийг сонссон уу?",
     "Ta üünii sonsson uu? — Have you heard that?"
    ],
    [
     "B",
     "Үгүй, би мэдэхгүй.",
     "Ügüi, bi medekhgüi. — No, I don't know."
    ],
    [
     "A",
     "Таны зөв.",
     "Tanii zöv. — You're right."
    ]
   ],
   "qs": [
    {
     "q": "Which word for 'you' does A use throughout?",
     "a": [
      "та",
      "The polite та"
     ]
    },
    {
     "q": "Can B ski?",
     "a": [
      "No",
      "No, B cannot ski"
     ]
    }
   ]
  },
  "text": {
   "title": "Two ways to say “you”",
   "kind": "Article",
   "paras": [
    [
     "Сайн байна уу, Чи энд байсаар л байна уу? Чиний нагац одоо ч гадаадад байгаа юу?",
     "Sain baina uu, chi end baisaar l baina uu? Chinii nagats odoo ch gadaadad baigaa yuu? — Hello, are you still here? Is your uncle still abroad?"
    ],
    [
     "Та хаана байна вэ? Та үүнийг сонссон уу? Таны зөв.",
     "Ta khaana baina ve? Ta üünii sonsson uu? Tanii zöv. — Where are you? Have you heard that? You're right."
    ],
    [
     "Хэрэв та асуудлаа шийдэж чадахгүй бол өөр аргыг туршиж үзээрэй. Магадгүй та алдаа хийсэн байх.",
     "Kherev ta asuudlaa shiidej chadakhgüi bol öör argyg turshij üzeerei. Magadgüi ta aldaa khiisen baikh. — If you cannot work out the problem, you had better try a different method. Perhaps you've made a mistake."
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun does the first paragraph use for 'you'?",
     "a": [
      "чи",
      "The informal чи"
     ]
    },
    {
     "q": "Which pronoun does the third paragraph use when advising the reader?",
     "a": [
      "та",
      "The polite та"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are talking to an elderly stranger and ask politely where he is.",
    "criteria": [
     "Uses the polite та",
     "Does not use чи",
     "Asks where he is"
    ],
    "model": [
     "Та хаана байна вэ?",
     "Where are you? (polite)"
    ],
    "evidence": [
     "Та хаана байна вэ?",
     "Where are you? (polite)"
    ]
   },
   {
    "prompt": "You ask a close friend whether he has money.",
    "criteria": [
     "Uses the familiar form чамд",
     "Does not use танд",
     "Asks about having money"
    ],
    "model": [
     "Чамд мөнгө байна уу?",
     "Do you have money? (informal)"
    ],
    "evidence": [
     "Чамд мөнгө байна уу?",
     "Do you have money? (informal)"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Referring back: уг, тус, эдгээр and тэдгээр",
  "goal": "Point back to something already named with уг, тус, тухайн, эдгээр and тэдгээр instead of repeating it.",
  "can": [
   "Refer back to a named thing with уг, тус or тухайн plus the noun.",
   "Replace a list or earlier plural with эдгээр or тэдгээр.",
   "Read and write a short passage that names something once and then refers back to it."
  ],
  "words": [
   [
    "уг",
    "the (named) …, this …",
    "particle",
    "ug"
   ],
   [
    "тус",
    "the (named) …",
    "particle",
    "tus"
   ],
   [
    "тухайн",
    "the … in question",
    "adj",
    "tukhain"
   ],
   [
    "эдгээр",
    "these",
    "particle",
    "edgeer"
   ],
   [
    "тэдгээр",
    "those",
    "particle",
    "tedgeer"
   ],
   [
    "энэхүү",
    "this (formal)",
    "particle",
    "enekhüü"
   ],
   [
    "онол",
    "theory",
    "n",
    "onol"
   ],
   [
    "нээлт",
    "discovery, find",
    "n",
    "neelt"
   ],
   [
    "агуй",
    "cave",
    "n",
    "agui"
   ],
   [
    "хороо",
    "committee, commission",
    "n",
    "xoroo"
   ],
   [
    "үйлчилгээ",
    "service",
    "n",
    "üilčilgee"
   ],
   [
    "шороо",
    "earth, soil",
    "n",
    "šoroo"
   ]
  ],
  "grammar": {
   "title": "Cohesion: reference with уг, тус, эдгээр and тэдгээр",
   "summary": "Эдгээр нь юу вэ? means 'What are these?'; эдгээр points back to things already named.",
   "body": [
    "**уг** and **энэхүү** go before a noun that has already been introduced, and the English translation then reads 'the' or 'this'. After a description of the cave, the text continues **уг агуй** ('the cave'); after an 'if confirmed' clause it continues **уг нээлт** ('the find'). **Энэхүү онолд** ('this theory') works the same way.",
    "**тус** and **тухайн** also point to something already identified. **тус клубт** is rendered 'for the club' in the Bobek sentence, and **тухайн улсад** is 'in the country' in a news report; both refer to an entity named earlier in the text.",
    "**эдгээр** ('these') and **тэдгээр** ('those') replace a list or an earlier plural. After tigers, lions, leopards and jaguars are named, **Эдгээр дөрвөн муур** means 'these four cats'; after four elements are named, **Эдгээр нь шороо, ус, агаар болон гал юм.** lists them ('They were earth, water, air, and fire'). **Тэдгээр онолын нэг нь …** picks out 'one of them' after 'many theories'.",
    "In the corpus these words occur mostly in news and explanatory prose, where each noun is introduced once and then referred back to. The short everyday question **Эдгээр нь юу вэ?** ('What are these?') shows the plain, pointing use of эдгээр."
   ],
   "ex": [
    [
     "Эдгээр нь юу вэ?",
     "Edgeer ni yuu ve? — What are these for?"
    ],
    [
     "Уг пирамидын дуу болон гэрлийн шоу бол энэ газар дахь хүүхдүүдэд зориулсан хамгийн сонирхолтой зүйлсийн нэг юм.",
     "Ug piramidyn duu bolon gerliin shou bol ene gazar dakhi khüükhdüüded zoriulsan khamgiin sonirkholtoi züilsiin neg yum. — The pyramid sound and light show is one of the most interesting things in the area for kids."
    ],
    [
     "Хэрэв батлагдвал, уг нээлт нь Аллений найман жилийн турш хийсэн Мусашигийн хайлтыг бүрэн дүүрэн болгоно.",
     "Kherev batlagdval, ug neelt ni Allenii naiman jiliin tursh khiisen Musashiin khailtyg büren düüren bolgono. — If confirmed, the find completes Allen's eight-year search for the Musashi."
    ],
    [
     "Бобекоос өөр хэн ч тус клубт Бобекоос олон удаа талбайд гарч, илүү олон гоол оруулж байгаагүй юм.",
     "Bobekoos öör khen ch tus klubt Bobekoos olon udaa talbaid garch, iilüü olon gool oruulj baigaagüi yum. — No one else has ever made more appearances or scored more goals for the club than Bobek."
    ],
    [
     "Меккагийн хойно байх нэг уулын оройд байдаг уг агуй нь бүхий л ертөнцөөс бүхэлдээ тусгаарлагдсан байдаг.",
     "Mekkagiin khoino baikh neg uulyn oroid baidag ug agui ni bükhii l ertöntsöös bükheldee tusgaarlagdsan baidag. — Resting on the top of one of the mountains north of Mecca, the cave is completely isolated from the rest of the world."
    ],
    [
     "Философич Аристотель бүх зүйл дөрвөн элементийн нэг эсвэл түүнээс олон элементийн холимгоос бүтсэн байдаг гэсэн онолыг гаргажээ. Эдгээр нь шороо, ус, агаар болон гал юм.",
     "Filosofich Aristotel bükh züil döörvön elementiin neg esvel tüünees olon elementiin kholimgoos bütsen baidag gesen onolyg gargajee. Edgeer ni shoroo, us, agaar bolon gal yum. — Aristotle, a philosopher, theorised that everything is made up of a mixture of one or more of four elements. They were earth, water, air, and fire."
    ]
   ],
   "drills": [
    [
     "Say in Mongolian: What are these?",
     [
      "Эдгээр нь юу вэ?"
     ]
    ],
    [
     "Say in Mongolian: These four cats are the only ones who can roar.",
     [
      "Эдгээр дөрвөн муур бол архирч чаддаг төрөл зүйл юм."
     ]
    ],
    [
     "Say in Mongolian, pointing back to the four elements: They were earth, water, air, and fire.",
     [
      "Эдгээр нь шороо, ус, агаар болон гал юм."
     ]
    ],
    [
     "Say in Mongolian: one of those theories",
     [
      "Тэдгээр онолын нэг нь"
     ]
    ],
    [
     "Say in Mongolian, referring back to a cave already mentioned: the cave",
     [
      "уг агуй"
     ]
    ],
    [
     "Say in Mongolian, referring back to a find already mentioned: the find",
     [
      "уг нээлт"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Naming and pointing back",
   "lines": [
    [
     "A",
     "Бар нь арслан, ирвэс, шар цоохор ирвэс зэрэгтэй ижил бүлэгт байдаг.",
     "Bar ni arslan, irves, shar tsookhor irves zeregtei ijil bülegt baidag. — The tiger is in the same group as lions, leopards, and jaguars."
    ],
    [
     "B",
     "Эдгээр нь юу вэ?",
     "Edgeer ni yuu ve? — What are these?"
    ],
    [
     "A",
     "Эдгээр дөрвөн муур бол архирч чаддаг төрөл зүйл юм.",
     "Edgeer döörvön muur bol arkhirch chaddag töröl züil yum. — These four cats are the only ones who can roar."
    ],
    [
     "B",
     "Би үүнийг мэдэхгүй.",
     "Bi üünii medekhgüi. — I don't know that."
    ],
    [
     "A",
     "Хүн бүр үүнийг мэддэг.",
     "Khün bür üünii meddeg. — Everybody knows that."
    ],
    [
     "B",
     "Таны зөв.",
     "Tanii zöv. — You're right."
    ]
   ],
   "qs": [
    {
     "q": "What does эдгээр дөрвөн муур refer back to?",
     "a": [
      "The tiger, lion, leopard and jaguar",
      "The four big cats"
     ]
    },
    {
     "q": "What can these four cats do?",
     "a": [
      "Roar",
      "They can roar"
     ]
    }
   ]
  },
  "text": {
   "title": "Naming once, pointing back",
   "kind": "Article",
   "paras": [
    [
     "Философич Аристотель бүх зүйл дөрвөн элементийн нэг эсвэл түүнээс олон элементийн холимгоос бүтсэн байдаг гэсэн онолыг гаргажээ. Эдгээр нь шороо, ус, агаар болон гал юм.",
     "Filosofich Aristotel bükh züil döörvön elementiin neg esvel tüünees olon elementiin kholimgoos bütsen baidag gesen onolyg gargajee. Edgeer ni shoroo, us, agaar bolon gal yum. — Aristotle, a philosopher, theorised that everything is made up of a mixture of one or more of four elements. They were earth, water, air, and fire."
    ],
    [
     "Тус хэсгийг \"Виши\" Францууд захирдаг байв. Эдгээр нь 1940-өөд онд Германчуудтай найрамдаж, эзлэн түрэмгийлэгчидтэй тэмцэхийн оронд хамтран ажилласан Франц хүмүүс юм.",
     "Tus khesgiig \"Vishi\" Frantsuud zakhirdag baiv. Edgeer ni 1940-ööd ond Germanchuudtai nairamdaj, ezlen türemgiilegchidtei temtsekhiin orond khamtran ajillasan Frants khümüüs yum. — It was ruled by the \"Vichy\" French. These were French people who had made peace with the Germans in 1940 and worked with the invaders instead of fighting them."
    ],
    [
     "Хүмүүсийн тоо нь хэт их байсан тул хүн бүр Гэгээн Петрийн талбай дахь уг оршуулгын ёслолд оролцох боломж байсангүй.",
     "Khümüüsiin too ni khet ikh baisan tul khün bür Geegen Petriin talbai dakhi ug orshuulgyn yoslold oroltsokh bolomj baisangüi. — The number of people present was so large that it was not possible for everybody to gain access to the funeral in St. Peter's Square."
    ]
   ],
   "qs": [
    {
     "q": "What do the four elements turn out to be?",
     "a": [
      "Earth, water, air and fire"
     ]
    },
    {
     "q": "Who does эдгээр refer to in the second paragraph?",
     "a": [
      "The French people who worked with the Germans",
      "The Vichy French"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a passage of 120–150 words in Mongolian that names several things (for example a group of animals or several theories) and then points back to them with эдгээр and тэдгээр. Build your sentences from material you have met in this unit, and keep the second sentence of each pair short.",
   "sub": "A good answer names the group once, then refers back with эдгээр or тэдгээр, and uses онол in a sentence about theories.",
   "use": [
    "эдгээр",
    "онол",
    "тэдгээр"
   ],
   "model": [
    "Бар нь арслан, ирвэс, шар цоохор ирвэс зэрэгтэй ижил бүлэгт (Генус Пантера) байдаг. Эдгээр дөрвөн муур бол архирч чаддаг төрөл зүйл юм. Гэхдээ тэдгээрийн дуу адилхан биш. Барын архиралт нь арслангийн бүтэн хоолойгоор архиралт шиг биш байдаг. Санскрит бол эртний хэл бөгөөд энэ хэл яаж бий болсон тухай олон онол байдаг. Тэдгээр онолын нэг нь Аричууд баруун зүгээс Энэтхэгт ирэхдээ өөрсдийн хэлийг авчирсан гэж үздэг. Философич Аристотель бүх зүйл дөрвөн элементийн нэг юм уу хэд хэдэн элементийн холимгоос бүтсэн байдаг гэсэн онолыг гаргажээ. Эдгээр нь шороо, ус, агаар, гал юм. Тэрээр эдгээр элемент өөрчлөгдөж, шинэ бодис болдог гэж бас үзжээ. Хүний хэрэгцээний тухай ч хэд хэдэн онол бий. Масловын онол болон Херцбергийн онол бол тэдгээрийн түгээмэл хоёр нь юм. Эдгээр онол нь хүний дотор тодорхой хүсэл, хэрэгцээ байдаг гэж үздэг.",
    "Each group is named first (the big cats, the theories, the elements) and then pointed back to with эдгээр or тэдгээр."
   ]
  }
 }
]);
