import { advBlock } from './_adv.js';

// Lingua Franca Nova B1–C2 depth block: 14 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_LFN = advBlock('lfn', 13, [
 {
  "level": "B1",
  "title": "Real conditions with si",
  "goal": "I can state a real condition and its result with si, before or after the main clause.",
  "can": [
   "I can add a condition after a request, as in Compra lo si tu gusta lo.",
   "I can open a sentence with si and give a future result with va.",
   "I can soften an offer with si tu vole."
  ],
  "words": [
   [
    "si",
    "if",
    "conj"
   ],
   [
    "invita",
    "invite",
    "v"
   ],
   [
    "ruina",
    "ruin",
    "v"
   ],
   [
    "selebra",
    "party",
    "n"
   ],
   [
    "compra",
    "buy",
    "v"
   ],
   [
    "gusta",
    "like",
    "v"
   ],
   [
    "si tu vole",
    "if you want",
    "phrase"
   ],
   [
    "E si",
    "what if",
    "phrase"
   ],
   [
    "xica",
    "girl",
    "n"
   ]
  ],
  "grammar": {
   "title": "Real conditions with si",
   "summary": "**si** introduces a condition: Compra lo si tu gusta lo (Buy it if you like it).",
   "body": [
    "The word **si** means 'if'. It introduces a clause that states a condition, and the clause can simply follow the main sentence: **Compra lo si tu gusta lo** (Buy it if you like it), **Me pote veni si tu vole** (I can come if you want).",
    "The condition can also come first, followed by a comma and the result: **Si tu va invita los, los va ruina la selebra** (If you invite them, they will ruin the party). Notice that in this attested sentence both clauses carry **va**, the future marker you already know, where English uses the present tense after 'if'.",
    "A very common short tag is **si tu vole**, 'if you want', which makes an offer or a suggestion sound friendly: **Tu pote resta, si tu vole** (You can stay if you want), **Escuta, si tu vole** (Listen, if you want).",
    "When the situation is imagined rather than real, the course sentences add **ta**: **E si Zelda ta es un xica?** (What if Zelda was a girl?). You will study these unreal conditions at B2; for now, use si with ordinary verbs for things that can really happen."
   ],
   "ex": [
    [
     "Compra lo si tu gusta lo.",
     "Buy it if you like it."
    ],
    [
     "Me pote veni si tu vole.",
     "I can come if you want."
    ],
    [
     "Tu pote resta, si tu vole.",
     "You can stay if you want."
    ],
    [
     "Si tu va invita los, los va ruina la selebra.",
     "If you invite them, they will ruin the party."
    ],
    [
     "E si Zelda ta es un xica?",
     "What if Zelda was a girl?"
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: Buy it if you like it.",
     [
      "Compra lo si tu gusta lo."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I can come if you want.",
     [
      "Me pote veni si tu vole."
     ]
    ],
    [
     "Say in Lingua Franca Nova: You can stay if you want.",
     [
      "Tu pote resta, si tu vole."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Listen, if you want.",
     [
      "Escuta, si tu vole."
     ]
    ],
    [
     "Say in Lingua Franca Nova: If you invite them, they will ruin the party.",
     [
      "Si tu va invita los, los va ruina la selebra."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Before the party",
   "lines": [
    [
     "A",
     "Me compra un pantalon.",
     "I'm buying pants."
    ],
    [
     "B",
     "Compra lo si tu gusta lo.",
     "Buy it if you like it."
    ],
    [
     "A",
     "Esce me pote veni a la selebra?",
     "Can I come to the party?"
    ],
    [
     "B",
     "Tu pote veni si tu vole.",
     "You can come if you want."
    ],
    [
     "A",
     "Esce me pote invita Tom e Maria?",
     "Can I invite Tom and Mary?"
    ],
    [
     "B",
     "Si tu va invita los, los va ruina la selebra.",
     "If you invite them, they will ruin the party."
    ],
    [
     "A",
     "Me pensa ce me comprende.",
     "I think I understand."
    ]
   ],
   "qs": [
    {
     "q": "What is A buying?",
     "a": [
      "pants",
      "trousers"
     ]
    },
    {
     "q": "According to B, what will happen if A invites Tom and Mary?",
     "a": [
      "they will ruin the party",
      "they ruin the party"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Reporting with dise ce",
  "goal": "I can report what someone said, thought, knew or hoped with a verb followed by ce.",
  "can": [
   "I can report speech and belief with dise ce, pensa ce and crede ce.",
   "I can say what I know or hope with sabe ce and espera ce.",
   "I can name the listener with a: El ia dise a el multe mentis."
  ],
  "words": [
   [
    "dise",
    "say, tell",
    "v"
   ],
   [
    "pensa",
    "think",
    "v"
   ],
   [
    "crede",
    "believe, think",
    "v"
   ],
   [
    "sabe",
    "know",
    "v"
   ],
   [
    "ce",
    "that",
    "conj"
   ],
   [
    "espera",
    "hope",
    "v"
   ],
   [
    "demanda",
    "ask",
    "v"
   ],
   [
    "comprende",
    "understand",
    "v"
   ],
   [
    "coreta",
    "right, correct",
    "adj"
   ],
   [
    "mentis",
    "lies",
    "n"
   ],
   [
    "on dise ce",
    "they say that, people say that",
    "phrase"
   ],
   [
    "sinsera",
    "sincere",
    "adj"
   ],
   [
    "claves",
    "keys",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reporting speech and thought with ce",
   "summary": "A verb of saying or thinking is followed by **ce** and a full clause: Me pensa ce me ave tua claves (I think I have your keys).",
   "body": [
    "To report what someone says, thinks or knows, put **ce** ('that') after the verb and then a complete clause: **Me pensa ce me ave tua claves** (I think I have your keys), **Me sabe ce me es coreta** (I know I'm right). Unlike English, the 'that' is not dropped in these sentences.",
    "The clause after ce keeps its own subject and verb exactly as in a plain sentence: **Tom crede ce el es un gato** (Tom thinks he's a cat). Nothing in the verb changes to show that the words are reported.",
    "The person spoken to is introduced with **a**: **El ia dise a el multe mentis** (She told him a lot of lies), **El ia demanda lo a me** (He asked me it). Past reporting simply uses **ia** before the reporting verb.",
    "With **on**, 'one', you can report what people in general say: **On dise ce un ami vera es sinsera** (They say a true friend is sincere). After **espera ce** the course sentence uses **ta**: **Me espera ce los ta acorda** (I hope they agree)."
   ],
   "ex": [
    [
     "Me pensa ce me ave tua claves.",
     "I think I have your keys."
    ],
    [
     "Me sabe ce me es coreta.",
     "I know I'm right."
    ],
    [
     "Tom crede ce el es un gato.",
     "Tom thinks he's a cat."
    ],
    [
     "El ia dise a el multe mentis.",
     "She told him a lot of lies."
    ],
    [
     "On dise ce un ami vera es sinsera.",
     "They say a true friend is sincere."
    ],
    [
     "Me espera ce los ta acorda.",
     "I hope they agree."
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: I know I'm right.",
     [
      "Me sabe ce me es coreta."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I hope they agree.",
     [
      "Me espera ce los ta acorda."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Tom thinks he's a cat.",
     [
      "Tom crede ce el es un gato."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I think I have your keys.",
     [
      "Me pensa ce me ave tua claves."
     ]
    ],
    [
     "Say in Lingua Franca Nova: They say a true friend is sincere.",
     [
      "On dise ce un ami vera es sinsera."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I think he can do it.",
     [
      "Me pensa ce el pote fa lo."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Lost keys and lies",
   "lines": [
    [
     "A",
     "Do es mea claves?",
     "Where are my keys?"
    ],
    [
     "B",
     "Me pensa ce me ave tua claves.",
     "I think I have your keys."
    ],
    [
     "A",
     "El ia dise a el multe mentis.",
     "She told him a lot of lies."
    ],
    [
     "B",
     "On dise ce un ami vera es sinsera.",
     "They say a true friend is sincere."
    ],
    [
     "A",
     "Me sabe ce me es coreta.",
     "I know I'm right."
    ],
    [
     "B",
     "Me espera ce los ta acorda.",
     "I hope they agree."
    ]
   ],
   "qs": [
    {
     "q": "Who does B think has the keys?",
     "a": [
      "B",
      "B has them",
      "B does"
     ]
    },
    {
     "q": "What do people say about a true friend?",
     "a": [
      "a true friend is sincere",
      "that he is sincere"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Have you ever? a cualce ves",
  "goal": "I can talk about experiences and recent results with ia, ja, veni de and a cualce ves.",
  "can": [
   "I can ask about experience with Esce tu ia ... a cualce ves?",
   "I can say something has just happened with veni de.",
   "I can say I already did something with ja."
  ],
  "words": [
   [
    "ja",
    "already",
    "adv"
   ],
   [
    "a cualce ves",
    "ever",
    "phrase"
   ],
   [
    "veni de",
    "have just (done)",
    "phrase"
   ],
   [
    "velia",
    "wake up",
    "v"
   ],
   [
    "cambia",
    "change",
    "v"
   ],
   [
    "peca",
    "sin",
    "v"
   ],
   [
    "abiso",
    "gap",
    "n"
   ],
   [
    "adata",
    "adapt",
    "v"
   ],
   [
    "rapida",
    "quickly, quick",
    "adv"
   ],
   [
    "Atesta Nova",
    "New Testament",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Experiences and results so far",
   "summary": "**a cualce ves** asks about experience: Esce tu ia leje a cualce ves la Atesta Nova? (Have you ever read the New Testament?)",
   "body": [
    "The past marker **ia** also covers what English expresses with 'have done': **Me ia peca** (I have sinned), **Tu ia cambia, Tom** (You've changed, Tom), **Me ia labora per Tom** (I've worked for Tom). There is no separate perfect form in these sentences; context and the English gloss tell you whether 'did' or 'have done' fits.",
    "To ask whether something has ever happened, add **a cualce ves**, 'at any time', after the verb: **Esce tu ia leje a cualce ves la Atesta Nova?** (Have you ever read the New Testament?).",
    "To say something is already done, place **ja** after the verb: **Me crede ja lo** (I already believe it), **Me ia dise ja lo** (I had already said it).",
    "For something that has only just happened, use **veni de** followed by the verb: **Me veni de velia** (I've just woken up). Literally it is 'I come from waking'."
   ],
   "ex": [
    [
     "Esce tu ia leje a cualce ves la Atesta Nova?",
     "Have you ever read the New Testament?"
    ],
    [
     "Me veni de velia.",
     "I've just woken up."
    ],
    [
     "Me crede ja lo.",
     "I already believe it."
    ],
    [
     "Tu ia cambia, Tom.",
     "You've changed, Tom."
    ],
    [
     "Me ia labora per Tom.",
     "I've worked for Tom."
    ],
    [
     "Tom ia adata rapida.",
     "Tom adapted quickly."
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: Have you ever read the New Testament?",
     [
      "Esce tu ia leje a cualce ves la Atesta Nova?"
     ]
    ],
    [
     "Say in Lingua Franca Nova: I've just woken up.",
     [
      "Me veni de velia."
     ]
    ],
    [
     "Say in Lingua Franca Nova: You've changed, Tom.",
     [
      "Tu ia cambia, Tom."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I've worked for Tom.",
     [
      "Me ia labora per Tom."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I already believe it.",
     [
      "Me crede ja lo."
     ]
    ],
    [
     "Say in Lingua Franca Nova: The gap has closed.",
     [
      "La abiso ia clui."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A slow morning",
   "lines": [
    [
     "A",
     "Me veni de velia.",
     "I've just woken up."
    ],
    [
     "B",
     "Tu ia cambia, Tom.",
     "You've changed, Tom."
    ],
    [
     "A",
     "Me ia labora multe.",
     "I have worked a lot."
    ],
    [
     "B",
     "Esce tu ia leje a cualce ves la Atesta Nova?",
     "Have you ever read the New Testament?"
    ],
    [
     "A",
     "Me ia leje ja lo.",
     "I have already read it."
    ],
    [
     "B",
     "Me es ancora un comensor.",
     "I'm still a beginner."
    ]
   ],
   "qs": [
    {
     "q": "What has Tom just done?",
     "a": [
      "woken up",
      "he has just woken up"
     ]
    },
    {
     "q": "Has Tom read the New Testament?",
     "a": [
      "yes",
      "yes, already"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "The house that Tom built",
  "goal": "I can describe people, things and places with relative clauses using ci, cual, do and de ci.",
  "can": [
   "I can use ci for people and cual for things.",
   "I can use do for places: la casa do el ia nase.",
   "I can say whose with de ci sua."
  ],
  "words": [
   [
    "ci",
    "who",
    "conj"
   ],
   [
    "de ci",
    "whose",
    "phrase"
   ],
   [
    "construi",
    "build",
    "v"
   ],
   [
    "nase",
    "be born",
    "v"
   ],
   [
    "plora",
    "cry",
    "v"
   ],
   [
    "papilio",
    "butterfly",
    "n"
   ],
   [
    "vola",
    "fly",
    "v"
   ],
   [
    "bisicle",
    "bicycle",
    "n"
   ],
   [
    "pen",
    "pen",
    "n"
   ],
   [
    "teni",
    "hold",
    "v"
   ],
   [
    "nega",
    "deny",
    "v"
   ],
   [
    "onesta",
    "honest",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Relative clauses with ci, cual and do",
   "summary": "**cual** links a thing to a clause: Esta es la casa cual Tom ia construi (This is the house that Tom built).",
   "body": [
    "For a person, the relative word is **ci**: **Ci es la xica ci plora?** (Who's the girl who is crying?). The same word ci also asks 'who?' at the start of the question.",
    "For a thing, use **cual**: **Esta es la casa cual Tom ia construi** (This is the house that Tom built), **La poma cual me ia dona a John es roja** (The apple that I gave to John is red). The relative clause comes right after the noun it describes.",
    "For a place, use **do**: **Esta es la casa do el ia nase** (This is the house where he was born). For 'whose', the course shows **de ci** followed by **sua**: **La om de ci sua bisicle ia es furada es Tom** (The man whose bike was stolen was Tom).",
    "Do not confuse relative cual with **ce** after a noun like **fato**, which gives the content of the fact: **Nos no pote nega la fato ce el es onesta** (We can't deny the fact that he's honest)."
   ],
   "ex": [
    [
     "Ci es la xica ci plora?",
     "Who's the girl who is crying?"
    ],
    [
     "Esta es la casa cual Tom ia construi.",
     "This is the house that Tom built."
    ],
    [
     "Esta es la casa do el ia nase.",
     "This is the house where he was born."
    ],
    [
     "La om de ci sua bisicle ia es furada es Tom.",
     "The man whose bike was stolen was Tom."
    ],
    [
     "La pen cual tu teni aora en la mano es mea.",
     "The pen you're holding now is mine."
    ],
    [
     "Nos no pote nega la fato ce el es onesta.",
     "We can't deny the fact that he's honest."
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: Who's the girl who is crying?",
     [
      "Ci es la xica ci plora?"
     ]
    ],
    [
     "Say in Lingua Franca Nova: This is the house that Tom built.",
     [
      "Esta es la casa cual Tom ia construi."
     ]
    ],
    [
     "Say in Lingua Franca Nova: This is the house where he was born.",
     [
      "Esta es la casa do el ia nase."
     ]
    ],
    [
     "Say in Lingua Franca Nova: The apple that I gave to John is red.",
     [
      "La poma cual me ia dona a John es roja."
     ]
    ],
    [
     "Say in Lingua Franca Nova: A butterfly: a thought that flies.",
     [
      "Un papilio: un pensa cual vola."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A walk through the village",
   "lines": [
    [
     "A",
     "Esta es la casa cual Tom ia construi.",
     "This is the house that Tom built."
    ],
    [
     "B",
     "Do el ia nase?",
     "Where was he born?"
    ],
    [
     "A",
     "Esta es la casa do el ia nase.",
     "This is the house where he was born."
    ],
    [
     "B",
     "Ci es la om ci plora?",
     "Who is the man who is crying?"
    ],
    [
     "A",
     "El es la om de ci sua bisicle ia es furada.",
     "He is the man whose bike was stolen."
    ],
    [
     "B",
     "Me pensa ce el es onesta.",
     "I think he's honest."
    ]
   ],
   "qs": [
    {
     "q": "Who built the house?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Why is the man crying?",
     "a": [
      "his bike was stolen",
      "his bicycle was stolen"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Must and should: debe",
  "goal": "I can express obligation with debe and give advice with ta debe.",
  "can": [
   "I can say what I must do with debe.",
   "I can give softer advice with ta debe and ask Esce me ta debe ...?",
   "I can state a general rule with On debe."
  ],
  "words": [
   [
    "debe",
    "must, have to",
    "v"
   ],
   [
    "ta debe",
    "should",
    "phrase"
   ],
   [
    "freta",
    "hurry",
    "v"
   ],
   [
    "paia",
    "pay",
    "v"
   ],
   [
    "algun",
    "someone",
    "n"
   ],
   [
    "permane",
    "stay, remain",
    "v"
   ],
   [
    "insiste",
    "insist",
    "v"
   ],
   [
    "foca",
    "focus",
    "v"
   ],
   [
    "refusa",
    "decline, refuse",
    "v"
   ],
   [
    "cadun",
    "everyone",
    "n"
   ],
   [
    "culiereta",
    "teaspoon",
    "n"
   ]
  ],
  "grammar": {
   "title": "Obligation and advice with debe",
   "summary": "**debe** plus a verb means 'must': Me debe freta (I have to hurry).",
   "body": [
    "Put **debe** directly before the verb to say that something is necessary: **Me debe freta** (I have to hurry), **Algun debe paia** (Someone has to pay), **Nos debe foca** (We must focus).",
    "Adding **ta** in front turns obligation into advice: **Me ta debe vade** (I should go), **Tom ta debe core** (Tom should run). The same ta marks would-type meanings elsewhere in the language.",
    "To ask for advice, start with **Esce**: **Esce me ta debe permane?** (Should I stay?).",
    "With **on**, 'one', debe states a general rule or instruction: **On debe ajunta un culiereta de zucar** (You must add a teaspoon of sugar). A general recommendation for everybody uses **cadun**: **Cadun ta debe come Vegemite** (Everyone should eat Vegemite)."
   ],
   "ex": [
    [
     "Me debe freta.",
     "I have to hurry."
    ],
    [
     "Algun debe paia.",
     "Someone has to pay."
    ],
    [
     "Me ta debe vade.",
     "I should go."
    ],
    [
     "Esce me ta debe permane?",
     "Should I stay?"
    ],
    [
     "On debe ajunta un culiereta de zucar.",
     "You must add a teaspoon of sugar."
    ],
    [
     "Cadun ta debe come Vegemite.",
     "Everyone should eat Vegemite."
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: I have to hurry.",
     [
      "Me debe freta."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Someone has to pay.",
     [
      "Algun debe paia."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I should go.",
     [
      "Me ta debe vade."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Should I stay?",
     [
      "Esce me ta debe permane?"
     ]
    ],
    [
     "Say in Lingua Franca Nova: I must decline.",
     [
      "Me debe refusa."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Tom should run.",
     [
      "Tom ta debe core."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Who pays?",
   "lines": [
    [
     "A",
     "Esce me ta debe permane?",
     "Should I stay?"
    ],
    [
     "B",
     "No, tu ta debe vade.",
     "No, you should go."
    ],
    [
     "A",
     "Algun debe paia.",
     "Someone has to pay."
    ],
    [
     "B",
     "Me debe insiste.",
     "I must insist."
    ],
    [
     "A",
     "Me debe refusa.",
     "I must decline."
    ],
    [
     "B",
     "Alora, me debe freta.",
     "So, I have to hurry."
    ]
   ],
   "qs": [
    {
     "q": "What does B advise A to do?",
     "a": [
      "go",
      "leave"
     ]
    },
    {
     "q": "What does A say about paying?",
     "a": [
      "someone has to pay"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Why and what for: perce, car, per",
  "goal": "I can ask why, give reasons with perce and car, and state a purpose with per before a verb.",
  "can": [
   "I can ask and answer why with perce.",
   "I can contrast reasons with no car ..., ma car ....",
   "I can state a purpose with per and a verb: per retira mone."
  ],
  "words": [
   [
    "perce",
    "why, because",
    "conj"
   ],
   [
    "car",
    "because",
    "conj"
   ],
   [
    "per",
    "in order to, for",
    "prep"
   ],
   [
    "retira",
    "withdraw",
    "v"
   ],
   [
    "usa",
    "use",
    "v"
   ],
   [
    "preveni",
    "prevent",
    "v"
   ],
   [
    "efeto",
    "effect",
    "n"
   ],
   [
    "manca",
    "lack",
    "n"
   ],
   [
    "negativa",
    "negative",
    "adj"
   ],
   [
    "aplaudi",
    "clap",
    "v"
   ],
   [
    "fasil",
    "easy",
    "adj"
   ],
   [
    "automatas de banco",
    "cash machines, ATMs",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Reasons and purposes",
   "summary": "**per** before a verb gives a purpose: Multe persones usa automatas de banco per retira mone (Many people use ATMs to withdraw money).",
   "body": [
    "**perce** asks 'why?': **Perce esuanes aplaudi a la fini de filmas?** (Why do Americans clap at the end of movies?). The same word answers with 'because': **Acel es perce tu es un traficor de drogas** (That's because you're a drug dealer).",
    "**car** also means 'because', and it is handy for contrasting two reasons: **Nos fa esta, no car lo es fasil, ma car nos ia crede ce lo va es fasil** (We do this not because it is easy, but because we thought it would be easy).",
    "To say what something is for, put **per** directly before a verb: **Multe persones usa automatas de banco per retira mone** (Many people use ATMs to withdraw money), **Me ave prestas per studia** (I have student loans, literally loans for studying).",
    "A purpose can be longer and more technical in the same pattern: **Ran ia conserva la composada nonidrosa en un contenador selida per preveni la asorbe de umidia** (Ran stored the anhydrous compound in a sealed container to prevent moisture absorption)."
   ],
   "ex": [
    [
     "Perce esuanes aplaudi a la fini de filmas?",
     "Why do Americans clap at the end of movies?"
    ],
    [
     "Nos fa esta, no car lo es fasil, ma car nos ia crede ce lo va es fasil.",
     "We do this not because it is easy, but because we thought it would be easy."
    ],
    [
     "Multe persones usa automatas de banco per retira mone.",
     "Many people use ATMs to withdraw money."
    ],
    [
     "Me ave prestas per studia.",
     "I have student loans."
    ],
    [
     "Manca de dormi pote ave un efeto negativa sur tua sania.",
     "Lack of sleep can have a negative effect on your health."
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: Many people use ATMs to withdraw money.",
     [
      "Multe persones usa automatas de banco per retira mone."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Why are puppies so cute?",
     [
      "Perce canetas es tan dulse?"
     ]
    ],
    [
     "Say in Lingua Franca Nova: Why do Americans clap at the end of movies?",
     [
      "Perce esuanes aplaudi a la fini de filmas?"
     ]
    ],
    [
     "Say in Lingua Franca Nova: Lack of sleep can have a negative effect on your health.",
     [
      "Manca de dormi pote ave un efeto negativa sur tua sania."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I have student loans.",
     [
      "Me ave prestas per studia."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the bank",
   "lines": [
    [
     "A",
     "Perce tu vade a la banco?",
     "Why are you going to the bank?"
    ],
    [
     "B",
     "Me vade per retira mone.",
     "I'm going to withdraw money."
    ],
    [
     "A",
     "Perce?",
     "Why?"
    ],
    [
     "B",
     "Me ave prestas per studia.",
     "I have student loans."
    ],
    [
     "A",
     "Manca de mone pote ave un efeto negativa sur tua sania.",
     "Lack of money can have a negative effect on your health."
    ],
    [
     "B",
     "Cisa tu es coreta.",
     "Maybe you're right."
    ]
   ],
   "qs": [
    {
     "q": "Why is B going to the bank?",
     "a": [
      "to withdraw money",
      "to get money"
     ]
    },
    {
     "q": "Why does B need money?",
     "a": [
      "student loans",
      "B has student loans"
     ]
    }
   ]
  },
  "text": {
   "title": "Why we do things",
   "kind": "Opinion",
   "paras": [
    [
     "Perce esuanes aplaudi a la fini de filmas? Perce canetas es tan dulse?",
     "Why do Americans clap at the end of movies? Why are puppies so cute?"
    ],
    [
     "Nos fa esta, no car lo es fasil, ma car nos ia crede ce lo va es fasil. Multe persones usa automatas de banco per retira mone.",
     "We do this not because it is easy, but because we thought it would be easy. Many people use ATMs to withdraw money."
    ],
    [
     "Me core per 10 cilometres a cada dia. Manca de dormi pote ave un efeto negativa sur tua sania.",
     "I run 10 kilometers every day. Lack of sleep can have a negative effect on your health."
    ]
   ],
   "qs": [
    {
     "q": "According to the text, why do we do this?",
     "a": [
      "because we thought it would be easy",
      "we thought it would be easy"
     ]
    },
    {
     "q": "What can lack of sleep affect?",
     "a": [
      "your health",
      "health"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph about something you do regularly. Say what you do, why you do it and what you use something for. Include at least one reason with perce or car and one purpose with per before a verb.",
   "sub": "A good answer names a habit, gives at least two reasons, contrasts them with no car ..., ma car ..., and uses per + verb for a purpose.",
   "use": [
    "perce",
    "car",
    "retira"
   ],
   "model": [
    "Me core per 10 cilometres a cada dia. Perce? Manca de dormi pote ave un efeto negativa sur tua sania. Me ave prestas per studia, e me usa automatas de banco per retira mone. Me fa esta, no car lo es fasil, ma car me crede ce lo es bon.",
    "The model asks and answers perce, contrasts two reasons with no car ..., ma car ..., and uses per + verb for purposes."
   ]
  }
 },
 {
  "level": "B2",
  "title": "If only: ta and ia ta",
  "goal": "I can talk about wishes and unreal situations with ta, ia ta and desira.",
  "can": [
   "I can express a wish with Me ta vole ce ... ta ... and Me desira ce ... ta ....",
   "I can say what would have happened with ia ta.",
   "I can make an imagined offer with E si ... ta ...?"
  ],
  "words": [
   [
    "ta vole ce",
    "would like that, wish that",
    "phrase"
   ],
   [
    "ia ta",
    "would have",
    "particle"
   ],
   [
    "vinse",
    "win",
    "v"
   ],
   [
    "teleporta",
    "teleport",
    "v"
   ],
   [
    "castores",
    "beavers",
    "n"
   ],
   [
    "real",
    "real",
    "adj"
   ],
   [
    "maladi",
    "get sick",
    "v"
   ],
   [
    "enfantes",
    "children",
    "n"
   ],
   [
    "intendes",
    "goals, intentions",
    "n"
   ],
   [
    "susede",
    "succeed",
    "v"
   ]
  ],
  "grammar": {
   "title": "Wishes and unreal situations with ta",
   "summary": "**ia ta** describes what would have happened: Bernie ia ta vinse (Bernie would have won).",
   "body": [
    "The marker **ta** before a verb presents the action as imagined rather than real, like English 'would': **Me ta vole ce castores ta es real** (I wish beavers were real). Notice that ta appears both on the wish and inside the wished clause.",
    "Combine **ia** and **ta** for an unreal past, 'would have': **Bernie ia ta vinse** (Bernie would have won). The same pair appears inside a wish about the past: **Me ta vole ce me ia ta nase un om** (I wish I'd been born a man).",
    "**desira** also expresses wishes. It can take a verb directly, **Me desira no ave enfantes** (I wish I didn't have any children), or a ce clause with ta: **Me desira ce nos ta pote teleporta** (I wish we could teleport).",
    "Ta also appears in a real condition when the result is hypothetical: **Si tua intendes es mal, perce me ta vole ce tu susede los?** (If your goals are bad, why would I want you to succeed in them?). For a past possibility the course places **posible** after the verb: **Los ia maladi posible** (They might have gotten sick)."
   ],
   "ex": [
    [
     "Bernie ia ta vinse.",
     "Bernie would have won."
    ],
    [
     "Me ta vole ce castores ta es real.",
     "I wish beavers were real."
    ],
    [
     "Me desira ce nos ta pote teleporta.",
     "I wish we could teleport."
    ],
    [
     "Me ta vole ce me ia ta nase un om.",
     "I wish I'd been born a man."
    ],
    [
     "Los ia maladi posible.",
     "They might have gotten sick."
    ],
    [
     "Si tua intendes es mal, perce me ta vole ce tu susede los?",
     "If your goals are bad, why would I want you to succeed in them?"
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: Bernie would have won.",
     [
      "Bernie ia ta vinse."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I wish beavers were real.",
     [
      "Me ta vole ce castores ta es real."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I wish we could teleport.",
     [
      "Me desira ce nos ta pote teleporta."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Where do you wish to go?",
     [
      "A do tu desira vade?"
     ]
    ],
    [
     "Say in Lingua Franca Nova: They might have gotten sick.",
     [
      "Los ia maladi posible."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A trip we cannot afford",
   "lines": [
    [
     "A",
     "A do tu desira vade?",
     "Where do you wish to go?"
    ],
    [
     "B",
     "Me desira vade a Kyoto.",
     "I wish to go to Kyoto."
    ],
    [
     "A",
     "Me desira ce nos ta pote teleporta.",
     "I wish we could teleport."
    ],
    [
     "B",
     "Me ta vole ce tu ta veni.",
     "I would like you to come."
    ],
    [
     "A",
     "Me ta veni, ma me ave prestas per studia.",
     "I would come, but I have student loans."
    ],
    [
     "B",
     "E si me ta paia?",
     "And what if I paid?"
    ],
    [
     "A",
     "Alora me ta veni!",
     "Then I would come!"
    ]
   ],
   "qs": [
    {
     "q": "Where does B wish to go?",
     "a": [
      "Kyoto",
      "to Kyoto"
     ]
    },
    {
     "q": "Why is A hesitant to come?",
     "a": [
      "student loans",
      "A has student loans"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "It was stolen: deveni and participles",
  "goal": "I can report what happened to someone or something with deveni or es and a participle, and make impersonal statements with on.",
  "can": [
   "I can report an event with ia deveni and a participle ending in -da.",
   "I can describe a resulting state with es and a participle.",
   "I can name the agent with par and speak impersonally with on."
  ],
  "words": [
   [
    "deveni",
    "become",
    "v"
   ],
   [
    "arestada",
    "arrested",
    "adj"
   ],
   [
    "lansada",
    "launched",
    "adj"
   ],
   [
    "furada",
    "stolen",
    "adj"
   ],
   [
    "elejada",
    "chosen",
    "adj"
   ],
   [
    "levada",
    "promoted, raised",
    "adj"
   ],
   [
    "ferida",
    "wounded",
    "adj"
   ],
   [
    "trapida",
    "trapped",
    "adj"
   ],
   [
    "on",
    "one, people in general",
    "n"
   ],
   [
    "influeda",
    "influenced",
    "adj"
   ],
   [
    "anunsias",
    "advertising, advertisements",
    "n"
   ],
   [
    "reconoseda",
    "recognized",
    "adj"
   ],
   [
    "roceto",
    "rocket",
    "n"
   ]
  ],
  "grammar": {
   "title": "Passive and impersonal statements",
   "summary": "**ia deveni** plus a participle reports what happened to someone: Tom ia deveni arestada (Tom was arrested).",
   "body": [
    "Participles in the course end in **-da**: **arestada** (arrested), **lansada** (launched), **furada** (stolen), **elejada** (chosen). Since **deveni** means 'become' (**Nos ia deveni catolicas**, We became Catholics), **ia deveni** with a participle reports the change: **Tom ia deveni arestada** (Tom was arrested), **La roceto ia deveni lansada** (The rocket launched).",
    "With **es** instead of deveni, the participle describes the resulting state: **Tom es ferida** (Tom is wounded), **Tom ia es trapida** (Tom was trapped).",
    "The doer, when mentioned, is introduced with **par**: **La enfantes es fasil influeda par la anunsias** (Children are easily influenced by advertising).",
    "Another way to avoid naming the doer is the impersonal subject **on**: **On debe ajunta un culiereta de zucar** (You must add a teaspoon of sugar). Formal statements combine both devices: **No es noncoreta dise ce xace es un sporte: lo es reconoseda como tal** (It is not wrong to say that chess is a sport: it is recognized as such)."
   ],
   "ex": [
    [
     "Tom ia deveni arestada.",
     "Tom was arrested."
    ],
    [
     "La roceto ia deveni lansada.",
     "The rocket launched."
    ],
    [
     "Lo ia deveni furada.",
     "It's been stolen."
    ],
    [
     "Me ia deveni levada.",
     "I got promoted."
    ],
    [
     "Tom es ferida.",
     "Tom is wounded."
    ],
    [
     "La enfantes es fasil influeda par la anunsias.",
     "Children are easily influenced by advertising."
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: Tom was arrested.",
     [
      "Tom ia deveni arestada."
     ]
    ],
    [
     "Say in Lingua Franca Nova: It's been stolen.",
     [
      "Lo ia deveni furada."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I got promoted.",
     [
      "Me ia deveni levada."
     ]
    ],
    [
     "Say in Lingua Franca Nova: He got chosen.",
     [
      "El ia deveni elejada."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Children are easily influenced by advertising.",
     [
      "La enfantes es fasil influeda par la anunsias."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Tom was trapped.",
     [
      "Tom ia es trapida."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The missing bike",
   "lines": [
    [
     "A",
     "Do es mea bisicle?",
     "Where's my bike?"
    ],
    [
     "B",
     "Lo ia deveni furada.",
     "It's been stolen."
    ],
    [
     "A",
     "Ai, tan deplorable!",
     "Oh, how awful!"
    ],
    [
     "B",
     "Ma Tom ia deveni arestada.",
     "But Tom was arrested."
    ],
    [
     "A",
     "Tom? Me ia labora per Tom!",
     "Tom? I've worked for Tom!"
    ],
    [
     "B",
     "On dise ce el es un mentor bonparlante.",
     "They say he's a smooth-talking liar."
    ]
   ],
   "qs": [
    {
     "q": "What happened to A's bike?",
     "a": [
      "it was stolen",
      "stolen"
     ]
    },
    {
     "q": "What happened to Tom?",
     "a": [
      "he was arrested",
      "arrested"
     ]
    }
   ]
  },
  "text": {
   "title": "News in brief",
   "kind": "Article",
   "paras": [
    [
     "La roceto ia deveni lansada. Tom ia deveni arestada.",
     "The rocket launched. Tom was arrested."
    ],
    [
     "La enfantes es fasil influeda par la anunsias. Considera la fatos.",
     "Children are easily influenced by advertising. Consider the facts."
    ],
    [
     "No es noncoreta dise ce xace es un sporte: lo es reconoseda como tal. Bu Xiandji es un de la Grande Mestres jonguo plu talentosa.",
     "It is not wrong to say that chess is a sport: it is recognized as such. Bu Xiangzhi is one of the most talented Chinese Grand Masters."
    ]
   ],
   "qs": [
    {
     "q": "Who is easily influenced by advertising?",
     "a": [
      "children"
     ]
    },
    {
     "q": "What is chess recognized as?",
     "a": [
      "a sport",
      "sport"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Even so: an tal and ancora",
  "goal": "I can express contrast and concession with ma, an tal and ancora.",
  "can": [
   "I can say something continues with ancora.",
   "I can concede and continue with an tal.",
   "I can contrast two things with ma: soma ma no subtrae."
  ],
  "words": [
   [
    "an tal",
    "still, even so",
    "phrase"
   ],
   [
    "ancora",
    "still",
    "adv"
   ],
   [
    "ma",
    "but",
    "conj"
   ],
   [
    "proba",
    "try",
    "v"
   ],
   [
    "paranoica",
    "paranoid",
    "adj"
   ],
   [
    "nonsposada",
    "single, unmarried",
    "adj"
   ],
   [
    "nonusual",
    "unusual, different",
    "adj"
   ],
   [
    "no cosa plu ca",
    "merely, nothing more than",
    "phrase"
   ],
   [
    "soma",
    "addition",
    "n"
   ],
   [
    "subtrae",
    "subtraction",
    "n"
   ],
   [
    "comensor",
    "beginner",
    "n"
   ]
  ],
  "grammar": {
   "title": "Contrast and concession",
   "summary": "**an tal** concedes a point and carries on: Me proba an tal (I still try).",
   "body": [
    "**ma** joins two contrasting ideas: **Me gusta soma ma no subtrae** (I like addition but not subtraction). It can also open a sentence, as in **Ma ancora, me es estrema orgulosa** (Nevertheless, I'm extremely proud).",
    "**ancora** says that a situation continues. It can follow the verb, **Mea testa dole ancora** (My head still hurts), or stand before what is described: **Me es ancora un comensor** (I'm still a beginner), **Esce el es ancora nonsposada?** (Is he still single?).",
    "**an tal** ('even so') concedes that something might have changed things but did not. It can open the sentence, **An tal, me es paranoica** (I'm still paranoid), or close it: **Me proba an tal** (I still try).",
    "To downplay a difference, the course uses **no cosa plu ca**: **Los es no cosa plu ca nonusual** (They are merely different)."
   ],
   "ex": [
    [
     "Me gusta soma ma no subtrae.",
     "I like addition but not subtraction."
    ],
    [
     "Mea testa dole ancora.",
     "My head still hurts."
    ],
    [
     "Esce el es ancora nonsposada?",
     "Is he still single?"
    ],
    [
     "An tal, me es paranoica.",
     "I'm still paranoid."
    ],
    [
     "Me proba an tal.",
     "I still try."
    ],
    [
     "Los es no cosa plu ca nonusual.",
     "They are merely different."
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: I like addition but not subtraction.",
     [
      "Me gusta soma ma no subtrae."
     ]
    ],
    [
     "Say in Lingua Franca Nova: My head still hurts.",
     [
      "Mea testa dole ancora."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Is he still single?",
     [
      "Esce el es ancora nonsposada?"
     ]
    ],
    [
     "Say in Lingua Franca Nova: I still try.",
     [
      "Me proba an tal."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I'm still a beginner.",
     [
      "Me es ancora un comensor."
     ]
    ],
    [
     "Say in Lingua Franca Nova: They are merely different.",
     [
      "Los es no cosa plu ca nonusual."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Late-night study",
   "lines": [
    [
     "A",
     "Tu es ancora asi?",
     "Are you still here?"
    ],
    [
     "B",
     "Me studia. Me es ancora un comensor.",
     "I'm studying. I'm still a beginner."
    ],
    [
     "A",
     "Ma tu studia a cada dia!",
     "But you study every day!"
    ],
    [
     "B",
     "Ma mea testa dole ancora.",
     "But my head still hurts."
    ],
    [
     "A",
     "An tal, tu es multe bon.",
     "Even so, you're very good."
    ],
    [
     "B",
     "An tal, me es paranoica.",
     "I'm still paranoid."
    ]
   ],
   "qs": [
    {
     "q": "What is B doing?",
     "a": [
      "studying"
     ]
    },
    {
     "q": "What still hurts?",
     "a": [
      "B's head",
      "head",
      "the head"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Maybe or definitely: cisa, probable, serta",
  "goal": "I can express degrees of certainty and draw conclusions with cisa, probable, sin duta and serta.",
  "can": [
   "I can say maybe with cisa and probably with probable.",
   "I can draw a firm conclusion with sin duta and say definitely with serta.",
   "I can say I am not sure whether with no es serta esce ... o no."
  ],
  "words": [
   [
    "cisa",
    "maybe",
    "adv"
   ],
   [
    "probable",
    "probably",
    "adv"
   ],
   [
    "sin duta",
    "without doubt, must be",
    "phrase"
   ],
   [
    "serta",
    "sure, definitely",
    "adj"
   ],
   [
    "oia",
    "hear",
    "v"
   ],
   [
    "povre",
    "poor",
    "adj"
   ],
   [
    "loco",
    "insane, crazy",
    "adj"
   ],
   [
    "tro",
    "too",
    "adv"
   ],
   [
    "vea",
    "old",
    "adj"
   ],
   [
    "suspeta",
    "suspect",
    "v"
   ],
   [
    "preparada",
    "ready",
    "adj"
   ],
   [
    "me suspeta ce si",
    "I suspect so",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Deduction and probability",
   "summary": "**sin duta** draws a firm conclusion: Sin duta los es multe povre (They must be very poor).",
   "body": [
    "For a possibility, open with **cisa**, 'maybe': **Cisa tu es coreta** (Maybe you're right), **Cisa me ave lo** (Maybe I have it).",
    "For a likely conclusion, place **probable** after the verb: **Tom es probable loco** (Tom is probably insane), **Me es probable tro vea** (I'm probably too old).",
    "For a confident deduction, English often says 'must'. The course offers two ways that are both glossed 'They must be very poor': **Sin duta los es multe povre** (literally 'without doubt they are very poor') and **Los es probable multe povre**.",
    "To stress certainty about an action, put **serta** after the verb: **El ia oia serta me** (He definitely heard me). With negation it expresses doubt: **Me no es serta esce Tom es preparada o no** (I'm not sure whether Tom is ready or not)."
   ],
   "ex": [
    [
     "Cisa tu es coreta.",
     "Maybe you're right."
    ],
    [
     "Tom es probable loco.",
     "Tom is probably insane."
    ],
    [
     "Sin duta los es multe povre.",
     "They must be very poor."
    ],
    [
     "El ia oia serta me.",
     "He definitely heard me."
    ],
    [
     "Me no es serta esce Tom es preparada o no.",
     "I'm not sure whether Tom is ready or not."
    ],
    [
     "Me suspeta ce si.",
     "I suspect so."
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: Maybe you're right.",
     [
      "Cisa tu es coreta."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Tom is probably insane.",
     [
      "Tom es probable loco."
     ]
    ],
    [
     "Say in Lingua Franca Nova: He definitely heard me.",
     [
      "El ia oia serta me."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I'm probably too old.",
     [
      "Me es probable tro vea."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I'm not sure whether Tom is ready or not.",
     [
      "Me no es serta esce Tom es preparada o no."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Maybe I have it.",
     [
      "Cisa me ave lo."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Where is Tom?",
   "lines": [
    [
     "A",
     "Esce Tom ia oia me?",
     "Did Tom hear me?"
    ],
    [
     "B",
     "El ia oia serta tu.",
     "He definitely heard you."
    ],
    [
     "A",
     "Me no es serta esce Tom es preparada o no.",
     "I'm not sure whether Tom is ready or not."
    ],
    [
     "B",
     "Tom es probable loco.",
     "Tom is probably insane."
    ],
    [
     "A",
     "Cisa tu es coreta.",
     "Maybe you're right."
    ],
    [
     "B",
     "Me suspeta ce si.",
     "I suspect so."
    ]
   ],
   "qs": [
    {
     "q": "How sure is B that Tom heard A?",
     "a": [
      "certain",
      "definitely",
      "very sure"
     ]
    },
    {
     "q": "What is A unsure about?",
     "a": [
      "whether Tom is ready",
      "if Tom is ready"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend has not arrived for an appointment. Write a short message to another friend speculating about what has happened. Show different degrees of certainty: something that is possible, something that is probable and something you are sure about.",
   "sub": "A good answer uses cisa for a possibility, probable or sin duta for a likely conclusion, and serta for certainty, and keeps them clearly distinct.",
   "use": [
    "cisa",
    "serta",
    "sin duta"
   ],
   "model": [
    "Me no es serta esce Tom es preparada o no. Cisa el es ancora en la casa. El ia oia serta me. Sin duta el ia perde sua claves. Tom es probable loco!",
    "The model moves from doubt to possibility, certainty and a firm deduction, each with its own marker."
   ]
  }
 },
 {
  "level": "C1",
  "title": "It seems: lo pare ce",
  "goal": "I can hedge claims and attribute views with lo pare ce, lo pare and parente.",
  "can": [
   "I can soften a claim with Lo pare ce followed by a clause.",
   "I can give my stance with Lo pare ... per me.",
   "I can mark hearsay with parente."
  ],
  "words": [
   [
    "lo pare ce",
    "it seems that",
    "phrase"
   ],
   [
    "parente",
    "apparently",
    "adv"
   ],
   [
    "evidente",
    "obvious",
    "adj"
   ],
   [
    "lojical",
    "logical",
    "adj"
   ],
   [
    "normal",
    "normal",
    "adj"
   ],
   [
    "erante",
    "wrong, mistaken",
    "adj"
   ],
   [
    "fame",
    "hungry",
    "adj"
   ],
   [
    "conose",
    "know (a person)",
    "v"
   ],
   [
    "posa",
    "position",
    "n"
   ],
   [
    "tenable",
    "tenable",
    "adj"
   ],
   [
    "per me",
    "to me",
    "phrase"
   ],
   [
    "seria",
    "seriously",
    "adv"
   ],
   [
    "ironia",
    "irony",
    "n"
   ]
  ],
  "grammar": {
   "title": "Hedging and stance with pare",
   "summary": "**Lo pare ce** softens a claim: Lo pare ce Tom es erante (It seems Tom is wrong).",
   "body": [
    "The verb **pare** means 'seem'. With the dummy subject **lo** and **ce**, it presents a whole claim as an impression rather than a fact: **Lo pare ce el es fame** (It seems he's hungry), **Lo pare ce Tom es erante** (It seems Tom is wrong).",
    "Followed by an adjective, **lo pare** judges a situation: **Lo pare multe normal** (It seems very normal). Adding **per me** marks the judgement as your own: **Lo pare evidente per me** (It seems obvious to me), **Lo pare lojical per me** (It seems logical to me).",
    "To report something you have been told rather than concluded yourself, the course uses the adverb **parente**, 'apparently', after es: **Me es parente tro vea** (I'm apparently too old).",
    "Hedging contrasts with a direct verdict, which states the point without pare: **Tua posa no es tenable** (Your position isn't tenable). Tone matters as well: **Me no pote prende tu como seria si tu usa la parola \"satanal\" o \"demonal\" sin ironia** (I can't take you seriously if you use the word \"satanic\" or \"demonic\" unironically)."
   ],
   "ex": [
    [
     "Lo pare ce el es fame.",
     "It seems he's hungry."
    ],
    [
     "Lo pare ce Tom es erante.",
     "It seems Tom is wrong."
    ],
    [
     "Lo pare evidente per me.",
     "It seems obvious to me."
    ],
    [
     "Lo pare lojical per me.",
     "It seems logical to me."
    ],
    [
     "Me es parente tro vea.",
     "I'm apparently too old."
    ],
    [
     "Lo pare ce Tom conose Mary.",
     "It seems Tom knows Mary."
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: It seems he's hungry.",
     [
      "Lo pare ce el es fame."
     ]
    ],
    [
     "Say in Lingua Franca Nova: It seems Tom is wrong.",
     [
      "Lo pare ce Tom es erante."
     ]
    ],
    [
     "Say in Lingua Franca Nova: It seems obvious to me.",
     [
      "Lo pare evidente per me."
     ]
    ],
    [
     "Say in Lingua Franca Nova: It seems logical to me.",
     [
      "Lo pare lojical per me."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I'm apparently too old.",
     [
      "Me es parente tro vea."
     ]
    ],
    [
     "Say in Lingua Franca Nova: It seems very normal.",
     [
      "Lo pare multe normal."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A difference of opinion",
   "lines": [
    [
     "A",
     "Lo pare ce Tom es erante.",
     "It seems Tom is wrong."
    ],
    [
     "B",
     "Perce? Lo pare lojical per me.",
     "Why? It seems logical to me."
    ],
    [
     "A",
     "Tua posa no es tenable.",
     "Your position isn't tenable."
    ],
    [
     "B",
     "Lo pare evidente per me ce Tom es coreta.",
     "It seems obvious to me that Tom is right."
    ],
    [
     "A",
     "Me no pote prende tu como seria.",
     "I can't take you seriously."
    ],
    [
     "B",
     "Me es parente tro vea.",
     "I'm apparently too old."
    ]
   ],
   "qs": [
    {
     "q": "What is A's impression of Tom?",
     "a": [
      "that Tom is wrong",
      "Tom seems wrong"
     ]
    },
    {
     "q": "How does Tom's view seem to B?",
     "a": [
      "logical",
      "obvious"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Never trust: nunca and focus",
  "goal": "I can give emphatic advice with nunca and focus on a person with lo ia es ... ci.",
  "can": [
   "I can give a strong prohibition with nunca before or after the verb.",
   "I can single out a person with Lo ia es el ci ....",
   "I can open a contrast with Ma ancora and intensify with estrema."
  ],
  "words": [
   [
    "nunca",
    "never",
    "adv"
   ],
   [
    "fida",
    "trust",
    "v"
   ],
   [
    "politiciste",
    "politician",
    "n"
   ],
   [
    "asosia",
    "associate",
    "v"
   ],
   [
    "oblida",
    "forget",
    "v"
   ],
   [
    "aprendor",
    "learner",
    "n"
   ],
   [
    "a un ves",
    "once",
    "phrase"
   ],
   [
    "veria",
    "truth",
    "n"
   ],
   [
    "conveninte",
    "expedient, convenient",
    "adj"
   ],
   [
    "estrema",
    "extremely",
    "adv"
   ],
   [
    "orgulosa",
    "proud",
    "adj"
   ],
   [
    "ma ancora",
    "nevertheless",
    "phrase"
   ],
   [
    "rompe",
    "break",
    "v"
   ],
   [
    "fenetra",
    "window",
    "n"
   ]
  ],
  "grammar": {
   "title": "Emphasis, focus and maxims",
   "summary": "**Lo ia es el ci** puts the focus on a person: Lo ia es el ci ia rompe la fenetra ier (It was him that broke the window yesterday).",
   "body": [
    "**nunca** turns an instruction into a firm prohibition. The course shows it after the verb, **Fida nunca un politiciste** (Never trust a politician), **Menti nunca si la veria es plu conveninte** (Never lie if the truth is more expedient), and also before it: **Nunca asosia con mal xicos** (Never associate with bad fellows).",
    "To single out who did something, wrap the person in **Lo ia es ... ci**: **Lo ia es el ci ia rompe la fenetra ier** (It was him that broke the window yesterday). The relative ci from B1 does the linking.",
    "A general maxim can also be framed with **Ta ce on no ...**: **Ta ce on no cambia un ecipo vinsor** (Never change a winning team).",
    "For a concessive turn with emphasis, open with **Ma ancora** and intensify the adjective with **estrema**: **Ma ancora, me es estrema orgulosa** (Nevertheless, I'm extremely proud)."
   ],
   "ex": [
    [
     "Fida nunca un politiciste.",
     "Never trust a politician."
    ],
    [
     "Nunca asosia con mal xicos.",
     "Never associate with bad fellows."
    ],
    [
     "Menti nunca si la veria es plu conveninte.",
     "Never lie if the truth is more expedient."
    ],
    [
     "Lo ia es el ci ia rompe la fenetra ier.",
     "It was him that broke the window yesterday."
    ],
    [
     "Nunca oblida ce ance tu ia es un aprendor a un ves.",
     "Never forget that you too were once a learner."
    ],
    [
     "Ma ancora, me es estrema orgulosa.",
     "Nevertheless, I'm extremely proud."
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: Never trust a politician.",
     [
      "Fida nunca un politiciste."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Never associate with bad fellows.",
     [
      "Nunca asosia con mal xicos."
     ]
    ],
    [
     "Say in Lingua Franca Nova: It was him that broke the window yesterday.",
     [
      "Lo ia es el ci ia rompe la fenetra ier."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Never forget that you too were once a learner.",
     [
      "Nunca oblida ce ance tu ia es un aprendor a un ves."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Nevertheless, I'm extremely proud.",
     [
      "Ma ancora, me es estrema orgulosa."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Never change a winning team.",
     [
      "Ta ce on no cambia un ecipo vinsor."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The broken window",
   "lines": [
    [
     "A",
     "Ci ia rompe la fenetra?",
     "Who broke the window?"
    ],
    [
     "B",
     "Lo ia es el ci ia rompe la fenetra ier.",
     "It was him that broke the window yesterday."
    ],
    [
     "A",
     "Tom? Ma el es multe onesta!",
     "Tom? But he's very honest!"
    ],
    [
     "B",
     "Nunca asosia con mal xicos.",
     "Never associate with bad fellows."
    ],
    [
     "A",
     "El ia confesa lo.",
     "He admitted it."
    ],
    [
     "B",
     "Menti nunca si la veria es plu conveninte.",
     "Never lie if the truth is more expedient."
    ]
   ],
   "qs": [
    {
     "q": "When was the window broken?",
     "a": [
      "yesterday"
     ]
    },
    {
     "q": "What did Tom do afterwards?",
     "a": [
      "he admitted it",
      "admitted it",
      "confessed"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "First and finally: prima, final, a fini",
  "goal": "I can organise a narrative or an argument with prima, final, a fini and pos.",
  "can": [
   "I can open a sequence with Prima.",
   "I can close it with final or a fini in different positions.",
   "I can mark what came before with pos and a noun."
  ],
  "words": [
   [
    "prima",
    "first",
    "adv"
   ],
   [
    "final",
    "finally",
    "adv"
   ],
   [
    "a fini",
    "finally, in the end",
    "phrase"
   ],
   [
    "regli",
    "draw (a line)",
    "v"
   ],
   [
    "linia",
    "line",
    "n"
   ],
   [
    "emerji",
    "emerge",
    "v"
   ],
   [
    "ateni",
    "achieve",
    "v"
   ],
   [
    "goles",
    "goals",
    "n"
   ],
   [
    "declara",
    "declare",
    "v"
   ],
   [
    "sesaspara",
    "truce, ceasefire",
    "n"
   ],
   [
    "convinse",
    "persuade",
    "v"
   ],
   [
    "pos",
    "after",
    "prep"
   ],
   [
    "discute",
    "discussion",
    "n"
   ]
  ],
  "grammar": {
   "title": "Organising what you say",
   "summary": "**Prima** opens a sequence: Prima, regli un linia de A a B (First of all, draw a line from A to B).",
   "body": [
    "Open a sequence of steps or events with **prima**, set off by a comma: **Prima, regli un linia de A a B** (First of all, draw a line from A to B).",
    "**final** closes a sequence, and the course shows it in three positions: after the verb, **Diego ia emerji final** (Diego finally emerged); before ia, **Nos final ia susede convinse el** (We finally managed to persuade her); and at the end after a comma, **Los ia declara un sesaspara, final** (They declared a truce, finally).",
    "The phrase **a fini** does the same job and can sit between the verb and its object: **El ia ateni a fini sua goles** (He finally achieved his goals).",
    "To say what came before, use **pos** with a noun phrase: **Nos ia ariva a un acorda pos du oras de discute** (We arrived at an agreement after two hours' discussion)."
   ],
   "ex": [
    [
     "Prima, regli un linia de A a B.",
     "First of all, draw a line from A to B."
    ],
    [
     "Diego ia emerji final.",
     "Diego finally emerged."
    ],
    [
     "Nos final ia susede convinse el.",
     "We finally managed to persuade her."
    ],
    [
     "Los ia declara un sesaspara, final.",
     "They declared a truce, finally."
    ],
    [
     "El ia ateni a fini sua goles.",
     "He finally achieved his goals."
    ],
    [
     "Nos ia ariva a un acorda pos du oras de discute.",
     "We arrived at an agreement after two hours' discussion."
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: First of all, draw a line from A to B.",
     [
      "Prima, regli un linia de A a B."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Diego finally emerged.",
     [
      "Diego ia emerji final."
     ]
    ],
    [
     "Say in Lingua Franca Nova: We finally managed to persuade her.",
     [
      "Nos final ia susede convinse el."
     ]
    ],
    [
     "Say in Lingua Franca Nova: They declared a truce, finally.",
     [
      "Los ia declara un sesaspara, final."
     ]
    ],
    [
     "Say in Lingua Franca Nova: He finally achieved his goals.",
     [
      "El ia ateni a fini sua goles."
     ]
    ],
    [
     "Say in Lingua Franca Nova: We arrived at an agreement after two hours' discussion.",
     [
      "Nos ia ariva a un acorda pos du oras de discute."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "After the negotiation",
   "lines": [
    [
     "A",
     "Nos final ia susede convinse el.",
     "We finally managed to persuade her."
    ],
    [
     "B",
     "Ie!",
     "Yay!"
    ],
    [
     "A",
     "Nos ia ariva a un acorda pos du oras de discute.",
     "We arrived at an agreement after two hours' discussion."
    ],
    [
     "B",
     "El ia ateni a fini sua goles.",
     "She finally achieved her goals."
    ],
    [
     "A",
     "Lo ia es alga formal.",
     "It was pretty solemn."
    ],
    [
     "B",
     "Ma ancora, me es estrema orgulosa.",
     "Nevertheless, I'm extremely proud."
    ]
   ],
   "qs": [
    {
     "q": "How long did the discussion last?",
     "a": [
      "two hours"
     ]
    },
    {
     "q": "How was the occasion, according to A?",
     "a": [
      "pretty solemn",
      "solemn",
      "formal"
     ]
    }
   ]
  },
  "text": {
   "title": "The long meeting",
   "kind": "Story",
   "paras": [
    [
     "Nos ia ariva a un acorda pos du oras de discute. Lo ia es alga formal.",
     "We arrived at an agreement after two hours' discussion. It was pretty solemn."
    ],
    [
     "Los ia declara un sesaspara, final. Nos final ia susede convinse el.",
     "They declared a truce, finally. We finally managed to persuade her."
    ],
    [
     "Diego ia emerji final. El ia ateni a fini sua goles.",
     "Diego finally emerged. He finally achieved his goals."
    ]
   ],
   "qs": [
    {
     "q": "What did they declare?",
     "a": [
      "a truce",
      "truce"
     ]
    },
    {
     "q": "Who finally emerged?",
     "a": [
      "Diego"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "I don't agree: me no acorda con",
  "goal": "I can concede a point and disagree politely or firmly with me no pensa ce, me no acorda con and no ... cualce.",
  "can": [
   "I can disagree softly with Me no pensa ce ....",
   "I can disagree firmly with no ... cualce.",
   "I can concede with Cisa tu es coreta, ma ...."
  ],
  "words": [
   [
    "acorda con",
    "agree with",
    "phrase"
   ],
   [
    "argumenta",
    "argument",
    "n"
   ],
   [
    "convinsente",
    "convincing",
    "adj"
   ],
   [
    "cualce",
    "at all, any",
    "adv"
   ],
   [
    "investi",
    "investment",
    "n"
   ],
   [
    "difere",
    "difference",
    "n"
   ],
   [
    "entre",
    "between",
    "prep"
   ],
   [
    "perfeta",
    "perfect",
    "adj"
   ],
   [
    "no person",
    "nobody",
    "phrase"
   ],
   [
    "tolera",
    "tolerance",
    "n"
   ],
   [
    "asoluta",
    "absolute",
    "adj"
   ],
   [
    "detruosa",
    "ruinous, destructive",
    "adj"
   ],
   [
    "sosia",
    "society",
    "n"
   ],
   [
    "tolerante",
    "tolerant",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Conceding and disagreeing politely",
   "summary": "Negating the thinking verb softens disagreement: Me no pensa ce acel es un bon investi (I don't think that that's a good investment).",
   "body": [
    "The gentlest way to disagree is to negate your own thinking rather than the other person's claim: **Me no pensa ce acel es un bon investi** (I don't think that that's a good investment).",
    "A direct statement of disagreement uses **acorda con**: **Me no acorda con Ted Kaczynski** (I don't agree with Ted Kaczynski).",
    "For a firm rejection, add **cualce** after no to mean 'not at all': **Tua argumenta no es cualce convinsente** (Your argument isn't convincing at all).",
    "Before disagreeing, you can concede with tools from earlier units, **Cisa tu es coreta** (Maybe you're right), then turn with **ma**. A general concession sounds like **No person es perfeta** (Nobody's perfect), and a clarifying question keeps the discussion precise: **Cual es la difere entre djinis e demones?** (What's the difference between djinn and demons?)."
   ],
   "ex": [
    [
     "Me no pensa ce acel es un bon investi.",
     "I don't think that that's a good investment."
    ],
    [
     "Me no acorda con Ted Kaczynski.",
     "I don't agree with Ted Kaczynski."
    ],
    [
     "Tua argumenta no es cualce convinsente.",
     "Your argument isn't convincing at all."
    ],
    [
     "Tolera asoluta es detruosa a un sosia tolerante.",
     "Absolute tolerance is ruinous to a tolerant society."
    ],
    [
     "No person es perfeta.",
     "Nobody's perfect."
    ],
    [
     "Cual es la difere entre djinis e demones?",
     "What's the difference between djinn and demons?"
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: Your argument isn't convincing at all.",
     [
      "Tua argumenta no es cualce convinsente."
     ]
    ],
    [
     "Say in Lingua Franca Nova: I don't think that that's a good investment.",
     [
      "Me no pensa ce acel es un bon investi."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Absolute tolerance is ruinous to a tolerant society.",
     [
      "Tolera asoluta es detruosa a un sosia tolerante."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Nobody's perfect.",
     [
      "No person es perfeta."
     ]
    ],
    [
     "Say in Lingua Franca Nova: What's the difference between djinn and demons?",
     [
      "Cual es la difere entre djinis e demones?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A debate on tolerance",
   "lines": [
    [
     "A",
     "Tolera asoluta es detruosa a un sosia tolerante.",
     "Absolute tolerance is ruinous to a tolerant society."
    ],
    [
     "B",
     "Cisa tu es coreta, ma me no acorda con tu.",
     "Maybe you're right, but I don't agree with you."
    ],
    [
     "A",
     "Perce?",
     "Why?"
    ],
    [
     "B",
     "Tua argumenta no es cualce convinsente.",
     "Your argument isn't convincing at all."
    ],
    [
     "A",
     "No person es perfeta.",
     "Nobody's perfect."
    ],
    [
     "B",
     "Considera la fatos.",
     "Consider the facts."
    ]
   ],
   "qs": [
    {
     "q": "Does B agree with A?",
     "a": [
      "no"
     ]
    },
    {
     "q": "What does B ask A to consider?",
     "a": [
      "the facts",
      "facts"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A colleague has proposed spending the team's budget on a plan you think is weak. Write a polite but clear reply: concede what you can, state your disagreement, say why the argument does not convince you, and suggest how to reach agreement.",
   "sub": "A good answer concedes first, disagrees with acorda con or me no pensa ce, rejects the argument firmly with no ... cualce, and ends constructively.",
   "use": [
    "acorda con",
    "argumenta",
    "convinsente"
   ],
   "model": [
    "Cisa tu es coreta, ma me no acorda con tu. Me no pensa ce acel es un bon investi. Tua argumenta no es cualce convinsente. Considera la fatos. No person es perfeta, e nos pote ariva a un acorda pos du oras de discute.",
    "The model concedes, disagrees in two strengths, rejects the argument and closes by proposing a way to agree."
   ]
  },
  "situations": [
   {
    "prompt": "A colleague proposes an investment you doubt. Disagree as gently as possible by softening your own claim, not attacking theirs.",
    "criteria": [
     "Negates the speaker's own thinking verb (me no pensa)",
     "Does not directly call the claim wrong"
    ],
    "model": [
     "Me no pensa ce acel es un bon investi.",
     "I don't think that that's a good investment."
    ],
    "evidence": [
     "Me no pensa ce acel es un bon investi.",
     "I don't think that that's a good investment."
    ]
   },
   {
    "prompt": "In a debate someone makes an argument you find completely unconvincing. Reject it firmly.",
    "criteria": [
     "Uses cualce after no for 'not at all'",
     "Addresses the listener's argument directly"
    ],
    "model": [
     "Tua argumenta no es cualce convinsente.",
     "Your argument isn't convincing at all."
    ],
    "evidence": [
     "Tua argumenta no es cualce convinsente.",
     "Your argument isn't convincing at all."
    ]
   }
  ]
 }
]);
