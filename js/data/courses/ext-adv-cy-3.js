import { advBlock } from './_adv.js';

// Welsh B1–C2 depth block: 11 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_CY_3 = advBlock('cy', 56, [
 {
  "level": "A1",
  "title": "Bob dydd: my day",
  "goal": "Say what you do every day, often and never, and when you get up, eat and come home.",
  "can": [
   "Say what you do every day: Dw i'n gweithio bob dydd ond Dydd Sul",
   "Say never with byth: Dwi byth yn codi cyn saith",
   "Ask and answer about breakfast with i frecwast"
  ],
  "words": [
   [
    "codi",
    "to get up",
    "v"
   ],
   [
    "brecwast",
    "breakfast",
    "n"
   ],
   [
    "i frecwast",
    "for breakfast",
    "phrase"
   ],
   [
    "bob dydd",
    "every day",
    "phrase"
   ],
   [
    "yn aml",
    "often",
    "adv"
   ],
   [
    "byth",
    "never (with a habit)",
    "adv"
   ],
   [
    "bob amser",
    "always",
    "phrase"
   ],
   [
    "cyn",
    "before",
    "prep"
   ],
   [
    "dod adre",
    "to come home",
    "phrase"
   ],
   [
    "mynd am dro",
    "to go for a walk",
    "phrase"
   ],
   [
    "gwrando ar",
    "to listen to",
    "v"
   ],
   [
    "mwynhau",
    "to enjoy",
    "v"
   ],
   [
    "llaeth",
    "milk",
    "n"
   ],
   [
    "teledu",
    "television",
    "n"
   ]
  ],
  "grammar": {
   "title": "My day: bob dydd, yn aml, byth and cyn",
   "summary": "The same present tense tells your routine: Dwi’n bwyta reis bob dydd. (I eat rice every day.)",
   "body": [
    "Welsh has one everyday present tense. **Dw i'n bwyta** means both “I am eating” and “I eat”. A time phrase makes the habit clear: **Dwi’n bwyta reis bob dydd.** (I eat rice every day.) **Dwi** is a common way to write **dw i**.",
    "**Bob dydd** (every day) and **yn aml** (often) come after the thing you do: **Dw i'n bwyta bananas yn aml.**",
    "**Byth** (never) and **bob amser** (always) come before **yn**: **Dwi byth yn codi cyn saith.** **Mae e bob amser yn hwyr.** In these sentences **byth** already means “never”, so there is no **ddim**.",
    "**Cyn** means “before”: **cyn saith** (before seven). For meals use **i**, which softens the first letter: brecwast, but **i frecwast** (for breakfast): **Beth mae Tom yn bwyta i frecwast?**"
   ],
   "ex": [
    [
     "Dwi’n bwyta reis bob dydd.",
     "I eat rice every day."
    ],
    [
     "Dwi byth yn codi cyn saith.",
     "I never get up before seven."
    ],
    [
     "Mae e bob amser yn hwyr.",
     "He's always late."
    ],
    [
     "Dw i'n gweithio bob dydd ond Dydd Sul.",
     "I work every day except Sunday."
    ],
    [
     "Dw i'n bwyta bananas yn aml.",
     "I often eat bananas."
    ],
    [
     "Beth mae Tom yn bwyta i frecwast?",
     "What does Tom eat for breakfast?"
    ]
   ],
   "drills": [
    [
     "Say in Welsh: I eat rice every day.",
     [
      "Dwi’n bwyta reis bob dydd.",
      "Dw i'n bwyta reis bob dydd.",
      "Rydw i'n bwyta reis bob dydd."
     ]
    ],
    [
     "Say in Welsh: I never get up before seven.",
     [
      "Dwi byth yn codi cyn saith.",
      "Dw i byth yn codi cyn saith."
     ]
    ],
    [
     "Say in Welsh: He's always late.",
     [
      "Mae e bob amser yn hwyr.",
      "Mae o bob amser yn hwyr."
     ]
    ],
    [
     "Say in Welsh: I often eat bananas.",
     [
      "Dw i'n bwyta bananas yn aml.",
      "Dwi'n bwyta bananas yn aml."
     ]
    ],
    [
     "Say in Welsh: I'm coming home.",
     [
      "Dw i'n dod adre.",
      "Dwi'n dod adre."
     ]
    ],
    [
     "Say in Welsh: I enjoy making breakfast.",
     [
      "Dw i'n mwynhau gwneud brecwast.",
      "Dwi'n mwynhau gwneud brecwast."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Bob dydd",
   "lines": [
    [
     "A",
     "Wyt ti'n codi cyn saith?",
     "Do you get up before seven?"
    ],
    [
     "B",
     "Nac ydw. Dw i byth yn codi cyn saith.",
     "No. I never get up before seven."
    ],
    [
     "A",
     "Beth wyt ti'n bwyta i frecwast?",
     "What do you eat for breakfast?"
    ],
    [
     "B",
     "Dw i'n bwyta bara. Dw i'n hoffi yfed llaeth.",
     "I eat bread. I like to drink milk."
    ],
    [
     "A",
     "Wyt ti'n gweithio bob dydd?",
     "Do you work every day?"
    ],
    [
     "B",
     "Dw i'n gweithio bob dydd ond Dydd Sul.",
     "I work every day except Sunday."
    ],
    [
     "A",
     "Wyt ti'n mynd am dro yn aml?",
     "Do you often go for a walk?"
    ],
    [
     "B",
     "Ydw. Dw i'n mynd am dro nawr!",
     "Yes. I'm going for a walk now!"
    ]
   ],
   "qs": [
    {
     "q": "When does B not work?",
     "a": [
      "Sunday",
      "on Sunday",
      "Sundays"
     ]
    },
    {
     "q": "What does B like to drink?",
     "a": [
      "milk"
     ]
    }
   ]
  },
  "text": {
   "title": "Fy enw i yw Lili",
   "kind": "Story",
   "paras": [
    [
     "Fy enw i yw Lili. Athrawes dw i. Dw i'n byw yng Nghaerdydd.",
     "My name is Lili. I am a teacher. I live in Cardiff."
    ],
    [
     "Dw i'n codi cyn saith bob dydd. Dw i'n bwyta bara ac yn yfed te i frecwast. Dw i'n hoffi gwrando ar y radio.",
     "I get up before seven every day. I eat bread and drink tea for breakfast. I like listening to the radio."
    ],
    [
     "Dw i'n dod adre am bump o'r gloch. Dw i'n mynd am dro yn aml. Dw i byth yn gwylio teledu.",
     "I come home at five o'clock. I often go for a walk. I never watch television."
    ]
   ],
   "qs": [
    {
     "q": "What is Lili's job?",
     "a": [
      "teacher",
      "she is a teacher",
      "a teacher"
     ]
    },
    {
     "q": "When does Lili come home?",
     "a": [
      "at five o'clock",
      "five",
      "at five",
      "five o'clock"
     ]
    },
    {
     "q": "What does Lili never do?",
     "a": [
      "watch television",
      "watch TV",
      "she never watches television"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5–6 short sentences about your normal day: when you get up, what you eat for breakfast, when you work, and one thing you never do.",
   "sub": "Uses dw i’n for habits, at least one of bob dydd or yn aml, and one sentence with byth.",
   "use": [
    "i frecwast",
    "bob dydd",
    "byth"
   ],
   "model": [
    "Dw i'n codi am saith o'r gloch. Dw i'n bwyta bara i frecwast. Dw i'n gweithio bob dydd ond Dydd Sul. Dw i'n dod adre am chwech o'r gloch. Dw i'n hoffi gwrando ar y radio. Dw i byth yn gwylio teledu.",
    "Six short habit sentences: times with am, a meal with i frecwast, and byth without ddim."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Hoffet ti ddod? Invitations and arrangements",
  "goal": "Invite someone, accept or refuse politely, and agree on a day and a time.",
  "can": [
   "Say what you would like with hoffwn i and the soft mutation: Hoffwn i fyw yn Efrog Newydd",
   "Invite with hoffet ti or wyt ti eisiau",
   "Ask for an answer: Gad i mi wybod"
  ],
  "words": [
   [
    "hoffwn i",
    "I would like",
    "phrase"
   ],
   [
    "hoffet ti",
    "would you like (to a friend)",
    "phrase"
   ],
   [
    "gwahodd",
    "to invite",
    "v"
   ],
   [
    "parti",
    "party",
    "n"
   ],
   [
    "digon o",
    "enough, plenty of",
    "phrase"
   ],
   [
    "wythnos nesa",
    "next week",
    "phrase"
   ],
   [
    "penwythnos",
    "weekend",
    "n"
   ],
   [
    "edrych ymlaen at",
    "to look forward to",
    "phrase"
   ],
   [
    "syniad da",
    "a good idea",
    "phrase"
   ],
   [
    "gwych",
    "great, brilliant",
    "adj"
   ],
   [
    "dechrau",
    "to start",
    "v"
   ],
   [
    "gad i mi wybod",
    "let me know (to a friend)",
    "phrase"
   ],
   [
    "nos Sadwrn",
    "Saturday night",
    "phrase"
   ],
   [
    "peint",
    "pint",
    "n"
   ]
  ],
  "grammar": {
   "title": "Inviting: hoffwn i, hoffet ti and eisiau",
   "summary": "Hoffwn i is followed by a softened verb-noun: Hoffwn i fyw yn Efrog Newydd. (I'd like to live in New York.)",
   "body": [
    "**Hoffwn i** means “I would like”. The next word takes the soft mutation: byw becomes **fyw** in **Hoffwn i fyw yn Efrog Newydd**, and cael becomes **gael** in **Hoffwn i gael peint o Guinness**.",
    "Change the ending to invite a friend: **Hoffet ti ddod?** (Would you like to come?). Here dod becomes **ddod**, for the same reason. To accept, say **Hoffwn!** (I would!).",
    "**Eisiau** (want) is simpler: no **yn** before it and no mutation after it. **Maen nhw eisiau dod.** **Dw i eisiau mynd adref.**",
    "For plans that are already fixed, the present tense is enough: **Dw i'n mynd i gyngerdd wythnos nesa.** Finish an invitation with **Gad i mi wybod** (Let me know)."
   ],
   "ex": [
    [
     "Hoffwn i fyw yn Efrog Newydd.",
     "I'd like to live in New York."
    ],
    [
     "Hoffwn i gael peint o Guinness.",
     "I'd like to have a pint of Guinness."
    ],
    [
     "Maen nhw eisiau dod.",
     "They want to come."
    ],
    [
     "Dw i'n mynd i gyngerdd wythnos nesa.",
     "I am going to a concert next week."
    ],
    [
     "Gad i mi wybod.",
     "Let me know."
    ],
    [
     "Wyt ti'n edrych ymlaen at y Nadolig?",
     "Are you looking forward to Christmas?"
    ]
   ],
   "drills": [
    [
     "Say in Welsh: I'd like to live in New York. (Start with Hoffwn i.)",
     [
      "Hoffwn i fyw yn Efrog Newydd."
     ]
    ],
    [
     "Say in Welsh to a friend: Are you going to Tom's party?",
     [
      "Wyt ti'n mynd i barti Tom?"
     ]
    ],
    [
     "Say in Welsh: They want to come.",
     [
      "Maen nhw eisiau dod."
     ]
    ],
    [
     "Say in Welsh: I am going to a concert next week.",
     [
      "Dw i'n mynd i gyngerdd wythnos nesa.",
      "Dw i'n mynd i gyngerdd wythnos nesaf.",
      "Dwi'n mynd i gyngerdd wythnos nesa."
     ]
    ],
    [
     "Say in Welsh to a friend: Let me know.",
     [
      "Gad i mi wybod.",
      "Gad i fi wybod."
     ]
    ],
    [
     "Say in Welsh to a friend: Would you like to come? (Start with Hoffet ti.)",
     [
      "Hoffet ti ddod?"
     ]
    ]
   ],
   "mistake": [
    "Hoffwn i byw yn Efrog Newydd.",
    "Hoffwn i fyw yn Efrog Newydd.",
    "After hoffwn i the verb-noun takes the soft mutation: byw becomes fyw."
   ]
  },
  "dialogue": {
   "title": "Parti Tom",
   "lines": [
    [
     "A",
     "Wyt ti'n mynd i barti Tom?",
     "Are you going to Tom's party?"
    ],
    [
     "B",
     "Pryd mae'r parti?",
     "When is the party?"
    ],
    [
     "A",
     "Nos Sadwrn. Hoffet ti ddod gyda ni?",
     "Saturday night. Would you like to come with us?"
    ],
    [
     "B",
     "Hoffwn, ond dw i'n gweithio nos Sadwrn.",
     "I would, but I'm working on Saturday night."
    ],
    [
     "A",
     "Wyt ti eisiau dod i'r cyngerdd wythnos nesa?",
     "Do you want to come to the concert next week?"
    ],
    [
     "B",
     "Syniad da! Pryd mae'r cyngerdd yn dechrau?",
     "Good idea! When does the concert start?"
    ],
    [
     "A",
     "Am saith o'r gloch.",
     "At seven o'clock."
    ],
    [
     "B",
     "Gwych! Dw i'n edrych ymlaen at y cyngerdd.",
     "Great! I'm looking forward to the concert."
    ]
   ],
   "qs": [
    {
     "q": "Why can't B go to the party?",
     "a": [
      "B is working",
      "working",
      "he is working",
      "she is working"
     ]
    },
    {
     "q": "When does the concert start?",
     "a": [
      "at seven o'clock",
      "seven",
      "at seven",
      "seven o'clock"
     ]
    }
   ]
  },
  "text": {
   "title": "Neges gan Siân",
   "kind": "Letter",
   "paras": [
    [
     "Annwyl Mair, mae parti gyda ni nos Sadwrn. Rydyn ni'n gwahodd Tom a Dylan. Hoffet ti ddod hefyd?",
     "Dear Mair, we are having a party on Saturday night. We are inviting Tom and Dylan. Would you like to come too?"
    ],
    [
     "Mae'r parti'n dechrau am wyth o'r gloch yn ein tŷ ni. Mae digon o fwyd gyda ni. Wyt ti'n gallu dod â cherddoriaeth?",
     "The party starts at eight o'clock at our house. We have plenty of food. Can you bring music?"
    ],
    [
     "Gad i mi wybod cyn dydd Gwener. Dw i'n edrych ymlaen at y penwythnos! Hwyl am nawr, Siân",
     "Let me know before Friday. I'm looking forward to the weekend! Bye for now, Siân"
    ]
   ],
   "qs": [
    {
     "q": "Where is the party?",
     "a": [
      "at Siân's house",
      "Siân's house",
      "at their house"
     ]
    },
    {
     "q": "What should Mair bring?",
     "a": [
      "music"
     ]
    },
    {
     "q": "When does Siân need an answer by?",
     "a": [
      "before Friday",
      "Friday"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Roedd hi’n oer: how things were",
  "goal": "Describe the weather, places and people in the past and say what was going on.",
  "can": [
   "Set a scene: Roedd hi'n oer tu allan",
   "Say what people were doing: Roedd y plant yn chwarae yn y parc",
   "Ask with oedd and say not with doedd … ddim"
  ],
  "words": [
   [
    "roedd",
    "was (he, she, it, or a noun)",
    "v"
   ],
   [
    "roeddwn i",
    "I was",
    "phrase"
   ],
   [
    "roedden nhw",
    "they were",
    "phrase"
   ],
   [
    "doedd",
    "was not (with ddim or neb)",
    "v"
   ],
   [
    "tu allan",
    "outside",
    "adv"
   ],
   [
    "niwlog",
    "foggy, misty",
    "adj"
   ],
   [
    "heulog",
    "sunny",
    "adj"
   ],
   [
    "parc",
    "park",
    "n"
   ],
   [
    "coedwig",
    "forest",
    "n"
   ],
   [
    "ar goll",
    "lost",
    "phrase"
   ],
   [
    "tywyll",
    "dark",
    "adj"
   ],
   [
    "hyfryd",
    "lovely",
    "adj"
   ],
   [
    "llawn",
    "full",
    "adj"
   ],
   [
    "cawl",
    "soup",
    "n"
   ]
  ],
  "grammar": {
   "title": "How things were: roedd, oedd and doedd",
   "summary": "Roedd is the past of mae: Roedd hi'n oer tu allan. (It was cold outside.)",
   "body": [
    "**Roedd** is to the past what **mae** is to the present. Everything after it stays the same: **Mae hi'n oer** becomes **Roedd hi'n oer tu allan.**",
    "The same form says what was going on: **Roedd y plant yn chwarae yn y parc.** For “I was” use **roeddwn i**: **Roeddwn i'n darllen llyfr.** For “they were” use **roedden nhw**, and for “you were” **roeddet ti** or **roeddech chi**: **Roeddech chi'n gweithio'n galed.**",
    "A yes/no question drops the **r**: **Oeddwn i'n rhy hwyr?** (Was I too late?). The negative starts with **d** and adds **ddim**: **Doedd y plant ddim yn y gwely.** With **neb** (nobody) no **ddim** is needed: **Doedd neb yn gwybod.**",
    "Use the short past for single finished events and **roedd** for the background. **Es i i'r siop** says that something happened; **Roedd hi'n oer tu allan** paints the scene."
   ],
   "ex": [
    [
     "Roedd hi'n oer tu allan.",
     "It was cold outside."
    ],
    [
     "Roeddwn i'n darllen llyfr.",
     "I was reading a book."
    ],
    [
     "Roedd y plant yn chwarae yn y parc.",
     "The children were playing in the park."
    ],
    [
     "Oeddwn i'n rhy hwyr?",
     "Was I too late?"
    ],
    [
     "Doedd y plant ddim yn y gwely.",
     "The children weren't in bed."
    ],
    [
     "Doedd neb yn gwybod.",
     "No one knew."
    ]
   ],
   "drills": [
    [
     "Say in Welsh: It was cold outside.",
     [
      "Roedd hi'n oer tu allan.",
      "Roedd hi'n oer y tu allan."
     ]
    ],
    [
     "Say in Welsh: I was reading a book.",
     [
      "Roeddwn i'n darllen llyfr.",
      "Ro'n i'n darllen llyfr."
     ]
    ],
    [
     "Say in Welsh: The children were playing in the park.",
     [
      "Roedd y plant yn chwarae yn y parc."
     ]
    ],
    [
     "Say in Welsh: Was I too late?",
     [
      "Oeddwn i'n rhy hwyr?"
     ]
    ],
    [
     "Say in Welsh: The children weren't in bed.",
     [
      "Doedd y plant ddim yn y gwely."
     ]
    ],
    [
     "Say in Welsh: No one knew.",
     [
      "Doedd neb yn gwybod."
     ]
    ]
   ],
   "mistake": [
    "Roedd y plant ddim yn y gwely.",
    "Doedd y plant ddim yn y gwely.",
    "The negative starts with d: doedd … ddim."
   ]
  },
  "dialogue": {
   "title": "Ddoe yn y parc",
   "lines": [
    [
     "A",
     "Ble roeddet ti ddoe?",
     "Where were you yesterday?"
    ],
    [
     "B",
     "Roeddwn i yn y parc gyda'r plant.",
     "I was in the park with the children."
    ],
    [
     "A",
     "Sut oedd y tywydd?",
     "How was the weather?"
    ],
    [
     "B",
     "Roedd hi'n oer, ond roedd hi'n heulog.",
     "It was cold, but it was sunny."
    ],
    [
     "A",
     "Beth oedd y plant yn ei wneud?",
     "What were the children doing?"
    ],
    [
     "B",
     "Roedden nhw'n chwarae. Roeddwn i'n darllen llyfr.",
     "They were playing. I was reading a book."
    ],
    [
     "A",
     "Gest ti amser da ddoe?",
     "Did you have a good time yesterday?"
    ],
    [
     "B",
     "Do. Roedd yn ddiwrnod braf.",
     "Yes. It was a lovely day."
    ]
   ],
   "qs": [
    {
     "q": "What was the weather like?",
     "a": [
      "cold but sunny",
      "cold and sunny"
     ]
    },
    {
     "q": "What was B doing in the park?",
     "a": [
      "reading a book",
      "reading"
     ]
    }
   ]
  },
  "text": {
   "title": "Ar goll yn y goedwig",
   "kind": "Story",
   "paras": [
    [
     "Roedd hi'n noswaith hydrefol hyfryd. Roedd Tom yn cerdded yn y goedwig gyda'i gi. Doedd neb arall yno.",
     "It was a lovely autumn evening. Tom was walking in the forest with his dog. There was nobody else there."
    ],
    [
     "Yna, roedd hi'n niwlog iawn ac roedd y goedwig yn dywyll. Roedd Tom ar goll! Doedd dim ffôn gyda fe.",
     "Then it was very foggy and the forest was dark. Tom was lost! He didn't have a phone."
    ],
    [
     "Ond roedd y ci'n gwybod y ffordd. Cerddon nhw adre. Roedd y cawl yn boeth ac roedd Tom yn hapus iawn.",
     "But the dog knew the way. They walked home. The soup was hot and Tom was very happy."
    ]
   ],
   "qs": [
    {
     "q": "Who was in the forest with Tom?",
     "a": [
      "his dog",
      "the dog",
      "nobody but his dog"
     ]
    },
    {
     "q": "Why couldn't Tom phone anyone?",
     "a": [
      "he didn't have a phone",
      "he had no phone",
      "no phone"
     ]
    },
    {
     "q": "Who knew the way home?",
     "a": [
      "the dog",
      "his dog"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 6–8 sentences about a day out in the past: where you went, how the weather was, what people were doing and how you felt.",
   "sub": "Uses roedd for the weather and the place, roeddwn i for yourself, and one negative with doedd … ddim.",
   "use": [
    "roedd",
    "roeddwn i",
    "doedd"
   ],
   "model": [
    "Roedd yn ddiwrnod braf ddoe. Es i i'r parc gyda fy chwaer. Roedd hi'n heulog, a doedd hi ddim yn oer. Roedd y parc yn llawn o flodau. Roedd y plant yn chwarae pêl-droed. Roeddwn i'n darllen llyfr ac roedd fy chwaer yn gwrando ar y radio. Roedd y bwyd yn flasus iawn. Roeddwn i'n hapus iawn.",
    "The scene is set with roedd, one finished event uses es i, and doedd … ddim gives the negative."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Wyt ti erioed wedi …? Experiences so far",
  "goal": "Talk about what you have already done, have just done, have not done yet and have never done.",
  "can": [
   "Ask about experience: Wyt ti erioed wedi ymweld â gwlad dramor?",
   "Say what has just happened with newydd: Mae o newydd gyrraedd",
   "Use yn barod, eto and ddwywaith to place an experience"
  ],
  "words": [
   [
    "yn barod",
    "already",
    "adv"
   ],
   [
    "eto",
    "yet, again",
    "adv"
   ],
   [
    "ddim eto",
    "not yet",
    "phrase"
   ],
   [
    "ddwywaith",
    "twice",
    "adv"
   ],
   [
    "cyrraedd",
    "to arrive",
    "v"
   ],
   [
    "newydd gyrraedd",
    "just arrived",
    "phrase"
   ],
   [
    "gorffen",
    "to finish",
    "v"
   ],
   [
    "ymweld â",
    "to visit",
    "v"
   ],
   [
    "plannu",
    "to plant",
    "v"
   ],
   [
    "criced",
    "cricket (the game)",
    "n"
   ],
   [
    "colli",
    "to lose",
    "v"
   ],
   [
    "tipyn bach",
    "a little bit",
    "phrase"
   ],
   [
    "teithio",
    "to travel",
    "v"
   ],
   [
    "taith",
    "journey",
    "n"
   ],
   [
    "y llynedd",
    "last year",
    "adv"
   ],
   [
    "gyda'n gilydd",
    "together (we)",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Experience so far: erioed, newydd, yn barod and eto",
   "summary": "Newydd takes the place of wedi to mean “just”: Mae o newydd gyrraedd. (He has just arrived.)",
   "body": [
    "**Erioed** stands before **wedi**. In a question it means “ever”: **Wyt ti erioed wedi ymweld â gwlad dramor?** In a statement it means “never”: **Dw i erioed wedi chwarae criced.**",
    "To say “just”, replace **wedi** with **newydd** and soften the verb-noun: cyrraedd becomes **gyrraedd** in **Mae o newydd gyrraedd.** There is no **wedi** in this pattern.",
    "**Yn barod** (already) comes at the end: **Dw i'n gwybod tipyn bach o Ffrangeg yn barod.** So does **eto** (yet): **Ydy e wedi gwisgo'r siwt newydd eto?** The short answer is **ddim eto** (not yet).",
    "Say how many times at the end too: **Dw i wedi bod i'r UDA ddwywaith.** For something that has gone on until now, use **wedi bod yn**: **Mae hi wedi bod yn bwrw glaw yn ddi-stop am dri diwrnod.**"
   ],
   "ex": [
    [
     "Wyt ti erioed wedi ymweld â gwlad dramor?",
     "Have you ever visited a foreign country?"
    ],
    [
     "Dw i erioed wedi chwarae criced.",
     "I have never played cricket."
    ],
    [
     "Mae o newydd gyrraedd.",
     "He just arrived."
    ],
    [
     "Dw i wedi bod i'r UDA ddwywaith.",
     "I have been to the U.S. twice."
    ],
    [
     "Ydy e wedi gwisgo'r siwt newydd eto?",
     "Has he worn the new suit yet?"
    ],
    [
     "Mae hi wedi bod yn bwrw glaw yn ddi-stop am dri diwrnod.",
     "It's been raining non-stop for three days."
    ]
   ],
   "drills": [
    [
     "Ask a friend in Welsh: Have you ever planted a tree?",
     [
      "Wyt ti erioed wedi plannu coeden?"
     ]
    ],
    [
     "Say in Welsh: I have never played cricket.",
     [
      "Dw i erioed wedi chwarae criced.",
      "Dwi erioed wedi chwarae criced.",
      "Dw i ddim erioed wedi chwarae criced."
     ]
    ],
    [
     "Say in Welsh: He has just arrived.",
     [
      "Mae o newydd gyrraedd.",
      "Mae e newydd gyrraedd."
     ]
    ],
    [
     "Say in Welsh: I have been to the U.S. twice.",
     [
      "Dw i wedi bod i'r UDA ddwywaith.",
      "Dwi wedi bod i'r UDA ddwywaith."
     ]
    ],
    [
     "Say in Welsh: Has he worn the new suit yet?",
     [
      "Ydy e wedi gwisgo'r siwt newydd eto?",
      "Ydy o wedi gwisgo'r siwt newydd eto?"
     ]
    ],
    [
     "Say in Welsh: It's been a good day.",
     [
      "Mae hi wedi bod yn ddiwrnod da.",
      "Mae wedi bod yn ddiwrnod da."
     ]
    ]
   ],
   "mistake": [
    "Mae o newydd wedi cyrraedd.",
    "Mae o newydd gyrraedd.",
    "Newydd replaces wedi; it does not stand beside it, and the verb-noun is softened."
   ]
  },
  "dialogue": {
   "title": "Cyn y daith",
   "lines": [
    [
     "A",
     "Wyt ti erioed wedi ymweld â gwlad dramor?",
     "Have you ever visited a foreign country?"
    ],
    [
     "B",
     "Ydw. Dw i wedi bod i'r Eidal ddwywaith.",
     "Yes. I have been to Italy twice."
    ],
    [
     "A",
     "Dw i erioed wedi bod i'r Eidal. Wyt ti wedi dysgu Eidaleg?",
     "I have never been to Italy. Have you learnt Italian?"
    ],
    [
     "B",
     "Dw i'n gwybod tipyn bach yn barod, a dw i'n mynd yn ôl yn yr haf.",
     "I already know a little, and I'm going back in the summer."
    ],
    [
     "A",
     "Wyt ti wedi prynu tocyn eto?",
     "Have you bought a ticket yet?"
    ],
    [
     "B",
     "Ddim eto, ond dw i newydd ffonio'r gwesty.",
     "Not yet, but I have just phoned the hotel."
    ],
    [
     "A",
     "Dw i newydd orffen fy ngwaith. Wyt ti eisiau help?",
     "I have just finished my work. Do you want help?"
    ],
    [
     "B",
     "Ydw! Dw i wedi colli fy mhasbort.",
     "Yes! I've lost my passport."
    ]
   ],
   "qs": [
    {
     "q": "How many times has B been to Italy?",
     "a": [
      "twice",
      "two times"
     ]
    },
    {
     "q": "What has B just done?",
     "a": [
      "phoned the hotel",
      "called the hotel"
     ]
    },
    {
     "q": "What has B lost?",
     "a": [
      "passport",
      "a passport",
      "his passport",
      "her passport"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–100 words about your experience of travelling: where you have been and how often, what you have never done, something you have just done, and what you have not done yet.",
   "sub": "Uses wedi for experience, erioed for “never”, newydd with the soft mutation for “just”, and eto or yn barod.",
   "use": [
    "ddwywaith",
    "yn barod",
    "eto"
   ],
   "model": [
    "Dw i wedi bod i'r Eidal ddwywaith, ond dw i erioed wedi bod i'r Almaen. Es i i Rufain gyda fy chwaer y llynedd, ac roedd y bwyd yn flasus iawn. Dw i wedi dysgu tipyn bach o Eidaleg yn barod. Dw i newydd orffen llyfr am hanes y wlad, a nawr dw i eisiau mynd yn ôl. Mae fy mrawd wedi ymweld â llawer o wledydd, ond dydy e ddim wedi bod i'r Eidal eto. Mae e newydd brynu tocyn, felly rydyn ni'n mynd i deithio gyda'n gilydd yn yr haf. Dw i'n edrych ymlaen at y daith!",
    "Past experience, recent events with newydd and things still to come are kept apart by erioed, yn barod and eto."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Er bod, er gwaethaf, eto i gyd: although and despite",
  "goal": "Admit one fact and set another against it, inside a sentence and between sentences.",
  "can": [
   "Join a concession with er and the right form of bod: Er ei bod hi'n bwrw glaw, mi es i allan",
   "Choose between er bod, er mai and er gwaethaf",
   "Answer a point with serch hynny or eto i gyd"
  ],
  "words": [
   [
    "er bod",
    "although (with is or was)",
    "conj"
   ],
   [
    "er mai",
    "although it is … (that)",
    "conj"
   ],
   [
    "eto i gyd",
    "and yet, even so",
    "adv"
   ],
   [
    "diwydiant",
    "industry",
    "n"
   ],
   [
    "niwed",
    "harm, injury",
    "n"
   ],
   [
    "cyffredin",
    "common",
    "adj"
   ],
   [
    "gwahardd",
    "to forbid, to ban",
    "v"
   ],
   [
    "gweithgaredd",
    "activity",
    "n"
   ],
   [
    "y tu mewn i",
    "inside",
    "prep"
   ],
   [
    "unigryw",
    "unique",
    "adj"
   ],
   [
    "ymwelwyr",
    "visitors",
    "n"
   ],
   [
    "pentref",
    "village",
    "n"
   ],
   [
    "yn bennaf",
    "mainly",
    "adv"
   ],
   [
    "ardderchog",
    "excellent",
    "adj"
   ],
   [
    "profi",
    "to experience, to try",
    "v"
   ],
   [
    "castell",
    "castle",
    "n"
   ]
  ],
  "grammar": {
   "title": "Concession: er bod, er mai, er gwaethaf and eto i gyd",
   "summary": "Er takes a bod clause: Er ei bod hi'n bwrw glaw, mi es i allan. (Although it was raining, I went out.)",
   "body": [
    "**Er** (although) is followed by **bod**, as in reported speech, not by mae or roedd. With a noun: **er bod tri o bobl y tu mewn i'r tŷ**. With a pronoun, **bod** takes a possessive: **er ei fod** (he), **er ei bod hi** (she, and the weather), **er eu bod nhw** (they): **Er ei bod hi'n bwrw glaw, mi es i allan.** The main clause shows the time.",
    "When the words after “although” are brought forward for emphasis, use **er mai**: **er mai dim ond un y cant sy'n gweithio yn y diwydiant olew** (even though it is only one per cent who work in the oil industry).",
    "**Er gwaethaf** (despite) goes with a noun or with hynny, not with mae: **er gwaethaf ei ddarganfyddiad** (despite his discovery), **er gwaethaf amrywiaethau mewn iaith ac arferion** (despite differences in language and customs).",
    "To answer a whole sentence, start the next clause with **serch hynny** or **eto i gyd**: **Mae amser yn rhywbeth sydd bobman o'n cwmpas … eto i gyd mae'n anodd ei ddeall.**"
   ],
   "ex": [
    [
     "Er ei bod hi'n bwrw glaw, mi es i allan.",
     "Although it was raining, I went out."
    ],
    [
     "Er bod tri o bobl y tu mewn i'r tŷ pan darodd y car ef, ni chafodd yr un ohonynt niwed.",
     "Although three people were inside the house when the car hit it, none of them was hurt."
    ],
    [
     "Er bod hwn yn weithgaredd cyffredin iawn, mae'n cael ei wahardd gan Disney: nid yw'r tocynnau'n drosglwyddadwy.",
     "Although this is a very common activity, it is forbidden by Disney: the tickets are not transferable."
    ],
    [
     "Mae olew yn ddiwydiant pwysig i Fenesweliaid, ac mae'r wlad yn allforiwr net, er mai dim ond un y cant sy'n gweithio yn y diwydiant olew.",
     "Oil is an important industry for Venezuelans, and the country is a net exporter, even though only one per cent work in the oil industry."
    ],
    [
     "Mae amser yn rhywbeth sydd bobman o'n cwmpas, ac yn cael effaith ar bopeth a wnawn, eto i gyd mae'n anodd ei ddeall.",
     "Time is something that is all around us and affects everything we do, yet it is difficult to understand."
    ],
    [
     "Serch hynny, mae llawer o ffyrdd unigryw o yfed coffi o gwmpas y byd sy'n werth eu profi.",
     "Nevertheless, there are many unique ways of drinking coffee around the world that are worth trying."
    ]
   ],
   "drills": [
    [
     "Say in Welsh: Although it was raining, I went out.",
     [
      "Er ei bod hi'n bwrw glaw, mi es i allan.",
      "Er ei bod hi'n bwrw glaw, es i allan.",
      "Er ei bod hi'n bwrw glaw, fe es i allan."
     ]
    ],
    [
     "Fill the gap with “although” (two words): ___ tri o bobl y tu mewn i'r tŷ, ni chafodd yr un ohonynt niwed.",
     [
      "er bod",
      "er fod"
     ]
    ],
    [
     "Fill the gap with “even though it is” (two words): ___ dim ond un y cant sy'n gweithio yn y diwydiant olew.",
     [
      "er mai"
     ]
    ],
    [
     "Fill the gap with “despite” (two words): ___ y glaw, es i allan.",
     [
      "er gwaethaf"
     ]
    ],
    [
     "Fill the gap with “and yet” (three words): Mae amser o'n cwmpas, ___ mae'n anodd ei ddeall.",
     [
      "eto i gyd"
     ]
    ]
   ],
   "mistake": [
    "Er mae hi'n bwrw glaw, dw i'n mynd allan.",
    "Er ei bod hi'n bwrw glaw, dw i'n mynd allan.",
    "Er is followed by a form of bod, never by mae."
   ]
  },
  "dialogue": {
   "title": "Sut oedd y gwesty?",
   "lines": [
    [
     "A",
     "Sut oedd y gwesty?",
     "How was the hotel?"
    ],
    [
     "B",
     "Er ei fod yn ddrud, roedd e'n ardderchog.",
     "Although it was expensive, it was excellent."
    ],
    [
     "A",
     "Oedd hi'n braf?",
     "Was the weather fine?"
    ],
    [
     "B",
     "Nac oedd. Er ei bod hi'n bwrw glaw, es i allan bob dydd.",
     "No. Although it was raining, I went out every day."
    ],
    [
     "A",
     "Beth welaist ti yno?",
     "What did you see there?"
    ],
    [
     "B",
     "Y castell. Er mai tref fach yw hi, mae'r dref yn enwog am ei hen gastell.",
     "The castle. Although it is a small town, the town is famous for its old castle."
    ],
    [
     "A",
     "Eto i gyd, mae'r trên yn ddrud iawn.",
     "Even so, the train is very expensive."
    ],
    [
     "B",
     "Ydy, ond er gwaethaf hynny, dw i eisiau mynd yn ôl.",
     "Yes, but despite that I want to go back."
    ]
   ],
   "qs": [
    {
     "q": "What did B do although it was raining?",
     "a": [
      "went out",
      "went out every day"
     ]
    },
    {
     "q": "What is the town famous for?",
     "a": [
      "its old castle",
      "old castle",
      "castle",
      "the castle"
     ]
    }
   ]
  },
  "text": {
   "title": "Twristiaeth: arian a phroblemau",
   "kind": "Opinion",
   "paras": [
    [
     "Mae twristiaeth yn ddiwydiant pwysig i lawer o drefi bach. Er bod yr ymwelwyr yn dod ag arian, maen nhw hefyd yn creu problemau.",
     "Tourism is an important industry for many small towns. Although the visitors bring money, they also create problems."
    ],
    [
     "Er gwaethaf y swyddi newydd, mae'r tai wedi mynd yn rhy ddrud i bobl ifanc. Er mai pobl leol sy'n gweithio yn y gwestai, nid yw pob un ohonynt yn gallu prynu tŷ yn yr ardal.",
     "Despite the new jobs, houses have become too expensive for young people. Although it is local people who work in the hotels, not every one of them can buy a house in the area."
    ],
    [
     "Serch hynny, nid yw pawb yn erbyn y diwydiant. Heb yr ymwelwyr, byddai llawer o siopau ar gau; eto i gyd, mae angen rheolau newydd.",
     "Nevertheless, not everyone is against the industry. Without the visitors, many shops would be closed; even so, new rules are needed."
    ]
   ],
   "qs": [
    {
     "q": "What has become too expensive for young people?",
     "a": [
      "houses",
      "the houses",
      "housing"
     ]
    },
    {
     "q": "What would happen to many shops without the visitors?",
     "a": [
      "they would be closed",
      "they would close",
      "closed"
     ]
    },
    {
     "q": "What does the writer say is needed?",
     "a": [
      "new rules",
      "rules"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Is it better to live in a village or in a city? Write 100–130 words giving your choice, and admit at least three points against it.",
   "sub": "Uses er with a form of bod, er mai or er gwaethaf at least once, and serch hynny or eto i gyd between sentences; ends with a clear opinion.",
   "use": [
    "er bod",
    "er mai",
    "eto i gyd"
   ],
   "model": [
    "Er fy mod i'n hoffi'r ddinas, mae'n well gen i fyw mewn pentref bach. Mae'r lle'n dawel ac mae pawb yn adnabod ei gilydd. Eto i gyd, nid yw bywyd yn y pentref yn hawdd bob amser. Mae'r siop wedi cau, ac er bod bws yn mynd i'r dref, dim ond dwywaith y dydd y mae'n dod. Er gwaethaf hynny, mae'r pentref yn hardd iawn, ac mae'r plant yn gallu chwarae'n ddiogel y tu allan. Er mai pobl hŷn sy'n byw yma'n bennaf, mae rhai teuluoedd ifanc wedi symud i'r pentref eleni. Serch hynny, maen nhw'n dweud bod y rhyngrwyd yn araf iawn. Yn fy marn i, pentref yw'r lle gorau i fyw, ond mae angen siop newydd arnon ni.",
    "Each weakness is admitted with er bod, er mai or er gwaethaf and then answered, so the final opinion is earned."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Gellir, dylid, defnyddir: how something is done",
  "goal": "Explain a procedure step by step and read notices and instructions that name no person.",
  "can": [
   "Read and use impersonal forms: Cyhoeddir llawer o lyfrau Cymraeg bob blwyddyn",
   "Say what can, should or must not be done with gellir, dylid and ni chaniateir",
   "Order the steps with yn gyntaf, wedyn and yn olaf"
  ],
  "words": [
   [
    "gellir",
    "one can, it is possible to",
    "v"
   ],
   [
    "dylid",
    "one should",
    "v"
   ],
   [
    "caniateir",
    "is allowed",
    "v"
   ],
   [
    "defnyddir",
    "is used",
    "v"
   ],
   [
    "cyhoeddir",
    "is published",
    "v"
   ],
   [
    "adeiladwyd",
    "was built",
    "v"
   ],
   [
    "ac eithrio",
    "except",
    "prep"
   ],
   [
    "yn gyntaf",
    "first",
    "adv"
   ],
   [
    "yn olaf",
    "finally, lastly",
    "adv"
   ],
   [
    "diffodd",
    "to switch off, to put out",
    "v"
   ],
   [
    "swits",
    "switch",
    "n"
   ],
   [
    "cebl",
    "cable",
    "n"
   ],
   [
    "yn ofalus",
    "carefully",
    "adv"
   ],
   [
    "angenrheidiol",
    "necessary",
    "adj"
   ],
   [
    "trydanwr",
    "electrician",
    "n"
   ],
   [
    "yn ei le",
    "in its place",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Impersonal forms in procedures: -ir, -id and -wyd",
   "summary": "The ending -ir says that something is done without saying who does it: Cyhoeddir llawer o lyfrau Cymraeg bob blwyddyn. (Many Welsh books are published every year.)",
   "body": [
    "One ending replaces “people”, “we” or “you”. **-ir** is for the present: **Cyhoeddir llawer o lyfrau Cymraeg bob blwyddyn.** **-wyd** is for the past: **Adeiladwyd ffyrdd wagenni yn Lloegr mor fuan â'r 16eg Ganrif.** These forms belong to writing and notices.",
    "**Gellir** (one can) and **dylid** (one should) are followed by a verb-noun: **Gellir prynu cynnyrch yn ôl yr angen** (products can be bought as needed).",
    "The word after an impersonal form keeps its first letter: **gellir prynu**, not brynu; **ni ddylid gadael**, not adael. Compare a personal short verb, which softens what follows: **gallwch fwynhau**.",
    "The negative is **ni**, which changes the verb itself. C becomes ch: **Ni chaniateir cŵn ac eithrio cŵn tywys.** D becomes dd: **Ni ddylid gadael unrhyw roddion ger drws y siop.**",
    "In speech the same steps usually use **mae angen** and a verb-noun: **Mae angen newid y bwlb golau wedyn.** Order the steps with **yn gyntaf**, **wedyn** and **yn olaf**."
   ],
   "ex": [
    [
     "Cyhoeddir llawer o lyfrau Cymraeg bob blwyddyn.",
     "Many Welsh books are published every year."
    ],
    [
     "Ni chaniateir cŵn ac eithrio cŵn tywys.",
     "No dogs are allowed except guide dogs."
    ],
    [
     "Ni ddylid gadael unrhyw roddion ger drws y siop pan fydd y siop ar gau.",
     "No donations should be left near the shop door when the shop is closed."
    ],
    [
     "Gellir prynu cynnyrch yn ôl yr angen, ond ni fydd y rhan fwyaf ohonynt yn cael fawr o effaith ar berfformiad, os o gwbl.",
     "Products can be bought as needed, but most of them will have little effect on performance, if any."
    ],
    [
     "Adeiladwyd ffyrdd wagenni yn Lloegr mor fuan â'r 16eg Ganrif.",
     "Wagonways were built in England as early as the 16th century."
    ],
    [
     "Yn gyntaf, mae angen diffodd y swits ar gyfer gosodiad y golau neu ddatgysylltu'r cebl.",
     "First, the switch for the light fitting needs to be turned off or the cable disconnected."
    ]
   ],
   "drills": [
    [
     "Say in Welsh: Many Welsh books are published every year.",
     [
      "Cyhoeddir llawer o lyfrau Cymraeg bob blwyddyn."
     ]
    ],
    [
     "Write the notice in Welsh: No dogs are allowed except guide dogs.",
     [
      "Ni chaniateir cŵn ac eithrio cŵn tywys."
     ]
    ],
    [
     "Fill the gap with “one should not” (two words): ___ gadael unrhyw roddion ger drws y siop.",
     [
      "ni ddylid"
     ]
    ],
    [
     "Fill the gap with “can be / one can” (one word): ___ prynu cynnyrch yn ôl yr angen.",
     [
      "gellir"
     ]
    ],
    [
     "Make adeiladu (to build) impersonal and past: ___ ffyrdd wagenni yn Lloegr.",
     [
      "adeiladwyd"
     ]
    ]
   ],
   "mistake": [
    "Gellir brynu tocyn yma.",
    "Gellir prynu tocyn yma.",
    "The verb-noun after an impersonal form such as gellir does not mutate."
   ]
  },
  "dialogue": {
   "title": "Newid y bwlb golau",
   "lines": [
    [
     "A",
     "Esgusodwch fi, sut mae newid y bwlb golau yma?",
     "Excuse me, how do you change this light bulb?"
    ],
    [
     "B",
     "Yn gyntaf, mae angen diffodd y swits.",
     "First, you need to turn off the switch."
    ],
    [
     "A",
     "Oes angen datgysylltu'r cebl hefyd?",
     "Does the cable need to be disconnected too?"
    ],
    [
     "B",
     "Nac oes, ond mae angen bod yn ofalus.",
     "No, but you need to be careful."
    ],
    [
     "A",
     "A beth wedyn?",
     "And what then?"
    ],
    [
     "B",
     "Wedyn, tynnwch yr hen fwlb a rhowch yr un newydd yn ei le.",
     "Then take out the old bulb and put the new one in its place."
    ],
    [
     "A",
     "Diolch. Gaf i fwyta yma ar ôl gorffen?",
     "Thank you. May I eat here after finishing?"
    ],
    [
     "B",
     "Na, mae'n ddrwg gen i. Nid oes hawl yfed a bwyta yn y siop hon.",
     "No, I'm sorry. Drinking and eating are not permitted in this shop."
    ]
   ],
   "qs": [
    {
     "q": "What must be done first?",
     "a": [
      "turn off the switch",
      "switch it off",
      "the switch must be turned off",
      "switch off"
     ]
    },
    {
     "q": "What is not permitted in the shop?",
     "a": [
      "drinking and eating",
      "eating and drinking",
      "eating"
     ]
    }
   ]
  },
  "text": {
   "title": "Newid bwlb golau yn ddiogel",
   "kind": "Article",
   "paras": [
    [
     "Yn gyntaf, mae angen diffodd y swits ar gyfer gosodiad y golau neu ddatgysylltu'r cebl. Ni ddylid tynnu'r hen fwlb pan fydd yn boeth.",
     "First, the switch for the light fitting needs to be turned off or the cable disconnected. The old bulb should not be taken out while it is hot."
    ],
    [
     "Mae angen newid y bwlb golau wedyn. Gellir tynnu'r hen fwlb yn ofalus â llaw, a dylid rhoi'r un newydd yn ei le.",
     "The light bulb then needs to be changed. The old bulb can be taken out carefully by hand, and the new one should be put in its place."
    ],
    [
     "Yn olaf, gellir troi'r golau ymlaen eto. Os nad yw'r golau'n gweithio, dylid ffonio trydanwr.",
     "Finally, the light can be turned on again. If the light does not work, an electrician should be phoned."
    ]
   ],
   "qs": [
    {
     "q": "When should the old bulb not be taken out?",
     "a": [
      "when it is hot",
      "while it is hot",
      "when hot"
     ]
    },
    {
     "q": "Who should be phoned if the light does not work?",
     "a": [
      "an electrician",
      "electrician"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Achosi, arwain at, oherwydd: cause and effect",
  "goal": "Explain why something happened and what it led to, in speech and in a report.",
  "can": [
   "Choose oherwydd before a noun and oherwydd bod before a clause",
   "Name a cause with achosi and a result with arwain at",
   "Use o ganlyniad i with the soft mutation"
  ],
  "words": [
   [
    "achosi",
    "to cause",
    "v"
   ],
   [
    "arwain at",
    "to lead to",
    "v"
   ],
   [
    "oherwydd bod",
    "because (with is or was)",
    "conj"
   ],
   [
    "o ganlyniad i",
    "as a result of",
    "prep"
   ],
   [
    "gollyngiad",
    "leak",
    "n"
   ],
   [
    "nwy",
    "gas",
    "n"
   ],
   [
    "ffrwydro",
    "to explode",
    "v"
   ],
   [
    "ffrwydrad",
    "explosion",
    "n"
   ],
   [
    "cerrynt",
    "current (in water)",
    "n"
   ],
   [
    "gwenwyn",
    "poison",
    "n"
   ],
   [
    "effaith",
    "effect",
    "n"
   ],
   [
    "difrod",
    "damage",
    "n"
   ],
   [
    "enfawr",
    "huge",
    "adj"
   ],
   [
    "gwasanaethau brys",
    "emergency services",
    "phrase"
   ],
   [
    "digwydd",
    "to happen",
    "v"
   ],
   [
    "dan reolaeth",
    "under control",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: oherwydd, achosi, arwain at",
   "summary": "Oherwydd stands before a noun: ffrwydrodd fflat oherwydd gollyngiad nwy (a flat exploded because of a gas leak).",
   "body": [
    "**Oherwydd** goes straight before a noun: **oherwydd gollyngiad nwy** (because of a gas leak). Before a clause add **bod**, as after er: **oherwydd bod y byd yn fy nghasáu innau** (because the world hates me).",
    "**O ganlyniad i** (as a result of) also goes before a noun, and **i** softens it: blinder becomes **flinder** in **o ganlyniad i flinder** (as a result of tiredness).",
    "Verbs point in two directions. **Achosi** starts from the cause: **Beth sydd fel arfer yn achosi'r boen?** **Arwain at** points to the result, and **at** softens: dimensiynau becomes **ddimensiynau** in **arwain at ddimensiynau ychwanegol**.",
    "To start from the result, use a passive with **gan**: **y ffrwydrad a achoswyd gan y gwrthdaro** (the explosion caused by the collision), or **mae … yn cael ei achosi gan** in the present."
   ],
   "ex": [
    [
     "Yn ôl adroddiadau, ffrwydrodd fflat ar Stryd Macbeth oherwydd gollyngiad nwy.",
     "According to reports, a flat on Macbeth Street exploded because of a gas leak."
    ],
    [
     "Dw i'n casáu'r byd oherwydd bod y byd yn fy nghasáu innau.",
     "I hate the world because the world hates me."
    ],
    [
     "Mae'r rhan fwyaf o farwolaethau'n digwydd o ganlyniad i flinder wrth geisio nofio yn ôl yn erbyn y cerrynt, sy'n gallu bod yn amhosibl.",
     "Most deaths happen as a result of tiredness when trying to swim back against the current, which can be impossible."
    ],
    [
     "Beth sydd fel arfer yn achosi'r boen?",
     "What usually causes the pain?"
    ],
    [
     "Dywed gwyddonwyr fod y ffrwydrad a achoswyd gan y gwrthdaro yn enfawr.",
     "Scientists say that the explosion caused by the collision was massive."
    ],
    [
     "Mae pysgod yn marw'n aml oherwydd y crynodiadau uchel o'r gwenwyn yn y dyfroedd.",
     "Fish often die because of the high concentrations of the poison in the waters."
    ]
   ],
   "drills": [
    [
     "Say in Welsh: What usually causes the pain?",
     [
      "Beth sydd fel arfer yn achosi'r boen?",
      "Beth sy'n achosi'r boen fel arfer?"
     ]
    ],
    [
     "Fill the gap with “because of” (one word): Ffrwydrodd fflat ___ gollyngiad nwy.",
     [
      "oherwydd"
     ]
    ],
    [
     "Fill the gap with “because” (two words): Dw i'n casáu'r byd ___ y byd yn fy nghasáu innau.",
     [
      "oherwydd bod",
      "oherwydd fod"
     ]
    ],
    [
     "Say in Welsh: as a result of tiredness (blinder)",
     [
      "o ganlyniad i flinder"
     ]
    ],
    [
     "Fill the gap with “caused” (two words): y ffrwydrad ___ gan y gwrthdaro",
     [
      "a achoswyd"
     ]
    ]
   ],
   "mistake": [
    "o ganlyniad i blinder",
    "o ganlyniad i flinder",
    "The preposition i softens the next word: blinder becomes flinder."
   ]
  },
  "dialogue": {
   "title": "Beth ddigwyddodd?",
   "lines": [
    [
     "A",
     "Beth ddigwyddodd yn y stryd neithiwr?",
     "What happened in the street last night?"
    ],
    [
     "B",
     "Ffrwydrodd fflat oherwydd gollyngiad nwy.",
     "A flat exploded because of a gas leak."
    ],
    [
     "A",
     "Gafodd rhywun ei anafu?",
     "Was anyone hurt?"
    ],
    [
     "B",
     "Naddo, doedd neb y tu mewn i'r fflat.",
     "No, no one was inside the flat."
    ],
    [
     "A",
     "Beth achosodd y gollyngiad?",
     "What caused the leak?"
    ],
    [
     "B",
     "Does neb yn gwybod eto. Roedd y ffordd ar gau oherwydd bod y gwasanaethau brys yno.",
     "Nobody knows yet. The road was closed because the emergency services were there."
    ],
    [
     "A",
     "Gallai hynny arwain at broblemau traffig heddiw.",
     "That could lead to traffic problems today."
    ],
    [
     "B",
     "Does dim problem, mae popeth dan reolaeth.",
     "There's no problem, everything is under control."
    ]
   ],
   "qs": [
    {
     "q": "Why did the flat explode?",
     "a": [
      "a gas leak",
      "gas leak",
      "because of a gas leak"
     ]
    },
    {
     "q": "Who was inside the flat?",
     "a": [
      "no one",
      "nobody"
     ]
    },
    {
     "q": "Why was the road closed?",
     "a": [
      "the emergency services were there",
      "because the emergency services were there",
      "emergency services"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Formal and informal: one message, two registers",
  "goal": "Write a formal letter in Welsh, then give the same news to a friend, without letting the two registers mix.",
  "can": [
   "Match formal nid yw, maent and iddynt with spoken dydy … ddim, maen nhw and iddyn nhw",
   "Choose the right command for a friend or for a group: cyflwyna dy … / cyflwynwch eich …",
   "Open and close a formal request: Hoffwn i ymgeisio am y swydd honno; Diolch am eich cydweithrediad"
  ],
  "words": [
   [
    "ymgeisio am",
    "to apply for",
    "v"
   ],
   [
    "cydweithrediad",
    "cooperation",
    "n"
   ],
   [
    "ffurflen gais",
    "application form",
    "phrase"
   ],
   [
    "llenwi",
    "to fill in",
    "v"
   ],
   [
    "arwyddo",
    "to sign",
    "v"
   ],
   [
    "papurau",
    "papers",
    "n"
   ],
   [
    "cyflwyno",
    "to submit, to present",
    "v"
   ],
   [
    "gadewch i mi wybod",
    "let me know (formal, or to several people)",
    "phrase"
   ],
   [
    "nid yw",
    "is not (formal)",
    "phrase"
   ],
   [
    "maent",
    "they are (formal)",
    "v"
   ],
   [
    "iddynt",
    "to them (formal)",
    "prep"
   ],
   [
    "gwerthfawrogi",
    "to appreciate",
    "v"
   ],
   [
    "rhagor o wybodaeth",
    "more information",
    "phrase"
   ],
   [
    "rheolwr",
    "manager",
    "n"
   ],
   [
    "adnoddau dynol",
    "human resources",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Register: formal letter forms against spoken forms",
   "summary": "Nid yw Tom yn gwylio ffilmiau rhyfel is formal; Dydy Tom ddim yn gwylio ffilmiau rhyfel says the same thing in speech.",
   "body": [
    "Formal Welsh puts the negative in front: **Nid yw Tom yn gwylio ffilmiau rhyfel.** Spoken Welsh uses **ddim**: **Dydy Tom ddim yn gwylio ffilmiau rhyfel.** Both mean “Tom doesn't watch war films”.",
    "In formal writing “they” is often only an ending. **Iddynt** is the formal form of **iddyn nhw**: **Gofynnais iddynt arwyddo'r papurau** against **Wyt ti wedi gofyn iddyn nhw?** In the same way, **maent** is formal for **maen nhw**: **Maent hefyd yn diffinio ffyrdd ar gyfer llwybrau cerdded a beicio poblogaidd.**",
    "The command and the possessive change together. To one pupil: **Cyflwyna dy waith cartref ar ddydd Llun.** To a class, or to an adult you do not know: **Cyflwynwch eich gwaith cartref ar ddydd Llun.** Mixing the two, as in cyflwynwch dy, is a register error.",
    "Set phrases carry the formal tone: **Hoffwn i ymgeisio am y swydd honno** to open, **Gadewch i mi wybod** to ask for an answer, **Diolch am eich cydweithrediad** to close. To a friend the second one is **Gad i mi wybod**."
   ],
   "ex": [
    [
     "Nid yw Tom yn gwylio ffilmiau rhyfel.",
     "Tom doesn't watch war films. (formal)"
    ],
    [
     "Dydy Tom ddim yn gwylio ffilmiau rhyfel.",
     "Tom doesn't watch war films. (spoken)"
    ],
    [
     "Gofynnais iddynt arwyddo'r papurau.",
     "I asked them to sign the papers. (formal)"
    ],
    [
     "Cyflwynwch eich gwaith cartref ar ddydd Llun.",
     "Submit your homework on Monday. (formal, or to several people)"
    ],
    [
     "Cyflwyna dy waith cartref ar ddydd Llun.",
     "Submit your homework on Monday. (to one friend or child)"
    ],
    [
     "Hoffwn i ymgeisio am y swydd honno.",
     "I would like to apply for that job."
    ]
   ],
   "drills": [
    [
     "Make this formal: Dydy Tom ddim yn gwylio ffilmiau rhyfel.",
     [
      "Nid yw Tom yn gwylio ffilmiau rhyfel."
     ]
    ],
    [
     "Make this spoken: Nid yw Tom yn gwylio ffilmiau rhyfel.",
     [
      "Dydy Tom ddim yn gwylio ffilmiau rhyfel.",
      "Dyw Tom ddim yn gwylio ffilmiau rhyfel."
     ]
    ],
    [
     "Say in Welsh to a class of adults: Submit your homework on Monday.",
     [
      "Cyflwynwch eich gwaith cartref ar ddydd Llun."
     ]
    ],
    [
     "Write in Welsh in a formal letter: I would like to apply for that job.",
     [
      "Hoffwn i ymgeisio am y swydd honno.",
      "Hoffwn ymgeisio am y swydd honno."
     ]
    ],
    [
     "Write in Welsh to an office you do not know: Let me know.",
     [
      "Gadewch i mi wybod."
     ]
    ],
    [
     "Close a formal notice in Welsh: Thanks for your cooperation.",
     [
      "Diolch am eich cydweithrediad."
     ]
    ]
   ],
   "mistake": [
    "Cyflwynwch dy waith cartref ar ddydd Llun.",
    "Cyflwynwch eich gwaith cartref ar ddydd Llun.",
    "The command and the possessive must belong to the same register: cyflwynwch with eich, cyflwyna with dy."
   ]
  },
  "dialogue": {
   "title": "Y llythyr am y swydd",
   "lines": [
    [
     "A",
     "Dw i newydd ysgrifennu'r llythyr am y swydd. Wyt ti eisiau ei weld?",
     "I've just written the letter about the job. Do you want to see it?"
    ],
    [
     "B",
     "Ydw. Beth yw'r frawddeg gyntaf?",
     "Yes. What is the first sentence?"
    ],
    [
     "A",
     "Hoffwn i ymgeisio am y swydd honno.",
     "I would like to apply for that job."
    ],
    [
     "B",
     "Da iawn. Beth am y ffurflen gais?",
     "Very good. What about the application form?"
    ],
    [
     "A",
     "Dyma'r frawddeg nesaf: Nid yw'r ffurflen gais wedi'i harwyddo eto.",
     "Here is the next sentence: The application form has not been signed yet."
    ],
    [
     "B",
     "Perffaith. Paid ag ysgrifennu gad i mi wybod mewn llythyr ffurfiol!",
     "Perfect. Don't write “gad i mi wybod” in a formal letter!"
    ],
    [
     "A",
     "Wrth gwrs. Dw i wedi ysgrifennu: Gadewch i mi wybod os oes angen rhagor o wybodaeth.",
     "Of course. I've written: Let me know if more information is needed."
    ],
    [
     "B",
     "Gwych! Gad i mi wybod pan fydd ateb.",
     "Great! Let me know when there's an answer."
    ]
   ],
   "qs": [
    {
     "q": "What has not been done to the form yet?",
     "a": [
      "it has not been signed",
      "signed",
      "signing it",
      "it hasn't been signed"
     ]
    },
    {
     "q": "Which phrase does B say not to use in the letter?",
     "a": [
      "gad i mi wybod"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You are applying for a job. Write 120–150 words in two parts: first a formal letter to the manager, then a short message to a friend with the same news. Keep each part in its own register.",
   "sub": "The letter uses forms such as nid yw, maent, gennyf and gadewch i mi wybod; the message uses dydy … ddim, maen nhw and gad i mi wybod; no form crosses over.",
   "use": [
    "ymgeisio am",
    "gadewch i mi wybod",
    "nid yw"
   ],
   "model": [
    "Annwyl Reolwr, Hoffwn ymgeisio am y swydd yn eich swyddfa yng Nghaerdydd. Rwyf wedi gweithio mewn llyfrgell ers pum mlynedd, ac rwy'n siarad Cymraeg a Saesneg bob dydd. Mae'r ffurflen gais wedi'i llenwi. Mae gennyf lythyr gan ddau reolwr, a gofynnais iddynt arwyddo'r papurau. Maent yn barod i siarad â chi ar y ffôn. Nid yw dyddiad y cyfarfod yn broblem i mi, ond ni allaf ddod ar ddydd Llun. Gadewch i mi wybod os oes angen rhagor o wybodaeth arnoch. Byddwn yn gwerthfawrogi ateb cyn diwedd y mis. Yn gywir, Siân Evans. Shwmae, Mair! Dw i newydd anfon y llythyr am y swydd. Dydy'r ffurflen ddim yn hir, ond roedd hi'n anodd iawn! Gobeithio eu bod nhw'n hoffi fy llythyr. Maen nhw eisiau cwrdd â phawb cyn diwedd y mis. Wyt ti'n rhydd nos Wener? Gad i mi wybod. Hwyl!",
    "The letter keeps rwyf, gennyf, maent, iddynt and nid yw; the message switches completely to dw i, maen nhw, dydy … ddim and gad."
   ]
  },
  "situations": [
   {
    "prompt": "You are writing to the human resources manager of a company you have never dealt with. Say that you would like to apply for the job they advertised.",
    "criteria": [
     "Uses hoffwn (i) rather than dw i eisiau",
     "Uses ymgeisio am for “apply for”",
     "Contains no ti, dy or familiar command"
    ],
    "model": [
     "Hoffwn i ymgeisio am y swydd honno.",
     "I would like to apply for that job."
    ],
    "evidence": [
     "Hoffwn i ymgeisio am y swydd honno.",
     "I would like to apply for that job."
    ]
   },
   {
    "prompt": "You teach at a school. One pupil of ten has come to your desk alone and asks what to do with the homework. Tell the child to hand it in on Monday.",
    "criteria": [
     "Uses the familiar command cyflwyna",
     "Uses dy, not eich, before gwaith cartref"
    ],
    "model": [
     "Cyflwyna dy waith cartref ar ddydd Llun.",
     "Submit your homework on Monday."
    ],
    "evidence": [
     "Cyflwyna dy waith cartref ar ddydd Llun.",
     "Submit your homework on Monday. (to one friend or child)"
    ]
   },
   {
    "prompt": "That evening you teach a class of adults you have only just met. Tell the whole class to hand in their homework on Monday.",
    "criteria": [
     "Uses the formal or plural command cyflwynwch",
     "Uses eich, not dy, before gwaith cartref",
     "Keeps command and possessive in the same register"
    ],
    "model": [
     "Cyflwynwch eich gwaith cartref ar ddydd Llun.",
     "Submit your homework on Monday."
    ],
    "evidence": [
     "Cyflwynwch eich gwaith cartref ar ddydd Llun.",
     "Submit your homework on Monday. (formal, or to several people)"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Cael llond bol, rhoi cynnig ar: idioms and fixed expressions",
  "goal": "Understand and use everyday Welsh idioms and fixed verb phrases, with the preposition and mutation each one needs.",
  "can": [
   "Use verb phrases such as dod o hyd i, rhoi cynnig ar and rhoi'r gorau i",
   "Put the person in the right place: codi cywilydd arni hi, tynnu fy nghoes",
   "Comment with set phrases: yn werth chweil, yn y pen draw, yn llawn dop"
  ],
  "words": [
   [
    "cael llond bol o",
    "to be fed up with",
    "phrase"
   ],
   [
    "rhoi'r gorau i",
    "to give up, to stop doing",
    "phrase"
   ],
   [
    "rhoi cynnig ar",
    "to try out, to have a go at",
    "phrase"
   ],
   [
    "dod o hyd i",
    "to find",
    "phrase"
   ],
   [
    "tynnu coes",
    "to pull someone’s leg",
    "phrase"
   ],
   [
    "codi cywilydd ar",
    "to embarrass",
    "phrase"
   ],
   [
    "cael gwared ar",
    "to get rid of",
    "phrase"
   ],
   [
    "ar ben",
    "finished, used up",
    "phrase"
   ],
   [
    "yn werth chweil",
    "worthwhile",
    "phrase"
   ],
   [
    "yn y pen draw",
    "in the end, ultimately",
    "phrase"
   ],
   [
    "o bell ffordd",
    "by far",
    "phrase"
   ],
   [
    "yn llawn dop",
    "packed, full to the brim",
    "phrase"
   ],
   [
    "gwneud synnwyr",
    "to make sense",
    "phrase"
   ],
   [
    "penderfynu",
    "to decide",
    "v"
   ]
  ],
  "grammar": {
   "title": "Idioms built on a verb, a noun and a preposition",
   "summary": "The preposition belongs to the idiom and mutates what follows: dod o hyd i ddŵr potel (to find bottled water).",
   "body": [
    "Many Welsh verbs are small phrases. **Dod o hyd i** (to find) and **rhoi'r gorau i** (to give up) end in **i**, which softens: dŵr becomes **ddŵr** in **mae'n rhwydd dod o hyd i ddŵr potel**. Only the first verb changes for person and time: **Daeth o hyd i focs o dan y bwrdd.**",
    "**Rhoi cynnig ar** (to try out) ends in **ar**, which softens too: beicio becomes **feicio**. When the verb is a short form, the noun inside the idiom is its object and also softens: rhoi cynnig, but **rhowch gynnig ar feicio mynydd**.",
    "Look at where the person goes. With **codi cywilydd ar** it goes into the preposition: **codi cywilydd arni hi** (to embarrass her). With **tynnu coes** it becomes a possessive: **tynnu fy nghoes** (to pull my leg), with the nasal mutation after **fy**.",
    "Other phrases stay frozen. **Mae ein gwin ar ben** means that the wine has run out. **Yn werth chweil** says that an effort paid off, and **yn y pen draw** looks at the final result: **Yn y pen draw, cafodd olwynion pren eu disodli gan olwynion haearn.**"
   ],
   "ex": [
    [
     "Maen nhw'n dweud bod nhw wedi cael llond bol o'r rhyngrwyd erbyn hyn.",
     "They say that they are fed up with the internet by now."
    ],
    [
     "Dwi'n meddwl dy fod ti'n tynnu fy nghoes.",
     "I think you're pulling my leg."
    ],
    [
     "Daeth o hyd i focs o dan y bwrdd.",
     "He found a box under the table."
    ],
    [
     "Yn y gaeaf, gallwch fwynhau'r sgïo gorau yng Ngogledd America, ac yn yr haf rhowch gynnig ar feicio mynydd awthentig.",
     "In the winter you can enjoy the best skiing in North America, and in the summer try some authentic mountain biking."
    ],
    [
     "Roedd Megan yn meddwl bod ei rhieni'n codi cywilydd arni hi o flaen ei ffrindiau.",
     "Megan thought that her parents were embarrassing her in front of her friends."
    ],
    [
     "Mae awyrgylch dywyll y deml a'r olygfa dros lyn Tonle Sap yn gwneud y dringo i'r bryn yn werth chweil.",
     "The gloomy atmosphere of the temple and the view over Tonle Sap lake make the climb up the hill worthwhile."
    ]
   ],
   "drills": [
    [
     "Say in Welsh to a friend: I think you're pulling my leg.",
     [
      "Dwi'n meddwl dy fod ti'n tynnu fy nghoes.",
      "Dw i'n meddwl dy fod ti'n tynnu fy nghoes."
     ]
    ],
    [
     "Say in Welsh to a friend: Don't embarrass me!",
     [
      "Paid â chodi cywilydd arna i!",
      "Paid â chodi cywilydd arnaf i!"
     ]
    ],
    [
     "Say in Welsh: He found a box under the table.",
     [
      "Daeth o hyd i focs o dan y bwrdd.",
      "Daeth e o hyd i focs o dan y bwrdd.",
      "Daeth o o hyd i focs o dan y bwrdd."
     ]
    ],
    [
     "Say in Welsh: We're out of wine. (Use ar ben.)",
     [
      "Mae ein gwin ar ben.",
      "Mae ein gwin ni ar ben."
     ]
    ],
    [
     "Say in Welsh: The fair was packed.",
     [
      "Roedd y ffair yn llawn dop.",
      "'Roedd y ffair yn llawn dop."
     ]
    ]
   ],
   "mistake": [
    "Daeth o hyd i bocs o dan y bwrdd.",
    "Daeth o hyd i focs o dan y bwrdd.",
    "The i of dod o hyd i softens the next word: bocs becomes focs."
   ]
  },
  "dialogue": {
   "title": "Llond bol",
   "lines": [
    [
     "A",
     "Dw i wedi cael llond bol o'r swydd yma.",
     "I'm fed up with this job."
    ],
    [
     "B",
     "Wyt ti eisiau rhoi'r gorau iddi?",
     "Do you want to give it up?"
    ],
    [
     "A",
     "Ydw, ond dw i ddim wedi dod o hyd i swydd arall eto.",
     "Yes, but I haven't found another job yet."
    ],
    [
     "B",
     "Beth am roi cynnig ar weithio dramor?",
     "How about trying to work abroad?"
    ],
    [
     "A",
     "Wyt ti'n tynnu fy nghoes?",
     "Are you pulling my leg?"
    ],
    [
     "B",
     "Nac ydw! Byddai'n werth chweil.",
     "I'm not! It would be worthwhile."
    ],
    [
     "A",
     "Efallai. Yn y pen draw, rhaid i mi benderfynu.",
     "Maybe. In the end, I have to decide."
    ],
    [
     "B",
     "Yn union! Gad i mi wybod.",
     "Exactly! Let me know."
    ]
   ],
   "qs": [
    {
     "q": "What is A fed up with?",
     "a": [
      "the job",
      "his job",
      "her job",
      "this job",
      "work"
     ]
    },
    {
     "q": "What does B suggest?",
     "a": [
      "working abroad",
      "trying to work abroad",
      "work abroad"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Y wlad rydych chi’n byw ynddi: relatives with prepositions",
  "goal": "Build and understand relative clauses in which English ends with a preposition: the country you live in, the team they report to.",
  "can": [
   "Put a personal preposition at the end of the clause: y wlad rydych chi'n byw ynddi",
   "Make it agree with the noun described: lle … ynddo, gwlad … ynddi",
   "Choose between this pattern and lle (where)"
  ],
  "words": [
   [
    "ynddo",
    "in it (masculine)",
    "prep"
   ],
   [
    "ynddi",
    "in it (feminine)",
    "prep"
   ],
   [
    "ohoni",
    "from it, of it (feminine)",
    "prep"
   ],
   [
    "arnyn nhw",
    "on them",
    "prep"
   ],
   [
    "dymuno",
    "to wish",
    "v"
   ],
   [
    "sefydliad",
    "institution, organisation",
    "n"
   ],
   [
    "adran",
    "department",
    "n"
   ],
   [
    "gofynion",
    "requirements",
    "n"
   ],
   [
    "manwl",
    "detailed",
    "adj"
   ],
   [
    "fisa",
    "visa",
    "n"
   ],
   [
    "costau",
    "costs",
    "n"
   ],
   [
    "amrywio",
    "to vary",
    "v"
   ],
   [
    "cenedl",
    "nation",
    "n"
   ],
   [
    "effeithio ar",
    "to affect",
    "v"
   ],
   [
    "aelod",
    "member",
    "n"
   ],
   [
    "dibynnu ar",
    "to depend on, to rely on",
    "v"
   ]
  ],
  "grammar": {
   "title": "Relative clauses that end in a preposition",
   "summary": "The preposition goes at the end and agrees with the noun: y wlad rydych chi'n byw ynddi (the country you live in).",
   "body": [
    "In English you can say “the country you live in”. Welsh cannot stop at a bare preposition: it needs the personal form, “the country you live in-it”: **y wlad rydych chi'n byw ynddi**.",
    "The ending agrees with the noun described. **Lle** (place) is masculine: **y lle tywyll yr oedd ynddo**. **Gwlad** (country) is feminine: **y wlad rydych chi'n dymuno astudio ynddi**, **y wlad rydych chi'n dod ohoni**.",
    "Formal Welsh marks the start of the clause with **y** or, before a vowel, **yr**: **y tîm rheoli y mae pob aelod yn adrodd iddo** (the management team that each member reports to). Everyday Welsh often leaves it out before **rydych** and similar forms: **y wlad rydych chi'n byw ynddi**.",
    "For a place or a situation, **lle** (where) with no preposition at the end is often simpler: **Mae golff yn gêm lle mae chwaraewyr yn defnyddio ffyn i daro peli i mewn i dyllau.**"
   ],
   "ex": [
    [
     "Daeth David allan o'r lle tywyll yr oedd ynddo.",
     "David came out of the dark place he was in."
    ],
    [
     "Gwiriwch gyda'r sefydliad, yn ogystal â'r adran fewnfudo ar gyfer y wlad rydych chi'n dymuno astudio ynddi, am ofynion manwl.",
     "Check with the institution, as well as the immigration department for the country you wish to study in, for detailed requirements."
    ],
    [
     "Mae gofynion a chostau fisa yn amrywio o genedl i genedl ac mae'r wlad rydych chi'n dod ohoni yn effeithio arnyn nhw.",
     "Visa requirements and costs vary from nation to nation, and the country you come from affects them."
    ],
    [
     "Y \"tîm anweledig\" yw'r tîm rheoli y mae pob aelod yn adrodd iddo. Mae'r tîm anweledig yn gosod y safonau ar gyfer pob aelod.",
     "The “invisible team” is the management team that each member reports to. The invisible team sets the standards for each member."
    ],
    [
     "Mae'r cyfanswm marwolaethau yn 15 o leiaf, ffigur y mae disgwyl iddo godi.",
     "The death toll is at least 15, a figure that is expected to rise."
    ],
    [
     "Mae golff yn gêm lle mae chwaraewyr yn defnyddio ffyn i daro peli i mewn i dyllau.",
     "Golf is a game in which players use clubs to hit balls into holes."
    ]
   ],
   "drills": [
    [
     "Say in Welsh: David came out of the dark place he was in.",
     [
      "Daeth David allan o'r lle tywyll yr oedd ynddo.",
      "Daeth David allan o'r lle tywyll roedd e ynddo."
     ]
    ],
    [
     "Fill the gap with one word: y wlad rydych chi'n dymuno astudio ___ (the country you wish to study in)",
     [
      "ynddi"
     ]
    ],
    [
     "Fill the gap with one word: y wlad rydych chi'n dod ___ (the country you come from)",
     [
      "ohoni"
     ]
    ],
    [
     "Fill the gap with one word: y tîm y mae pob aelod yn adrodd ___ (the team that each member reports to)",
     [
      "iddo"
     ]
    ],
    [
     "Say in Welsh, speaking politely: the country you live in",
     [
      "y wlad rydych chi'n byw ynddi",
      "y wlad dych chi'n byw ynddi",
      "y wlad yr ydych chi'n byw ynddi"
     ]
    ]
   ],
   "mistake": [
    "y wlad rydych chi'n byw yn",
    "y wlad rydych chi'n byw ynddi",
    "A clause cannot end in bare yn: the preposition takes the ending that agrees with gwlad, which is feminine."
   ]
  },
  "dialogue": {
   "title": "Astudio dramor",
   "lines": [
    [
     "A",
     "Dw i eisiau astudio dramor. Oes angen fisa arna i?",
     "I want to study abroad. Do I need a visa?"
    ],
    [
     "B",
     "Mae'n dibynnu ar y wlad rydych chi'n dymuno astudio ynddi.",
     "It depends on the country you wish to study in."
    ],
    [
     "A",
     "Yr Eidal yw'r wlad dw i'n meddwl amdani.",
     "Italy is the country I'm thinking of."
    ],
    [
     "B",
     "A beth yw'r wlad rydych chi'n dod ohoni?",
     "And what is the country you come from?"
    ],
    [
     "A",
     "Dw i'n dod o Awstralia.",
     "I come from Australia."
    ],
    [
     "B",
     "Mae gofynion a chostau yn amrywio o genedl i genedl.",
     "Requirements and costs vary from nation to nation."
    ],
    [
     "A",
     "Gyda phwy y dylwn i siarad?",
     "Who should I talk to?"
    ],
    [
     "B",
     "Dyma rif ffôn yr adran. Nhw yw'r bobl y dylech chi siarad â nhw.",
     "Here is the department's phone number. They are the people you should talk to."
    ]
   ],
   "qs": [
    {
     "q": "Which country does A want to study in?",
     "a": [
      "Italy"
     ]
    },
    {
     "q": "Which country does A come from?",
     "a": [
      "Australia"
     ]
    },
    {
     "q": "What does B give A?",
     "a": [
      "the department's phone number",
      "a phone number",
      "phone number"
     ]
    }
   ]
  },
  "text": {
   "title": "Byw mewn gwlad arall",
   "kind": "Opinion",
   "paras": [
    [
     "Mae'r wlad rydych chi'n dod ohoni yn rhan ohonoch chi. Serch hynny, mae'r wlad rydych chi'n byw ynddi yn eich newid chi hefyd.",
     "The country you come from is a part of you. Nevertheless, the country you live in changes you too."
    ],
    [
     "Ar y dechrau, mae popeth yn newydd: yr iaith, y bwyd a'r rheolau. Weithiau, y pethau bach yw'r problemau mwyaf, fel ffurflen y mae'n rhaid i chi ofyn am help gyda hi.",
     "At first, everything is new: the language, the food and the rules. Sometimes the small things are the biggest problems, like a form that you have to ask for help with."
    ],
    [
     "Dros amser, rydych chi'n dod o hyd i bobl y gallwch chi ddibynnu arnyn nhw. Nhw sy'n gwneud y lle rydych chi'n byw ynddo yn gartref.",
     "Over time, you find people you can rely on. It is they who make the place you live in a home."
    ]
   ],
   "qs": [
    {
     "q": "According to the text, what does the country you live in do?",
     "a": [
      "it changes you",
      "changes you",
      "it changes you too"
     ]
    },
    {
     "q": "What example of a small thing does the writer give?",
     "a": [
      "a form",
      "a form you need help with",
      "form"
     ]
    },
    {
     "q": "Who makes the place you live in a home?",
     "a": [
      "people you can rely on",
      "the people you can rely on",
      "reliable people",
      "people you can depend on"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Nid yn unig … ond hefyd: weighing and persuading",
  "goal": "Build a persuasive argument that adds, contrasts and concludes without simply listing points.",
  "can": [
   "Add weight with nid yn unig … ond … hefyd",
   "Contrast with tra bod and yn hytrach na, with the aspirate mutation after na",
   "Close an argument with wedi'r cyfan"
  ],
  "words": [
   [
    "nid yn unig",
    "not only",
    "phrase"
   ],
   [
    "tra bod",
    "while, whereas",
    "conj"
   ],
   [
    "mewn cyferbyniad",
    "in contrast",
    "phrase"
   ],
   [
    "wedi'r cyfan",
    "after all",
    "phrase"
   ],
   [
    "ymhellach",
    "furthermore",
    "adv"
   ],
   [
    "hanfodol",
    "essential",
    "adj"
   ],
   [
    "pwysleisio",
    "to emphasise",
    "v"
   ],
   [
    "ymdrech",
    "effort",
    "n"
   ],
   [
    "cytgord",
    "harmony",
    "n"
   ],
   [
    "canmol",
    "to praise",
    "v"
   ],
   [
    "llwyddiant",
    "success",
    "n"
   ],
   [
    "methiant",
    "failure",
    "n"
   ],
   [
    "arweinydd",
    "leader",
    "n"
   ],
   [
    "cyfrifol",
    "responsible",
    "adj"
   ],
   [
    "gwirfoddoli",
    "to volunteer",
    "v"
   ],
   [
    "gwahaniaeth",
    "difference",
    "n"
   ]
  ],
  "grammar": {
   "title": "Adding, contrasting and concluding in an argument",
   "summary": "Yn hytrach na means “rather than”, and na causes the aspirate mutation: ymdrech grŵp yn hytrach na chanmol campau unigol.",
   "body": [
    "**Nid yn unig … ond … hefyd** raises the second point above the first: animal foods are **nid yn unig yn hawdd eu treulio, ond maen nhw hefyd yn darparu llawer o broteinau** (not only easy to digest, but they also provide many proteins).",
    "**Yn hytrach na** (rather than) sets a better choice against a worse one. **Na** causes the aspirate mutation of c, p and t: canmol becomes **chanmol** in **yn hytrach na chanmol campau unigol** (rather than praising individual feats). Before a vowel it is **nag**.",
    "**Tra bod** (whereas) balances two facts in one sentence: **Mae bwa i fyny fel arfer yn creu sain feddalach, tra bod bwa i lawr yn gryfach ac yn fwy pendant.** **Mewn cyferbyniad** opens a new sentence for the same purpose.",
    "**Wedi'r cyfan** (after all) reminds the listener of something both sides accept, so it works well near the end: **Wedi'r cyfan, yr arweinydd sy'n gyfrifol yn y pen draw am lwyddiant neu fethiant y tîm.**"
   ],
   "ex": [
    [
     "Mae cytgord yn y gweithle'n hanfodol, gan bwysleisio ymdrech grŵp yn hytrach na chanmol campau unigol.",
     "Harmony in the workplace is essential, emphasising group effort rather than praising individual feats."
    ],
    [
     "Mae bwa i fyny fel arfer yn creu sain feddalach, tra bod bwa i lawr yn gryfach ac yn fwy pendant.",
     "An up-bow usually creates a softer sound, while a down-bow is stronger and more assertive."
    ],
    [
     "Wedi'r cyfan, yr arweinydd sy'n gyfrifol yn y pen draw am lwyddiant neu fethiant y tîm.",
     "After all, it is the leader who is ultimately responsible for the success or failure of the team."
    ],
    [
     "Mewn cyferbyniad, mae bwydydd anifeiliaid (morgrug, termitiaid, wyau) nid yn unig yn hawdd eu treulio, ond maen nhw hefyd yn darparu llawer o broteinau sy'n cynnwys yr holl asidau amino hanfodol.",
     "In contrast, animal foods (ants, termites, eggs) are not only easy to digest, but they also provide many proteins that contain all the essential amino acids."
    ],
    [
     "Mae gwirfoddoli tra'n teithio yn ffordd wych o wneud gwahaniaeth ond nid yw'n ymwneud â rhoi yn unig.",
     "Volunteering while travelling is a great way to make a difference, but it is not only about giving."
    ]
   ],
   "drills": [
    [
     "Fill the gap with “rather than praising” (four words): ymdrech grŵp ___ campau unigol",
     [
      "yn hytrach na chanmol"
     ]
    ],
    [
     "Fill the gap with “whereas” (two words): Mae bwa i fyny'n creu sain feddalach, ___ bwa i lawr yn gryfach.",
     [
      "tra bod"
     ]
    ],
    [
     "Fill the gap with “not only” (three words): Mae wyau ___ yn hawdd eu treulio, ond maen nhw hefyd yn darparu proteinau.",
     [
      "nid yn unig"
     ]
    ],
    [
     "Fill the gap with “after all” (two words): ___, yr arweinydd sy'n gyfrifol.",
     [
      "wedi'r cyfan"
     ]
    ],
    [
     "Say in Welsh: in contrast",
     [
      "mewn cyferbyniad"
     ]
    ]
   ],
   "mistake": [
    "yn hytrach na canmol un person",
    "yn hytrach na chanmol un person",
    "Na (than) causes the aspirate mutation: canmol becomes chanmol."
   ]
  },
  "dialogue": {
   "title": "Canmol pwy?",
   "lines": [
    [
     "A",
     "Yn fy marn i, mae'n bwysig canmol y gweithwyr gorau.",
     "In my opinion, it is important to praise the best workers."
    ],
    [
     "B",
     "Dw i'n deall, ond mae ymdrech y tîm yn bwysicach na llwyddiant un person.",
     "I understand, but the team's effort is more important than one person's success."
    ],
    [
     "A",
     "Wedi'r cyfan, yr arweinydd sy'n gyfrifol am y tîm.",
     "After all, it is the leader who is responsible for the team."
    ],
    [
     "B",
     "Ie, nid yn unig am lwyddiant y tîm, ond am ei fethiant hefyd.",
     "Yes, not only for the team's success, but for its failure too."
    ],
    [
     "A",
     "Beth ydych chi'n ei awgrymu, felly?",
     "What do you suggest, then?"
    ],
    [
     "B",
     "Diolch i bawb yn hytrach na chanmol un person.",
     "Thanking everyone rather than praising one person."
    ],
    [
     "A",
     "Mae rhai'n hoffi clywed eu henwau, tra bod eraill yn hoffi gweithio'n dawel.",
     "Some like to hear their names, whereas others like to work quietly."
    ],
    [
     "B",
     "Yn union! Dyna pam mae'n hanfodol siarad â phawb.",
     "Exactly! That's why it is essential to talk to everyone."
    ]
   ],
   "qs": [
    {
     "q": "What does B want to do rather than praise one person?",
     "a": [
      "thank everyone",
      "thank everybody",
      "thanking everyone"
     ]
    },
    {
     "q": "According to A, what do some people like to hear?",
     "a": [
      "their names",
      "their name"
     ]
    }
   ]
  },
  "text": {
   "title": "Pam gwirfoddoli?",
   "kind": "Opinion",
   "paras": [
    [
     "Mae gwirfoddoli yn ffordd wych o wneud gwahaniaeth. Mae'n helpu nid yn unig y bobl sy'n cael cymorth, ond y gwirfoddolwyr eu hunain hefyd.",
     "Volunteering is a great way to make a difference. It helps not only the people who get support, but the volunteers themselves too."
    ],
    [
     "Ymhellach, mae gwirfoddolwyr yn cwrdd â ffrindiau newydd yn hytrach nag aros gartref. Mewn cyferbyniad, mae rhai'n dweud bod y gwaith yn cymryd gormod o amser.",
     "Furthermore, volunteers meet new friends rather than staying at home. In contrast, some say that the work takes too much time."
    ],
    [
     "Wedi'r cyfan, mae angen arian ar bawb, ac nid yw pawb yn gallu gweithio heb gyflog. Serch hynny, mae pob ymdrech yn bwysig, nid yn unig y rhai mawr.",
     "After all, everyone needs money, and not everyone can work without pay. Nevertheless, every effort is important, not only the big ones."
    ]
   ],
   "qs": [
    {
     "q": "Who else does volunteering help, besides the people who get support?",
     "a": [
      "the volunteers",
      "the volunteers themselves",
      "volunteers"
     ]
    },
    {
     "q": "What do some people say against volunteering?",
     "a": [
      "it takes too much time",
      "the work takes too much time",
      "too much time"
     ]
    },
    {
     "q": "Why can some people not volunteer?",
     "a": [
      "they need money",
      "they cannot work without pay",
      "everyone needs money",
      "they can't work without pay"
     ]
    }
   ]
  }
 }
]);
