import { advBlock } from './_adv.js';

// Kabyle B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KAB_2 = advBlock('kab', 28, [
 {
  "level": "A2",
  "title": "One you or many: polite and informal address",
  "goal": "Use the you endings -eḍ, -em and -emt and add ttxil-m or di leɛnaya-nwen to be polite.",
  "can": [
   "Say You may go to one person with Tzemreḍ ad truḥeḍ",
   "Say You may go to several people with Tzemrem ad tṛuḥem",
   "Make a request polite with ttxil-m or di leɛnaya-nwen"
  ],
  "words": [
   [
    "tzemreḍ",
    "you may (one person)",
    "v"
   ],
   [
    "tzemrem",
    "you may (several people)",
    "v"
   ],
   [
    "tzemremt",
    "you may (several, feminine plural)",
    "v"
   ],
   [
    "tṛuḥem",
    "you go (several people)",
    "v"
   ],
   [
    "tṛuḥemt",
    "you go (feminine plural)",
    "v"
   ],
   [
    "teččeḍ",
    "you eat (one person)",
    "v"
   ],
   [
    "teččem",
    "you eat (several people)",
    "v"
   ],
   [
    "teččemt",
    "you eat (feminine plural)",
    "v"
   ],
   [
    "atiki",
    "ticket",
    "n"
   ],
   [
    "ttxil-m",
    "please (to one person)",
    "phrase"
   ],
   [
    "di leɛnaya-nwen",
    "please (to several people)",
    "phrase"
   ],
   [
    "xedmem-t",
    "do it (to several people)",
    "v"
   ]
  ],
  "grammar": {
   "title": "You in the singular and the plural",
   "summary": "The same sentence changes its you ending: Tzemreḍ ad truḥeḍ (You may go), Tzemrem ad tṛuḥem and Tzemremt ad tṛuḥemt all mean You may go.",
   "body": [
    "The English glosses for the three sentences are identical, but the endings differ. For one person: **Tzemreḍ ad truḥeḍ.** (You may go.) and **Ilaq ad teččeḍ.** (You must eat.).",
    "For several people the ending becomes -em: **Tzemrem ad tṛuḥem.** and **Ilaq ad teččem.** When the group is feminine the ending adds a t: **Tzemremt ad tṛuḥemt.** and **Ilaq ad teččemt.**",
    "To be polite when asking something, add **ttxil-m** after the thing asked for: **Atiki, ttxil-m.** (Ticket, please.). When the request is to several people use **di leɛnaya-nwen**: **Di leɛnaya-nwen xedmem-t.** (Please do that.)."
   ],
   "ex": [
    [
     "Tzemreḍ ad truḥeḍ.",
     "You may go."
    ],
    [
     "Tzemrem ad tṛuḥem.",
     "You can go."
    ],
    [
     "Tzemremt ad tṛuḥemt.",
     "You can go."
    ],
    [
     "Ilaq ad teččeḍ.",
     "You must eat."
    ],
    [
     "Atiki, ttxil-m.",
     "Ticket, please."
    ],
    [
     "Di leɛnaya-nwen xedmem-t.",
     "Please do that."
    ]
   ],
   "drills": [
    [
     "Say in Kabyle, to one person: You may go.",
     [
      "Tzemreḍ ad truḥeḍ.",
      "Tzemreḍ ad tṛuḥeḍ."
     ]
    ],
    [
     "Say in Kabyle, to several people: You can go.",
     [
      "Tzemrem ad tṛuḥem."
     ]
    ],
    [
     "Say in Kabyle, to a group of women: You can go.",
     [
      "Tzemremt ad tṛuḥemt."
     ]
    ],
    [
     "Say in Kabyle, to one person: You must eat.",
     [
      "Ilaq ad teččeḍ."
     ]
    ],
    [
     "Say in Kabyle, asking politely: Ticket, please.",
     [
      "Atiki, ttxil-m."
     ]
    ],
    [
     "Say in Kabyle, asking several people politely: Please do that.",
     [
      "Di leɛnaya-nwen xedmem-t."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Talking to a group",
   "lines": [
    [
     "A",
     "Ilaq ad teččem.",
     "You must eat."
    ],
    [
     "B",
     "Ad truḥem?",
     "Will you go?"
    ],
    [
     "A",
     "Tzemrem ad tṛuḥem.",
     "You can go."
    ],
    [
     "B",
     "Di leɛnaya-nwen xedmem-t.",
     "Please do that."
    ],
    [
     "A",
     "Atiki, ttxil-m.",
     "Ticket, please."
    ],
    [
     "B",
     "Ilaq ad teččeḍ.",
     "You must eat."
    ]
   ],
   "qs": [
    {
     "q": "Does A speak to one person or several in the first line?",
     "a": [
      "several"
     ]
    },
    {
     "q": "What may the group do?",
     "a": [
      "go"
     ]
    },
    {
     "q": "What does A ask for politely?",
     "a": [
      "a ticket"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short exchange. Tell one person they may go, tell a group they may go, say you must eat and ask politely for a ticket and for a group to do something. Expected length: 80 to 150 words in the full task, but use only forms you have seen.",
   "sub": "A good answer uses -eḍ for one person, -em for the group and a polite formula for each request.",
   "use": [
    "tzemreḍ",
    "tzemrem",
    "ttxil-m"
   ],
   "model": [
    "Tzemreḍ ad truḥeḍ. Tzemrem ad tṛuḥem. Tzemremt ad tṛuḥemt. Ilaq ad teččeḍ. Atiki, ttxil-m. Di leɛnaya-nwen xedmem-t.",
    "The model gives the one-person, group and feminine-group forms and two polite requests."
   ]
  },
  "situations": [
   {
    "prompt": "You are at a station counter and want to buy a ticket from the clerk, whom you do not know. Ask for it.",
    "criteria": [
     "Names the ticket",
     "Adds the polite word after the thing asked for"
    ],
    "model": [
     "Atiki, ttxil-m.",
     "Ticket, please."
    ],
    "evidence": [
     "Atiki, ttxil-m.",
     "Ticket, please."
    ]
   },
   {
    "prompt": "Two neighbours are standing near you and you want to ask them politely to do something for you.",
    "criteria": [
     "Uses the polite wording for a request to several people",
     "Uses a plural command form"
    ],
    "model": [
     "Di leɛnaya-nwen xedmem-t.",
     "Please do that."
    ],
    "evidence": [
     "Di leɛnaya-nwen xedmem-t.",
     "Please do that."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Polite and direct: commands versus ad questions",
  "goal": "Tell blunt commands from polite offers and requests built with ad.",
  "can": [
   "Give a direct command like Rju or Ɣiwel ugar!",
   "Offer politely with Ad tesweḍ cwiṭ n lqahwa?",
   "Ask permission with Zemreɣ ad fakkeɣ?"
  ],
  "words": [
   [
    "rju",
    "wait (imperative)",
    "v"
   ],
   [
    "ɣiwel",
    "hurry (imperative)",
    "v"
   ],
   [
    "derreɛ-itt",
    "shut up (imperative)",
    "v"
   ],
   [
    "tesweḍ",
    "you drink",
    "v"
   ],
   [
    "cwiṭ",
    "a little",
    "adv"
   ],
   [
    "tedduḍ",
    "you go, you come",
    "v"
   ],
   [
    "yid-i",
    "with me",
    "phrase"
   ],
   [
    "tḥanut",
    "shop",
    "n"
   ],
   [
    "fakkeɣ",
    "I finish",
    "v"
   ]
  ],
  "grammar": {
   "title": "Commands and polite questions with ad",
   "summary": "A command is short, Rju (Wait), and a polite offer is a question with ad, Ad tesweḍ cwiṭ n lqahwa? (Would you like some coffee?).",
   "body": [
    "Bare imperatives are short and direct: **Rju.** (Wait.), **Ɣiwel ugar!** (Faster!) and **Derreɛ-itt!** (Shut up!).",
    "An offer or invitation uses **ad** and a second person verb as a question, with question intonation only: **Ad tesweḍ cwiṭ n lqahwa?** (Would you like some coffee?) and **Ad tedduḍ yid-i ɣer tḥanut?** (Will you come to the shop with me?).",
    "To ask permission, put the speaker in the question: **Zemreɣ ad fakkeɣ?** (Can I finish?)."
   ],
   "ex": [
    [
     "Rju.",
     "Wait."
    ],
    [
     "Ɣiwel ugar!",
     "Faster!"
    ],
    [
     "Derreɛ-itt!",
     "Shut up!"
    ],
    [
     "Ad tesweḍ cwiṭ n lqahwa?",
     "Would you like some coffee?"
    ],
    [
     "Ad tedduḍ yid-i ɣer tḥanut?",
     "Will you come to the shop with me?"
    ],
    [
     "Zemreɣ ad fakkeɣ?",
     "Can I finish?"
    ]
   ],
   "drills": [
    [
     "Say in Kabyle, as a short command: Wait.",
     [
      "Rju."
     ]
    ],
    [
     "Say in Kabyle, as a short command: Faster!",
     [
      "Ɣiwel ugar!"
     ]
    ],
    [
     "Say in Kabyle, as a blunt command: Shut up!",
     [
      "Derreɛ-itt!"
     ]
    ],
    [
     "Say in Kabyle, as a polite offer: Would you like some coffee?",
     [
      "Ad tesweḍ cwiṭ n lqahwa?"
     ]
    ],
    [
     "Say in Kabyle, as an invitation: Will you come to the shop with me?",
     [
      "Ad tedduḍ yid-i ɣer tḥanut?"
     ]
    ],
    [
     "Say in Kabyle, asking permission: Can I finish?",
     [
      "Zemreɣ ad fakkeɣ?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "An offer",
   "lines": [
    [
     "A",
     "Ad tesweḍ cwiṭ n lqahwa?",
     "Would you like some coffee?"
    ],
    [
     "B",
     "Ala, ur bɣiɣ ara.",
     "No, I don't want any."
    ],
    [
     "A",
     "Ad tedduḍ yid-i ɣer tḥanut?",
     "Will you come to the shop with me?"
    ],
    [
     "B",
     "Zemreɣ ad fakkeɣ?",
     "Can I finish?"
    ],
    [
     "A",
     "Rju.",
     "Wait."
    ],
    [
     "B",
     "Ɣiwel ugar!",
     "Faster!"
    ]
   ],
   "qs": [
    {
     "q": "What does A offer first?",
     "a": [
      "coffee"
     ]
    },
    {
     "q": "Where does A invite B?",
     "a": [
      "to the shop"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short exchange with a polite offer, an invitation, a request for permission and two short commands. Expected length: 80 to 150 words in the full task, but use only forms you have seen.",
   "sub": "A good answer keeps the ad questions polite and the imperatives short.",
   "use": [
    "tesweḍ",
    "tedduḍ",
    "rju"
   ],
   "model": [
    "Ad tesweḍ cwiṭ n lqahwa? Ad tedduḍ yid-i ɣer tḥanut? Zemreɣ ad fakkeɣ? Rju. Ɣiwel ugar!",
    "The model moves from polite questions to short commands."
   ]
  },
  "situations": [
   {
    "prompt": "A guest has just arrived at your home. Offer them some coffee in a courteous way.",
    "criteria": [
     "Uses a question with ad rather than a bare command",
     "Uses a second person verb",
     "Mentions coffee"
    ],
    "model": [
     "Ad tesweḍ cwiṭ n lqahwa?",
     "Would you like some coffee?"
    ],
    "evidence": [
     "Ad tesweḍ cwiṭ n lqahwa?",
     "Would you like some coffee?"
    ]
   },
   {
    "prompt": "You are heading to the shop and want to invite a colleague to join you, as an invitation rather than an order.",
    "criteria": [
     "Phrases it as a question with ad",
     "Uses a second person verb",
     "Mentions the shop"
    ],
    "model": [
     "Ad tedduḍ yid-i ɣer tḥanut?",
     "Will you come to the shop with me?"
    ],
    "evidence": [
     "Ad tedduḍ yid-i ɣer tḥanut?",
     "Will you come to the shop with me?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal register in service and informal talk",
  "goal": "Recognise service wording such as Ata wayen i d-tessutreḍ and Eǧǧ-iyi ad k-t-id awiɣ against direct informal commands.",
  "can": [
   "Offer help with Eǧǧ-iyi ad k-t-id awiɣ",
   "Hand over an order with Ata wayen i d-tessutreḍ",
   "Tell apart bare commands like Sired udem-ik!"
  ],
  "words": [
   [
    "eǧǧ-iyi",
    "let me",
    "phrase"
   ],
   [
    "awiɣ",
    "I bring, I take",
    "v"
   ],
   [
    "ata",
    "here is",
    "particle"
   ],
   [
    "wayen",
    "what, that which",
    "pron"
   ],
   [
    "ǧǧemt-iyi",
    "let me (to several people)",
    "phrase"
   ],
   [
    "sired",
    "wash (imperative)",
    "v"
   ],
   [
    "udem-ik",
    "your face",
    "n"
   ],
   [
    "tfehmem",
    "you understood (several people)",
    "v"
   ],
   [
    "kullec",
    "everything",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Service wording and direct commands",
   "summary": "Service speech offers help with Eǧǧ-iyi ad k-t-id awiɣ (Let me get that for you) while a direct command is Sired udem-ik! (Wash your face).",
   "body": [
    "When a worker hands over an order the corpus uses **Ata wayen i d-tessutreḍ.** (Here's your order.). The offer to fetch something starts with **Eǧǧ-iyi**: **Eǧǧ-iyi ad k-t-id awiɣ.** (Let me get that for you.).",
    "For a group the verb changes to **ǧǧemt-iyi** and the pronoun to **akent**: **Ǧǧemt-iyi ad akent-t-id awiɣ.** (Let me get that for you.).",
    "A direct command has no softener: **Sired udem-ik!** (Wash your face.). Questions to a friend are short: **Ur telluẓeḍ ara?** (Aren't you hungry?) and **Tfehmem kullec?** (Did you understand everything?)."
   ],
   "ex": [
    [
     "Ata wayen i d-tessutreḍ.",
     "Here's your order."
    ],
    [
     "Eǧǧ-iyi ad k-t-id awiɣ.",
     "Let me get that for you."
    ],
    [
     "Ǧǧemt-iyi ad akent-t-id awiɣ.",
     "Let me get that for you."
    ],
    [
     "Ur telluẓeḍ ara?",
     "Aren't you hungry?"
    ],
    [
     "Tfehmem kullec?",
     "Did you understand everything?"
    ],
    [
     "Sired udem-ik!",
     "Wash your face."
    ]
   ],
   "drills": [
    [
     "Say in Kabyle, handing over an order: Here's your order.",
     [
      "Ata wayen i d-tessutreḍ."
     ]
    ],
    [
     "Say in Kabyle, offering to one person: Let me get that for you.",
     [
      "Eǧǧ-iyi ad k-t-id awiɣ."
     ]
    ],
    [
     "Say in Kabyle, offering to several people: Let me get that for you.",
     [
      "Ǧǧemt-iyi ad akent-t-id awiɣ."
     ]
    ],
    [
     "Say in Kabyle, to a friend: Aren't you hungry?",
     [
      "Ur telluẓeḍ ara?"
     ]
    ],
    [
     "Say in Kabyle, to several people: Did you understand everything?",
     [
      "Tfehmem kullec?"
     ]
    ],
    [
     "Say in Kabyle, as a direct command: Wash your face.",
     [
      "Sired udem-ik!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the table",
   "lines": [
    [
     "A",
     "Ur telluẓeḍ ara?",
     "Aren't you hungry?"
    ],
    [
     "B",
     "Ala, ur bɣiɣ ara.",
     "No, I don't want any."
    ],
    [
     "A",
     "Eǧǧ-iyi ad k-t-id awiɣ.",
     "Let me get that for you."
    ],
    [
     "B",
     "Tfehmem kullec?",
     "Did you understand everything?"
    ],
    [
     "A",
     "Ata wayen i d-tessutreḍ.",
     "Here's your order."
    ],
    [
     "B",
     "Sired udem-ik!",
     "Wash your face."
    ]
   ],
   "qs": [
    {
     "q": "What does A first ask B?",
     "a": [
      "whether B is hungry"
     ]
    },
    {
     "q": "What does A hand over?",
     "a": [
      "the order"
     ]
    }
   ]
  },
  "text": {
   "title": "Serving and telling",
   "kind": "Article",
   "paras": [
    [
     "Ata wayen i d-tessutreḍ. Eǧǧ-iyi ad k-t-id awiɣ.",
     "Here's your order. Let me get that for you."
    ],
    [
     "Ǧǧemt-iyi ad akent-t-id awiɣ. Tfehmem kullec?",
     "Let me get that for you. Did you understand everything?"
    ],
    [
     "Ur telluẓeḍ ara? Sired udem-ik!",
     "Aren't you hungry? Wash your face."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph is about serving several people?",
     "a": [
      "the second"
     ]
    },
    {
     "q": "Which sentence is a direct command?",
     "a": [
      "Sired udem-ik"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short service exchange in which you hand over an order, offer to fetch something for one person and then for several people, and check they understood. Expected length: 80 to 150 words in the full task, but use only forms you have seen.",
   "sub": "A good answer uses ata, eǧǧ-iyi, ǧǧemt-iyi and a question with tfehmem.",
   "use": [
    "eǧǧ-iyi",
    "ata",
    "tfehmem"
   ],
   "model": [
    "Ata wayen i d-tessutreḍ. Eǧǧ-iyi ad k-t-id awiɣ. Ǧǧemt-iyi ad akent-t-id awiɣ. Tfehmem kullec? Ur telluẓeḍ ara?",
    "The model hands over, offers to one and to several people, and checks understanding."
   ]
  },
  "situations": [
   {
    "prompt": "You work at a counter and a customer has been waiting for what they ordered. Hand it over.",
    "criteria": [
     "Says here is the order",
     "Uses the service wording rather than a command"
    ],
    "model": [
     "Ata wayen i d-tessutreḍ.",
     "Here's your order."
    ],
    "evidence": [
     "Ata wayen i d-tessutreḍ.",
     "Here's your order."
    ]
   },
   {
    "prompt": "You are serving a customer and want to offer to fetch the item for them.",
    "criteria": [
     "Starts the offer with the service word",
     "Offers to get it for the customer"
    ],
    "model": [
     "Eǧǧ-iyi ad k-t-id awiɣ.",
     "Let me get that for you."
    ],
    "evidence": [
     "Eǧǧ-iyi ad k-t-id awiɣ.",
     "Let me get that for you."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Ayen, wid, tin: what, those who, the one who",
  "goal": "Use ayen for what or that which and wid or tin for those who or the one who.",
  "can": [
   "Say that which with Ayen ur aɣ-ineqqen ara ...",
   "Say many of those who with Aṭas n wid ...",
   "Say no one but you with Ulac tin i ḥwaǧeɣ siwa kemm"
  ],
  "words": [
   [
    "ayen",
    "what, that which",
    "pron"
   ],
   [
    "wid",
    "those who",
    "pron"
   ],
   [
    "tin",
    "the one, anyone (feminine)",
    "pron"
   ],
   [
    "tid",
    "those (feminine plural)",
    "pron"
   ],
   [
    "yessiǧhid-aɣ",
    "makes us strong",
    "v"
   ],
   [
    "ineqqen",
    "kills",
    "v"
   ],
   [
    "yettcukkun",
    "they suspect",
    "v"
   ],
   [
    "siwa",
    "except, but",
    "prep"
   ],
   [
    "yemmuten",
    "dead (plural)",
    "adj"
   ],
   [
    "ḥwaǧeɣ",
    "I need",
    "v"
   ]
  ],
  "grammar": {
   "title": "Ayen, wid and tin",
   "summary": "Ayen means what or that which, as in Ayen ur aɣ-ineqqen ara yessiǧhid-aɣ (That which does not kill us makes us stronger).",
   "body": [
    "**Ayen** starts a clause that names a thing: **Ayen ur aɣ-ineqqen ara yessiǧhid-aɣ.** (That which does not kill us makes us stronger.). It also appears with a quality: **Ala ayen yelhan i ilaq ad d-nini ɣef wid yemmuten.** (We shouldn't speak ill of the dead.).",
    "**Wid** names people: **Aṭas n wid ur k-nwufeq ara.** (Many people disagree with you.). The feminine plural is **tid**: **Ur llint ara d tid yettcukkun.** (They're not suspicious.).",
    "**Tin** with a negative means anyone: **Ulac tin i ḥwaǧeɣ siwa kemm.** (I don't need anyone but you.). **Siwa** means except."
   ],
   "ex": [
    [
     "Ayen ur aɣ-ineqqen ara yessiǧhid-aɣ.",
     "That which does not kill us makes us stronger."
    ],
    [
     "Aṭas n wid ur k-nwufeq ara.",
     "Many people disagree with you."
    ],
    [
     "Ur llint ara d tid yettcukkun.",
     "They're not suspicious."
    ],
    [
     "Ala ayen yelhan i ilaq ad d-nini ɣef wid yemmuten.",
     "We shouldn't speak ill of the dead."
    ],
    [
     "Ulac tin i ḥwaǧeɣ siwa kemm.",
     "I don't need anyone but you."
    ]
   ],
   "drills": [
    [
     "Say in Kabyle: That which does not kill us makes us stronger.",
     [
      "Ayen ur aɣ-ineqqen ara yessiǧhid-aɣ."
     ]
    ],
    [
     "Say in Kabyle: Many people disagree with you.",
     [
      "Aṭas n wid ur k-nwufeq ara."
     ]
    ],
    [
     "Say in Kabyle: They're not suspicious.",
     [
      "Ur llint ara d tid yettcukkun."
     ]
    ],
    [
     "Say in Kabyle: We shouldn't speak ill of the dead.",
     [
      "Ala ayen yelhan i ilaq ad d-nini ɣef wid yemmuten."
     ]
    ],
    [
     "Say in Kabyle: I don't need anyone but you.",
     [
      "Ulac tin i ḥwaǧeɣ siwa kemm."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Disagreeing",
   "lines": [
    [
     "A",
     "Aṭas n wid ur k-nwufeq ara.",
     "Many people disagree with you."
    ],
    [
     "B",
     "Ahat ccḍeɣ.",
     "Perhaps I am mistaken."
    ],
    [
     "A",
     "Ayen ur aɣ-ineqqen ara yessiǧhid-aɣ.",
     "That which does not kill us makes us stronger."
    ],
    [
     "B",
     "Ahat aya d tidet.",
     "Perhaps that's true."
    ],
    [
     "A",
     "Ulac tin i ḥwaǧeɣ siwa kemm.",
     "I don't need anyone but you."
    ],
    [
     "B",
     "Awi ayen tebɣiḍ.",
     "Take whatever you like."
    ]
   ],
   "qs": [
    {
     "q": "What does A say many people do?",
     "a": [
      "disagree with B"
     ]
    },
    {
     "q": "What does B admit?",
     "a": [
      "that B may be mistaken"
     ]
    }
   ]
  },
  "text": {
   "title": "Strength and disagreement",
   "kind": "Opinion",
   "paras": [
    [
     "Aṭas n wid ur k-nwufeq ara. Ahat ccḍeɣ.",
     "Many people disagree with you. Perhaps I am mistaken."
    ],
    [
     "Ayen ur aɣ-ineqqen ara yessiǧhid-aɣ. Ahat aya d tidet.",
     "That which does not kill us makes us stronger. Perhaps that's true."
    ],
    [
     "Ala ayen yelhan i ilaq ad d-nini ɣef wid yemmuten. Ulac tin i ḥwaǧeɣ siwa kemm.",
     "We shouldn't speak ill of the dead. I don't need anyone but you."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph is about people who disagree?",
     "a": [
      "the first"
     ]
    },
    {
     "q": "Who should we not speak ill of?",
     "a": [
      "the dead"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short reflection that uses ayen for a thing, wid for people and siwa for an exception. Expected length: 80 to 150 words in the full task, but use only forms you have seen.",
   "sub": "A good answer uses ayen, wid and siwa each once in a clear sentence.",
   "use": [
    "ayen",
    "wid",
    "siwa"
   ],
   "model": [
    "Aṭas n wid ur k-nwufeq ara. Ahat ccḍeɣ. Ayen ur aɣ-ineqqen ara yessiǧhid-aɣ. Ala ayen yelhan i ilaq ad d-nini ɣef wid yemmuten. Ulac tin i ḥwaǧeɣ siwa kemm.",
    "The model uses wid, ayen and siwa in order and admits possible error with ahat."
   ]
  }
 }
]);
