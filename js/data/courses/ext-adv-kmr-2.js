import { advBlock } from './_adv.js';

// Kurdish (Kurmanji) B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KMR_2 = advBlock('kmr', 32, [
 {
  "level": "A1",
  "title": "Ez ne … im: saying no",
  "goal": "Say what you or someone else is not, and say you never do something.",
  "can": [
   "Say I am not with ne before the predicate: Ez ne xemgîn im.",
   "Say something is not here or not important: Ez ne li vir im. Ev ne girîng e.",
   "Say never with tu caran and a negative verb: Ez tu caran naxwînim."
  ],
  "words": [
   [
    "ne",
    "not (before the predicate)",
    "particle"
   ],
   [
    "ciwan",
    "young",
    "adj"
   ],
   [
    "kûçik",
    "dog",
    "n"
   ],
   [
    "girîng",
    "important",
    "adj"
   ],
   [
    "li vir",
    "here",
    "adv"
   ],
   [
    "li malê",
    "at home",
    "adv"
   ],
   [
    "tu caran",
    "never",
    "adv"
   ],
   [
    "naxwînim",
    "I do not read",
    "v"
   ],
   [
    "bavê min",
    "my father",
    "n"
   ]
  ],
  "grammar": {
   "title": "Saying no: ne and na",
   "summary": "To say what you are not, put ne before the predicate: Ez ne xemgîn im. (I'm not sad.)",
   "body": [
    "To say what or how someone **is not**, put **ne** before the word that describes them and keep the ending of “to be”: **Ez ne xemgîn im.** (I'm not sad.) **Ez ne ciwan im.** (I'm not young.) **Ez ne kûçik im.** (I'm not a dog.)",
    "The same works for other subjects and for places. **Ev ne girîng e.** (This is not important.) **Ez ne li vir im.** (I'm not here.) **Bavê min ne li malê ye.** (My father isn't at home.)",
    "To say you **never** do something, use **tu caran** and put **na-** on the verb: **Ez tu caran naxwînim.** (I never read.)",
    "To answer a question with no, say **Na.** A polite refusal is **Na, spas.** (No, thank you.) Compare the question **Ew sar e?** (Is it cold?) with its answer **Na.**"
   ],
   "ex": [
    [
     "Ez ne xemgîn im.",
     "I'm not sad."
    ],
    [
     "Ez ne ciwan im.",
     "I'm not young."
    ],
    [
     "Ev ne girîng e.",
     "This is not important."
    ],
    [
     "Ez ne li vir im.",
     "I'm not here."
    ],
    [
     "Bavê min ne li malê ye.",
     "My father isn't at home."
    ],
    [
     "Ez tu caran naxwînim.",
     "I never read."
    ]
   ],
   "drills": [
    [
     "Say in Kurmanji: I'm not sad.",
     [
      "Ez ne xemgîn im."
     ]
    ],
    [
     "Say in Kurmanji: I'm not young.",
     [
      "Ez ne ciwan im."
     ]
    ],
    [
     "Say in Kurmanji: This is not important.",
     [
      "Ev ne girîng e."
     ]
    ],
    [
     "Say in Kurmanji: I'm not here.",
     [
      "Ez ne li vir im."
     ]
    ],
    [
     "Say in Kurmanji: My father isn't at home.",
     [
      "Bavê min ne li malê ye."
     ]
    ],
    [
     "Say in Kurmanji: I never read.",
     [
      "Ez tu caran naxwînim."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Na, spas",
   "lines": [
    [
     "A",
     "Tu xemgîn î?",
     "Are you sad?"
    ],
    [
     "B",
     "Na, ez ne xemgîn im.",
     "No, I'm not sad."
    ],
    [
     "A",
     "Bavê te li kû ye?",
     "Where's your father?"
    ],
    [
     "B",
     "Bavê min ne li malê ye.",
     "My father isn't at home."
    ],
    [
     "A",
     "Ew sar e?",
     "Is it cold?"
    ],
    [
     "B",
     "Na, spas.",
     "No, thank you."
    ]
   ],
   "qs": [
    {
     "q": "Is B sad?",
     "a": [
      "no",
      "B is not sad"
     ]
    },
    {
     "q": "Is B's father at home?",
     "a": [
      "no",
      "he is not at home"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to six short sentences saying what you are not. Say one thing about your feelings or age, one thing about where you or a family member is not, and one thing you never do. Use only the patterns of this unit.",
   "sub": "A good answer uses ne before the predicate in each sentence and tu caran with a na- verb for never.",
   "use": [
    "ne",
    "tu caran"
   ],
   "model": [
    "Ez ne xemgîn im. Ez ne ciwan im. Ez ne kûçik im. Bavê min ne li malê ye. Ez tu caran naxwînim.",
    "The model uses ne in four sentences and ends with tu caran and a na- verb."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Plain and polite: ji kerema xwe and biborin",
  "goal": "Make a request politely instead of giving a bare command.",
  "can": [
   "Soften a command with ji kerema xwe: Ji kerema xwe, çavên xwe bigire.",
   "Get attention politely with Biborin: Biborin, saet çi ye?",
   "Ask a favour with Ji kerema xwe tu dikarî vê ji bo min bikî?"
  ],
  "words": [
   [
    "biborin",
    "excuse me",
    "v"
   ],
   [
    "min bibore",
    "excuse me (to one person)",
    "phrase"
   ],
   [
    "dikarî",
    "you can",
    "v"
   ],
   [
    "bikî",
    "that you do",
    "v"
   ],
   [
    "berdewam bikin",
    "continue",
    "phrase"
   ],
   [
    "bigire",
    "close, hold (command)",
    "v"
   ],
   [
    "nenêre",
    "do not look (command)",
    "v"
   ],
   [
    "êvarbaş",
    "good evening",
    "phrase"
   ],
   [
    "asansor",
    "lift, elevator",
    "n"
   ],
   [
    "tiwalêt",
    "toilet",
    "n"
   ],
   [
    "bi xêr hatin",
    "welcome (to several people)",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Polite register: plain commands and ji kerema xwe",
   "summary": "The plain command Çavên xwe bigire. (Close your eyes.) becomes polite as Ji kerema xwe, çavên xwe bigire. (Close your eyes, please.)",
   "body": [
    "A plain command is short and direct: **Çavên xwe bigire.** (Close your eyes.) **Li min nenêre!** (Don't look at me!) **Realîst be!** (Be realistic!) Among friends this is natural, but it is blunt with a stranger.",
    "To make it polite, add **ji kerema xwe** (please): **Ji kerema xwe, çavên xwe bigire.** (Close your eyes, please.) The same words soften other commands: **Ji kerema xwe porê min kur bike.** (Please cut my hair.) and, to several people, **Ji kerema xwe berdewam bikin.** (Please continue.)",
    "A question is gentler still: **Ji kerema xwe tu dikarî vê ji bo min bikî?** (Can you please do this for me?) uses **dikarî** (can you).",
    "To get attention or apologise use **Biborin**: **Biborin, saet çi ye?** (Excuse me, what time is it?) and **Biborin, tiwalêt li kû ye?** (Excuse me, where's the toilet?) To one person the form is **Min bibore.** (Excuse me.) Greetings also vary in tone: **Lo.** (Hey.) is casual, **Êvarbaş!** (Good evening!) is more courteous."
   ],
   "ex": [
    [
     "Çavên xwe bigire.",
     "Close your eyes."
    ],
    [
     "Ji kerema xwe, çavên xwe bigire.",
     "Close your eyes, please."
    ],
    [
     "Ji kerema xwe berdewam bikin.",
     "Please continue."
    ],
    [
     "Ji kerema xwe tu dikarî vê ji bo min bikî?",
     "Can you please do this for me?"
    ],
    [
     "Biborin, saet çi ye?",
     "Excuse me, what time is it?"
    ],
    [
     "Biborin, tiwalêt li kû ye?",
     "Excuse me, where's the toilet?"
    ]
   ],
   "drills": [
    [
     "Say the plain command: Close your eyes.",
     [
      "Çavên xwe bigire."
     ]
    ],
    [
     "Say politely: Close your eyes, please.",
     [
      "Ji kerema xwe, çavên xwe bigire."
     ]
    ],
    [
     "Say politely to several people: Please continue.",
     [
      "Ji kerema xwe berdewam bikin."
     ]
    ],
    [
     "Ask politely: Can you please do this for me?",
     [
      "Ji kerema xwe tu dikarî vê ji bo min bikî?"
     ]
    ],
    [
     "Get attention politely: Excuse me, what time is it?",
     [
      "Biborin, saet çi ye?"
     ]
    ],
    [
     "Get attention politely: Excuse me, where's the toilet?",
     [
      "Biborin, tiwalêt li kû ye?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Biborin: asking politely",
   "lines": [
    [
     "A",
     "Êvarbaş!",
     "Good evening!"
    ],
    [
     "B",
     "Silav!",
     "Hello!"
    ],
    [
     "A",
     "Biborin, saet çi ye?",
     "Excuse me, what time is it?"
    ],
    [
     "B",
     "Saet yek e.",
     "It's one o'clock."
    ],
    [
     "A",
     "Ji kerema xwe tu dikarî vê ji bo min bikî?",
     "Can you please do this for me?"
    ],
    [
     "B",
     "Erê.",
     "Yes."
    ],
    [
     "A",
     "Spas.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask politely at first?",
     "a": [
      "the time",
      "what time it is"
     ]
    },
    {
     "q": "Which phrase makes A's favour request polite?",
     "a": [
      "ji kerema xwe",
      "please"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You stop a stranger in the street and want to know the time.",
    "criteria": [
     "Opens with Biborin",
     "Asks as a question rather than a bare command"
    ],
    "model": [
     "Biborin, saet çi ye?",
     "Excuse me, what time is it?"
    ],
    "evidence": [
     "Biborin, saet çi ye?",
     "Excuse me, what time is it?"
    ]
   },
   {
    "prompt": "You ask a colleague you do not know well to do something for you, and you phrase it as a courteous question.",
    "criteria": [
     "Uses ji kerema xwe",
     "Asks with dikarî rather than giving a bare command"
    ],
    "model": [
     "Ji kerema xwe tu dikarî vê ji bo min bikî?",
     "Can you please do this for me?"
    ],
    "evidence": [
     "Ji kerema xwe tu dikarî vê ji bo min bikî?",
     "Can you please do this for me?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Li gora and got: citing sources and quoting",
  "goal": "Name the source of a claim and report what an official body said in formal written Kurmanji.",
  "can": [
   "Cite an estimate or report with li gora: Li gora texmînê …",
   "Report what authorities said with got: Rayedaran got …",
   "Introduce a quotation with di vegotina xwe de got and weha lê zêde kir."
  ],
  "words": [
   [
    "li gora",
    "according to",
    "postp"
   ],
   [
    "texmîn",
    "estimate",
    "n"
   ],
   [
    "raport",
    "report",
    "n"
   ],
   [
    "rayedar",
    "authority, official",
    "n"
   ],
   [
    "vegotin",
    "statement",
    "n"
   ],
   [
    "lê zêde kir",
    "added",
    "phrase"
   ],
   [
    "diyarkirin",
    "announcement, determination",
    "n"
   ],
   [
    "zirar",
    "damage, harm",
    "n"
   ],
   [
    "çalakî",
    "event, activity",
    "n"
   ],
   [
    "fermî",
    "official, formal",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Citing sources: li gora and got",
   "summary": "Li gora texmînê tayfûn, bi leza yazdeh kîlometre saetê ber bi Çînê ve diçe. (The typhoon is estimated to be moving toward China at eleven kph.)",
   "body": [
    "Formal writing names its source first. **Li gora** (according to) opens the sentence and is followed by the source: **Li gora texmînê tayfûn, bi leza yazdeh kîlometre saetê ber bi Çînê ve diçe.** (The typhoon is estimated to be moving toward China at eleven kph.) And: **Li gora raportên paşê hatî, li teyareyê gefa bombeyê hat xwarin …** (Later reports then stated the plane received a bomb threat …)",
    "To report what a body said, put the body first and **got** (said) before the claim: **Rayedaran got çalakiyeke salvegerê ya fermî ji bo demeke din hatibû diyarkirin.** (A formal anniversary event was scheduled for a later date, officials said.) and **Nivîsîngeha birêvebirîya rewşa awarte ya Bakurê Marianasê got li welêt tu zirarek nehatiye diyarkirin.** (The Northern Marianas emergency management office said that there were no damages reported in the nation.)",
    "To quote words exactly, use **di vegotina xwe de got** and the quotation: **Ji bilî van di vegotina xwe de got \"Rêncber vêga ji bo derxistina keştîyê ya cîhekî ewle li ser xuyandina awayê herî baş kar dikin.\"** (They also said in a statement, “The crew is currently working to determine the best method of safely extracting the ship”.)",
    "Use **li gora** when the claim comes from a report or an estimate, and **got** when a named person or body is speaking."
   ],
   "ex": [
    [
     "Li gora texmînê tayfûn, bi leza yazdeh kîlometre saetê ber bi Çînê ve diçe.",
     "The typhoon is estimated to be moving toward China at eleven kph."
    ],
    [
     "Li gora raportên paşê hatî, li teyareyê gefa bombeyê hat xwarin û dîsa berê wê hat dayîn Efxanistanê, daket Qendeharê.",
     "Later reports then stated the plane received a bomb threat and was diverted back to Afghanistan, landing in Kandahar."
    ],
    [
     "Rayedaran got çalakiyeke salvegerê ya fermî ji bo demeke din hatibû diyarkirin.",
     "A formal anniversary event was scheduled for a later date, officials said."
    ],
    [
     "Nivîsîngeha birêvebirîya rewşa awarte ya Bakurê Marianasê got li welêt tu zirarek nehatiye diyarkirin.",
     "The Northern Marianas emergency management office said that there were no damages reported in the nation."
    ],
    [
     "Ji bilî van di vegotina xwe de got \"Rêncber vêga ji bo derxistina keştîyê ya cîhekî ewle li ser xuyandina awayê herî baş kar dikin.\"",
     "They also said in a statement, \"The crew is currently working to determine the best method of safely extracting the ship\"."
    ]
   ],
   "drills": [
    [
     "Cite an estimate with li gora: The typhoon is estimated to be moving toward China at eleven kph.",
     [
      "Li gora texmînê tayfûn, bi leza yazdeh kîlometre saetê ber bi Çînê ve diçe."
     ]
    ],
    [
     "Cite later reports with li gora: Later reports then stated the plane received a bomb threat and was diverted back to Afghanistan, landing in Kandahar.",
     [
      "Li gora raportên paşê hatî, li teyareyê gefa bombeyê hat xwarin û dîsa berê wê hat dayîn Efxanistanê, daket Qendeharê."
     ]
    ],
    [
     "Report with got: A formal anniversary event was scheduled for a later date, officials said.",
     [
      "Rayedaran got çalakiyeke salvegerê ya fermî ji bo demeke din hatibû diyarkirin."
     ]
    ],
    [
     "Report with got: The Northern Marianas emergency management office said that there were no damages reported in the nation.",
     [
      "Nivîsîngeha birêvebirîya rewşa awarte ya Bakurê Marianasê got li welêt tu zirarek nehatiye diyarkirin."
     ]
    ],
    [
     "Quote a statement: They also said in a statement, \"The crew is currently working to determine the best method of safely extracting the ship\".",
     [
      "Ji bilî van di vegotina xwe de got \"Rêncber vêga ji bo derxistina keştîyê ya cîhekî ewle li ser xuyandina awayê herî baş kar dikin.\""
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Çi got?",
   "lines": [
    [
     "A",
     "Rayedaran çi got?",
     "What did the officials say?"
    ],
    [
     "B",
     "Rayedaran got çalakiyeke salvegerê ya fermî ji bo demeke din hatibû diyarkirin.",
     "A formal anniversary event was scheduled for a later date, officials said."
    ],
    [
     "A",
     "Û nivîsîngehê çi got?",
     "And what did the office say?"
    ],
    [
     "B",
     "Nivîsîngeha birêvebirîya rewşa awarte ya Bakurê Marianasê got li welêt tu zirarek nehatiye diyarkirin.",
     "The Northern Marianas emergency management office said that there were no damages reported in the nation."
    ],
    [
     "A",
     "Tayfûn çawa diçe?",
     "How is the typhoon moving?"
    ],
    [
     "B",
     "Li gora texmînê tayfûn, bi leza yazdeh kîlometre saetê ber bi Çînê ve diçe.",
     "The typhoon is estimated to be moving toward China at eleven kph."
    ]
   ],
   "qs": [
    {
     "q": "Who said the event was scheduled for a later date?",
     "a": [
      "officials",
      "the authorities"
     ]
    },
    {
     "q": "Where is the typhoon moving, according to the estimate?",
     "a": [
      "toward China"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short formal news paragraph of three to four sentences. Cite one source with li gora and report what officials or an office said with got. Use only the patterns and facts of this unit.",
   "sub": "A good answer opens a sentence with li gora plus the source, and uses got after the name of the body that spoke.",
   "use": [
    "li gora"
   ],
   "model": [
    "Li gora texmînê tayfûn, bi leza yazdeh kîlometre saetê ber bi Çînê ve diçe. Rayedaran got çalakiyeke salvegerê ya fermî ji bo demeke din hatibû diyarkirin. Nivîsîngeha birêvebirîya rewşa awarte ya Bakurê Marianasê got li welêt tu zirarek nehatiye diyarkirin.",
    "The model opens with li gora and names the speaking body before got."
   ]
  }
 }
]);
