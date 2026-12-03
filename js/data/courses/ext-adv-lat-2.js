import { advBlock } from './_adv.js';

// Latin B1–C2 depth block: 6 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_LAT_2 = advBlock('lat', 30, [
 {
  "level": "A1",
  "title": "Saying no: non, nemo and noli",
  "goal": "Deny a statement with non, forbid with noli and say no one or nothing with nemo and nihil.",
  "can": [
   "Say Mortuus non sum and Aeger non sum with non beside the verb",
   "Forbid with Noli edere (one person) and Nolite (several)",
   "Say Nemo scit and Nihil mutatum est"
  ],
  "words": [
   [
    "mortuus",
    "dead",
    "adj"
   ],
   [
    "aeger",
    "sick",
    "adj"
   ],
   [
    "ignavus",
    "lazy",
    "adj"
   ],
   [
    "foeda",
    "ugly (feminine)",
    "adj"
   ],
   [
    "solus",
    "alone",
    "adj"
   ],
   [
    "nemo",
    "no one",
    "pron"
   ],
   [
    "nihil",
    "nothing",
    "pron"
   ],
   [
    "nunquam",
    "never",
    "adv"
   ],
   [
    "noli",
    "do not (to one person)",
    "v"
   ],
   [
    "nolite",
    "do not (to several people)",
    "v"
   ],
   [
    "nescio",
    "I do not know",
    "v"
   ],
   [
    "timidus",
    "shy",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Negation: non, nemo and noli",
   "summary": "Put non next to the verb: Mortuus non sum. (I'm not dead.)",
   "body": [
    "To deny a statement, put **non** next to the verb. The corpus shows it right before sum after the adjective: **Mortuus non sum.** and **Aeger non sum.**, and at the front: **Non es solus.** (You're not alone.)",
    "To forbid something, use **noli** plus the infinitive for one person: **Noli edere.** (Do not eat.) and **Noli flere, quaeso.** (Please don't cry). The plural is **nolite**, as in Nolite eum interpellare.",
    "The negative pronouns stand where the subject or object would: **Nemo scit.** (No one knows.), **Nihil mutatum est.** (Nothing has changed.) and **Nunc aut nunquam.** (It's now or never).",
    "A short answer of refusal is **minime**: **Minime, nesciebam.** (No, I didn't know)."
   ],
   "ex": [
    [
     "Mortuus non sum.",
     "I'm not dead."
    ],
    [
     "Aeger non sum.",
     "I'm not sick."
    ],
    [
     "Non es solus.",
     "You're not alone."
    ],
    [
     "Noli edere.",
     "Do not eat."
    ],
    [
     "Nemo scit.",
     "No one knows."
    ],
    [
     "Nihil mutatum est.",
     "Nothing has changed."
    ]
   ],
   "drills": [
    [
     "Say in Latin: I'm not dead.",
     [
      "Mortuus non sum."
     ]
    ],
    [
     "Say in Latin: I'm not sick.",
     [
      "Aeger non sum."
     ]
    ],
    [
     "Say in Latin: You're not alone.",
     [
      "Non es solus."
     ]
    ],
    [
     "Say in Latin to one person: Do not eat.",
     [
      "Noli edere."
     ]
    ],
    [
     "Say in Latin: No one knows.",
     [
      "Nemo scit."
     ]
    ],
    [
     "Say in Latin: Nothing has changed.",
     [
      "Nihil mutatum est."
     ]
    ]
   ],
   "mistake": [
    "Non edere.",
    "Noli edere.",
    "A prohibition to one person is noli plus the infinitive, as in Noli edere."
   ]
  },
  "dialogue": {
   "title": "Is Tom shy?",
   "lines": [
    [
     "A",
     "Estne Thomas timidus?",
     "Is Tom shy?"
    ],
    [
     "B",
     "Minime. Thomas timidus non est.",
     "No. Tom is not shy."
    ],
    [
     "A",
     "Valetne Thomas?",
     "Is Tom well?"
    ],
    [
     "B",
     "Ita est. Thomas aeger non est.",
     "Yes. Tom is not sick."
    ],
    [
     "A",
     "Quis scit?",
     "Who knows?"
    ],
    [
     "B",
     "Nemo scit.",
     "No one knows."
    ]
   ],
   "qs": [
    {
     "q": "Is Tom shy?",
     "a": [
      "No"
     ]
    },
    {
     "q": "Who knows?",
     "a": [
      "No one"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five or six short sentences about what you are not, add that someone is not alone and that no one knows, and end with one negative command to one person.",
   "sub": "Each denial uses non beside the verb; the command uses noli plus an infinitive.",
   "use": [
    "mortuus",
    "aeger"
   ],
   "model": [
    "Mortuus non sum. Aeger non sum. Ignavus non sum. Non es solus. Nemo scit. Noli flere, quaeso.",
    "The model uses non beside the verb in every denial, nemo for no one, and noli with an infinitive for the command."
   ]
  }
 },
 {
  "level": "A1",
  "title": "Yes/no questions and question words",
  "goal": "Ask yes/no questions with -ne, nonne and num and ask who, what, where, why and when.",
  "can": [
   "Ask Estne Thomas timidus? and Potesne canere? with -ne on the first word",
   "Ask Nonne id est meum? and Num habes calamum?",
   "Ask Quis es?, Ubi est pecunia tua? and Cur non potes venire?"
  ],
  "words": [
   [
    "nonne",
    "isn't it? (question)",
    "particle"
   ],
   [
    "quis",
    "who",
    "pron"
   ],
   [
    "quid",
    "what",
    "pron"
   ],
   [
    "ubi",
    "where",
    "adv"
   ],
   [
    "quando",
    "when",
    "adv"
   ],
   [
    "cuius",
    "whose",
    "pron"
   ],
   [
    "quot",
    "how many",
    "adj"
   ],
   [
    "valet",
    "he is well",
    "v"
   ],
   [
    "canere",
    "to sing",
    "v"
   ],
   [
    "calamum",
    "pen",
    "n"
   ]
  ],
  "grammar": {
   "title": "Yes/no questions and question words",
   "summary": "Add -ne to the first word: Potesne canere? (Can you sing?)",
   "body": [
    "A yes/no question is made by adding **-ne** to the first word, usually the verb: **Estne Thomas timidus?** (Is Tom shy?), **Valetne Thomas?** (Is Tom well?), **Potesne canere?** (Can you sing?)",
    "Two other question words open yes/no questions: **Nonne id est meum?** (Isn't that mine?) and **Num habes calamum?** (Don't you have a pen?). The glosses show that both are phrased negatively.",
    "A question word goes first and the rest follows: **Quis es?** (Who are you?), **Quid est?** (What is it?), **Ubi est pecunia tua?** (Where's your money?), **Cur non potes venire?** (Why can't you come?), **Quando opus facis?** (When do you work?), **Cuius est liber in mensa?** (Whose is the book on the table?)"
   ],
   "ex": [
    [
     "Estne Thomas timidus?",
     "Is Tom shy?"
    ],
    [
     "Potesne canere?",
     "Can you sing?"
    ],
    [
     "Nonne id est meum?",
     "Isn't that mine?"
    ],
    [
     "Quis es?",
     "Who are you?"
    ],
    [
     "Ubi est pecunia tua?",
     "Where's your money?"
    ],
    [
     "Cur non potes venire?",
     "Why can't you come?"
    ]
   ],
   "drills": [
    [
     "Ask in Latin: Is Tom shy?",
     [
      "Estne Thomas timidus?"
     ]
    ],
    [
     "Ask in Latin: Can you sing?",
     [
      "Potesne canere?"
     ]
    ],
    [
     "Ask in Latin: Isn't that mine?",
     [
      "Nonne id est meum?"
     ]
    ],
    [
     "Ask in Latin: Who are you?",
     [
      "Quis es?"
     ]
    ],
    [
     "Ask in Latin: Where's your money?",
     [
      "Ubi est pecunia tua?"
     ]
    ],
    [
     "Ask in Latin: Why can't you come?",
     [
      "Cur non potes venire?"
     ]
    ]
   ],
   "mistake": [
    "Thomas timidus estne?",
    "Estne Thomas timidus?",
    "-ne is attached to the first word of the sentence, which is the verb."
   ]
  },
  "dialogue": {
   "title": "Who are you?",
   "lines": [
    [
     "A",
     "Quis es?",
     "Who are you?"
    ],
    [
     "B",
     "Thomas sum.",
     "I am Tom."
    ],
    [
     "A",
     "Potesne canere?",
     "Can you sing?"
    ],
    [
     "B",
     "Canere possum.",
     "I can sing."
    ],
    [
     "A",
     "Habesne pecuniam?",
     "Do you have money?"
    ],
    [
     "B",
     "Minime. Pecuniam non habeo.",
     "No. I do not have money."
    ]
   ],
   "qs": [
    {
     "q": "What is B's name?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Does B have money?",
     "a": [
      "No"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Polite register: volo and velim",
  "goal": "Say what you want plainly with volo and courteously with velim and quaeso.",
  "can": [
   "Say Cymbam volo and Cenam non volo to state a wish plainly",
   "Say Cerevisiam velim, quaeso and Domum conducere velim as courteous requests",
   "Say Domi manere malo to state a preference"
  ],
  "words": [
   [
    "cerevisiam",
    "beer (accusative)",
    "n"
   ],
   [
    "cymbam",
    "boat (accusative)",
    "n"
   ],
   [
    "cenam",
    "dinner (accusative)",
    "n"
   ],
   [
    "conducere",
    "to rent",
    "v"
   ],
   [
    "malo",
    "I prefer",
    "v"
   ],
   [
    "opto",
    "I wish",
    "v"
   ],
   [
    "domum",
    "house, home (accusative)",
    "n"
   ],
   [
    "scire",
    "to know",
    "v"
   ],
   [
    "facta",
    "facts",
    "n"
   ],
   [
    "domi",
    "at home",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Polite register: volo versus velim",
   "summary": "Plain: Cymbam volo. (I want a boat.) Courteous: Cerevisiam velim, quaeso. (A beer, please.)",
   "body": [
    "**volo** states what you want outright: **Cymbam volo.** (I want a boat.), **Cenam non volo.** (I don't want dinner.), **Volo scire facta.** (I want to know the facts.)",
    "**velim** is the softer form in the corpus. Its glosses read I'd like or please: **Cerevisiam velim, quaeso.** (A beer, please.) and **Domum conducere velim.** (I'd like to rent a house.) Use it for orders and requests, with **quaeso** (please) as in Dic mihi, quaeso.",
    "To say what you prefer, use **malo**: **Domi manere malo.** (I prefer to stay at home.) To express a wish, **cupio** and **opto**: **Cupio discere.** (I wish to learn.), **Dives esse opto.** (I wish I were rich.)",
    "So choose by tone: plain volo for your own stated desire, velim plus quaeso when you ask for something."
   ],
   "ex": [
    [
     "Cymbam volo.",
     "I want a boat."
    ],
    [
     "Cenam non volo.",
     "I don't want dinner."
    ],
    [
     "Volo scire facta.",
     "I want to know the facts."
    ],
    [
     "Cerevisiam velim, quaeso.",
     "A beer, please."
    ],
    [
     "Domum conducere velim.",
     "I'd like to rent a house."
    ],
    [
     "Domi manere malo.",
     "I prefer to stay at home."
    ]
   ],
   "drills": [
    [
     "Say plainly in Latin: I want a boat.",
     [
      "Cymbam volo."
     ]
    ],
    [
     "Order courteously: A beer, please.",
     [
      "Cerevisiam velim, quaeso."
     ]
    ],
    [
     "Say courteously: I'd like to rent a house.",
     [
      "Domum conducere velim."
     ]
    ],
    [
     "Say plainly: I don't want dinner.",
     [
      "Cenam non volo."
     ]
    ],
    [
     "Say in Latin: I prefer to stay at home.",
     [
      "Domi manere malo."
     ]
    ],
    [
     "Say plainly: I want to know the facts.",
     [
      "Volo scire facta."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "In the tavern",
   "lines": [
    [
     "A",
     "Ave.",
     "Hi."
    ],
    [
     "B",
     "Salve.",
     "Hello."
    ],
    [
     "A",
     "Cerevisiam velim, quaeso.",
     "A beer, please."
    ],
    [
     "B",
     "Cenam non habemus.",
     "We do not have dinner."
    ],
    [
     "A",
     "Cenam non volo.",
     "I do not want dinner."
    ],
    [
     "B",
     "Cerevisiam habemus.",
     "We have beer."
    ],
    [
     "A",
     "Gratias tibi ago!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What does A order?",
     "a": [
      "A beer"
     ]
    },
    {
     "q": "Does A want dinner?",
     "a": [
      "No"
     ]
    }
   ]
  },
  "text": {
   "title": "A short letter",
   "kind": "Letter",
   "paras": [
    [
     "Ave. Domum conducere velim.",
     "Hi. I would like to rent a house."
    ],
    [
     "Pecuniam habeo. Domi manere malo.",
     "I have money. I prefer to stay at home."
    ],
    [
     "Dic mihi, quaeso. Gratias tibi ago!",
     "Please tell me. Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What would the writer like to rent?",
     "a": [
      "A house"
     ]
    },
    {
     "q": "Which word makes the request courteous?",
     "a": [
      "velim",
      "quaeso"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five or six short sentences: greet someone, order a beer courteously, say that you do not want dinner, say what you would like to rent, say where you prefer to stay, and thank them.",
   "sub": "Courteous requests use velim and quaeso; plain statements use volo or malo.",
   "use": [
    "malo",
    "cerevisiam"
   ],
   "model": [
    "Ave. Cerevisiam velim, quaeso. Cenam non volo. Domum conducere velim. Domi manere malo. Gratias tibi ago!",
    "The model orders with velim and quaeso, states a refusal with volo, and gives a preference with malo."
   ]
  },
  "situations": [
   {
    "prompt": "You are at a tavern and order a beer from the keeper, in a courteous way.",
    "criteria": [
     "Uses velim rather than volo",
     "Adds quaeso",
     "Orders a beer"
    ],
    "model": [
     "Cerevisiam velim, quaeso.",
     "A beer, please."
    ],
    "evidence": [
     "Cerevisiam velim, quaeso.",
     "A beer, please."
    ]
   },
   {
    "prompt": "You tell a friend bluntly what you want: that you want to know the facts.",
    "criteria": [
     "Uses volo",
     "Does not use velim",
     "Says you want to know the facts"
    ],
    "model": [
     "Volo scire facta.",
     "I want to know the facts."
    ],
    "evidence": [
     "Volo scire facta.",
     "I want to know the facts."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Polite commands: quaeso and licetne",
  "goal": "Give a command bluntly, politely with quaeso, or ask permission with licetne.",
  "can": [
   "Tell the difference between Abi! and Dic mihi, quaeso",
   "Soften a negative command with Noli flere, quaeso",
   "Ask Licetne mihi hoc malum edere?"
  ],
  "words": [
   [
    "abi",
    "go away",
    "v"
   ],
   [
    "redde",
    "give back",
    "v"
   ],
   [
    "sume",
    "take",
    "v"
   ],
   [
    "scribe",
    "write",
    "v"
   ],
   [
    "sequere",
    "follow",
    "v"
   ],
   [
    "mane",
    "stay",
    "v"
   ],
   [
    "licetne",
    "may I, can we?",
    "v"
   ],
   [
    "interpellare",
    "to interrupt",
    "v"
   ],
   [
    "pulsa",
    "knock",
    "v"
   ],
   [
    "ostium",
    "door",
    "n"
   ],
   [
    "chartam",
    "paper (accusative)",
    "n"
   ],
   [
    "sedete",
    "sit (to several)",
    "v"
   ],
   [
    "aspicite",
    "look at (to several)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Polite commands: the bare imperative, quaeso and licetne",
   "summary": "Add quaeso to soften: Dic mihi, quaeso. (Please, tell me.)",
   "body": [
    "The bare imperative is direct: **Abi!** (Go away!), **Redde mihi librum.** (Give me back my book.), **Sume chartam et scribe.** (Grab some paper and write.)",
    "Adding **quaeso** makes it a request: **Dic mihi, quaeso.** (Please, tell me.), **Sequere me, quaeso.** (Please follow me.), **Noli flere, quaeso.** (Please don't cry.) It sits after the command, set off by a comma.",
    "For several people the imperative ends in -te: **Sedete ad mensam.** (Sit at the table.), **Puellas aspicite.** (Look at the girls.), and negatively **Nolite eum interpellare.** (Don't interrupt him.)",
    "To ask permission use **licetne**: **Licetne nobis ire?** (Can we go?) and **Licetne mihi hoc malum edere?** (May I eat this apple?) That is the most courteous of the four steps."
   ],
   "ex": [
    [
     "Abi!",
     "Go away!"
    ],
    [
     "Redde mihi librum.",
     "Give me back my book."
    ],
    [
     "Dic mihi, quaeso.",
     "Please, tell me."
    ],
    [
     "Sequere me, quaeso.",
     "Please follow me."
    ],
    [
     "Noli flere, quaeso.",
     "Please don't cry."
    ],
    [
     "Licetne mihi hoc malum edere?",
     "May I eat this apple?"
    ]
   ],
   "drills": [
    [
     "Say bluntly: Go away!",
     [
      "Abi!"
     ]
    ],
    [
     "Say bluntly: Give me back my book.",
     [
      "Redde mihi librum."
     ]
    ],
    [
     "Say politely: Please, tell me.",
     [
      "Dic mihi, quaeso."
     ]
    ],
    [
     "Say politely: Please follow me.",
     [
      "Sequere me, quaeso."
     ]
    ],
    [
     "Say politely: Please don't cry.",
     [
      "Noli flere, quaeso."
     ]
    ],
    [
     "Ask permission: May I eat this apple?",
     [
      "Licetne mihi hoc malum edere?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "May I?",
   "lines": [
    [
     "A",
     "Ave. Licetne mihi hoc malum edere?",
     "Hi. May I eat this apple?"
    ],
    [
     "B",
     "Ita est. Sume.",
     "Yes. Take it."
    ],
    [
     "A",
     "Gratias tibi ago!",
     "Thank you!"
    ],
    [
     "B",
     "Sequere me, quaeso.",
     "Please follow me."
    ],
    [
     "A",
     "Quo?",
     "Where to?"
    ],
    [
     "B",
     "Sedete ad mensam, quaeso.",
     "Please sit at the table."
    ],
    [
     "A",
     "Gratias tibi ago!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What does A ask permission to eat?",
     "a": [
      "An apple"
     ]
    },
    {
     "q": "What does B ask them to do, politely?",
     "a": [
      "Follow",
      "Sit at the table"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You ask a stranger to tell you something, as a courteous request.",
    "criteria": [
     "Uses the imperative dic",
     "Adds quaeso after the command",
     "Includes mihi"
    ],
    "model": [
     "Dic mihi, quaeso.",
     "Please, tell me."
    ],
    "evidence": [
     "Dic mihi, quaeso.",
     "Please, tell me."
    ]
   },
   {
    "prompt": "You are a child at a table and ask very courteously whether you may eat this apple.",
    "criteria": [
     "Uses licetne",
     "Includes mihi",
     "Mentions the apple"
    ],
    "model": [
     "Licetne mihi hoc malum edere?",
     "May I eat this apple?"
    ],
    "evidence": [
     "Licetne mihi hoc malum edere?",
     "May I eat this apple?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal register: liceat mihi and faciasne mihi pergratum",
  "goal": "Replace a bare command with a formal request formula using the subjunctive.",
  "can": [
   "Say Liceat mihi explicare (Allow me to explain) instead of Amitte me!",
   "Ask a favour with Quaero, faciasne mihi pergratum?",
   "Offer help conditionally: Adjuvare possum, si velis"
  ],
  "words": [
   [
    "liceat",
    "may it be allowed",
    "v"
   ],
   [
    "quaero",
    "I ask",
    "v"
   ],
   [
    "pergratum",
    "a great favour",
    "adj"
   ],
   [
    "faciasne",
    "would you do?",
    "v"
   ],
   [
    "amitte",
    "let go",
    "v"
   ],
   [
    "fac",
    "make, see to it",
    "v"
   ],
   [
    "sciam",
    "that I may know",
    "v"
   ],
   [
    "intellegas",
    "that you may understand",
    "v"
   ],
   [
    "velis",
    "you wish",
    "v"
   ],
   [
    "rogate",
    "ask (to several)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Formal register: courtesy subjunctives",
   "summary": "Formal: Liceat mihi explicare. (Allow me to explain.)",
   "body": [
    "The bare imperative states the demand: **Amitte me!** (Let me go!) and **Fac sciam.** (Let me know.) Both are direct.",
    "In a formal register the corpus uses a subjunctive formula instead: **Liceat mihi explicare.** (Allow me to explain.) The verb **liceat** is a subjunctive form of licet, the verb behind licetne, and an infinitive follows mihi.",
    "To ask a favour, name the request and put the verb in the subjunctive with -ne: **Quaero, faciasne mihi pergratum?** (Would you do me a favor?) An offer can be conditional: **Adjuvare possum, si velis.** (I can help, if you want.)",
    "A wish about someone else's understanding uses a bare subjunctive: **Volo intellegas.** (I want you to understand.) So the ladder runs from the bare imperative to the courtesy subjunctive."
   ],
   "ex": [
    [
     "Amitte me!",
     "Let me go!"
    ],
    [
     "Fac sciam.",
     "Let me know."
    ],
    [
     "Liceat mihi explicare.",
     "Allow me to explain."
    ],
    [
     "Quaero, faciasne mihi pergratum?",
     "Would you do me a favor?"
    ],
    [
     "Adjuvare possum, si velis.",
     "I can help, if you want."
    ],
    [
     "Volo intellegas.",
     "I want you to understand."
    ]
   ],
   "drills": [
    [
     "Say bluntly: Let me go!",
     [
      "Amitte me!"
     ]
    ],
    [
     "Say bluntly: Let me know.",
     [
      "Fac sciam."
     ]
    ],
    [
     "Say formally: Allow me to explain.",
     [
      "Liceat mihi explicare."
     ]
    ],
    [
     "Ask formally for a favour: Would you do me a favor?",
     [
      "Quaero, faciasne mihi pergratum?"
     ]
    ],
    [
     "Offer help: I can help, if you want.",
     [
      "Adjuvare possum, si velis."
     ]
    ],
    [
     "Say in Latin: I want you to understand.",
     [
      "Volo intellegas."
     ]
    ]
   ],
   "mistake": [
    "Liceat mihi explico.",
    "Liceat mihi explicare.",
    "After liceat mihi the infinitive follows, as in Liceat mihi explicare."
   ]
  },
  "dialogue": {
   "title": "A favour",
   "lines": [
    [
     "A",
     "Quaero, faciasne mihi pergratum?",
     "Would you do me a favor?"
    ],
    [
     "B",
     "Ita est. Adjuvare possum, si velis.",
     "Yes. I can help, if you want."
    ],
    [
     "A",
     "Liceat mihi explicare.",
     "Allow me to explain."
    ],
    [
     "B",
     "Dic mihi, quaeso.",
     "Please, tell me."
    ],
    [
     "A",
     "Volo intellegas.",
     "I want you to understand."
    ],
    [
     "B",
     "Scio.",
     "I know."
    ],
    [
     "A",
     "Gratias tibi ago!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What does A ask for?",
     "a": [
      "A favor"
     ]
    },
    {
     "q": "How does B answer?",
     "a": [
      "Offers to help"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You begin a formal address and politely ask permission to explain.",
    "criteria": [
     "Uses liceat",
     "Includes mihi",
     "Uses the infinitive explicare"
    ],
    "model": [
     "Liceat mihi explicare.",
     "Allow me to explain."
    ],
    "evidence": [
     "Liceat mihi explicare.",
     "Allow me to explain."
    ]
   },
   {
    "prompt": "You ask someone formally to do you a favour, using the courtesy question.",
    "criteria": [
     "Uses quaero",
     "Uses faciasne",
     "Includes mihi pergratum"
    ],
    "model": [
     "Quaero, faciasne mihi pergratum?",
     "Would you do me a favor?"
    ],
    "evidence": [
     "Quaero, faciasne mihi pergratum?",
     "Would you do me a favor?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Emphasis: is sum qui and fronting",
  "goal": "Put one person or thing in focus with is sum qui, is est qui and a fronted subject.",
  "can": [
   "Say Is sum qui tabulam hanc pinxi (It is me that painted this picture)",
   "Say Tu es is qui me accusasti with the verb agreeing with the pronoun",
   "Front the subject: Amor mundum gubernat"
  ],
  "words": [
   [
    "pinxi",
    "I painted",
    "v"
   ],
   [
    "tabulam",
    "picture (accusative)",
    "n"
   ],
   [
    "accusasti",
    "you accused",
    "v"
   ],
   [
    "gubernat",
    "he rules",
    "v"
   ],
   [
    "mundum",
    "world (accusative)",
    "n"
   ],
   [
    "graeca",
    "Greek things",
    "adj"
   ],
   [
    "leguntur",
    "are read",
    "v"
   ],
   [
    "difficile",
    "difficult",
    "adj"
   ],
   [
    "fingere",
    "to feign",
    "v"
   ],
   [
    "iocum",
    "joke, joy (accusative)",
    "n"
   ],
   [
    "tristi",
    "sad (dative)",
    "adj"
   ],
   [
    "vicit",
    "he won",
    "v"
   ]
  ],
  "grammar": {
   "title": "Emphasis: is sum qui and clefts",
   "summary": "To single out one person: Is sum qui tabulam hanc pinxi. (It is me that painted this picture.)",
   "body": [
    "To focus on who did something, build the sentence on **is … qui**: **Is sum qui tabulam hanc pinxi.** (It is me that painted this picture.), **Thomas is est qui vicit.** (Tom is the one who won.), **Tu es is qui me accusasti.** (You're the one who accused me.)",
    "The verb inside the qui-clause agrees with the person singled out: **sum … pinxi** (I), **es … accusasti** (you), **est … vicit** (he).",
    "Emphasis can come from word order alone: **Amor mundum gubernat.** (It is love that rules the world.) puts the subject first, and the gloss shows the focus.",
    "Impersonal frames also put the point first: **Fieri non potest ut me non videas.** (It is not possible that you do not see me.) and **Difficile est tristi fingere mente iocum.** (It is difficult for those who are sad to feign joy.)"
   ],
   "ex": [
    [
     "Is sum qui tabulam hanc pinxi.",
     "It is me that painted this picture."
    ],
    [
     "Thomas is est qui vicit.",
     "Tom is the one who won."
    ],
    [
     "Tu es is qui me accusasti.",
     "You're the one who accused me."
    ],
    [
     "Amor mundum gubernat.",
     "It is love that rules the world."
    ],
    [
     "Fieri non potest ut me non videas.",
     "It is not possible that you do not see me."
    ],
    [
     "Difficile est tristi fingere mente iocum.",
     "It is difficult for those who are sad to feign joy."
    ]
   ],
   "drills": [
    [
     "Say in Latin: It is me that painted this picture.",
     [
      "Is sum qui tabulam hanc pinxi."
     ]
    ],
    [
     "Say in Latin: Tom is the one who won.",
     [
      "Thomas is est qui vicit."
     ]
    ],
    [
     "Say in Latin: You're the one who accused me.",
     [
      "Tu es is qui me accusasti."
     ]
    ],
    [
     "Say in Latin: It is love that rules the world.",
     [
      "Amor mundum gubernat."
     ]
    ],
    [
     "Say in Latin: It is not possible that you do not see me.",
     [
      "Fieri non potest ut me non videas."
     ]
    ],
    [
     "Say in Latin: It is difficult for those who are sad to feign joy.",
     [
      "Difficile est tristi fingere mente iocum."
     ]
    ]
   ],
   "mistake": [
    "Is sum qui tabulam hanc pinxit.",
    "Is sum qui tabulam hanc pinxi.",
    "The verb in the qui-clause agrees with sum, so it is first person: pinxi."
   ]
  },
  "dialogue": {
   "title": "Who did it?",
   "lines": [
    [
     "A",
     "Quis vicit?",
     "Who won?"
    ],
    [
     "B",
     "Thomas is est qui vicit.",
     "Tom is the one who won."
    ],
    [
     "A",
     "Nonne tu es is qui me accusasti?",
     "Aren't you the one who accused me?"
    ],
    [
     "B",
     "Minime. Is sum qui tabulam hanc pinxi.",
     "No. I am the one who painted this picture."
    ],
    [
     "A",
     "Difficile est tristi fingere mente iocum.",
     "It is difficult for those who are sad to feign joy."
    ],
    [
     "B",
     "Ita est.",
     "Yes."
    ]
   ],
   "qs": [
    {
     "q": "Who won?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What did B paint?",
     "a": [
      "A picture"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five short sentences that put someone or something in focus: say who painted a picture, who won, who accused you, what rules the world, and one remark about joy and sadness.",
   "sub": "Use is sum qui, is est qui and es is qui with agreeing verbs, and one fronted subject.",
   "use": [
    "pinxi",
    "gubernat"
   ],
   "model": [
    "Is sum qui tabulam hanc pinxi. Thomas is est qui vicit. Tu es is qui me accusasti. Amor mundum gubernat. Difficile est tristi fingere mente iocum.",
    "The model uses the is … qui frame with agreeing verbs, a fronted subject, and an impersonal frame for focus."
   ]
  }
 }
]);
