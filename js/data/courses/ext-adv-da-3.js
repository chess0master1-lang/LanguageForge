import { advBlock } from './_adv.js';

// Danish B1–C2 depth block: 2 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_DA_3 = advBlock('da', 41, [
 {
  "level": "B2",
  "title": "Register in practice: everyday commands and written statements",
  "goal": "Choose between a direct everyday remark and a written third-person statement when the audience changes.",
  "can": [
   "Reassure and ask in everyday imperatives such as Gør dig ingen bekymringer and Lad mig hjælpe til",
   "Report in a written statement with beklager or an s-passive",
   "Switch from one to the other within one task"
  ],
  "words": [
   [
    "bekymringer",
    "worries",
    "n"
   ],
   [
    "surmule",
    "to sulk",
    "v"
   ],
   [
    "skylle",
    "to flush, rinse",
    "v"
   ],
   [
    "beklager",
    "regrets, apologises",
    "v"
   ],
   [
    "fejltagelse",
    "mistake",
    "n"
   ],
   [
    "eftermiddag",
    "afternoon",
    "n"
   ],
   [
    "slemt",
    "bad",
    "adj"
   ],
   [
    "dårligere",
    "worse",
    "adj"
   ],
   [
    "olympiske",
    "Olympic",
    "adj"
   ],
   [
    "vejret",
    "the weather",
    "n"
   ]
  ],
  "grammar": {
   "title": "Everyday imperative or written statement",
   "summary": "Spoken advice is direct, Gør dig ingen bekymringer!; a written apology names the person, Marc beklager sin fejltagelse.",
   "body": [
    "Everyday speech to someone you know is direct: **Gør dig ingen bekymringer! Det er ikke så slemt som det ser ud til** (Don't worry, it's not as bad as it seems) and **Lad mig hjælpe til** (Let me help). The verb comes first and nobody is named.",
    "A written statement names the actor and keeps a neutral tone: **Marc beklager sin fejltagelse** (Marc regrets his mistake). The speaker does not address anyone.",
    "Written reports also use the s-passive: **De olympiske lege afholdes hvert fjerde år** (The Olympic Games are held every four years), and forecasts use vil: **I eftermiddag vil vejret blive dårligere**.",
    "In one task, pick the form by audience: a friend gets the imperative, a notice gets the third-person or passive statement."
   ],
   "ex": [
    [
     "Gør dig ingen bekymringer! Det er ikke så slemt som det ser ud til.",
     "Don't worry, it's not as bad as it seems."
    ],
    [
     "Lad mig hjælpe til.",
     "Let me help."
    ],
    [
     "Marc beklager sin fejltagelse.",
     "Marc regrets his mistake."
    ],
    [
     "De olympiske lege afholdes hvert fjerde år.",
     "The Olympic Games are held every four years."
    ],
    [
     "I eftermiddag vil vejret blive dårligere.",
     "This afternoon the weather is going to get worse."
    ]
   ],
   "drills": [
    [
     "Say to a friend: Don't worry, it's not as bad as it seems.",
     [
      "Gør dig ingen bekymringer! Det er ikke så slemt som det ser ud til."
     ]
    ],
    [
     "Say to a friend: Let me help.",
     [
      "Lad mig hjælpe til."
     ]
    ],
    [
     "Say in a written statement: Marc regrets his mistake.",
     [
      "Marc beklager sin fejltagelse."
     ]
    ],
    [
     "Say in a written report: The Olympic Games are held every four years.",
     [
      "De olympiske lege afholdes hvert fjerde år."
     ]
    ],
    [
     "Say in a forecast: This afternoon the weather is going to get worse.",
     [
      "I eftermiddag vil vejret blive dårligere."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A friend and a notice",
   "lines": [
    [
     "A",
     "H",
     "v"
    ],
    [
     "B",
     "Gør dig ingen bekymringer! Det er ikke så slemt som det ser ud til.",
     "Don't worry, it's not as bad as it seems."
    ],
    [
     "A",
     "T",
     "a"
    ],
    [
     "B",
     "Lad mig hjælpe til.",
     "Let me help."
    ],
    [
     "A",
     "Marc beklager sin fejltagelse.",
     "Marc regrets his mistake."
    ],
    [
     "B",
     "T",
     "a"
    ]
   ],
   "qs": [
    {
     "q": "Which line is addressed to a friend?",
     "a": [
      "Gør dig ingen bekymringer",
      "the first reassurance"
     ]
    },
    {
     "q": "Which line is a written statement about Marc?",
     "a": [
      "Marc beklager sin fejltagelse"
     ]
    }
   ]
  },
  "text": {
   "title": "Spoken and written",
   "kind": "Article",
   "paras": [
    [
     "Gør dig ingen bekymringer! Det er ikke så slemt som det ser ud til.",
     "Don't worry, it's not as bad as it seems."
    ],
    [
     "De olympiske lege afholdes hvert fjerde år.",
     "The Olympic Games are held every four years."
    ],
    [
     "I eftermiddag vil vejret blive dårligere.",
     "This afternoon the weather is going to get worse."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph is a reassurance?",
     "a": [
      "the first"
     ]
    },
    {
     "q": "Which paragraph is a forecast?",
     "a": [
      "the third"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short piece (70–100 words) with two voices. First reassure a friend and offer help. Then write a notice that states an apology and a forecast. Use the patterns of this unit and let each voice match its audience.",
   "sub": "A good answer uses imperatives for the friend and a third-person statement or passive for the notice.",
   "use": [
    "bekymringer",
    "beklager"
   ],
   "model": [
    "Kære Tom! Gør dig ingen bekymringer! Det er ikke så slemt, som det ser ud til. Tag en kop kaffe, og sæt dig ned et øjeblik. Lad mig hjælpe til. Ring til mig, når du er klar, så kommer jeg med det samme. Meddelelse til alle gæster: Koncerten i parken er blevet flyttet. Arrangøren beklager den sene besked. I eftermiddag vil vejret blive dårligere, og der ventes kraftig regn. Koncerten holdes derfor på skolen klokken 19. Købte billetter kan stadig bruges.",
    "The model gives the friend direct imperatives and the notice neutral statements and passives (er blevet flyttet, ventes, holdes)."
   ]
  },
  "situations": [
   {
    "prompt": "A friend is anxious. Reassure the friend in everyday words.",
    "criteria": [
     "Uses an imperative",
     "Does not name a third person"
    ],
    "model": [
     "Gør dig ingen bekymringer! Det er ikke så slemt som det ser ud til.",
     "Don't worry, it's not as bad as it seems."
    ],
    "evidence": [
     "Gør dig ingen bekymringer! Det er ikke så slemt som det ser ud til.",
     "Don't worry, it's not as bad as it seems."
    ]
   },
   {
    "prompt": "You write a short notice stating that Marc apologises for his mistake.",
    "criteria": [
     "Names Marc",
     "Uses beklager in the third person"
    ],
    "model": [
     "Marc beklager sin fejltagelse.",
     "Marc regrets his mistake."
    ],
    "evidence": [
     "Marc beklager sin fejltagelse.",
     "Marc regrets his mistake."
    ]
   },
   {
    "prompt": "You write a report line saying the Olympic Games are held every four years.",
    "criteria": [
     "Uses the s-passive afholdes",
     "Does not address a reader"
    ],
    "model": [
     "De olympiske lege afholdes hvert fjerde år.",
     "The Olympic Games are held every four years."
    ],
    "evidence": [
     "De olympiske lege afholdes hvert fjerde år.",
     "The Olympic Games are held every four years."
    ]
   }
  ]
 },
 {
  "level": "C2",
  "title": "Register in practice: official report, spoken reply",
  "goal": "Mediate between an official written line and a blunt spoken reply, keeping each voice apart.",
  "can": [
   "Report an official fact in the passive with ved lov and blev tilføjet",
   "Write a plain regret line with beklager",
   "Reply in a spoken imperative with Lad mig være"
  ],
  "words": [
   [
    "officielle",
    "official",
    "adj"
   ],
   [
    "etableret",
    "established",
    "v"
   ],
   [
    "skilte",
    "signs",
    "n"
   ],
   [
    "catalansk",
    "Catalan",
    "n"
   ],
   [
    "verdensarvsteder",
    "world heritage sites",
    "n"
   ],
   [
    "truslen",
    "the threat",
    "n"
   ],
   [
    "ørkensandet",
    "the desert sand",
    "n"
   ],
   [
    "tilføjet",
    "added",
    "v"
   ],
   [
    "gemmeleg",
    "hide-and-seek",
    "n"
   ],
   [
    "omsider",
    "finally",
    "adv"
   ],
   [
    "givet",
    "given",
    "v"
   ],
   [
    "lege",
    "play",
    "v"
   ]
  ],
  "grammar": {
   "title": "Official report and spoken reply",
   "summary": "An official source uses the passive, blev det tilføjet listen; a spoken reply uses the plain imperative, Lad mig være.",
   "body": [
    "An official record places the event in a year and uses the passive: **I 1990 blev det tilføjet listen over truede verdensarvsteder** (In 1990, it was added to the list of world heritage sites in danger).",
    "A legal source names the authority: **ved lov er blevet etableret som det officielle sprog** (is established by law as the first official language), in **De fleste skilte er dog kun angivet på catalansk**.",
    "A person who is simply regretting something is plain: **Marc beklager sin fejltagelse** (Marc regrets his mistake).",
    "Spoken replies are blunt: **Lad mig være** (Let me alone!) and **Hold så op med at lege gemmeleg** (Finally stop playing hide-and-seek). A mediator renders the first kind into a record and keeps the second as speech."
   ],
   "ex": [
    [
     "I 1990 blev det tilføjet listen over truede verdensarvsteder på grund af truslen fra ørkensandet.",
     "In 1990, it was added to the list of world heritage sites in danger, due to the threat of desert sands."
    ],
    [
     "De fleste skilte er dog kun angivet på catalansk, fordi det ved lov er blevet etableret som det officielle sprog.",
     "However, most signs are indicated only in Catalan because it is established by law as the first official language."
    ],
    [
     "Marc beklager sin fejltagelse.",
     "Marc regrets his mistake."
    ],
    [
     "Lad mig være.",
     "Let me alone!"
    ],
    [
     "Hold så op med at lege gemmeleg.",
     "Finally stop playing hide-and-seek."
    ]
   ],
   "drills": [
    [
     "Say in an official record: In 1990, it was added to the list of world heritage sites in danger, due to the threat of desert sands.",
     [
      "I 1990 blev det tilføjet listen over truede verdensarvsteder på grund af truslen fra ørkensandet."
     ]
    ],
    [
     "Say in a legal description: However, most signs are only in Catalan because it is established by law as the first official language.",
     [
      "De fleste skilte er dog kun angivet på catalansk, fordi det ved lov er blevet etableret som det officielle sprog."
     ]
    ],
    [
     "Say in a plain written line: Marc regrets his mistake.",
     [
      "Marc beklager sin fejltagelse."
     ]
    ],
    [
     "Say in a blunt spoken reply: Let me alone!",
     [
      "Lad mig være."
     ]
    ],
    [
     "Say to someone close: Finally stop playing hide-and-seek.",
     [
      "Hold så op med at lege gemmeleg."
     ]
    ]
   ],
   "mistake": [
    "Lad mig være.",
    "I 1990 blev det tilføjet listen over truede verdensarvsteder på grund af truslen fra ørkensandet.",
    "In an official record about heritage sites, a blunt spoken reply like Lad mig være is the wrong register: write the event in the passive with a year."
   ]
  },
  "dialogue": {
   "title": "Record and reply",
   "lines": [
    [
     "A",
     "I 1990 blev det tilføjet listen over truede verdensarvsteder på grund af truslen fra ørkensandet.",
     "In 1990, it was added to the list of world heritage sites in danger, due to the threat of desert sands."
    ],
    [
     "B",
     "N",
     "e"
    ],
    [
     "A",
     "Marc beklager sin fejltagelse.",
     "Marc regrets his mistake."
    ],
    [
     "B",
     "N",
     "e"
    ],
    [
     "A",
     "Lad mig være.",
     "Let me alone!"
    ],
    [
     "B",
     "N",
     "e"
    ]
   ],
   "qs": [
    {
     "q": "Which line is an official record?",
     "a": [
      "I 1990 blev det tilføjet",
      "the first line"
     ]
    },
    {
     "q": "Which line is a blunt reply?",
     "a": [
      "Lad mig være"
     ]
    }
   ]
  },
  "text": {
   "title": "Record, law and reply",
   "kind": "Article",
   "paras": [
    [
     "I 1990 blev det tilføjet listen over truede verdensarvsteder på grund af truslen fra ørkensandet.",
     "In 1990, it was added to the list of world heritage sites in danger, due to the threat of desert sands."
    ],
    [
     "De fleste skilte er dog kun angivet på catalansk, fordi det ved lov er blevet etableret som det officielle sprog.",
     "However, most signs are indicated only in Catalan because it is established by law as the first official language."
    ],
    [
     "Lad mig være.",
     "Let me alone!"
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph mentions law?",
     "a": [
      "the second"
     ]
    },
    {
     "q": "Which paragraph is spoken?",
     "a": [
      "the third"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write three short passages (100–130 words in all): an official record of events with their years, a plain written regret about a mistake, and a blunt spoken reply to a friend. Use the patterns of this unit and keep each passage in its own register.",
   "sub": "A good answer uses the passive with a year for the record, beklager for the regret, and an imperative for the reply.",
   "use": [
    "tilføjet"
   ],
   "model": [
    "Timbuktu blev optaget på verdensarvslisten i 1988. I 1990 blev byen tilføjet listen over truede verdensarvssteder på grund af truslen fra ørkensandet. I 2005 blev den fjernet fra denne liste, men i 2012 blev den igen erklæret truet på grund af den væbnede konflikt i landet. Redaktionen beklager, at der stod et forkert årstal i gårsdagens artikel om byen. Fejlen er nu rettet. Marc, som skrev artiklen, beklager sin fejltagelse. Hold nu op, Tom! Ja, jeg skrev et forkert tal. Og hvad så? Det er jo rettet. Læs din egen avis, og lad være med at grine. Har du måske aldrig lavet en fejl? Nej, svar ikke på det. Gå hjem, og lad mig være!",
    "The model keeps the official, plain and spoken passages apart: passives with years, beklager, then imperatives. The newspaper’s mistake is invented for the exercise."
   ]
  },
  "situations": [
   {
    "prompt": "You write an official record: state that in 1990 the site was added to the endangered heritage list because of desert sand.",
    "criteria": [
     "Gives the year 1990",
     "Uses blev det tilføjet"
    ],
    "model": [
     "I 1990 blev det tilføjet listen over truede verdensarvsteder på grund af truslen fra ørkensandet.",
     "In 1990, it was added to the list of world heritage sites in danger, due to the threat of desert sands."
    ],
    "evidence": [
     "I 1990 blev det tilføjet listen over truede verdensarvsteder på grund af truslen fra ørkensandet.",
     "In 1990, it was added to the list of world heritage sites in danger, due to the threat of desert sands."
    ]
   },
   {
    "prompt": "You write a legal description: say that Catalan is the only language on most signs because it is established by law as the official language.",
    "criteria": [
     "Uses ved lov",
     "Mentions skilte and catalansk"
    ],
    "model": [
     "De fleste skilte er dog kun angivet på catalansk, fordi det ved lov er blevet etableret som det officielle sprog.",
     "However, most signs are indicated only in Catalan because it is established by law as the first official language."
    ],
    "evidence": [
     "De fleste skilte er dog kun angivet på catalansk, fordi det ved lov er blevet etableret som det officielle sprog.",
     "However, most signs are indicated only in Catalan because it is established by law as the first official language."
    ]
   },
   {
    "prompt": "A friend keeps pressing you. Answer in a blunt spoken reply.",
    "criteria": [
     "Uses an imperative",
     "Does not use the passive"
    ],
    "model": [
     "Lad mig være.",
     "Let me alone!"
    ],
    "evidence": [
     "Lad mig være.",
     "Let me alone!"
    ]
   }
  ]
 }
]);
