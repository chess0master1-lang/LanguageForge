import { advBlock } from './_adv.js';

// Ido B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_IDO_2 = advBlock('ido', 27, [
 {
  "level": "A2",
  "title": "Tu and vu: informal and polite you",
  "goal": "Choose between tu and vu and soften a request with Pardonez a me and voluntez.",
  "can": [
   "Ask a friend for help with Ka tu povus helpar me?",
   "Make a polite request with Ka vu povus adportar ... a me?",
   "Open a question politely with Pardonez a me"
  ],
  "words": [
   [
    "Pardonez a me",
    "excuse me",
    "phrase"
   ],
   [
    "voluntez",
    "be willing to (polite imperative)",
    "v"
   ],
   [
    "helpar",
    "to help",
    "v"
   ],
   [
    "adportar",
    "to bring",
    "v"
   ],
   [
    "toalo",
    "towel",
    "n"
   ],
   [
    "varma",
    "hot, warm",
    "adj"
   ],
   [
    "altra",
    "another",
    "adj"
   ],
   [
    "fidos",
    "will trust",
    "v"
   ],
   [
    "kelke",
    "for a while, somewhat",
    "adv"
   ],
   [
    "repozar",
    "to rest",
    "v"
   ],
   [
    "povus",
    "could",
    "v"
   ]
  ],
  "grammar": {
   "title": "Two words for you: tu and vu",
   "summary": "Ido has tu and vu for 'you': Ka tu povus helpar me? (Can you help me?) and Ka vu povus adportar altra varma toalo a me? (Could you bring me another hot towel?).",
   "body": [
    "The corpus shows two forms for one person you address. In a casual question to someone close the form is **tu**: **Ka tu povus helpar me?** (Can you help me?).",
    "In a request to a hotel worker or other person you do not know well the sentence uses **vu**: **Ka vu povus adportar altra varma toalo a me?** (Could you bring me another hot towel?). The shape of the request is the same, only the pronoun changes.",
    "You can open a request with **Pardonez a me** (Excuse me), as in **Pardonez a me, ube esas l'acensili?** (Excuse me, where are the lifts?).",
    "Kind advice to a person addressed as vu can use **voluntez**: **Vu laboras tro multe. Voluntez repozar kelke.** (You are working too hard. Take it easy for a while.). Both **Ni fidos a tu** and **Ni fidos a vi** (We will trust you) are attested, so the plural-looking vi also exists."
   ],
   "ex": [
    [
     "Ka tu povus helpar me?",
     "Can you help me?"
    ],
    [
     "Ka vu povus adportar altra varma toalo a me?",
     "Could you bring me another hot towel?"
    ],
    [
     "Pardonez a me, ube esas l'acensili?",
     "Excuse me, where are the lifts?"
    ],
    [
     "Vu laboras tro multe. Voluntez repozar kelke.",
     "You are working too hard. Take it easy for a while."
    ],
    [
     "Ni fidos a tu.",
     "We will trust you."
    ],
    [
     "Ni fidos a vi.",
     "We will trust you."
    ]
   ],
   "drills": [
    [
     "Say in Ido, to a close friend: Can you help me?",
     [
      "Ka tu povus helpar me?"
     ]
    ],
    [
     "Say in Ido, politely to hotel staff: Could you bring me another hot towel?",
     [
      "Ka vu povus adportar altra varma toalo a me?"
     ]
    ],
    [
     "Say in Ido: Excuse me, where are the lifts?",
     [
      "Pardonez a me, ube esas l'acensili?"
     ]
    ],
    [
     "Say in Ido, using tu: We will trust you.",
     [
      "Ni fidos a tu."
     ]
    ],
    [
     "Say in Ido, using vi: We will trust you.",
     [
      "Ni fidos a vi."
     ]
    ],
    [
     "Say in Ido: Take it easy for a while.",
     [
      "Voluntez repozar kelke."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the hotel",
   "lines": [
    [
     "A",
     "Pardonez a me, ube esas l'acensili?",
     "Excuse me, where are the lifts?"
    ],
    [
     "B",
     "Me povas explikar.",
     "I can explain."
    ],
    [
     "A",
     "Ka vu povus adportar altra varma toalo a me?",
     "Could you bring me another hot towel?"
    ],
    [
     "B",
     "Me povas venar.",
     "I can come."
    ],
    [
     "A",
     "Vu laboras tro multe. Voluntez repozar kelke.",
     "You are working too hard. Take it easy for a while."
    ],
    [
     "B",
     "Danko.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What does the guest ask about first?",
     "a": [
      "where the lifts are",
      "the lifts"
     ]
    },
    {
     "q": "Which word for you does the guest use to the worker?",
     "a": [
      "vu"
     ]
    },
    {
     "q": "What does the guest advise at the end?",
     "a": [
      "to rest for a while",
      "take it easy"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short exchange. First ask a hotel worker politely for something and ask where something is. Then ask a friend for help using the informal form. Finish by telling a hard-working person to rest for a while. Expected length: 80 to 150 words in the full task, but use only forms you have seen.",
   "sub": "A good answer uses vu with the hotel worker, tu with the friend and voluntez for the advice.",
   "use": [
    "adportar",
    "helpar",
    "kelke"
   ],
   "model": [
    "Pardonez a me, ube esas l'acensili? Ka vu povus adportar altra varma toalo a me? Ka tu povus helpar me? Me povas explikar. Vu laboras tro multe. Voluntez repozar kelke.",
    "The model uses vu for the stranger, tu for the friend and ends with the polite voluntez."
   ]
  },
  "situations": [
   {
    "prompt": "You ask a close friend whether they can help you.",
    "criteria": [
     "Uses the casual pronoun tu",
     "Question opens with Ka"
    ],
    "model": [
     "Ka tu povus helpar me?",
     "Can you help me?"
    ],
    "evidence": [
     "Ka tu povus helpar me?",
     "Can you help me?"
    ]
   },
   {
    "prompt": "At a hotel you ask a staff member you do not know whether they could bring you another hot towel.",
    "criteria": [
     "Uses vu for the person not known well",
     "Asks for another hot towel"
    ],
    "model": [
     "Ka vu povus adportar altra varma toalo a me?",
     "Could you bring me another hot towel?"
    ],
    "evidence": [
     "Ka vu povus adportar altra varma toalo a me?",
     "Could you bring me another hot towel?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Polite and direct: commands, wishes and advice",
  "goal": "Tell apart a blunt -ez command, a softer wish with -us and advice with devar.",
  "can": [
   "Give a direct command with Haltez! or Cesez ...",
   "Soften a wish with Me prizus se tu ne irus",
   "Give advice with Vu devas manjar plusa"
  ],
  "words": [
   [
    "haltez",
    "stop (imperative)",
    "v"
   ],
   [
    "portigez",
    "have brought (imperative)",
    "v"
   ],
   [
    "adhike",
    "here, to this place",
    "adv"
   ],
   [
    "pako",
    "package",
    "n"
   ],
   [
    "prizus",
    "would like",
    "v"
   ],
   [
    "devas",
    "must, should, has to",
    "v"
   ],
   [
    "cesez",
    "stop (imperative)",
    "v"
   ],
   [
    "regardar",
    "to look at",
    "v"
   ],
   [
    "tale",
    "like that, so",
    "adv"
   ],
   [
    "parolez",
    "speak (imperative)",
    "v"
   ],
   [
    "tante",
    "so, so much",
    "adv"
   ],
   [
    "plusa",
    "more",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Direct commands, softer wishes and advice",
   "summary": "A command ends in -ez, as in Haltez! (Stop!), a wish can use -us, as in Me prizus se tu ne irus (I'd like it if you didn't go).",
   "body": [
    "A command is built with **-ez**. Short orders are blunt: **Haltez!** (Stop!) and **Cesez regardar me tale.** (Stop looking at me like that.). A negative one adds **ne**: **Ne parolez tante rapide!** (Don't speak so quickly!).",
    "A request can also be an order with -ez when it has an object: **Portigez adhike mea pako.** (Have my package brought here.).",
    "To say what you would like rather than demand it, the sentence uses **-us**: **Me prizus se tu ne irus.** (I'd like it if you didn't go.). Compare the flat statement **Tu mustas irar.** (You have to go.).",
    "For advice the corpus uses **devas**: **Vu devas manjar plusa.** (You should eat more.). Likewise **Ni devas restar hike.** (We have to stay here.)."
   ],
   "ex": [
    [
     "Haltez!",
     "Stop!"
    ],
    [
     "Cesez regardar me tale.",
     "Stop looking at me like that."
    ],
    [
     "Ne parolez tante rapide!",
     "Don't speak so quickly!"
    ],
    [
     "Portigez adhike mea pako.",
     "Have my package brought here."
    ],
    [
     "Me prizus se tu ne irus.",
     "I'd like it if you didn't go."
    ],
    [
     "Vu devas manjar plusa.",
     "You should eat more."
    ]
   ],
   "drills": [
    [
     "Say in Ido: Stop!",
     [
      "Haltez!"
     ]
    ],
    [
     "Say in Ido: Stop looking at me like that.",
     [
      "Cesez regardar me tale."
     ]
    ],
    [
     "Say in Ido: Don't speak so quickly!",
     [
      "Ne parolez tante rapide!"
     ]
    ],
    [
     "Say in Ido: Have my package brought here.",
     [
      "Portigez adhike mea pako."
     ]
    ],
    [
     "Say in Ido, as a gentle wish: I'd like it if you didn't go.",
     [
      "Me prizus se tu ne irus."
     ]
    ],
    [
     "Say in Ido, as advice: You should eat more.",
     [
      "Vu devas manjar plusa."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Please stay",
   "lines": [
    [
     "A",
     "Me mustas irar.",
     "I must go."
    ],
    [
     "B",
     "Me prizus se tu ne irus.",
     "I'd like it if you didn't go."
    ],
    [
     "A",
     "Me ne iros se morge pluvos.",
     "If it rains tomorrow, I won't go."
    ],
    [
     "B",
     "Quon vi facos se pluvos?",
     "What'll you do if it rains?"
    ],
    [
     "A",
     "Ni devas restar hike.",
     "We have to stay here."
    ],
    [
     "B",
     "Danko.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What must A do?",
     "a": [
      "go",
      "leave"
     ]
    },
    {
     "q": "What does B wish?",
     "a": [
      "that A did not go",
      "that A stays"
     ]
    },
    {
     "q": "When will A not go?",
     "a": [
      "if it rains tomorrow",
      "if it rains"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short piece with a blunt command, a gentle wish and a piece of advice, for example to a friend who is leaving. Expected length: 80 to 150 words in the full task, but use only forms you have seen.",
   "sub": "A good answer separates the -ez command from the -us wish and the devas advice.",
   "use": [
    "devas",
    "prizus",
    "cesez"
   ],
   "model": [
    "Me prizus se tu ne irus. Ni devas restar hike. Cesez regardar me tale. Vu devas manjar plusa. Ne parolez tante rapide!",
    "The model moves from a gentle wish to advice and then to blunt commands."
   ]
  },
  "situations": [
   {
    "prompt": "Someone keeps staring at you and you want it to stop. Give a blunt order.",
    "criteria": [
     "Blunt command with -ez",
     "Tells the listener to stop looking at you"
    ],
    "model": [
     "Cesez regardar me tale.",
     "Stop looking at me like that."
    ],
    "evidence": [
     "Cesez regardar me tale.",
     "Stop looking at me like that."
    ]
   },
   {
    "prompt": "You would prefer that a friend not go, and you want to say so as a wish rather than a demand.",
    "criteria": [
     "Uses the -us form (prizus)",
     "States the wish that the listener not go"
    ],
    "model": [
     "Me prizus se tu ne irus.",
     "I'd like it if you didn't go."
    ],
    "evidence": [
     "Me prizus se tu ne irus.",
     "I'd like it if you didn't go."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Informal and formal register: talk versus notices",
  "goal": "Recognise casual talk with tu, blunt commands and the general wording of written advice.",
  "can": [
   "Ask a casual question with Ka tu darfas ...?",
   "State a general rule with Omnu es responsanta pro sua agi",
   "Write notice-style advice with Ne expozez vua pelo ..."
  ],
  "words": [
   [
    "darfas",
    "is allowed to",
    "v"
   ],
   [
    "trinkar",
    "to drink",
    "v"
   ],
   [
    "molestar",
    "to bother",
    "v"
   ],
   [
    "expozez",
    "expose (imperative)",
    "v"
   ],
   [
    "sunradiaco",
    "sun's rays",
    "n"
   ],
   [
    "tre longe",
    "for a very long time",
    "phrase"
   ],
   [
    "omnu",
    "everyone",
    "pron"
   ],
   [
    "responsanta",
    "responsible",
    "adj"
   ],
   [
    "agi",
    "actions",
    "n"
   ],
   [
    "tedesas",
    "is tired",
    "v"
   ],
   [
    "tradukar",
    "to translate",
    "v"
   ]
  ],
  "grammar": {
   "title": "Casual talk and general statements",
   "summary": "Casual speech uses tu and blunt commands: Ka tu darfas trinkar biro? (Are you allowed to drink beer?), while general statements name omnu: Omnu es responsanta pro sua agi.",
   "body": [
    "In casual speech one person is addressed with **tu**: **Ka tu darfas trinkar biro?** (Are you allowed to drink beer?).",
    "An angry or tired speaker uses a bare command and a plain complaint: **Cesez molestar me!** (Stop bothering me!) and **Me tedesas da tradukar!** (I'm tired of translating!).",
    "A statement about people in general avoids tu and vu and names **omnu** (everyone): **Omnu es responsanta pro sua agi.** (Everyone is responsible for his own actions.).",
    "Written advice can address the reader with an -ez verb and the possessive **vua**: **Ne expozez vua pelo al sunradiaco tre longe.** (Don't expose your skin to the sun for too long.). It reads like a printed warning, so no tu is needed."
   ],
   "ex": [
    [
     "Ka tu darfas trinkar biro?",
     "Are you allowed to drink beer?"
    ],
    [
     "Cesez molestar me!",
     "Stop bothering me!"
    ],
    [
     "Me tedesas da tradukar!",
     "I'm tired of translating!"
    ],
    [
     "Omnu es responsanta pro sua agi.",
     "Everyone is responsible for his own actions."
    ],
    [
     "Ne expozez vua pelo al sunradiaco tre longe.",
     "Don't expose your skin to the sun for too long."
    ]
   ],
   "drills": [
    [
     "Say in Ido, casually to a friend: Are you allowed to drink beer?",
     [
      "Ka tu darfas trinkar biro?"
     ]
    ],
    [
     "Say in Ido: Stop bothering me!",
     [
      "Cesez molestar me!"
     ]
    ],
    [
     "Say in Ido: I'm tired of translating!",
     [
      "Me tedesas da tradukar!"
     ]
    ],
    [
     "Say in Ido, as a general rule: Everyone is responsible for his own actions.",
     [
      "Omnu es responsanta pro sua agi."
     ]
    ],
    [
     "Say in Ido, in notice style: Don't expose your skin to the sun for too long.",
     [
      "Ne expozez vua pelo al sunradiaco tre longe."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A snappy answer",
   "lines": [
    [
     "A",
     "Ka tu darfas trinkar biro?",
     "Are you allowed to drink beer?"
    ],
    [
     "B",
     "Cesez molestar me!",
     "Stop bothering me!"
    ],
    [
     "A",
     "Pardonez a me.",
     "Excuse me."
    ],
    [
     "B",
     "Me tedesas da tradukar!",
     "I'm tired of translating!"
    ],
    [
     "A",
     "Me povas helpar.",
     "I can help."
    ],
    [
     "B",
     "Danko.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "How does B react to the first question?",
     "a": [
      "by telling A to stop bothering them",
      "angrily"
     ]
    },
    {
     "q": "Why is B irritable?",
     "a": [
      "tired of translating"
     ]
    }
   ]
  },
  "text": {
   "title": "Three ways of speaking",
   "kind": "Article",
   "paras": [
    [
     "Cesez molestar me! Me tedesas da tradukar!",
     "Stop bothering me! I'm tired of translating!"
    ],
    [
     "Ka tu darfas trinkar biro? Me ne darfas.",
     "Are you allowed to drink beer? I am not allowed."
    ],
    [
     "Ne expozez vua pelo al sunradiaco tre longe. Omnu es responsanta pro sua agi.",
     "Don't expose your skin to the sun for too long. Everyone is responsible for his own actions."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph sounds like a printed warning?",
     "a": [
      "the last one",
      "the third"
     ]
    },
    {
     "q": "Which word for you is in the second paragraph?",
     "a": [
      "tu"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a casual exchange between friends and then two notice-style sentences. Expected length: 80 to 150 words in the full task, but use only forms you have seen.",
   "sub": "A good answer uses tu and blunt commands in the casual part and omnu or vua in the notice part.",
   "use": [
    "darfas",
    "molestar",
    "omnu"
   ],
   "model": [
    "Ka tu darfas trinkar biro? Cesez molestar me! Me tedesas da tradukar! Ne expozez vua pelo al sunradiaco tre longe. Omnu es responsanta pro sua agi.",
    "The model shows the casual register first and the notice register last."
   ]
  },
  "situations": [
   {
    "prompt": "You are annoyed by someone bothering you at work and speak in a bare, angry command.",
    "criteria": [
     "Bare command with -ez",
     "Tells the listener to stop bothering you"
    ],
    "model": [
     "Cesez molestar me!",
     "Stop bothering me!"
    ],
    "evidence": [
     "Cesez molestar me!",
     "Stop bothering me!"
    ]
   },
   {
    "prompt": "You write a printed sun-safety warning that tells readers not to expose their skin to the sun for too long.",
    "criteria": [
     "Negative -ez command with Ne",
     "Uses the possessive vua and no tu"
    ],
    "model": [
     "Ne expozez vua pelo al sunradiaco tre longe.",
     "Don't expose your skin to the sun for too long."
    ],
    "evidence": [
     "Ne expozez vua pelo al sunradiaco tre longe.",
     "Don't expose your skin to the sun for too long."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Quante plu ... tante plu: the more, the more",
  "goal": "Pair quante plu or min with tante plu or min and stress a contrast with mem kande.",
  "can": [
   "Say the more ... the more with Quante plu ..., tante plu ...",
   "Say the less ... the less with quante min ..., tante min ...",
   "Say even when with mem kande"
  ],
  "words": [
   [
    "quante plu",
    "the more",
    "phrase"
   ],
   [
    "tante plu",
    "the more (second half)",
    "phrase"
   ],
   [
    "quante min",
    "the less",
    "phrase"
   ],
   [
    "tante min",
    "the less (second half)",
    "phrase"
   ],
   [
    "aquiras",
    "gets, acquires",
    "v"
   ],
   [
    "mem kande",
    "even when",
    "phrase"
   ],
   [
    "kredas",
    "believes",
    "v"
   ],
   [
    "lumas",
    "shines",
    "v"
   ],
   [
    "tacas",
    "is silent",
    "v"
   ],
   [
    "amoras",
    "loves",
    "v"
   ],
   [
    "tormentesas",
    "is tortured",
    "v"
   ],
   [
    "eventar",
    "to happen",
    "v"
   ]
  ],
  "grammar": {
   "title": "Proportional pairs and even when",
   "summary": "Quante plu me aquiras, tante plu me deziras means The more I get, the more I want.",
   "body": [
    "A proportion is built from two halves. The first starts with **quante plu** (the more) or **quante min** (the less), the second with **tante plu** or **tante min**: **Quante plu me aquiras, tante plu me deziras.** (The more I get, the more I want.).",
    "The halves can be mixed. **Quante plu me deziras, tante min me aquiras.** means The more I want, the less I get, and **Quante min me deziras, tante plu me aquiras.** means The less I want, the more I get.",
    "To stress that something holds despite the opposite, use **mem kande** (even when): **Me kredas a la suno, mem kande ol ne lumas.** (I believe in the sun even when it is not shining.).",
    "The same frame works with a person: **Me kredas a Deo, mem kande Lu tacas.** (I believe in God even when He is silent.). The clause after mem kande has its own subject and verb."
   ],
   "ex": [
    [
     "Quante plu me aquiras, tante plu me deziras.",
     "The more I get, the more I want."
    ],
    [
     "Quante plu me deziras, tante min me aquiras.",
     "The more I want, the less I get."
    ],
    [
     "Quante min me aquiras, tante min me deziras.",
     "The less I get, the less I want."
    ],
    [
     "Quante min me deziras, tante plu me aquiras.",
     "The less I want, the more I get."
    ],
    [
     "Me kredas a la suno, mem kande ol ne lumas.",
     "I believe in the sun even when it is not shining."
    ],
    [
     "Me kredas a Deo, mem kande Lu tacas.",
     "I believe in God even when He is silent."
    ]
   ],
   "drills": [
    [
     "Say in Ido: The more I get, the more I want.",
     [
      "Quante plu me aquiras, tante plu me deziras."
     ]
    ],
    [
     "Say in Ido: The more I want, the less I get.",
     [
      "Quante plu me deziras, tante min me aquiras."
     ]
    ],
    [
     "Say in Ido: The less I get, the less I want.",
     [
      "Quante min me aquiras, tante min me deziras."
     ]
    ],
    [
     "Say in Ido: The less I want, the more I get.",
     [
      "Quante min me deziras, tante plu me aquiras."
     ]
    ],
    [
     "Say in Ido: I believe in the sun even when it is not shining.",
     [
      "Me kredas a la suno, mem kande ol ne lumas."
     ]
    ],
    [
     "Say in Ido: I believe in God even when He is silent.",
     [
      "Me kredas a Deo, mem kande Lu tacas."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Wanting and getting",
   "lines": [
    [
     "A",
     "Quante plu me aquiras, tante plu me deziras.",
     "The more I get, the more I want."
    ],
    [
     "B",
     "Pro quo?",
     "Why?"
    ],
    [
     "A",
     "Me ne savas, ma me sentas ol eventar e tormentesas.",
     "I don't know, but I feel it happening and am tortured."
    ],
    [
     "B",
     "Quante min me deziras, tante plu me aquiras.",
     "The less I want, the more I get."
    ],
    [
     "A",
     "Ka vu kredas to?",
     "Do you believe that?"
    ],
    [
     "B",
     "Me kredas a la suno, mem kande ol ne lumas.",
     "I believe in the sun even when it is not shining."
    ]
   ],
   "qs": [
    {
     "q": "What does A say about wanting?",
     "a": [
      "the more A gets, the more A wants"
     ]
    },
    {
     "q": "What does B say about wanting?",
     "a": [
      "the less B wants, the more B gets"
     ]
    },
    {
     "q": "What does B finally say B believes in?",
     "a": [
      "the sun"
     ]
    }
   ]
  },
  "text": {
   "title": "Wanting and believing",
   "kind": "Opinion",
   "paras": [
    [
     "Me odias ed amoras. Pro quo me tale agas, forsan tu questionas. Me ne savas, ma me sentas ol eventar e tormentesas.",
     "I hate and I love. Why would I do this, maybe you're asking? I don't know, but I feel it happening and am tortured."
    ],
    [
     "Quante plu me aquiras, tante plu me deziras. Quante plu me deziras, tante min me aquiras.",
     "The more I get, the more I want. The more I want, the less I get."
    ],
    [
     "Me kredas a la suno, mem kande ol ne lumas. Me kredas a l'amoro, mem kande me ne sentas ol.",
     "I believe in the sun even when it is not shining. I believe in love even when I do not feel it."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer say about wanting in paragraph two?",
     "a": [
      "the more is wanted, the less is gotten",
      "wanting more leads to getting less"
     ]
    },
    {
     "q": "What does the writer believe in despite not feeling it?",
     "a": [
      "love"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short reflective paragraph about wanting and believing, using a quante ... tante pair and mem kande. Expected length: 80 to 150 words in the full task, but use only forms you have seen.",
   "sub": "A good answer has at least one proportional pair and at least one mem kande clause with its own subject and verb.",
   "use": [
    "aquiras",
    "kredas",
    "mem kande"
   ],
   "model": [
    "Quante plu me aquiras, tante plu me deziras. Quante min me deziras, tante plu me aquiras. Me kredas a la suno, mem kande ol ne lumas. Me kredas a l'amoro, mem kande me ne sentas ol. Me kredas a Deo, mem kande Lu tacas.",
    "The model combines two proportional pairs with three mem kande statements."
   ]
  }
 }
]);
