import { advBlock } from './_adv.js';

// Hungarian B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_HU_2 = advBlock('hu', 33, [
 {
  "level": "A1",
  "title": "Szeretem, kell, szükségem van: liking and needing",
  "goal": "Say what you like with szeretem, and what you need with kell and szükségem van.",
  "can": [
   "I can say what I like: Szeretem a levest; Szeretem Tomot.",
   "I can say what I need with kell: Kell nekem az a munka.",
   "I can say Szükségem van erre."
  ],
  "words": [
   [
    "szeretem",
    "I like, I love (it)",
    "verb"
   ],
   [
    "szereted",
    "you like, you love (it)",
    "verb"
   ],
   [
    "szükségem van",
    "I need",
    "phrase"
   ],
   [
    "kell",
    "needed, necessary",
    "verb"
   ],
   [
    "levest",
    "soup (object)",
    "n"
   ],
   [
    "kenyeret",
    "bread (object)",
    "n"
   ],
   [
    "zenét",
    "music (object)",
    "n"
   ],
   [
    "munkát",
    "job, work (object)",
    "n"
   ],
   [
    "pizzát",
    "pizza (object)",
    "n"
   ],
   [
    "halat",
    "fish (object)",
    "n"
   ],
   [
    "segítségre",
    "for help",
    "n"
   ],
   [
    "erre",
    "for this",
    "pron"
   ],
   [
    "senki",
    "nobody",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Liking and needing: szeretem, kell, szükségem van",
   "summary": "Szeretem a levest means “I love soup”, and Kell nekem az a munka means “I need that job”.",
   "body": [
    "To say you like or love something, use **szeretem** with the object: **Szeretem a levest.** (“I love soup.”), **Szeretem a zenét.** (“I like music.”), **Szeretem Tomot.** (“I love Tom.”). The object takes the accusative -t you already know: levest, zenét, Tomot. To ask, use **szereted**: **Szereted a pizzát?** (“Do you like pizza?”). To say no, put **nem** first: **Nem szeretem a kenyeret.** (“I don’t like bread.”).",
    "To say what you need, **kell** goes with the person in the dative: **Kell nekem az a munka.** (“I want that job.”), **Kell neki a pénz.** (“He wants the money.”), **Nem kell nekem senki.** (“I don’t need anyone.”). The word for the person comes after kell: nekem, neki, neked.",
    "The other way is **szükségem van** plus a case ending on the thing needed: **Szükségem van erre.** (“I need this.”), **Szükségem van rájuk.** (“I need them.”), **Szükséged van segítségre?** (“Do you need help?”). The ending -m on szükségem shows who needs it: szükségem (I), szükséged (you)."
   ],
   "ex": [
    [
     "Szeretem a levest.",
     "I love soup."
    ],
    [
     "Szereted a pizzát?",
     "Do you like pizza?"
    ],
    [
     "Nem szeretem a kenyeret.",
     "I don't like bread."
    ],
    [
     "Kell nekem az a munka.",
     "I want that job."
    ],
    [
     "Nem kell nekem senki.",
     "I don't need anyone."
    ],
    [
     "Szükségem van erre.",
     "I need this."
    ]
   ],
   "drills": [
    [
     "Say in Hungarian: I love soup.",
     [
      "Szeretem a levest."
     ]
    ],
    [
     "Say in Hungarian: Do you like pizza?",
     [
      "Szereted a pizzát?"
     ]
    ],
    [
     "Say in Hungarian: I don’t like bread.",
     [
      "Nem szeretem a kenyeret."
     ]
    ],
    [
     "Say in Hungarian: I need that job.",
     [
      "Nekem kell az a munka.",
      "Kell nekem az a munka."
     ]
    ],
    [
     "Say in Hungarian: I don’t need anyone.",
     [
      "Nem kell nekem senki."
     ]
    ],
    [
     "Say in Hungarian: I need this.",
     [
      "Szükségem van erre."
     ]
    ]
   ],
   "mistake": null
  },
  "dialogue": {
   "title": "Mit szeretsz?",
   "lines": [
    [
     "A",
     "Szereted a pizzát?",
     "Do you like pizza?"
    ],
    [
     "B",
     "Szeretem a levest.",
     "I love soup."
    ],
    [
     "A",
     "Szereted ezt a munkát?",
     "Do you like this job?"
    ],
    [
     "B",
     "Kell nekem az a munka.",
     "I want that job."
    ],
    [
     "A",
     "Szükséged van segítségre?",
     "Do you need help?"
    ],
    [
     "B",
     "Szükségem van erre.",
     "I need this."
    ],
    [
     "A",
     "Kell még valami neked?",
     "Did you need anything else?"
    ],
    [
     "B",
     "Nem kell nekem senki.",
     "I don't need anyone."
    ]
   ],
   "qs": [
    {
     "q": "What does B like?",
     "a": [
      "soup"
     ]
    },
    {
     "q": "What does B need?",
     "a": [
      "that job",
      "the job"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in Hungarian saying what you like, what you do not like and what you need. Use szeretem with an object, nem szeretem once, and kell nekem or szükségem van once.",
   "sub": "Each sentence uses szeretem, nem szeretem, kell nekem or szükségem van with a clear object.",
   "use": [
    "szeretem",
    "kell",
    "szükségem van"
   ],
   "model": [
    "Szeretem a levest. Szeretem a zenét. Nem szeretem a kenyeret. Kell nekem az a munka. Szükségem van erre.",
    "Likes use szeretem with the object, the dislike uses nem, and needs use kell nekem and szükségem van."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Polite register: kérem, legyen szíves, szeretnék",
  "goal": "Ask politely for things and help with kérem, legyen szíves, tessék and szeretnék, and tell friendly from polite requests.",
  "can": [
   "I can ask for a drink politely: Szeretnék egy csésze teát.",
   "I can ask a stranger for help: Segítsen, kérem!",
   "I can ask a friend for help: Segíts, kérlek!"
  ],
  "words": [
   [
    "szeretnék",
    "I would like",
    "verb"
   ],
   [
    "kérlek",
    "please (to one friend)",
    "phrase"
   ],
   [
    "legyen szíves",
    "please (polite)",
    "phrase"
   ],
   [
    "tessék",
    "please, here you are",
    "phrase"
   ],
   [
    "segítsen",
    "help (polite)",
    "verb"
   ],
   [
    "segíts",
    "help (to a friend)",
    "verb"
   ],
   [
    "elnézést kérek",
    "I apologise",
    "phrase"
   ],
   [
    "csésze",
    "cup",
    "n"
   ],
   [
    "teát",
    "tea (object)",
    "n"
   ],
   [
    "lassan",
    "slowly",
    "adv"
   ],
   [
    "kávét",
    "coffee (object)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Register: friendly and polite requests",
   "summary": "Segíts, kérlek! asks a friend for help, while Segítsen, kérem! is the polite request.",
   "body": [
    "Hungarian marks politeness in the request itself. To a friend the verb is short and ends in kérlek: **Segíts, kérlek!** (“Please help me.”), **Gyere, kérlek!** (“Come, please!”), **Gyere, légy szíves!** (“Please come.”). The same request in polite form has a longer ending and kérem: **Segítsen, kérem!** (“Help me, please.”).",
    "The polite phrases **Legyen szíves jönni!** (“Please come.”), **Legyen szíves lassan beszélni.** (“Please speak slowly.”) and **Tessék jönni!** (“Please come!”) go with the same polite verb forms. **Tessék, egy kis víz!** (“Here is some water.”) is also what one says when handing something over, and **Elnézést kérek!** (“I’m sorry.”) apologises.",
    "To order or ask for something, **szeretnék** (“I would like”) softens the request: **Szeretnék egy csésze teát.** (“I’d like a cup of tea.”), **Szeretnék egy kávét.** (“Please give me a coffee.”), **Három kávét szeretnék!** (“Three coffees, please.”). Thank with **Köszönöm szépen!** (“Thank you very much!”)."
   ],
   "ex": [
    [
     "Segíts, kérlek!",
     "Please help me."
    ],
    [
     "Segítsen, kérem!",
     "Help me, please."
    ],
    [
     "Gyere, légy szíves!",
     "Please come."
    ],
    [
     "Legyen szíves lassan beszélni.",
     "Please speak slowly."
    ],
    [
     "Szeretnék egy csésze teát.",
     "I'd like a cup of tea."
    ],
    [
     "Három kávét szeretnék!",
     "Three coffees, please."
    ]
   ],
   "drills": [
    [
     "Say in Hungarian, to a friend: Please help me.",
     [
      "Segíts, kérlek!"
     ]
    ],
    [
     "Say in Hungarian, politely to a stranger: Help me, please.",
     [
      "Segítsen, kérem!"
     ]
    ],
    [
     "Say in Hungarian, politely: Please speak slowly.",
     [
      "Legyen szíves lassan beszélni."
     ]
    ],
    [
     "Say in Hungarian: I’d like a cup of tea.",
     [
      "Szeretnék egy csésze teát."
     ]
    ],
    [
     "Say in Hungarian: Three coffees, please.",
     [
      "Három kávét szeretnék!"
     ]
    ],
    [
     "Say in Hungarian: Thank you very much!",
     [
      "Köszönöm szépen!"
     ]
    ]
   ],
   "mistake": null
  },
  "dialogue": {
   "title": "Kérem szépen",
   "lines": [
    [
     "A",
     "Elnézést kérek!",
     "I'm sorry."
    ],
    [
     "B",
     "Tessék, kérem?",
     "I'm sorry?"
    ],
    [
     "A",
     "Szeretnék egy csésze teát.",
     "I'd like a cup of tea."
    ],
    [
     "B",
     "Tessék, egy kis víz!",
     "Here is some water."
    ],
    [
     "A",
     "Legyen szíves lassan beszélni.",
     "Please speak slowly."
    ],
    [
     "B",
     "Tessék jönni!",
     "Please come!"
    ],
    [
     "A",
     "Köszönöm szépen!",
     "Thank you very much!"
    ],
    [
     "B",
     "Köszönöm, ez minden.",
     "Thanks, that's all."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask for?",
     "a": [
      "a cup of tea",
      "tea"
     ]
    },
    {
     "q": "How does A ask B to speak?",
     "a": [
      "slowly",
      "please speak slowly"
     ]
    }
   ]
  },
  "text": {
   "title": "Segítsen, kérem",
   "kind": "Story",
   "paras": [
    [
     "Elnézést kérek! Segítsen, kérem!",
     "I'm sorry. Help me, please."
    ],
    [
     "Szeretnék egy csésze teát. Legyen szíves lassan beszélni.",
     "I'd like a cup of tea. Please speak slowly."
    ],
    [
     "Tessék jönni! Köszönöm szépen!",
     "Please come! Thank you very much!"
    ]
   ],
   "qs": [
    {
     "q": "What does the speaker ask for help with first?",
     "a": [
      "help",
      "please help"
     ]
    },
    {
     "q": "How is the speaker asked to speak?",
     "a": [
      "slowly"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five polite sentences in Hungarian for a visit: apologise, ask a stranger for help, ask for a drink and ask the person to speak slowly. Use segítsen or legyen szíves, and use szeretnék for the drink.",
   "sub": "Uses polite forms (segítsen, legyen szíves, kérem) with a stranger and szeretnék for the drink.",
   "use": [
    "szeretnék",
    "legyen szíves"
   ],
   "model": [
    "Elnézést kérek! Segítsen, kérem! Szeretnék egy csésze teát. Legyen szíves lassan beszélni. Köszönöm szépen!",
    "Each request uses a polite form (segítsen, legyen szíves) and szeretnék softens the order for tea."
   ]
  },
  "situations": [
   {
    "prompt": "You are in a café and want to order a cup of tea from the waiter. Ask politely.",
    "criteria": [
     "Uses szeretnék rather than a bare demand",
     "Names the tea (teát) in the accusative",
     "Includes csésze or egy"
    ],
    "model": [
     "Szeretnék egy csésze teát.",
     "I'd like a cup of tea."
    ],
    "evidence": [
     "Szeretnék egy kávét.",
     "Please give me a coffee."
    ]
   },
   {
    "prompt": "A close friend is next to you and you need help. Ask in the friendly form.",
    "criteria": [
     "Uses the friendly imperative segíts",
     "Adds kérlek, not kérem",
     "Writes a short complete request"
    ],
    "model": [
     "Segíts, kérlek!",
     "Please help me."
    ],
    "evidence": [
     "Segíts, kérlek!",
     "Please help me."
    ]
   },
   {
    "prompt": "A stranger in the street speaks fast and you cannot follow. Ask politely for slower speech.",
    "criteria": [
     "Uses the polite legyen szíves",
     "Includes lassan beszélni",
     "Does not use the friendly gyere or kérlek form"
    ],
    "model": [
     "Legyen szíves lassan beszélni.",
     "Please speak slowly."
    ],
    "evidence": [
     "Legyen szíves jönni!",
     "Please come."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Formal register: ön with the third-person verb",
  "goal": "Address one person formally with ön and the third-person verb, and tell it from the familiar te forms.",
  "can": [
   "I can ask a formal question: Hol lakik ön? Tud ön angolul?",
   "I can ask the familiar question: Hol laksz most? Hány éves vagy?",
   "I can tell which of the two forms fits a stranger and which a friend."
  ],
  "words": [
   [
    "ön",
    "you (formal)",
    "pron"
   ],
   [
    "laksz",
    "you live",
    "verb"
   ],
   [
    "ért",
    "understands",
    "verb"
   ],
   [
    "tud",
    "can, knows",
    "verb"
   ],
   [
    "angolul",
    "in English",
    "adv"
   ],
   [
    "franciául",
    "in French",
    "adv"
   ],
   [
    "férje",
    "her husband",
    "n"
   ],
   [
    "autót",
    "car (object)",
    "n"
   ],
   [
    "sír",
    "cries",
    "verb"
   ],
   [
    "úszni",
    "to swim",
    "verb"
   ]
  ],
  "grammar": {
   "title": "Register: formal ön and familiar te",
   "summary": "Hol lakik ön? asks a stranger “Where do you live?”, while Hol laksz most? asks a friend.",
   "body": [
    "To address one person formally, use **ön** with the third-person verb: **Hol lakik ön?** (“Where do you live?”), **Tud ön angolul?** (“Do you speak English?”), **Beszél ön franciául?** (“Do you speak French?”), **Ért ön engem?** (“Do you understand me?”). The verb is the ordinary he or she form, as in **Hol lakik most?**, and the word ön marks the formal “you”.",
    "The familiar form uses the second-person verb: **Hol laksz most?** (“Where do you live now?”), **Hány éves vagy?** (“How old are you?”), **Tudsz úszni?** (“Can you swim?”), **Ismersz engem?** (“Do you know me?”). The endings -sz and -l show that the person is addressed as te.",
    "Ön can stand anywhere in the sentence or even open a question without a verb: **Ön Mary férje?** (“Are you Mary’s husband?”), **Ön vett egy új autót?** (“Did you buy a new car?”), **Mikor lett ön tanár?** (“When did you become a teacher?”), **Miért sír Ön?** (“Why are you crying?”). Capital Ön also appears in print."
   ],
   "ex": [
    [
     "Hol lakik ön?",
     "Where do you live?"
    ],
    [
     "Hol laksz most?",
     "Where do you live now?"
    ],
    [
     "Tud ön angolul?",
     "Do you speak English?"
    ],
    [
     "Tudsz úszni?",
     "Can you swim?"
    ],
    [
     "Ön Mary férje?",
     "Are you Mary's husband?"
    ],
    [
     "Hány éves vagy?",
     "How old are you?"
    ]
   ],
   "drills": [
    [
     "Say in Hungarian, formally: Where do you live?",
     [
      "Hol lakik ön?"
     ]
    ],
    [
     "Say in Hungarian, to a friend: Where do you live now?",
     [
      "Hol laksz most?"
     ]
    ],
    [
     "Say in Hungarian, formally: Do you speak English?",
     [
      "Tud ön angolul?"
     ]
    ],
    [
     "Say in Hungarian, to a friend: Can you swim?",
     [
      "Tudsz úszni?"
     ]
    ],
    [
     "Say in Hungarian, formally: Do you speak French?",
     [
      "Beszél ön franciául?"
     ]
    ],
    [
     "Say in Hungarian, to a friend: How old are you?",
     [
      "Hány éves vagy?"
     ]
    ]
   ],
   "mistake": null
  },
  "dialogue": {
   "title": "Ön vagy te?",
   "lines": [
    [
     "A",
     "Ön Mary férje?",
     "Are you Mary's husband?"
    ],
    [
     "B",
     "Hol lakik ön?",
     "Where do you live?"
    ],
    [
     "A",
     "Beszél ön franciául?",
     "Do you speak French?"
    ],
    [
     "B",
     "Tud ön angolul?",
     "Do you speak English?"
    ],
    [
     "A",
     "Ért ön engem?",
     "Do you understand me?"
    ],
    [
     "B",
     "Mikor lett ön tanár?",
     "When did you become a teacher?"
    ],
    [
     "A",
     "Hány éves vagy?",
     "How old are you?"
    ],
    [
     "B",
     "Hol laksz most?",
     "Where do you live now?"
    ]
   ],
   "qs": [
    {
     "q": "Which language does A speak or is asked about?",
     "a": [
      "french"
     ]
    },
    {
     "q": "What does B ask about A’s age?",
     "a": [
      "how old are you",
      "nothing"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You meet an older stranger at an event and want to ask where he or she lives. Ask formally.",
    "criteria": [
     "Uses ön with the third-person verb lakik",
     "Asks about where (hol)",
     "Writes a complete short question"
    ],
    "model": [
     "Hol lakik ön?",
     "Where do you live?"
    ],
    "evidence": [
     "Hol lakik ön?",
     "Where do you live?"
    ]
   },
   {
    "prompt": "You are with a friend your own age and want to ask where he or she lives now. Ask in the familiar form.",
    "criteria": [
     "Uses the second-person verb laksz, not lakik",
     "Does not use ön",
     "Writes a complete short question"
    ],
    "model": [
     "Hol laksz most?",
     "Where do you live now?"
    ],
    "evidence": [
     "Hol laksz most?",
     "Where do you live now?"
    ]
   },
   {
    "prompt": "A formal visitor arrives and you want to ask if he or she speaks English. Ask formally.",
    "criteria": [
     "Uses ön with the third-person verb tud",
     "Includes angolul",
     "Writes a complete short question"
    ],
    "model": [
     "Tud ön angolul?",
     "Do you speak English?"
    ],
    "evidence": [
     "Tud ön angolul?",
     "Do you speak English?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal and informal address: önnek, magának and neked",
  "goal": "Choose between the formal forms önnek, magának, magát and the familiar neked, engem for help and for knowing someone.",
  "can": [
   "I can say formally Nem tudok segíteni magának and Ismerem magát?",
   "I can say familiarly Sajnálom, nem tudok neked segíteni.",
   "I can offer help formally: Ő itt segíteni fog önnek."
  ],
  "words": [
   [
    "önnek",
    "to you (formal)",
    "pron"
   ],
   [
    "magának",
    "to you (formal)",
    "pron"
   ],
   [
    "magát",
    "you (formal object)",
    "pron"
   ],
   [
    "maga",
    "you (formal)",
    "pron"
   ],
   [
    "neked",
    "to you (familiar)",
    "pron"
   ],
   [
    "segíteni",
    "to help",
    "verb"
   ],
   [
    "sajnálom",
    "I am sorry",
    "verb"
   ],
   [
    "ismerem",
    "I know (him, her, you)",
    "verb"
   ],
   [
    "ismersz",
    "you know",
    "verb"
   ],
   [
    "gondolom",
    "I expect",
    "verb"
   ],
   [
    "első",
    "first",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Register: the pronoun forms of formal address",
   "summary": "Nem tudok segíteni magának is the formal way to say “I can’t help you”, and neked is the familiar one.",
   "body": [
    "The formal “you” has its own case forms. “To you” is **önnek** or **magának**: **Ő itt segíteni fog önnek.** (“This person will help you.”), **Nem tudok segíteni magának.** (“I can’t help you.”). The familiar “to you” is **neked**: **Sajnálom, nem tudok neked segíteni.** (“I’m afraid I can’t help you.”), **Segíteni fogok neked.** (“I’m going to help you.”).",
    "The formal object form is **magát**: **Ismerem magát?** (“Do I know you?”). The familiar question uses the verb **ismersz** and **engem**: **Ismersz engem?** (“Do you know me?”). With ön the sentence stays the same: **Gondolom, ez önnek az első.** (“I expect this is your first time for this.”). In the nominative, **maga** appears: **Maga orvos, igaz?** (“You’re a doctor, right?”).",
    "Choosing is a matter of register: formal ön or maga for a stranger, te forms for a familiar person. The corpus shows maga used for “you” too, as in **Ki maga egyáltalán?** (“Who are you, anyway?”) and **Maga orvos, igaz?** above. Use the matching forms throughout one conversation."
   ],
   "ex": [
    [
     "Ő itt segíteni fog önnek.",
     "This person will help you."
    ],
    [
     "Segíteni fogok neked.",
     "I'm going to help you."
    ],
    [
     "Nem tudok segíteni magának.",
     "I can't help you."
    ],
    [
     "Sajnálom, nem tudok neked segíteni.",
     "I'm afraid I cannot help you."
    ],
    [
     "Ismerem magát?",
     "Do I know you?"
    ],
    [
     "Ismersz engem?",
     "Do you know me?"
    ]
   ],
   "drills": [
    [
     "Say in Hungarian, formally: I can’t help you.",
     [
      "Nem tudok segíteni magának."
     ]
    ],
    [
     "Say in Hungarian, familiarly: I’m afraid I can’t help you.",
     [
      "Sajnálom, nem tudok neked segíteni."
     ]
    ],
    [
     "Say in Hungarian, formally: Do I know you?",
     [
      "Ismerem magát?"
     ]
    ],
    [
     "Say in Hungarian, familiarly: Do you know me?",
     [
      "Ismersz engem?"
     ]
    ],
    [
     "Say in Hungarian, formally: This person will help you.",
     [
      "Ő itt segíteni fog önnek."
     ]
    ],
    [
     "Say in Hungarian, familiarly: I’m going to help you.",
     [
      "Segíteni fogok neked."
     ]
    ]
   ],
   "mistake": null
  },
  "dialogue": {
   "title": "Segíteni fogok",
   "lines": [
    [
     "A",
     "Maga orvos, igaz?",
     "You're a doctor, right?"
    ],
    [
     "B",
     "Ki maga egyáltalán?",
     "Who are you, anyway?"
    ],
    [
     "A",
     "Ismerem magát?",
     "Do I know you?"
    ],
    [
     "B",
     "Gondolom, ez önnek az első.",
     "I expect this is your first time for this."
    ],
    [
     "A",
     "Nem tudok segíteni magának.",
     "I can't help you."
    ],
    [
     "B",
     "Ő itt segíteni fog önnek.",
     "This person will help you."
    ],
    [
     "A",
     "Sajnálom, nem tudok neked segíteni.",
     "I'm afraid I cannot help you."
    ],
    [
     "B",
     "Segíteni fogok neked.",
     "I'm going to help you."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask B about his work?",
     "a": [
      "if he is a doctor",
      "a doctor"
     ]
    },
    {
     "q": "Who will help the formal addressee?",
     "a": [
      "this person"
     ]
    }
   ]
  },
  "text": {
   "title": "Magának és neked",
   "kind": "Story",
   "paras": [
    [
     "Maga orvos, igaz? Ki maga egyáltalán?",
     "You're a doctor, right? Who are you, anyway?"
    ],
    [
     "Nem tudok segíteni magának. Ő itt segíteni fog önnek.",
     "I can't help you. This person will help you."
    ],
    [
     "Sajnálom, nem tudok neked segíteni. Segíteni fogok neked.",
     "I'm afraid I cannot help you. I'm going to help you."
    ]
   ],
   "qs": [
    {
     "q": "Who will help the formal addressee?",
     "a": [
      "this person"
     ]
    },
    {
     "q": "Which pronoun does the last paragraph use?",
     "a": [
      "neked"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "A stranger asks you for help but you cannot give it. Say formally that you cannot help.",
    "criteria": [
     "Uses the formal magának",
     "Says nem tudok segíteni",
     "Writes a complete sentence"
    ],
    "model": [
     "Nem tudok segíteni magának.",
     "I can't help you."
    ],
    "evidence": [
     "Nem tudok segíteni magának.",
     "I can't help you."
    ]
   },
   {
    "prompt": "A friend asks you for help and you cannot give it. Say familiarly that you are sorry you cannot help.",
    "criteria": [
     "Uses neked, not magának",
     "Says sajnálom",
     "Writes a complete sentence"
    ],
    "model": [
     "Sajnálom, nem tudok neked segíteni.",
     "I'm afraid I cannot help you."
    ],
    "evidence": [
     "Sajnálom, nem tudok neked segíteni.",
     "I'm afraid I cannot help you."
    ]
   },
   {
    "prompt": "You think you have met a stranger before and want to ask formally if you know him or her.",
    "criteria": [
     "Uses the formal object magát",
     "Uses ismerem",
     "Phrases it as a question"
    ],
    "model": [
     "Ismerem magát?",
     "Do I know you?"
    ],
    "evidence": [
     "Ismerem magát?",
     "Do I know you?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Emphasis: focus and fronted adverbs",
  "goal": "Put the emphasised word before the verb, and use ritkán, végre and soha ne for emphasis.",
  "can": [
   "I can focus a person: Tom halt meg; Őt láttam.",
   "I can front an adverb: Ritkán látom őt; Végre itthon vagyunk!",
   "I can warn with soha ne: Soha ne nézz vissza!"
  ],
  "words": [
   [
    "ritkán",
    "seldom",
    "adv"
   ],
   [
    "soha",
    "never",
    "adv"
   ],
   [
    "itthon",
    "at home",
    "adv"
   ],
   [
    "vissza",
    "back",
    "adv"
   ],
   [
    "látom",
    "I see (him, her, it)",
    "verb"
   ],
   [
    "halt meg",
    "died",
    "verb"
   ],
   [
    "őt",
    "him, her (object)",
    "pron"
   ],
   [
    "kételkedj",
    "doubt",
    "verb"
   ],
   [
    "magadban",
    "in yourself",
    "pron"
   ],
   [
    "készen áll",
    "is ready",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Emphasis with focus and fronted adverbs",
   "summary": "Tom halt meg means “It was Tom who died”, with Tom placed before the verb.",
   "body": [
    "Hungarian puts the emphasised word immediately before the verb. **Tom halt meg.** is glossed “It was Tom who died”, and **Őt láttam.** is “It was him who I saw”. Compare the neutral order and notice that the prefix of meg-halt follows the verb in the focused sentence.",
    "An adverb at the front of the sentence is also emphasised. **Ritkán látom őt.** is glossed “Seldom do I see him”. **Végre** marks the long-awaited moment: **Végre vége.** (“It’s finally over.”), **Végre itthon vagyunk!** (“We’re finally home!”), **A vonat végre megérkezett.** (“The train finally arrived.”).",
    "For a strong warning use **soha ne** with a verb: **Soha ne nézz vissza!** (“Never look back.”), **Soha ne kételkedj magadban!** (“Never doubt yourself.”). Word order can also stress where: **Ide ne jöjj vissza!** (“Never come back here.”)."
   ],
   "ex": [
    [
     "Tom halt meg.",
     "It was Tom who died."
    ],
    [
     "Őt láttam.",
     "It was him who I saw."
    ],
    [
     "Ritkán látom őt.",
     "Seldom do I see him."
    ],
    [
     "Végre itthon vagyunk!",
     "We're finally home!"
    ],
    [
     "Soha ne nézz vissza!",
     "Never look back."
    ],
    [
     "Soha ne kételkedj magadban!",
     "Never doubt yourself."
    ]
   ],
   "drills": [
    [
     "Say in Hungarian: It was Tom who died.",
     [
      "Tom halt meg."
     ]
    ],
    [
     "Say in Hungarian: It was him who I saw.",
     [
      "Őt láttam."
     ]
    ],
    [
     "Say in Hungarian: Seldom do I see him.",
     [
      "Ritkán látom őt."
     ]
    ],
    [
     "Say in Hungarian: We’re finally home!",
     [
      "Végre itthon vagyunk!"
     ]
    ],
    [
     "Say in Hungarian: Never look back.",
     [
      "Soha ne nézz vissza!"
     ]
    ],
    [
     "Say in Hungarian: The train finally arrived.",
     [
      "A vonat végre megérkezett."
     ]
    ]
   ],
   "mistake": null
  },
  "dialogue": {
   "title": "Végre!",
   "lines": [
    [
     "A",
     "Végre itt vagyunk.",
     "We're finally here."
    ],
    [
     "B",
     "Végre itthon vagyunk!",
     "We're finally home!"
    ],
    [
     "A",
     "A vonat végre megérkezett.",
     "The train finally arrived."
    ],
    [
     "B",
     "Végre itt van Tom.",
     "Tom finally arrived."
    ],
    [
     "A",
     "Tom végre készen áll rá.",
     "Tom is finally ready to do that."
    ],
    [
     "B",
     "Soha ne nézz vissza!",
     "Never look back."
    ]
   ],
   "qs": [
    {
     "q": "What finally arrived?",
     "a": [
      "the train"
     ]
    },
    {
     "q": "What is the final advice?",
     "a": [
      "never look back"
     ]
    }
   ]
  },
  "text": {
   "title": "Végre vége",
   "kind": "Story",
   "paras": [
    [
     "Végre vége. Végre itthon vagyunk!",
     "It's finally over. We're finally home!"
    ],
    [
     "A vonat végre megérkezett. Ritkán látom őt.",
     "The train finally arrived. Seldom do I see him."
    ],
    [
     "Soha ne nézz vissza! Soha ne kételkedj magadban!",
     "Never look back. Never doubt yourself."
    ]
   ],
   "qs": [
    {
     "q": "Where are they finally?",
     "a": [
      "home"
     ]
    },
    {
     "q": "What should one never do?",
     "a": [
      "look back",
      "doubt yourself"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100–130 words in Hungarian about a long trip that has ended. Use végre at least once, front ritkán or soha for emphasis, and finish with a soha ne warning.",
   "sub": "Végre for relief, a fronted adverb, and a closing soha ne warning.",
   "use": [
    "ritkán",
    "soha"
   ],
   "model": [
    "Végre itthon vagyunk! Három hétig utaztunk, és az utolsó nap volt a leghosszabb. Reggel hatkor már az állomáson álltunk, de a vonat csak délben érkezett meg. Ritkán voltam olyan fáradt, mint akkor. A gyerekek a bőröndökön aludtak, a férjem pedig hideg kávét ivott, és nem szólt egy szót sem. Amikor végre felszálltunk, kiderült, hogy mások ülnek a helyünkön. Soha nem felejtem el azt az idős hölgyet, aki azonnal felállt, és átadta a helyét a kislányomnak. Ritkán találkozik az ember ilyen kedves idegennel. Éjfél után értünk haza. A lakásban hideg volt, a hűtő pedig üres, mégis boldogok voltunk. Most már nevetünk az egészen, de egy dolgot megtanultam, és neked is azt tanácsolom: hosszú útra soha ne indulj el ennivaló nélkül!",
    "Végre carries the relief, ritkán is fronted for emphasis and the last sentence is the soha ne warning."
   ]
  }
 }
]);
