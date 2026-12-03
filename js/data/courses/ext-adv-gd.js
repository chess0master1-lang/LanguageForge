import { advBlock } from './_adv.js';

// Scottish Gaelic B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_GD = advBlock('gd', 41, [
 {
  "level": "A1",
  "title": "Tha e glè luath: describing things",
  "goal": "Describe a day, a thing or a person's hair with tha and a quality word.",
  "can": [
   "Say what something is like with tha plus a quality: Tha an latha fuar.",
   "Strengthen a quality with glè: Tha e glè luath."
  ],
  "words": [
   [
    "luath",
    "fast",
    "adj"
   ],
   [
    "doirbh",
    "difficult",
    "adj"
   ],
   [
    "cudromach",
    "important",
    "adj"
   ],
   [
    "brèagha",
    "beautiful",
    "adj"
   ],
   [
    "fada",
    "long",
    "adj"
   ],
   [
    "tioram",
    "dry",
    "adj"
   ],
   [
    "ceart",
    "correct, right",
    "adj"
   ],
   [
    "glè",
    "very",
    "adv"
   ],
   [
    "faclair",
    "dictionary",
    "n"
   ]
  ],
  "grammar": {
   "title": "Describing with tha and glè",
   "summary": "Tha e glè luath means \"It is very fast\".",
   "body": [
    "To describe something, Gaelic puts **tha** (is) first, then the thing, then the quality: **Tha an latha fuar.** (The day is cold.) The verb comes first, in line with the documented verb-subject order.",
    "Put **glè** (very) in front of the quality word to strengthen it: **Tha e glè luath.** (It is very fast.) The pronoun **e** can stand for any masculine thing already mentioned.",
    "The word **seo** (this) can be the thing described: **Tha seo doirbh.** (This is difficult.) The quality word always stays after the thing it describes.",
    "The same pattern describes a part of a person: **Tha a falt fada.** (Her hair is long.) Here the thing described, a falt, comes straight after tha, and the quality fada follows it."
   ],
   "ex": [
    [
     "Tha an latha fuar.",
     "The day is cold."
    ],
    [
     "Tha e glè luath.",
     "It is very fast."
    ],
    [
     "Tha seo doirbh.",
     "This is difficult."
    ],
    [
     "Tha am faclair beag.",
     "The dictionary is small."
    ],
    [
     "Tha a falt fada.",
     "Her hair is long."
    ]
   ],
   "drills": [
    [
     "Say in Gaelic: The day is cold.",
     [
      "Tha an latha fuar."
     ]
    ],
    [
     "Say in Gaelic: It is very fast.",
     [
      "Tha e glè luath."
     ]
    ],
    [
     "Say in Gaelic: This is difficult.",
     [
      "Tha seo doirbh."
     ]
    ],
    [
     "Say in Gaelic: The dictionary is small.",
     [
      "Tha am faclair beag."
     ]
    ],
    [
     "Say in Gaelic: Her hair is long.",
     [
      "Tha a falt fada."
     ]
    ],
    [
     "Say in Gaelic: This is important.",
     [
      "Tha seo cudromach."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "An latha an-diugh",
   "lines": [
    [
     "A",
     "Tha an latha brèagha.",
     "The day is beautiful."
    ],
    [
     "B",
     "Tha e fuar an-diugh!",
     "It's cold today!"
    ],
    [
     "A",
     "Tha e glè fhuar an-diugh.",
     "It's very cold today."
    ],
    [
     "B",
     "Tha mi glè sgìth.",
     "I'm very tired."
    ],
    [
     "A",
     "Tha mi duilich.",
     "I'm sorry."
    ],
    [
     "B",
     "Tha sin ceart.",
     "That's right!"
    ]
   ],
   "qs": [
    {
     "q": "What does A say about the day first?",
     "a": [
      "It is beautiful"
     ]
    },
    {
     "q": "How does B feel?",
     "a": [
      "Very tired",
      "tired"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe today in four or five short sentences: the weather, how you feel and one thing you are using, such as a dictionary. Use tha and a quality word in every sentence, and use glè at least once.",
   "sub": "Each sentence starts with tha, names the thing, then gives one quality; glè appears at least once.",
   "use": [],
   "model": [
    "Tha an latha brèagha. Tha e fuar an-diugh! Tha mi glè sgìth. Tha seo cudromach. Tha am faclair beag.",
    "Every sentence follows tha, thing, quality, and glè strengthens one of them."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Formal and informal you: thu and sibh",
  "goal": "Choose between thu and sibh to address one person you know well, or several people or someone you respect.",
  "can": [
   "Ask Cò thusa? to a friend and Cò sibhse? to a group or politely.",
   "Use sibh, ribh and ur when speaking formally.",
   "Write a short polite letter."
  ],
  "words": [
   [
    "thusa",
    "you (one person, emphatic)",
    "pron"
   ],
   [
    "sibhse",
    "you (several people or polite, emphatic)",
    "pron"
   ],
   [
    "sibh",
    "you (several people or polite)",
    "pron"
   ],
   [
    "ribh",
    "with you, to you (several or polite)",
    "pron"
   ],
   [
    "ur",
    "your (several or polite)",
    "det"
   ],
   [
    "aontachadh",
    "agreeing",
    "n"
   ],
   [
    "coinneachadh",
    "meeting",
    "n"
   ],
   [
    "cinnteach",
    "sure, certain",
    "adj"
   ],
   [
    "fadalach",
    "late",
    "adj"
   ],
   [
    "duilich",
    "sorry",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Informal and formal address: thu and sibh",
   "summary": "Cò thusa? asks one person informally, and Cò sibhse? is the formal or plural form.",
   "body": [
    "Gaelic has two words for you, matching the documented binary politeness distinction. **thu** is for one person you know well: **An robh thu toilichte?** (Were you happy?)",
    "**sibh** is for several people and also for one person you wish to treat politely: **An robh sibh ann?** (Were you there?) The same choice shows in the emphatic pair **Cò thusa?** (Who are you?, to one person) and **Cò sibhse?** (Who are you?, to a group or politely).",
    "The polite form carries through the whole sentence: **Tha mi ag aontachadh ribh.** (I agree with you.) uses **ribh**, and **Tha mi toilichte ur coinneachadh, a Thàmais.** (Pleased to meet you, Tom.) uses **ur** for your.",
    "Choose thu with friends, family and children, and sibh with strangers, older people and groups. When in doubt with someone you have just met, use sibh."
   ],
   "ex": [
    [
     "Cò thusa?",
     "Who are you?"
    ],
    [
     "Cò sibhse?",
     "Who are you?"
    ],
    [
     "An robh thu toilichte?",
     "Were you happy?"
    ],
    [
     "An robh sibh ann?",
     "Were you there?"
    ],
    [
     "Tha mi ag aontachadh ribh.",
     "I agree with you."
    ],
    [
     "Tha mi toilichte ur coinneachadh, a Thàmais.",
     "Pleased to meet you, Tom."
    ]
   ],
   "drills": [
    [
     "Say in Gaelic, to one friend: Who are you?",
     [
      "Cò thusa?"
     ]
    ],
    [
     "Say in Gaelic, to a group or politely: Who are you?",
     [
      "Cò sibhse?"
     ]
    ],
    [
     "Say in Gaelic, to one friend: Were you happy?",
     [
      "An robh thu toilichte?"
     ]
    ],
    [
     "Say in Gaelic, to a group: Were you there?",
     [
      "An robh sibh ann?"
     ]
    ],
    [
     "Say in Gaelic, politely: I agree with you.",
     [
      "Tha mi ag aontachadh ribh."
     ]
    ],
    [
     "Say in Gaelic, politely: Pleased to meet you, Tom.",
     [
      "Tha mi toilichte ur coinneachadh, a Thàmais."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Aig a' choinneamh",
   "lines": [
    [
     "A",
     "Halò.",
     "Hello."
    ],
    [
     "B",
     "Cò sibhse?",
     "Who are you?"
    ],
    [
     "A",
     "'S e tidsear a th' annam.",
     "I am a teacher."
    ],
    [
     "B",
     "Tha mi toilichte ur coinneachadh, a Thàmais.",
     "Pleased to meet you, Tom."
    ],
    [
     "A",
     "An robh sibh ann an-dè?",
     "Were you there yesterday?"
    ],
    [
     "B",
     "Bha mi glè sgìth.",
     "I was very tired."
    ],
    [
     "A",
     "Tha mi duilich.",
     "I'm sorry."
    ]
   ],
   "qs": [
    {
     "q": "Which word for you does B use to a stranger?",
     "a": [
      "sibh",
      "sibhse"
     ]
    },
    {
     "q": "What is A's job?",
     "a": [
      "A teacher",
      "teacher"
     ]
    }
   ]
  },
  "text": {
   "title": "Litir ghoirid",
   "kind": "Letter",
   "paras": [
    [
     "Halò. Tha mi toilichte ur coinneachadh, a Thàmais.",
     "Hello. Pleased to meet you, Tom."
    ],
    [
     "Tha mi ag obair ann am banca. Tha mi ag aontachadh ribh.",
     "I work in a bank. I agree with you."
    ],
    [
     "Bha mi glè sgìth. Tha mi duilich.",
     "I was very tired. I'm sorry."
    ]
   ],
   "qs": [
    {
     "q": "Where does the writer work?",
     "a": [
      "In a bank",
      "bank"
     ]
    },
    {
     "q": "Which word shows the writer is being polite?",
     "a": [
      "ribh",
      "ur"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short polite note to someone you have just met. Say you are pleased to meet them, say where you work, and say you agree with them. Use sibh forms (ur, ribh), not thu. Aim for 80 to 150 words in English-equivalent length, or as much as you can say with the sentences you know.",
   "sub": "Polite forms throughout, a greeting, a job and an agreement.",
   "use": [
    "aontachadh"
   ],
   "model": [
    "Halò. Tha mi toilichte ur coinneachadh, a Thàmais. Tha mi ag obair ann am banca. Tha mi ag aontachadh ribh. Tha mi duilich.",
    "Uses ur and ribh consistently and keeps to short sentences quoted from the course."
   ]
  },
  "situations": [
   {
    "prompt": "You meet an elderly stranger who has just arrived at a gathering. Ask whether the stranger was there yesterday's event, in the form that shows respect.",
    "criteria": [
     "Uses sibh, not thu",
     "Asks with An robh",
     "Asks whether they were there"
    ],
    "model": [
     "An robh sibh ann?",
     "Were you there?"
    ],
    "evidence": [
     "An robh sibh ann?",
     "Were you there?"
    ]
   },
   {
    "prompt": "You are talking with a close friend and want to ask whether the friend was happy.",
    "criteria": [
     "Uses thu, not sibh",
     "Asks with An robh",
     "Asks about being happy"
    ],
    "model": [
     "An robh thu toilichte?",
     "Were you happy?"
    ],
    "evidence": [
     "An robh thu toilichte?",
     "Were you happy?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Polite requests: formal and informal commands",
  "goal": "Give an informal command to a friend and a polite request or command to several people.",
  "can": [
   "Say Thalla dhachaigh to one person and Innsibh dhuinn to several people or politely.",
   "Ask An urrainn dhuibh bruidhinn nas maille? politely.",
   "Write a short narrative with a polite request."
  ],
  "words": [
   [
    "thalla",
    "go (to one person)",
    "v"
   ],
   [
    "thoir",
    "give",
    "v"
   ],
   [
    "pòg",
    "kiss",
    "n"
   ],
   [
    "dhachaigh",
    "home, homewards",
    "adv"
   ],
   [
    "innsibh",
    "tell (to several people or politely)",
    "v"
   ],
   [
    "dhuibh",
    "to you (several or polite)",
    "pron"
   ],
   [
    "dhut",
    "to you (one person)",
    "pron"
   ],
   [
    "dhuinn",
    "to us",
    "pron"
   ],
   [
    "bruidhinn",
    "talking, speaking",
    "n"
   ],
   [
    "maille",
    "slow, slowness",
    "n"
   ],
   [
    "urrainn",
    "ability, able",
    "n"
   ]
  ],
  "grammar": {
   "title": "Commands and requests: informal and polite",
   "summary": "Thalla dhachaigh is a command to one person, and Innsibh dhuinn is a polite or plural command.",
   "body": [
    "A command to one person you know is the bare verb: **Thalla dhachaigh.** (Go home.) and **Thoir pòg dhomh.** (Kiss me.) These are informal.",
    "To several people, or politely to one, the verb takes the ending **-ibh**: **Innsibh dhuinn cò às a thàining sibh.** (Tell us where you came from.) This matches the sibh form from the A2 unit.",
    "Requests follow the same split. **An urrainn dhut snàmh?** (Can you swim?) uses dhut for one familiar person, while **An urrainn dhuibh bruidhinn nas maille?** (Can you talk more slowly?) uses dhuibh for a group or a polite single listener.",
    "Use the bare verb with friends and the -ibh form or dhuibh with strangers, groups and people you respect."
   ],
   "ex": [
    [
     "Thalla dhachaigh.",
     "Go home."
    ],
    [
     "Thoir pòg dhomh.",
     "Kiss me."
    ],
    [
     "Innsibh dhuinn cò às a thàining sibh.",
     "Tell us where you came from."
    ],
    [
     "An urrainn dhut snàmh?",
     "Can you swim?"
    ],
    [
     "An urrainn dhuibh bruidhinn nas maille?",
     "Can you talk more slowly?"
    ]
   ],
   "drills": [
    [
     "Say in Gaelic, to one friend: Go home.",
     [
      "Thalla dhachaigh."
     ]
    ],
    [
     "Say in Gaelic, to one friend: Kiss me.",
     [
      "Thoir pòg dhomh."
     ]
    ],
    [
     "Say in Gaelic, to several people: Tell us where you came from.",
     [
      "Innsibh dhuinn cò às a thàining sibh."
     ]
    ],
    [
     "Say in Gaelic, to one friend: Can you swim?",
     [
      "An urrainn dhut snàmh?"
     ]
    ],
    [
     "Say in Gaelic, politely: Can you talk more slowly?",
     [
      "An urrainn dhuibh bruidhinn nas maille?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Aig an stèisean",
   "lines": [
    [
     "A",
     "Halò.",
     "Hello."
    ],
    [
     "B",
     "An urrainn dhuibh bruidhinn nas maille?",
     "Can you talk more slowly?"
    ],
    [
     "A",
     "Tha mi duilich.",
     "I'm sorry."
    ],
    [
     "B",
     "Innsibh dhuinn cò às a thàining sibh.",
     "Tell us where you came from."
    ],
    [
     "A",
     "Chaidh mi thall thairis.",
     "I went abroad."
    ],
    [
     "B",
     "Tha thu car fadalach.",
     "You're somewhat late."
    ],
    [
     "A",
     "Bha mi glè sgìth.",
     "I was very tired."
    ]
   ],
   "qs": [
    {
     "q": "What does B ask A to do first?",
     "a": [
      "Talk more slowly",
      "speak more slowly"
     ]
    },
    {
     "q": "Why was A late?",
     "a": [
      "Very tired",
      "A was tired"
     ]
    }
   ]
  },
  "text": {
   "title": "Turas thall thairis",
   "kind": "Story",
   "paras": [
    [
     "Chaidh e thall thairis bho chionn dà bhliadhna. Bha mi ag obair ann am banca.",
     "He went abroad two years ago. I was working in a bank."
    ],
    [
     "Thàinig sinn air adhart nuair a chaidh sinn dhan cùrsa Fraingis sin.",
     "We made a lot of progress when we went to that French class."
    ],
    [
     "Innsibh dhuinn cò às a thàining sibh. Bha mi glè sgìth.",
     "Tell us where you came from. I was very tired."
    ]
   ],
   "qs": [
    {
     "q": "When did he go abroad?",
     "a": [
      "Two years ago"
     ]
    },
    {
     "q": "What did they go to?",
     "a": [
      "A French class",
      "French class"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note to a group of visitors and one line to a friend. Ask the visitors politely to talk more slowly and to tell you where they came from, using -ibh or dhuibh. Then tell your friend to go home, using the bare verb. Aim for 80 to 150 words if you can.",
   "sub": "Polite forms to the group, bare verb to the friend.",
   "use": [
    "bruidhinn",
    "dhachaigh"
   ],
   "model": [
    "An urrainn dhuibh bruidhinn nas maille? Innsibh dhuinn cò às a thàining sibh. Tha mi duilich. Thalla dhachaigh.",
    "Keeps the polite forms for the group and the bare verb for the single friend."
   ]
  },
  "situations": [
   {
    "prompt": "You meet a group of visitors you do not know. Ask them where they came from by telling them to tell you.",
    "criteria": [
     "Uses the -ibh command form",
     "Uses sibh in the clause about coming",
     "Asks where they came from"
    ],
    "model": [
     "Innsibh dhuinn cò às a thàining sibh.",
     "Tell us where you came from."
    ],
    "evidence": [
     "Innsibh dhuinn cò às a thàining sibh.",
     "Tell us where you came from."
    ]
   },
   {
    "prompt": "You are talking to a stranger who speaks too fast. Politely ask whether they can talk more slowly.",
    "criteria": [
     "Uses dhuibh, not dhut",
     "Asks with An urrainn",
     "Mentions talking more slowly"
    ],
    "model": [
     "An urrainn dhuibh bruidhinn nas maille?",
     "Can you talk more slowly?"
    ],
    "evidence": [
     "An urrainn dhuibh bruidhinn nas maille?",
     "Can you talk more slowly?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Professional register: titles and family names at work",
  "goal": "Address colleagues and strangers formally and describe how people address each other at work.",
  "can": [
   "Describe business dress and how co-workers address each other.",
   "Use sibh forms in a formal workplace.",
   "Write a short formal note."
  ],
  "words": [
   [
    "deiseachan",
    "suits",
    "n"
   ],
   [
    "gnìomhachais",
    "of business",
    "n"
   ],
   [
    "àbhaisteach",
    "standard, usual",
    "adj"
   ],
   [
    "co-luchd-obrach",
    "co-workers",
    "n"
   ],
   [
    "cantainn",
    "calling, saying",
    "n"
   ],
   [
    "sloinnidhean",
    "family names, surnames",
    "n"
   ],
   [
    "tiotalan",
    "titles",
    "n"
   ],
   [
    "obrach",
    "of work",
    "n"
   ],
   [
    "chèile",
    "each other",
    "n"
   ],
   [
    "trang",
    "busy",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Professional register: how co-workers address each other",
   "summary": "Co-workers call each other by their family names or by job titles.",
   "body": [
    "Workplace Gaelic leans formal. The corpus describes the setting: **Tha deiseachan nan aodach gnìomhachais àbhaisteach, agus bidh co-luchd-obrach a’ cantainn an sloinnidhean no an tiotalan obrach ri chèile.** (Suits are standard business attire, and coworkers call each other by their family names or by job titles.)",
    "The polite pronoun **sibh** and its forms carry the formality: **Tha mi ag aontachadh ribh.** (I agree with you.) and **Cò sibhse?** (Who are you?) are suited to meeting someone in a professional setting.",
    "A formal introduction can use a name with the vocative **a**: **Tha mi toilichte ur coinneachadh, a Thàmais.** (Pleased to meet you, Tom.) Compare the informal **Cò thusa?** (Who are you?), kept for people you know well.",
    "When you ask someone to repeat or explain, use the polite plural: **Innsibh dhuinn cò às a thàining sibh.** (Tell us where you came from.)"
   ],
   "ex": [
    [
     "Tha deiseachan nan aodach gnìomhachais àbhaisteach, agus bidh co-luchd-obrach a’ cantainn an sloinnidhean no an tiotalan obrach ri chèile.",
     "Suits are standard business attire, and coworkers call each other by their family names or by job titles."
    ],
    [
     "Tha mi toilichte ur coinneachadh, a Thàmais.",
     "Pleased to meet you, Tom."
    ],
    [
     "Tha mi ag aontachadh ribh.",
     "I agree with you."
    ],
    [
     "Innsibh dhuinn cò às a thàining sibh.",
     "Tell us where you came from."
    ],
    [
     "Cò sibhse?",
     "Who are you?"
    ]
   ],
   "drills": [
    [
     "Say in Gaelic, formally: Pleased to meet you, Tom.",
     [
      "Tha mi toilichte ur coinneachadh, a Thàmais."
     ]
    ],
    [
     "Say in Gaelic, formally: I agree with you.",
     [
      "Tha mi ag aontachadh ribh."
     ]
    ],
    [
     "Say in Gaelic, formally to several people: Tell us where you came from.",
     [
      "Innsibh dhuinn cò às a thàining sibh."
     ]
    ],
    [
     "Say in Gaelic, to a group or a stranger: Who are you?",
     [
      "Cò sibhse?"
     ]
    ],
    [
     "Say in Gaelic, to one friend: Who are you?",
     [
      "Cò thusa?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Anns an oifis",
   "lines": [
    [
     "A",
     "Halò.",
     "Hello."
    ],
    [
     "B",
     "Tha mi toilichte ur coinneachadh, a Thàmais.",
     "Pleased to meet you, Tom."
    ],
    [
     "A",
     "Tha mi ag obair ann am banca.",
     "I work in a bank."
    ],
    [
     "B",
     "A bheil sibh sgìth?",
     "Are you tired?"
    ],
    [
     "A",
     "Tha mi ro thrang aig m' obair.",
     "I'm too busy at work."
    ],
    [
     "B",
     "Bha sinn cinnteach às an toradh.",
     "We were sure of the result."
    ],
    [
     "A",
     "Tha mi làn misneachd an-diugh.",
     "I'm full of confidence today."
    ]
   ],
   "qs": [
    {
     "q": "Where does A work?",
     "a": [
      "In a bank",
      "bank"
     ]
    },
    {
     "q": "How does A feel at the end?",
     "a": [
      "Full of confidence",
      "confident"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a formal note introducing yourself to a new colleague. Greet them, say you are pleased to meet them, say you work in an office and that you agree with them, and ask them politely where they came from. Use sibh forms. Aim for 80 to 150 words in English-equivalent length.",
   "sub": "Formal address throughout, a vocative, a job, an agreement and a polite request.",
   "use": [],
   "model": [
    "Halò. Tha mi toilichte ur coinneachadh, a Thàmais. Tha mi ag obair ann an oifis. Tha mi ro thrang aig m' obair. Tha mi ag aontachadh ribh. Innsibh dhuinn cò às a thàining sibh.",
    "Keeps sibh forms (ur, ribh, innsibh) and uses the vocative a Thàmais."
   ]
  },
  "situations": [
   {
    "prompt": "At your first meeting at work, you greet a new colleague called Tom in the polite professional way and say you are pleased to meet him.",
    "criteria": [
     "Uses ur for your",
     "Uses the vocative a before the name",
     "Says you are pleased to meet"
    ],
    "model": [
     "Tha mi toilichte ur coinneachadh, a Thàmais.",
     "Pleased to meet you, Tom."
    ],
    "evidence": [
     "Tha mi toilichte ur coinneachadh, a Thàmais.",
     "Pleased to meet you, Tom."
    ]
   },
   {
    "prompt": "In a business meeting, a senior colleague you do not know well makes a point. Tell the colleague you agree, in the professional register.",
    "criteria": [
     "Uses ribh, the polite form",
     "Does not use riut",
     "States agreement with Tha mi ag aontachadh"
    ],
    "model": [
     "Tha mi ag aontachadh ribh.",
     "I agree with you."
    ],
    "evidence": [
     "Tha mi ag aontachadh ribh.",
     "I agree with you."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Hedging: 's dòcha and saoilidh mi",
  "goal": "Soften a statement and mark how sure you are with 's dòcha, saoilidh mi and tha mi a' smaoineachadh.",
  "can": [
   "Say Is dòcha gun ... or 'S dòcha leam gun ... to hedge.",
   "Say Saoilidh mi gun ... and Tha mi a' smaoineachadh gu bheil ... to give an opinion."
  ],
  "words": [
   [
    "dòcha",
    "perhaps, likely",
    "adj"
   ],
   [
    "mathaid",
    "perhaps",
    "adj"
   ],
   [
    "saoilidh",
    "will think, will suppose",
    "v"
   ],
   [
    "saoilsinn",
    "thinking, supposing",
    "n"
   ],
   [
    "smaoineachadh",
    "thinking",
    "n"
   ],
   [
    "gur",
    "that (before is)",
    "conj"
   ],
   [
    "gun",
    "that",
    "conj"
   ],
   [
    "cunnart",
    "danger",
    "n"
   ],
   [
    "ullachadh",
    "preparing",
    "n"
   ],
   [
    "eòlach",
    "familiar",
    "adj"
   ],
   [
    "coltas",
    "appearance, likeness",
    "n"
   ]
  ],
  "grammar": {
   "title": "Hedging and degrees of certainty",
   "summary": "'S dòcha leam gun thig iad means \"I suppose they are coming\".",
   "body": [
    "Gaelic marks uncertainty with **dòcha** (perhaps): **'S dòcha leam gun thig iad.** (I suppose they are coming.) The clause after dòcha is introduced by gun, which means that.",
    "To hedge a general claim, put **Is dòcha gun** or **'S dòcha gur e** first: **'S dòcha gur e sìde fhuar an aon fhìor chunnart a bhios ro dhaoine gun ullachadh.** (Cold weather is perhaps the only real danger the unprepared will face.)",
    "To give an opinion, use a verb of thinking followed by gun or gu bheil: **Saoilidh mi gun robh fearg aige.** (I think he was angry.) and **Tha mi a’ saoilsinn gu bheil fear ann an-sin.** (I think that there is a man there.)",
    "Stronger confidence needs no hedge: **Tha fios agam gum bheil fios agad gum bheil fios agam.** (I know that you know that I know.) Compare it with the hedged forms above."
   ],
   "ex": [
    [
     "'S dòcha leam gun thig iad.",
     "I suppose they are coming."
    ],
    [
     "Saoilidh mi gun robh fearg aige.",
     "I think he was angry."
    ],
    [
     "Tha mi a' saoilsinn gu bheil fear ann an-sin.",
     "I think that there is a man there."
    ],
    [
     "Tha mi a’ smaoineachadh gu bheil clann aca.",
     "I think that they have children."
    ],
    [
     "Is dòcha gun coinnich thu ri Tom ma thèid thu don leabharlann.",
     "You might meet Tom if you go to the library."
    ]
   ],
   "drills": [
    [
     "Say in Gaelic: I suppose they are coming.",
     [
      "'S dòcha leam gun thig iad."
     ]
    ],
    [
     "Say in Gaelic: I think he was angry.",
     [
      "Saoilidh mi gun robh fearg aige."
     ]
    ],
    [
     "Say in Gaelic: I think that there is a man there.",
     [
      "Tha mi a' saoilsinn gu bheil fear ann an-sin."
     ]
    ],
    [
     "Say in Gaelic: I think that they have children.",
     [
      "Tha mi a’ smaoineachadh gu bheil clann aca."
     ]
    ],
    [
     "Say in Gaelic: You might meet Tom if you go to the library.",
     [
      "Is dòcha gun coinnich thu ri Tom ma thèid thu don leabharlann."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Dè do bheachd?",
   "lines": [
    [
     "A",
     "Tha mi a’ smaoineachadh gu bheil clann aca.",
     "I think that they have children."
    ],
    [
     "B",
     "Saoilidh mi gun robh fearg aige.",
     "I think he was angry."
    ],
    [
     "A",
     "'S dòcha leam gun thig iad.",
     "I suppose they are coming."
    ],
    [
     "B",
     "Tha mi a' saoilsinn gu bheil fear ann an-sin.",
     "I think that there is a man there."
    ],
    [
     "A",
     "Tha fios agam gum bheil fios agad gum bheil fios agam.",
     "I know that you know that I know."
    ],
    [
     "B",
     "Tha mi duilich.",
     "I'm sorry."
    ]
   ],
   "qs": [
    {
     "q": "What does A think about them?",
     "a": [
      "They have children"
     ]
    },
    {
     "q": "Which speaker is certain at the end?",
     "a": [
      "A"
     ]
    }
   ]
  },
  "text": {
   "title": "Beachd mu dheidhinn na sìde",
   "kind": "Opinion",
   "paras": [
    [
     "Tha mi a’ smaoineachadh gu bheil clann aca. Saoilidh mi gun robh fearg aige.",
     "I think that they have children. I think he was angry."
    ],
    [
     "'S dòcha gur e sìde fhuar an aon fhìor chunnart a bhios ro dhaoine gun ullachadh.",
     "Cold weather is perhaps the only real danger the unprepared will face."
    ],
    [
     "'S dòcha leam gun thig iad. Is dòcha gun coinnich thu ri Tom ma thèid thu don leabharlann.",
     "I suppose they are coming. You might meet Tom if you go to the library."
    ]
   ],
   "qs": [
    {
     "q": "What is perhaps the only real danger?",
     "a": [
      "Cold weather"
     ]
    },
    {
     "q": "Which phrase hedges the writer's last two claims?",
     "a": [
      "'S dòcha",
      "Is dòcha"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Summing up: aig deireadh gnothaich",
  "goal": "Summarise a point and give an example with aig deireadh gnothaich, mar eisimpleir and mar as trice.",
  "can": [
   "Open a summary with Aig deireadh gnothaich or S e brìgh an sgeòil gun ...",
   "Give an example with Mar eisimpleir and a general rule with Mar as trice."
  ],
  "words": [
   [
    "brìgh",
    "essence, meaning",
    "n"
   ],
   [
    "deireadh",
    "end",
    "n"
   ],
   [
    "gnothaich",
    "business, affairs",
    "n"
   ],
   [
    "eisimpleir",
    "example",
    "n"
   ],
   [
    "trice",
    "more often (as trice: usually)",
    "adj"
   ],
   [
    "làimh",
    "hand (ro làimh: in advance)",
    "n"
   ],
   [
    "uile",
    "all",
    "adj"
   ],
   [
    "sgeòil",
    "story (genitive)",
    "n"
   ],
   [
    "ùine",
    "time, period",
    "n"
   ],
   [
    "lugha",
    "less, smallest",
    "adj"
   ],
   [
    "freagarrach",
    "suitable",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Summarising and giving examples",
   "summary": "Aig deireadh gnothaich opens a summary, like \"all things considered\".",
   "body": [
    "A summary needs a signal phrase. Gaelic uses **S e brìgh an sgeòil gun** (In essence): **S e brìgh an sgeòil gun tug an t-Ath-bheòthachadh atharrachadh mòr air ionnsachadh agus sgaoileadh eòlais.** (In essence, the Renaissance made a significant change in the approach to learning and the dissemination of knowledge.)",
    "A general rule opens with **Mar as trice** (usually): **Mar as trice, feumaidh tu visa fhaotainn ro làimh ma bhios tu a’ fuireach airson ùine nas fhaide ann an dùthaich chèin sam bith.** (In general, staying in any foreign country for an extended period will require you to obtain a visa in advance.)",
    "An example opens with **Mar eisimpleir**: **Mar eisimpleir, ’s e 35mm am fòrmat as cumanta fhathast airson dealbhan-camara neo-bheò a thogail is b’ e sin am meud film as cumanta aig deireadh linn nam filmichean analogach.** (For example, the most common still image photography format is 35mm.)",
    "A short conclusion can be built with **mar sin**: **Tha e fadalach agus tha sinn uile sgìth, agus mar sin tha mi a’ smaoineachadh gum bu chòir dhuinn a dhol dhachaigh.** (It's late and we're all tired, so I think we should go home.)"
   ],
   "ex": [
    [
     "S e brìgh an sgeòil gun tug an t-Ath-bheòthachadh atharrachadh mòr air ionnsachadh agus sgaoileadh eòlais.",
     "In essence, the Renaissance made a significant change in the approach to learning and the dissemination of knowledge."
    ],
    [
     "Mar as trice, feumaidh tu visa fhaotainn ro làimh ma bhios tu a’ fuireach airson ùine nas fhaide ann an dùthaich chèin sam bith.",
     "In general, staying in any foreign country for an extended period of time will require you to obtain a visa in advance."
    ],
    [
     "Tha e fadalach agus tha sinn uile sgìth, agus mar sin tha mi a’ smaoineachadh gum bu chòir dhuinn a dhol dhachaigh.",
     "It's late and we're all tired, so I think we should go home."
    ],
    [
     "Air a’ char as lugha, feumaidh tu brògan aig a bheil buinn freagarrach.",
     "At a minimum, you need footwear with suitable soles."
    ]
   ],
   "drills": [
    [
     "Say in Gaelic: At a minimum, you need footwear with suitable soles.",
     [
      "Air a’ char as lugha, feumaidh tu brògan aig a bheil buinn freagarrach."
     ]
    ],
    [
     "Say in Gaelic: It's late and we're all tired, so I think we should go home.",
     [
      "Tha e fadalach agus tha sinn uile sgìth, agus mar sin tha mi a’ smaoineachadh gum bu chòir dhuinn a dhol dhachaigh."
     ]
    ],
    [
     "Say in Gaelic: In essence, the Renaissance made a significant change in the approach to learning and the dissemination of knowledge.",
     [
      "S e brìgh an sgeòil gun tug an t-Ath-bheòthachadh atharrachadh mòr air ionnsachadh agus sgaoileadh eòlais."
     ]
    ],
    [
     "Say in Gaelic: In general, staying in any foreign country for an extended period of time will require you to obtain a visa in advance.",
     [
      "Mar as trice, feumaidh tu visa fhaotainn ro làimh ma bhios tu a’ fuireach airson ùine nas fhaide ann an dùthaich chèin sam bith."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A' crìochnachadh",
   "lines": [
    [
     "A",
     "Tha e fadalach agus tha sinn uile sgìth, agus mar sin tha mi a’ smaoineachadh gum bu chòir dhuinn a dhol dhachaigh.",
     "It's late and we're all tired, so I think we should go home."
    ],
    [
     "B",
     "Tha sin ceart.",
     "That's right!"
    ],
    [
     "A",
     "Feumaidh mi falbh.",
     "I must go."
    ],
    [
     "B",
     "Tha mi duilich.",
     "I'm sorry."
    ],
    [
     "A",
     "Chan fheum mi falbh.",
     "I don't have to go."
    ],
    [
     "B",
     "Feumaidh tu brògan freagarrach.",
     "You need suitable shoes."
    ]
   ],
   "qs": [
    {
     "q": "Why does A suggest going home?",
     "a": [
      "It is late and they are tired",
      "late and tired"
     ]
    },
    {
     "q": "What does B say A needs?",
     "a": [
      "Suitable shoes"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short summary paragraph of four or five sentences. Start with a general rule using mar as trice, give an example with mar eisimpleir, and finish with a conclusion using mar sin. Aim for 80 to 150 words in English-equivalent length, or as much as the sentences you know allow.",
   "sub": "A general rule, an example and a concluding sentence, each with its signal phrase.",
   "use": [
    "eisimpleir",
    "uile"
   ],
   "model": [
    "Mar as trice, feumaidh tu visa fhaotainn ro làimh. Mar eisimpleir, feumaidh tu brògan freagarrach. Tha e fadalach agus tha sinn uile sgìth, agus mar sin tha mi a’ smaoineachadh gum bu chòir dhuinn a dhol dhachaigh.",
    "Each sentence opens with its signal: rule, example, conclusion."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Proverbs and set phrases: idioms",
  "goal": "Recognise and use common proverbs and set phrases such as 'S fheàrr cinnteach na caillteach and Gura math a thèid leat.",
  "can": [
   "Quote 'S fheàrr cinnteach na caillteach and Is buaine bladh nas saoghal.",
   "Wish someone well with Gura math a thèid leat and Meal ur naidheachd."
  ],
  "words": [
   [
    "caillteach",
    "sorry (loser)",
    "adj"
   ],
   [
    "acras",
    "hunger",
    "n"
   ],
   [
    "buaine",
    "longer-lasting",
    "adj"
   ],
   [
    "bladh",
    "glory, fame",
    "n"
   ],
   [
    "saoghal",
    "world, life",
    "n"
   ],
   [
    "bochd",
    "poor",
    "adj"
   ],
   [
    "saibhir",
    "wealthy",
    "adj"
   ],
   [
    "meas",
    "opinion, esteem",
    "n"
   ],
   [
    "càch",
    "the others",
    "pron"
   ],
   [
    "naidheachd",
    "news",
    "n"
   ],
   [
    "meal",
    "enjoy (Meal ur naidheachd: congratulations)",
    "v"
   ],
   [
    "aon-uair",
    "once",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Idioms, proverbs and set phrases",
   "summary": "'S fheàrr cinnteach na caillteach means \"Better safe than sorry\".",
   "body": [
    "Proverbs are fixed: learn them whole rather than building them word by word. **'S fheàrr cinnteach na caillteach.** (Better safe than sorry.) uses the same comparing pattern as ordinary sentences, with na meaning than.",
    "Another comparing proverb is **Is buaine bladh nas saoghal.** (Glory lasts longer than life.) Notice buaine, the comparative, followed by the thing it is compared with.",
    "Set phrases of good wishes are equally fixed: **Gura math a thèid leat!** (I wish you good luck.) is for one person, and **Gura math a thèid leibh.** (I wish you good luck.) is for several people or politely. Congratulations are **Meal ur naidheachd.**",
    "Some proverbs carry a moral: **Air rèir do mheas ort fhèin 's ann a mheasas càch thu.** (As you see yourself so will others see you.) and **Cha bhi 'm bochd soghail, saibhir.** (The extravagant poor will never be wealthy.)"
   ],
   "ex": [
    [
     "'S fheàrr cinnteach na caillteach.",
     "Better safe than sorry."
    ],
    [
     "Is buaine bladh nas saoghal.",
     "Glory lasts longer than life."
    ],
    [
     "Gura math a thèid leat!",
     "I wish you good luck."
    ],
    [
     "Meal ur naidheachd.",
     "Congratulations!"
    ],
    [
     "Air rèir do mheas ort fhèin 's ann a mheasas càch thu.",
     "As you see yourself so will others see you."
    ],
    [
     "Cha bhi 'm bochd soghail, saibhir.",
     "The extravagant poor will never be wealthy."
    ]
   ],
   "drills": [
    [
     "Say in Gaelic: Better safe than sorry.",
     [
      "'S fheàrr cinnteach na caillteach."
     ]
    ],
    [
     "Say in Gaelic: Glory lasts longer than life.",
     [
      "Is buaine bladh nas saoghal."
     ]
    ],
    [
     "Say in Gaelic, to one friend: I wish you good luck.",
     [
      "Gura math a thèid leat!",
      "Gura math a thèid leat."
     ]
    ],
    [
     "Say in Gaelic, to several people: I wish you good luck.",
     [
      "Gura math a thèid leibh."
     ]
    ],
    [
     "Say in Gaelic: Congratulations!",
     [
      "Meal ur naidheachd."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ràdh-cheart",
   "lines": [
    [
     "A",
     "Meal ur naidheachd.",
     "Congratulations!"
    ],
    [
     "B",
     "Taing mhòr!",
     "Thank you very much!"
    ],
    [
     "A",
     "Gura math a thèid leat!",
     "I wish you good luck."
    ],
    [
     "B",
     "'S fheàrr cinnteach na caillteach.",
     "Better safe than sorry."
    ],
    [
     "A",
     "Is buaine bladh nas saoghal.",
     "Glory lasts longer than life."
    ],
    [
     "B",
     "Abair latha.",
     "What a day."
    ]
   ],
   "qs": [
    {
     "q": "What does A wish B?",
     "a": [
      "Good luck"
     ]
    },
    {
     "q": "Which proverb does B quote?",
     "a": [
      "Better safe than sorry"
     ]
    }
   ]
  }
 }
]);
