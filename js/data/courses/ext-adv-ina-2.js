import { advBlock } from './_adv.js';

// Interlingua B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_INA_2 = advBlock('ina', 27, [
 {
  "level": "A2",
  "title": "Tu and vos: informal and polite you",
  "goal": "Tell the tu forms (te, tue, tu) from the vos forms (vos, vostre) and use pardono to open politely.",
  "can": [
   "Use te and tu when talking to one person you know",
   "Use vos and vostre in a polite question like Qual es vostre activitate favorite?",
   "Open with Pardono"
  ],
  "words": [
   [
    "ascolta",
    "listens to",
    "v"
   ],
   [
    "adjutara",
    "will help",
    "v"
   ],
   [
    "crede",
    "believes",
    "v"
   ],
   [
    "vostre",
    "your (vos form)",
    "adj"
   ],
   [
    "tue",
    "yours (tu form)",
    "pron"
   ],
   [
    "pectine",
    "comb",
    "n"
   ],
   [
    "activitate",
    "activity",
    "n"
   ],
   [
    "favorite",
    "favourite",
    "adj"
   ],
   [
    "pardono",
    "sorry, excuse me",
    "phrase"
   ],
   [
    "lassate cader",
    "dropped, let fall",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Two forms of you: tu and vos",
   "summary": "Interlingua has te and tu beside vos and vostre: Io te ascolta and Io vos adjutara both address you.",
   "body": [
    "English has one you, but the corpus shows two sets of forms. The tu set is **te**, **tu** and **tue**: **Io te ascolta.** (I am listening to you.), **Tu ha lassate cader tu pectine.** (You dropped your comb.), **Illo non es tue.** (You don't own that.).",
    "The vos set is **vos** and **vostre**: **Io vos adjutara.** (I will help you.) and **Qual es vostre activitate favorite?** (What's your favorite activity?).",
    "Both sets are attested with the same English: **Nos te crede.** and **Nos vos crede.** (We believe you). In ordinary Interlingua usage tu is for one person you know well, vos for several people or for politeness to one person; the English glosses cannot show this, so watch the choice in real texts.",
    "To apologise or open a polite question, use **Pardono** (sorry)."
   ],
   "ex": [
    [
     "Io te ascolta.",
     "I am listening to you."
    ],
    [
     "Io vos adjutara.",
     "I will help you."
    ],
    [
     "Nos te crede.",
     "We believe you."
    ],
    [
     "Nos vos crede.",
     "We believe you."
    ],
    [
     "Illo non es tue.",
     "You don't own that."
    ],
    [
     "Qual es vostre activitate favorite?",
     "What's your favorite activity?"
    ]
   ],
   "drills": [
    [
     "Say in Interlingua, using te: I am listening to you.",
     [
      "Io te ascolta."
     ]
    ],
    [
     "Say in Interlingua, using vos: I will help you.",
     [
      "Io vos adjutara."
     ]
    ],
    [
     "Say in Interlingua, using te: We believe you.",
     [
      "Nos te crede."
     ]
    ],
    [
     "Say in Interlingua, using vos: We believe you.",
     [
      "Nos vos crede."
     ]
    ],
    [
     "Say in Interlingua: You don't own that.",
     [
      "Illo non es tue."
     ]
    ],
    [
     "Say in Interlingua, with vostre: What's your favorite activity?",
     [
      "Qual es vostre activitate favorite?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Asking politely",
   "lines": [
    [
     "A",
     "Pardono. Qual es vostre activitate favorite?",
     "Excuse me. What's your favorite activity?"
    ],
    [
     "B",
     "Io pote cantar.",
     "I can sing."
    ],
    [
     "A",
     "Io vos ascolta.",
     "I am listening to you."
    ],
    [
     "B",
     "Gratias.",
     "Thank you."
    ],
    [
     "A",
     "Nos vos crede.",
     "We believe you."
    ],
    [
     "B",
     "Io vos adjutara.",
     "I will help you."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask B?",
     "a": [
      "what B's favorite activity is"
     ]
    },
    {
     "q": "What can B do?",
     "a": [
      "sing"
     ]
    },
    {
     "q": "Which form of you does A use?",
     "a": [
      "vos"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short exchange in which you politely ask someone about their favourite activity and then speak to a friend with the informal forms. Expected length: 80 to 150 words in the full task, but use only forms you have seen.",
   "sub": "A good answer uses vos and vostre with the stranger and te and tu with the friend.",
   "use": [
    "ascolta",
    "adjutara",
    "vostre"
   ],
   "model": [
    "Pardono. Qual es vostre activitate favorite? Io vos ascolta. Io te ascolta. Io vos adjutara. Tu ha lassate cader tu pectine.",
    "The model shows vos and vostre first and then te and tu."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Polite and direct: commands, per favor and deberea",
  "goal": "Tell a blunt command from a polite request and soften advice with deberea and poterea.",
  "can": [
   "Give a bare command like Tace! or Imbracia me.",
   "Soften a command with per favor",
   "Ask or advise with pote tu, poterea and deberea"
  ],
  "words": [
   [
    "tace",
    "be quiet (imperative)",
    "v"
   ],
   [
    "imbracia",
    "hug (imperative)",
    "v"
   ],
   [
    "effortia",
    "make an effort (imperative)",
    "v"
   ],
   [
    "maximo",
    "maximum",
    "n"
   ],
   [
    "presentar",
    "to introduce",
    "v"
   ],
   [
    "quitantia",
    "receipt",
    "n"
   ],
   [
    "poterea",
    "could",
    "v"
   ],
   [
    "deberea",
    "should",
    "v"
   ],
   [
    "remaner",
    "to stay",
    "v"
   ],
   [
    "dormir",
    "to sleep",
    "v"
   ]
  ],
  "grammar": {
   "title": "Bare commands, per favor and softer verbs",
   "summary": "A bare command is direct, as in Tace! (Shut up!), while per favor and -rea verbs soften it, as in Effortia te al maximo, per favor (Please do your best).",
   "body": [
    "A bare command uses the verb stem alone: **Tace!** (Shut up!) and **Imbracia me.** (Hug me.). These are direct orders.",
    "Adding **per favor** makes the same kind of command gentle: **Effortia te al maximo, per favor.** (Please do your best.).",
    "A request can be a question with pote: **Pote tu te presentar?** (Can you introduce yourself?). With the -rea form it becomes more careful still: **Esque io poterea haber un quitantia, per favor?** (I'd like a receipt, please.).",
    "Advice uses **deberea**: **Tu deberea dormir.** (You should sleep.) and the question **Deberea io remaner?** (Should I stay?)."
   ],
   "ex": [
    [
     "Tace!",
     "Shut up!"
    ],
    [
     "Imbracia me.",
     "Hug me."
    ],
    [
     "Effortia te al maximo, per favor.",
     "Please do your best."
    ],
    [
     "Pote tu te presentar?",
     "Can you introduce yourself?"
    ],
    [
     "Esque io poterea haber un quitantia, per favor?",
     "I'd like a receipt, please."
    ],
    [
     "Tu deberea dormir.",
     "You should sleep."
    ]
   ],
   "drills": [
    [
     "Say in Interlingua, as a blunt command: Shut up!",
     [
      "Tace!"
     ]
    ],
    [
     "Say in Interlingua: Hug me.",
     [
      "Imbracia me."
     ]
    ],
    [
     "Say in Interlingua, politely with per favor: Please do your best.",
     [
      "Effortia te al maximo, per favor."
     ]
    ],
    [
     "Say in Interlingua: Can you introduce yourself?",
     [
      "Pote tu te presentar?"
     ]
    ],
    [
     "Say in Interlingua, asking carefully: I'd like a receipt, please.",
     [
      "Esque io poterea haber un quitantia, per favor?"
     ]
    ],
    [
     "Say in Interlingua, as advice: You should sleep.",
     [
      "Tu deberea dormir."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the front desk",
   "lines": [
    [
     "A",
     "Pote tu te presentar?",
     "Can you introduce yourself?"
    ],
    [
     "B",
     "Io es un guida.",
     "I'm a guide."
    ],
    [
     "A",
     "Esque io poterea haber un quitantia, per favor?",
     "I'd like a receipt, please."
    ],
    [
     "B",
     "Io vos adjutara.",
     "I will help you."
    ],
    [
     "A",
     "Deberea io remaner?",
     "Should I stay?"
    ],
    [
     "B",
     "Tu deberea dormir.",
     "You should sleep."
    ]
   ],
   "qs": [
    {
     "q": "What does B say B is?",
     "a": [
      "a guide"
     ]
    },
    {
     "q": "What does A ask for?",
     "a": [
      "a receipt"
     ]
    },
    {
     "q": "What does B advise?",
     "a": [
      "to sleep"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short exchange that contains one blunt command, one polite request with per favor and one piece of advice. Expected length: 80 to 150 words in the full task, but use only forms you have seen.",
   "sub": "A good answer keeps the blunt command apart from the polite per favor request and the deberea advice.",
   "use": [
    "deberea",
    "poterea",
    "tace"
   ],
   "model": [
    "Pote tu te presentar? Effortia te al maximo, per favor. Esque io poterea haber un quitantia, per favor? Tu deberea dormir. Tace!",
    "The model moves from a polite question to a request and advice and ends with a blunt command."
   ]
  },
  "situations": [
   {
    "prompt": "You are with someone close and want them to hold you, using a short bare order.",
    "criteria": [
     "Bare command with the verb stem",
     "No per favor"
    ],
    "model": [
     "Imbracia me.",
     "Hug me."
    ],
    "evidence": [
     "Imbracia me.",
     "Hug me."
    ]
   },
   {
    "prompt": "In a shop you ask the clerk in a careful, polite way whether you can have a receipt.",
    "criteria": [
     "Uses the careful -rea form (poterea)",
     "Includes per favor"
    ],
    "model": [
     "Esque io poterea haber un quitantia, per favor?",
     "I'd like a receipt, please."
    ],
    "evidence": [
     "Esque io poterea haber un quitantia, per favor?",
     "I'd like a receipt, please."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Informal and formal register: tu, vos and vamos",
  "goal": "Match tu, vos and vamos to casual talk and service wording.",
  "can": [
   "Invite with Vamos parlar de racismo",
   "Ask a service-style question with Esque vos prefere ...?",
   "Speak to a friend with Tu ha besonio de ..."
  ],
  "words": [
   [
    "vamos",
    "let's",
    "v"
   ],
   [
    "racismo",
    "racism",
    "n"
   ],
   [
    "prefere",
    "prefers",
    "v"
   ],
   [
    "television",
    "television",
    "n"
   ],
   [
    "subtitulate",
    "subtitled",
    "adj"
   ],
   [
    "duplate",
    "dubbed",
    "adj"
   ],
   [
    "restituera",
    "will give back",
    "v"
   ],
   [
    "pecunia",
    "money",
    "n"
   ],
   [
    "distraher",
    "to distract",
    "v"
   ],
   [
    "vider",
    "to see, to watch",
    "v"
   ]
  ],
  "grammar": {
   "title": "Casual and service wording",
   "summary": "Casual talk uses vamos and tu, as in Vamos parlar de racismo (Let's talk about racism), while a service sentence uses vos, as in Esque vos prefere vider le television subtitulate o duplate?",
   "body": [
    "Friends invite each other with **vamos**: **Vamos parlar de racismo.** (Let's talk about racism.).",
    "To one friend the corpus uses tu and te: **Tu ha besonio de distraher te.** (You need to distract yourself.).",
    "A question that sounds like a survey or a service uses **vos**: **Esque vos prefere vider le television subtitulate o duplate?** (Do you prefer to watch subbed or dubbed TV?).",
    "A promise by a business uses **vostre**: **Nos restituera vostre pecunia.** (We'll give you back your money.). A careful request uses -rea and per favor: **Esque io poterea haber un quitantia, per favor?** (I'd like a receipt, please.)."
   ],
   "ex": [
    [
     "Vamos parlar de racismo.",
     "Let's talk about racism."
    ],
    [
     "Tu ha besonio de distraher te.",
     "You need to distract yourself."
    ],
    [
     "Esque vos prefere vider le television subtitulate o duplate?",
     "Do you prefer to watch subbed or dubbed TV?"
    ],
    [
     "Nos restituera vostre pecunia.",
     "We'll give you back your money."
    ],
    [
     "Esque io poterea haber un quitantia, per favor?",
     "I'd like a receipt, please."
    ]
   ],
   "drills": [
    [
     "Say in Interlingua, to friends: Let's talk about racism.",
     [
      "Vamos parlar de racismo."
     ]
    ],
    [
     "Say in Interlingua, to one friend: You need to distract yourself.",
     [
      "Tu ha besonio de distraher te."
     ]
    ],
    [
     "Say in Interlingua, in service style: Do you prefer to watch subbed or dubbed TV?",
     [
      "Esque vos prefere vider le television subtitulate o duplate?"
     ]
    ],
    [
     "Say in Interlingua: We'll give you back your money.",
     [
      "Nos restituera vostre pecunia."
     ]
    ],
    [
     "Say in Interlingua, carefully: I'd like a receipt, please.",
     [
      "Esque io poterea haber un quitantia, per favor?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Friends at home",
   "lines": [
    [
     "A",
     "Tu ha besonio de distraher te.",
     "You need to distract yourself."
    ],
    [
     "B",
     "Vamos vider le television.",
     "Let's watch television."
    ],
    [
     "A",
     "Esque tu prefere subtitulate o duplate?",
     "Do you prefer subbed or dubbed?"
    ],
    [
     "B",
     "Io prefere subtitulate.",
     "I prefer subbed."
    ],
    [
     "A",
     "Io te ascolta.",
     "I am listening to you."
    ],
    [
     "B",
     "Gratias.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What does B suggest?",
     "a": [
      "to watch television"
     ]
    },
    {
     "q": "What does B prefer?",
     "a": [
      "subbed",
      "subtitled"
     ]
    }
   ]
  },
  "text": {
   "title": "Three registers",
   "kind": "Article",
   "paras": [
    [
     "Tu ha besonio de distraher te. Vamos vider le television.",
     "You need to distract yourself. Let's watch television."
    ],
    [
     "Esque vos prefere vider le television subtitulate o duplate? Nos vos adjutara.",
     "Do you prefer to watch subbed or dubbed TV? We will help you."
    ],
    [
     "Nos restituera vostre pecunia. Esque io poterea haber un quitantia, per favor?",
     "We'll give you back your money. I'd like a receipt, please."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph is about money?",
     "a": [
      "the third"
     ]
    },
    {
     "q": "Which word for you appears in the second paragraph?",
     "a": [
      "vos"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an invitation to a friend and then a service-style question and promise. Expected length: 80 to 150 words in the full task, but use only forms you have seen.",
   "sub": "A good answer uses vamos and tu with the friend and vos and vostre in the service part.",
   "use": [
    "vamos",
    "prefere",
    "restituera"
   ],
   "model": [
    "Vamos parlar de racismo. Tu ha besonio de distraher te. Esque vos prefere vider le television subtitulate o duplate? Nos restituera vostre pecunia. Esque io poterea haber un quitantia, per favor?",
    "The model begins casually and ends with service wording."
   ]
  },
  "situations": [
   {
    "prompt": "You suggest to a friend that the two of you talk about racism.",
    "criteria": [
     "Invites with vamos",
     "Proposes talking about racism together"
    ],
    "model": [
     "Vamos parlar de racismo.",
     "Let's talk about racism."
    ],
    "evidence": [
     "Vamos parlar de racismo.",
     "Let's talk about racism."
    ]
   },
   {
    "prompt": "At a service counter you politely ask whether you could have a receipt.",
    "criteria": [
     "Careful request with -rea",
     "Includes per favor"
    ],
    "model": [
     "Esque io poterea haber un quitantia, per favor?",
     "I'd like a receipt, please."
    ],
    "evidence": [
     "Esque io poterea haber un quitantia, per favor?",
     "I'd like a receipt, please."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Primo, finalmente, super toto: ordering and linking",
  "goal": "Order the points of an argument with primo, equalmente, finalmente and super toto.",
  "can": [
   "Open a point with Primo",
   "Add a parallel point with Equalmente",
   "Close with Finalmente and stress with Super toto"
  ],
  "words": [
   [
    "super toto",
    "above all",
    "phrase"
   ],
   [
    "equalmente",
    "likewise",
    "adv"
   ],
   [
    "dimitter",
    "to dismiss",
    "v"
   ],
   [
    "cocinero",
    "cook",
    "n"
   ],
   [
    "veritate",
    "truth",
    "n"
   ],
   [
    "prohibite",
    "forbidden",
    "adj"
   ],
   [
    "pontes",
    "bridges",
    "n"
   ],
   [
    "provate",
    "proven",
    "v"
   ],
   [
    "reduction",
    "reduction",
    "n"
   ]
  ],
  "grammar": {
   "title": "Linking words that order an argument",
   "summary": "Primo nos debe dimitter le cocinero starts a list, and Finalmente, illa discoperiva le veritate ends it.",
   "body": [
    "**Primo** opens a list of points: **Primo nos debe dimitter le cocinero.** (First of all, we must dismiss the cook.).",
    "**Equalmente** adds a parallel point or quality: **Equalmente, passar es prohibite super pontes.** (Likewise, passing is prohibited on bridges.) and **Tom es alte e equalmente forte.** (Tom is tall and likewise strong.).",
    "**Finalmente** closes a sequence. It can start a sentence, **Finalmente, illa discoperiva le veritate.** (Finally, she found out the truth.), or sit before the participle, **Io ha finalmente apprendite como facer lo.** (I've finally learned how to do that.).",
    "**Super toto** marks what matters most: **Super toto, on non ha provate que le reduction de tempore de travalio crea nove jobs.** (Above all, it hasn't been proven that the reduction of work time creates new jobs.)."
   ],
   "ex": [
    [
     "Primo nos debe dimitter le cocinero.",
     "First of all, we must dismiss the cook."
    ],
    [
     "Equalmente, passar es prohibite super pontes.",
     "Likewise, passing is prohibited on bridges."
    ],
    [
     "Tom es alte e equalmente forte.",
     "Tom is tall and likewise strong."
    ],
    [
     "Finalmente, illa discoperiva le veritate.",
     "Finally, she found out the truth."
    ],
    [
     "Io ha finalmente apprendite como facer lo.",
     "I've finally learned how to do that."
    ],
    [
     "Super toto, on non ha provate que le reduction de tempore de travalio crea nove jobs.",
     "Above all, it hasn't been proven that the reduction of work time creates new jobs."
    ]
   ],
   "drills": [
    [
     "Say in Interlingua: First of all, we must dismiss the cook.",
     [
      "Primo nos debe dimitter le cocinero."
     ]
    ],
    [
     "Say in Interlingua: Likewise, passing is prohibited on bridges.",
     [
      "Equalmente, passar es prohibite super pontes."
     ]
    ],
    [
     "Say in Interlingua: Tom is tall and likewise strong.",
     [
      "Tom es alte e equalmente forte."
     ]
    ],
    [
     "Say in Interlingua: Finally, she found out the truth.",
     [
      "Finalmente, illa discoperiva le veritate."
     ]
    ],
    [
     "Say in Interlingua: I've finally learned how to do that.",
     [
      "Io ha finalmente apprendite como facer lo."
     ]
    ],
    [
     "Say in Interlingua: Above all, it hasn't been proven that the reduction of work time creates new jobs.",
     [
      "Super toto, on non ha provate que le reduction de tempore de travalio crea nove jobs."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Making the case",
   "lines": [
    [
     "A",
     "Primo nos debe dimitter le cocinero.",
     "First of all, we must dismiss the cook."
    ],
    [
     "B",
     "Perque?",
     "Why?"
    ],
    [
     "A",
     "Finalmente, illa discoperiva le veritate.",
     "Finally, she found out the truth."
    ],
    [
     "B",
     "Io ha finalmente apprendite como facer lo.",
     "I've finally learned how to do that."
    ],
    [
     "A",
     "Io te ascolta.",
     "I am listening to you."
    ],
    [
     "B",
     "Super toto, on non ha provate que le reduction de tempore de travalio crea nove jobs.",
     "Above all, it hasn't been proven that the reduction of work time creates new jobs."
    ]
   ],
   "qs": [
    {
     "q": "What does A say must happen first?",
     "a": [
      "dismiss the cook"
     ]
    },
    {
     "q": "What has B finally learned?",
     "a": [
      "how to do that"
     ]
    }
   ]
  },
  "text": {
   "title": "An argument in order",
   "kind": "Opinion",
   "paras": [
    [
     "Primo nos debe dimitter le cocinero. Equalmente, passar es prohibite super pontes.",
     "First of all, we must dismiss the cook. Likewise, passing is prohibited on bridges."
    ],
    [
     "Finalmente, illa discoperiva le veritate. Io ha finalmente apprendite como facer lo.",
     "Finally, she found out the truth. I've finally learned how to do that."
    ],
    [
     "Super toto, on non ha provate que le reduction de tempore de travalio crea nove jobs. Tom es alte e equalmente forte.",
     "Above all, it hasn't been proven that the reduction of work time creates new jobs. Tom is tall and likewise strong."
    ]
   ],
   "qs": [
    {
     "q": "Which word opens the first point?",
     "a": [
      "primo"
     ]
    },
    {
     "q": "What has not been proven?",
     "a": [
      "that reducing work time creates new jobs"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short argument of several points. Open the first point with primo, add a parallel point with equalmente, close with finalmente and stress the key claim with super toto. Expected length: 80 to 150 words in the full task, but use only forms you have seen.",
   "sub": "A good answer orders its points with all four linking words in a sensible sequence.",
   "use": [
    "super toto"
   ],
   "model": [
    "Primo nos debe dimitter le cocinero. Equalmente, passar es prohibite super pontes. Finalmente, illa discoperiva le veritate. Super toto, on non ha provate que le reduction de tempore de travalio crea nove jobs.",
    "The model opens with primo, adds equalmente, closes with finalmente and stresses with super toto."
   ]
  }
 }
]);
