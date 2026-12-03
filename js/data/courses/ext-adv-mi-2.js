import { advBlock } from './_adv.js';

// Māori B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MI_2 = advBlock('mi', 39, [
 {
  "level": "A1",
  "title": "Asking questions: āhea, nā wai, kei te aha",
  "goal": "Ask when, whose and what, and ask a yes or no question.",
  "can": [
   "I can ask when with Āhea te pāti?",
   "I can ask whose with Nā wai tēnei paihikara?",
   "I can ask what someone is doing with Kei te aha koe?"
  ],
  "words": [
   [
    "āhea",
    "when",
    "adv"
   ],
   [
    "pāti",
    "party",
    "n"
   ],
   [
    "aha",
    "what",
    "pron"
   ],
   [
    "kūkū",
    "mussels",
    "n"
   ],
   [
    "hea",
    "where",
    "adv"
   ],
   [
    "ēnei",
    "these",
    "pron"
   ],
   [
    "rā",
    "day",
    "n"
   ],
   [
    "nei",
    "this (after the noun)",
    "particle"
   ],
   [
    "tēnei",
    "this",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Asking questions: āhea, nā wai and kei te aha",
   "summary": "Say Āhea te pāti? (When is the party?).",
   "body": [
    "To ask when, put **āhea** first and then the thing: **Āhea te pāti?** (when is the party?) and **Āhea tō rā whānau?** (when is your birthday?). The question word comes first, as in other Māori questions.",
    "To ask whose use **nā wai** (or **na wai**) and the thing that is owned: **Nā wai tēnei paihikara?** (whose bike is this?) and **Na wai ēnei kūkū?** (whose mussels are these?). The word **wai** here is who.",
    "To ask what someone is doing use **kei te aha**: **Kei te aha koe?** (what are you doing?). To ask where use **kei hea**: **Kei hea te pene nei?** (where was this pen?).",
    "A yes or no question needs no special word: you say the statement with a rising voice. **Kei te wātea koe āpōpō?** (are you free tomorrow?) is the statement with the question tone, as the documented feature says: interrogative intonation only."
   ],
   "ex": [
    [
     "Āhea te pāti?",
     "When is the party?"
    ],
    [
     "Kei hea te pene nei ?",
     "Where was this pen?"
    ],
    [
     "Kei te aha koe?",
     "What are you doing?"
    ],
    [
     "Nā wai tēnei paihikara?",
     "Whose bike is this?"
    ],
    [
     "Āhea tō rā whānau?",
     "When is your birthday?"
    ],
    [
     "Kei te wātea koe āpōpō?",
     "Are you free tomorrow?"
    ]
   ],
   "drills": [
    [
     "Say in Māori: When is the party?",
     [
      "Āhea te pāti?"
     ]
    ],
    [
     "Say in Māori: When is your birthday?",
     [
      "Āhea tō rā whānau?"
     ]
    ],
    [
     "Say in Māori: Whose bike is this?",
     [
      "Nā wai tēnei paihikara?"
     ]
    ],
    [
     "Say in Māori: What are you doing?",
     [
      "Kei te aha koe?"
     ]
    ],
    [
     "Say in Māori: Are you free tomorrow?",
     [
      "Kei te wātea koe āpōpō?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The questions",
   "lines": [
    [
     "A",
     "Āhea te pāti?",
     "When is the party?"
    ],
    [
     "B",
     "Āhea tō rā whānau?",
     "When is your birthday?"
    ],
    [
     "A",
     "Kei te aha koe?",
     "What are you doing?"
    ],
    [
     "B",
     "Kei te wātea koe āpōpō?",
     "Are you free tomorrow?"
    ],
    [
     "A",
     "Nā wai tēnei paihikara?",
     "Whose bike is this?"
    ],
    [
     "B",
     "Kei hea te pene nei ?",
     "Where was this pen?"
    ]
   ],
   "qs": [
    {
     "q": "What does speaker A ask about first?",
     "a": [
      "When the party is",
      "the party"
     ]
    },
    {
     "q": "What does speaker B ask about last?",
     "a": [
      "Where the pen was",
      "the pen"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five questions you would ask a friend about a party or a day out: when it is, whether the friend is free, what the friend is doing and whose things you can see. Use āhea, kei te aha and nā wai, and keep to the patterns practised in this unit.",
   "sub": "A good answer asks about time with āhea, about the person with kei te aha and koe, and about ownership with nā wai.",
   "use": [
    "āhea"
   ],
   "model": [
    "Āhea te pāti? Āhea tō rā whānau? Kei te aha koe? Kei te wātea koe āpōpō? Nā wai tēnei paihikara?",
    "The model asks when, then what the friend is doing, whether the friend is free, and whose bike it is."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Register: addressing one, two or several people",
  "goal": "Choose the right words for you and them when you address one person, two people or a group.",
  "can": [
   "I can address one person with koe and several with koutou.",
   "I can say your for two people with tā kōrua and for several with ā koutou.",
   "I can say them for two with rāua and for several with rātou."
  ],
  "words": [
   [
    "koutou",
    "you (several people)",
    "pron"
   ],
   [
    "kōrua",
    "you two",
    "pron"
   ],
   [
    "rāua",
    "they two, them two",
    "pron"
   ],
   [
    "rātou",
    "they, them (several)",
    "pron"
   ],
   [
    "tōu",
    "your (one person)",
    "pron"
   ],
   [
    "tokohia",
    "how many (people)",
    "adv"
   ],
   [
    "katia",
    "close, shut",
    "v"
   ],
   [
    "mea",
    "thing",
    "n"
   ],
   [
    "maumaharatanga",
    "memories",
    "n"
   ],
   [
    "mo",
    "for",
    "prep"
   ]
  ],
  "grammar": {
   "title": "Register: koe, kōrua and koutou",
   "summary": "Say Tokohia ā koutou ākonga? (How many students have you?).",
   "body": [
    "Māori marks how many people you speak to. For one person you say **koe**: **Kei te wātea koe āpōpō?** (are you free tomorrow?). The matching word for your is **tōu** or **tō**: **Ehara ahau i tōu kaiako** (I'm not your teacher).",
    "For several people you say **koutou**, and your becomes **ā koutou**: **Tokohia ā koutou ākonga?** (how many students have you?). For exactly two people the word is **kōrua**: **Katia tā kōrua waha** (shut up, both of you).",
    "The same split exists for them. **Rāua** is two people and **rātou** is several: **Kī atu ki a rāua he mea nui** and **Kī atu ki a rātou he mea nui** both mean please tell them it is important. Choosing the right number word is part of respectful speech, and the gloss of these requests includes please.",
    "Compare the polite request **Kī atu ki a rātou…** with the blunt command **Katia tā kōrua waha**, which is only for people you know well."
   ],
   "ex": [
    [
     "Kei te wātea koe āpōpō?",
     "Are you free tomorrow?"
    ],
    [
     "Tokohia ā koutou ākonga?",
     "How many students have you?"
    ],
    [
     "Katia tā kōrua waha",
     "Shut up, both of you."
    ],
    [
     "Kī atu ki a rāua he mea nui.",
     "Please tell them it is important (two people)."
    ],
    [
     "Kī atu ki a rātou he mea nui.",
     "Please tell them it is important (several people)."
    ],
    [
     "Ehara ahau i tōu kaiako.",
     "I'm not your teacher."
    ]
   ],
   "drills": [
    [
     "Say in Māori to one person: Are you free tomorrow?",
     [
      "Kei te wātea koe āpōpō?"
     ]
    ],
    [
     "Say in Māori to a group: How many students have you?",
     [
      "Tokohia ā koutou ākonga?"
     ]
    ],
    [
     "Say in Māori: Please tell them it is important (two people).",
     [
      "Kī atu ki a rāua he mea nui."
     ]
    ],
    [
     "Say in Māori: Please tell them it is important (several people).",
     [
      "Kī atu ki a rātou he mea nui."
     ]
    ],
    [
     "Say in Māori: I'm not your teacher.",
     [
      "Ehara ahau i tōu kaiako."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Speaking to people",
   "lines": [
    [
     "A",
     "Kei te wātea koe āpōpō?",
     "Are you free tomorrow?"
    ],
    [
     "B",
     "Tokohia ā koutou ākonga?",
     "How many students have you?"
    ],
    [
     "A",
     "Kī atu ki a rāua he mea nui.",
     "Please tell them it is important (two people)."
    ],
    [
     "B",
     "Kī atu ki a rātou he mea nui.",
     "Please tell them it is important (several people)."
    ],
    [
     "A",
     "Ehara ahau i tōu kaiako.",
     "I'm not your teacher."
    ],
    [
     "B",
     "Kia ora mo ngā maumaharatanga.",
     "Thanks for the memories."
    ]
   ],
   "qs": [
    {
     "q": "Who does speaker A ask is free tomorrow?",
     "a": [
      "One person",
      "you"
     ]
    },
    {
     "q": "How many students does B ask about?",
     "a": [
      "A group of students",
      "how many students"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Formal register: reporting statements with kī",
  "goal": "Report what officials, organisations and people said in news style.",
  "can": [
   "I can report a statement with i kī a Russell and i kī te Pacific Tsunami Warning Center.",
   "I can focus on the speaker with Nā ngā pirihimana i kī.",
   "I can introduce a statement with Ko tana kī."
  ],
  "words": [
   [
    "kī",
    "to say",
    "v"
   ],
   [
    "kōtiro",
    "girls",
    "n"
   ],
   [
    "māhanga",
    "twin",
    "n"
   ],
   [
    "wiki",
    "weeks",
    "n"
   ],
   [
    "tohu",
    "sign, indication",
    "n"
   ],
   [
    "Heramana",
    "Navy",
    "n"
   ],
   [
    "take",
    "matter, issue",
    "n"
   ],
   [
    "hē",
    "mistake, wrong",
    "n"
   ],
   [
    "whakaaro",
    "to think",
    "v"
   ]
  ],
  "grammar": {
   "title": "Formal register: reporting with i kī",
   "summary": "Say I kī a Russell … (Russell said that …).",
   "body": [
    "News and official writing report a statement with **i kī** (said). A named person takes **a**: **i kī a Russell** (Russell said), as in “Ahakoa rā, i kī a Russell, ehara tēnei tāpiritanga i te take o te arotau” (even Russell said that this axiom did not belong to logic). An organisation has no **a**: **i kī te Pacific Tsunami Warning Center kāore he tohu Tai Āniwhaniwha**.",
    "To put the speaker in focus use **Nā … i kī**: **Nā ngā pirihimana i kī ko te āhua nei kua takoto te tūpāpaku ki reira** (police said that the body appeared to have been there). The report itself follows **ko**.",
    "A statement can also be introduced as a noun: **Ko tana kī, ko ngā kōtiro māhanga … i whānau i ētahi wiki i mua atu** (he said that twin girls had been born a few weeks earlier). For an investigation the report uses **e tirotirohia ana … e ngā Heramana o Amerika** (is being investigated by the Navy).",
    "A thought is reported with **i whakaaro** (thought): **I whakaaro ētahi o ōna hoa kai te hē ōna hoa ki a ia**. These are the forms of formal news reporting; to pass on a message in speech you use **Kī atu ki a rātou…** (please tell them)."
   ],
   "ex": [
    [
     "Ahakoa rā, i kī a Russell, ehara tēnei tāpiritanga i te take o te arotau.",
     "Even Russell said that this axiom did not really belong to logic."
    ],
    [
     "Nā ngā pirihimana i kī ko te āhua nei kua takoto te tūpāpaku ki reira mō te tata ki te rangi kotahi.",
     "Police said that the body appeared to have been there for about a day."
    ],
    [
     "Ko tana kī, ko ngā kōtiro māhanga, ko Lulu rāua ko Nana, i whānau i ētahi wiki i mua atu.",
     "He said that twin girls, Lulu and Nana, had been born a few weeks earlier."
    ],
    [
     "Me te mea hoki, i kī te Pacific Tsunami Warning Center kāore he tohu Tai Āniwhaniwha.",
     "Also the Pacific Tsunami Warning Center said that there was no Tsunami indication."
    ],
    [
     "E tirotirohia ana hoki tēnei take e ngā Heramana o Amerika.",
     "The US Navy also said they were investigating the incident."
    ],
    [
     "I whakaaro ētahi o ōna hoa kai te hē ōna hoa ki a ia.",
     "Her friends, some of whom openly disliked him, thought she was making a mistake."
    ]
   ],
   "drills": [
    [
     "Say in Māori: Even Russell said that this axiom did not really belong to logic.",
     [
      "Ahakoa rā, i kī a Russell, ehara tēnei tāpiritanga i te take o te arotau."
     ]
    ],
    [
     "Say in Māori: Police said that the body appeared to have been there for about a day.",
     [
      "Nā ngā pirihimana i kī ko te āhua nei kua takoto te tūpāpaku ki reira mō te tata ki te rangi kotahi."
     ]
    ],
    [
     "Say in Māori: He said that twin girls, Lulu and Nana, had been born a few weeks earlier.",
     [
      "Ko tana kī, ko ngā kōtiro māhanga, ko Lulu rāua ko Nana, i whānau i ētahi wiki i mua atu."
     ]
    ],
    [
     "Say in Māori: Also the Pacific Tsunami Warning Center said that there was no Tsunami indication.",
     [
      "Me te mea hoki, i kī te Pacific Tsunami Warning Center kāore he tohu Tai Āniwhaniwha."
     ]
    ],
    [
     "Say in Māori: The US Navy also said they were investigating the incident.",
     [
      "E tirotirohia ana hoki tēnei take e ngā Heramana o Amerika."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The reports",
   "lines": [
    [
     "A",
     "Nā ngā pirihimana i kī ko te āhua nei kua takoto te tūpāpaku ki reira mō te tata ki te rangi kotahi.",
     "Police said that the body appeared to have been there for about a day."
    ],
    [
     "B",
     "Me te mea hoki, i kī te Pacific Tsunami Warning Center kāore he tohu Tai Āniwhaniwha.",
     "Also the Pacific Tsunami Warning Center said that there was no Tsunami indication."
    ],
    [
     "A",
     "Ko tana kī, ko ngā kōtiro māhanga, ko Lulu rāua ko Nana, i whānau i ētahi wiki i mua atu.",
     "He said that twin girls, Lulu and Nana, had been born a few weeks earlier."
    ],
    [
     "B",
     "E tirotirohia ana hoki tēnei take e ngā Heramana o Amerika.",
     "The US Navy also said they were investigating the incident."
    ],
    [
     "A",
     "Ahakoa rā, i kī a Russell, ehara tēnei tāpiritanga i te take o te arotau.",
     "Even Russell said that this axiom did not really belong to logic."
    ],
    [
     "B",
     "I whakaaro ētahi o ōna hoa kai te hē ōna hoa ki a ia.",
     "Her friends, some of whom openly disliked him, thought she was making a mistake."
    ]
   ],
   "qs": [
    {
     "q": "Who said the body had been there about a day?",
     "a": [
      "Police",
      "the police"
     ]
    },
    {
     "q": "What did the Pacific Tsunami Warning Center say?",
     "a": [
      "There was no tsunami indication",
      "no tsunami"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a news report. An official body, the Pacific Tsunami Warning Center, has announced there is no tsunami indication. Report this in the formal register of news writing.",
    "criteria": [
     "Uses i kī to report the statement",
     "Names the organisation without the particle a",
     "Reports the content as a clause, not as a request to pass on a message"
    ],
    "model": [
     "Me te mea hoki, i kī te Pacific Tsunami Warning Center kāore he tohu Tai Āniwhaniwha.",
     "Also the Pacific Tsunami Warning Center said that there was no Tsunami indication."
    ],
    "evidence": [
     "Me te mea hoki, i kī te Pacific Tsunami Warning Center kāore he tohu Tai Āniwhaniwha.",
     "Also the Pacific Tsunami Warning Center said that there was no Tsunami indication."
    ]
   },
   {
    "prompt": "You are writing an essay and want to quote a named thinker, Russell, who said that an axiom did not really belong to logic. Report his statement in formal written style.",
    "criteria": [
     "Uses i kī for the report",
     "Puts a before the named person",
     "Introduces the reported content in formal written style"
    ],
    "model": [
     "Ahakoa rā, i kī a Russell, ehara tēnei tāpiritanga i te take o te arotau.",
     "Even Russell said that this axiom did not really belong to logic."
    ],
    "evidence": [
     "Ahakoa rā, i kī a Russell, ehara tēnei tāpiritanga i te take o te arotau.",
     "Even Russell said that this axiom did not really belong to logic."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal register: heoi anō and ahakoa rā for however",
  "goal": "Mark a contrast in formal writing with heoi anō and ahakoa rā.",
  "can": [
   "I can begin a formal contrast with Heoi anō, … and Heoi, ….",
   "I can say nevertheless with Ahakoa rā.",
   "I can tell formal heoi anō from the everyday tonu (still)."
  ],
  "words": [
   [
    "heoi",
    "however",
    "conj"
   ],
   [
    "anō",
    "again, indeed",
    "adv"
   ],
   [
    "tonu",
    "still",
    "adv"
   ],
   [
    "irakētanga",
    "mutations",
    "n"
   ],
   [
    "rerekētanga",
    "difference",
    "n"
   ],
   [
    "kaitaraiwa",
    "driver",
    "n"
   ],
   [
    "whara",
    "injury",
    "n"
   ],
   [
    "pēpi",
    "baby",
    "n"
   ],
   [
    "mokopuna",
    "grandchild",
    "n"
   ],
   [
    "pūrere",
    "device",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal register: heoi anō and ahakoa rā",
   "summary": "Say Heoi anō, i pāngia te kaitaraiwa e ngā whara kino (However, the driver sustained serious injuries).",
   "body": [
    "In formal and technical writing a contrast opens a sentence with **Heoi anō** or **Heoi**: **Heoi anō, i pāngia te kaitaraiwa e ngā whara kino ki te upoko** (however, the driver sustained serious injuries to the head) and **Heoi, he ngāwari tēnei** (however, this was a simple case). The glosses come from news and science texts.",
    "The same work is done by **Ahakoa rā** (nevertheless): **Ahakoa rā, he rerekētanga iranga motuhake i waenganui i nga tipu me ētahi atu rauropi** (nevertheless, there are some distinctive genetic differences between plants and other organisms).",
    "In everyday speech you say still with **tonu** after the word: **He pēpi tonu tāku mokopuna** (my grandson is still a baby). Contrast this with the formal sentence-opening **heoi anō**.",
    "Use **heoi anō** and **ahakoa rā** when you write reports or essays, and **tonu** when you speak."
   ],
   "ex": [
    [
     "Heoi anō, i pāngia te kaitaraiwa e ngā whara kino ki te upoko.",
     "However, the driver sustained serious injuries to the head."
    ],
    [
     "Heoi anō, ka mahi ēnei pūrere e rua i te ngaromanga pūngao ipurangi.",
     "However, both of these devices operate at a net energy loss."
    ],
    [
     "Heoi, he ngāwari tēnei, he ngākau noa iho, he take whakakotahitanga.",
     "However, this was a simple, and common, case of misidentification."
    ],
    [
     "Heoi anō, he maha ngā irakētanga i roto i ngā DNA waehere kore he pānga whakakore.",
     "However, many mutations in non-coding DNA have deleterious effects."
    ],
    [
     "Ahakoa rā, he rerekētanga iranga motuhake i waenganui i nga tipu me ētahi atu rauropi.",
     "Nevertheless, there are some distinctive genetic differences between plants and other organisms."
    ],
    [
     "He pēpi tonu tāku mokopuna.",
     "My grandson is still a baby."
    ]
   ],
   "drills": [
    [
     "Say in Māori: However, the driver sustained serious injuries to the head.",
     [
      "Heoi anō, i pāngia te kaitaraiwa e ngā whara kino ki te upoko."
     ]
    ],
    [
     "Say in Māori: However, both of these devices operate at a net energy loss.",
     [
      "Heoi anō, ka mahi ēnei pūrere e rua i te ngaromanga pūngao ipurangi."
     ]
    ],
    [
     "Say in Māori: However, many mutations in non-coding DNA have deleterious effects.",
     [
      "Heoi anō, he maha ngā irakētanga i roto i ngā DNA waehere kore he pānga whakakore."
     ]
    ],
    [
     "Say in Māori: Nevertheless, there are some distinctive genetic differences between plants and other organisms.",
     [
      "Ahakoa rā, he rerekētanga iranga motuhake i waenganui i nga tipu me ētahi atu rauropi."
     ]
    ],
    [
     "Say in Māori: My grandson is still a baby.",
     [
      "He pēpi tonu tāku mokopuna."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The writing",
   "lines": [
    [
     "A",
     "Heoi anō, i pāngia te kaitaraiwa e ngā whara kino ki te upoko.",
     "However, the driver sustained serious injuries to the head."
    ],
    [
     "B",
     "He pēpi tonu tāku mokopuna.",
     "My grandson is still a baby."
    ],
    [
     "A",
     "Heoi anō, ka mahi ēnei pūrere e rua i te ngaromanga pūngao ipurangi.",
     "However, both of these devices operate at a net energy loss."
    ],
    [
     "B",
     "Ahakoa rā, he rerekētanga iranga motuhake i waenganui i nga tipu me ētahi atu rauropi.",
     "Nevertheless, there are some distinctive genetic differences between plants and other organisms."
    ],
    [
     "A",
     "Heoi, he ngāwari tēnei, he ngākau noa iho, he take whakakotahitanga.",
     "However, this was a simple, and common, case of misidentification."
    ],
    [
     "B",
     "Heoi anō, he maha ngā irakētanga i roto i ngā DNA waehere kore he pānga whakakore.",
     "However, many mutations in non-coding DNA have deleterious effects."
    ]
   ],
   "qs": [
    {
     "q": "What happened to the driver?",
     "a": [
      "He sustained serious head injuries",
      "serious injuries to the head"
     ]
    },
    {
     "q": "Whose grandson is still a baby?",
     "a": [
      "The speaker's",
      "mine"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a formal report on a road accident. Open a sentence with a contrast: the driver, however, was seriously hurt in the head.",
    "criteria": [
     "Opens the sentence with Heoi anō",
     "Keeps the formal written pattern, not the spoken tonu",
     "Mentions the driver's serious head injuries"
    ],
    "model": [
     "Heoi anō, i pāngia te kaitaraiwa e ngā whara kino ki te upoko.",
     "However, the driver sustained serious injuries to the head."
    ],
    "evidence": [
     "Heoi anō, i pāngia te kaitaraiwa e ngā whara kino ki te upoko.",
     "However, the driver sustained serious injuries to the head."
    ]
   },
   {
    "prompt": "You are chatting with a neighbour and tell her that your grandson is still a baby. Use everyday spoken wording, not a formal sentence opener.",
    "criteria": [
     "Uses tonu after the word for baby to mean still",
     "Does not open with Heoi anō or Ahakoa rā",
     "Mentions your grandson"
    ],
    "model": [
     "He pēpi tonu tāku mokopuna.",
     "My grandson is still a baby."
    ],
    "evidence": [
     "He pēpi tonu tāku mokopuna.",
     "My grandson is still a baby."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Summarising: ki tētahi atu kupu, hei whakarāpopoto",
  "goal": "Rephrase, summarise and close a text with the right signposts.",
  "can": [
   "I can rephrase with Ki tētahi atu kupu.",
   "I can summarise with Hei whakarāpopoto and close with Ko te mutunga.",
   "I can add a point with Tērā anō and finish with Kātahi anō."
  ],
  "words": [
   [
    "whakarāpopoto",
    "to summarise",
    "v"
   ],
   [
    "tohutohu",
    "instructions, pragmatics",
    "n"
   ],
   [
    "hohenga",
    "action",
    "n"
   ],
   [
    "kupu",
    "word",
    "n"
   ],
   [
    "mutunga",
    "end",
    "n"
   ],
   [
    "whakamutunga",
    "the latter, ending",
    "n"
   ],
   [
    "tauine",
    "scale",
    "n"
   ],
   [
    "tiketike",
    "high",
    "adj"
   ],
   [
    "whāinga",
    "goal",
    "n"
   ],
   [
    "painga",
    "benefit",
    "n"
   ],
   [
    "rōpū",
    "group",
    "n"
   ],
   [
    "haerenga",
    "trip",
    "n"
   ]
  ],
  "grammar": {
   "title": "Summarising and paraphrasing: ki tētahi atu kupu and hei whakarāpopoto",
   "summary": "Say Hei whakarāpopoto, … (In short, …).",
   "body": [
    "To say the same thing in other words begin with **Ki tētahi atu kupu** (in other words): **Ki tētahi atu kupu, ko ngā tohutohu e hono ana i te reo ki te hohenga** (in other words, pragmatics link language to action).",
    "To summarise use **Hei whakarāpopoto** (in short): **Hei whakarāpopoto, he ara pai rawa te whakamahi i tō waka mō te haere i tētahi haerenga huarahi…** (in short, using your car is a great way to take a road trip). To close use **Ko te mutunga** or **I te mutunga** (finally): **Ko te mutunga, he mea nui te whakamutunga…**.",
    "To add one more point use **Tērā anō**: **Tērā anō, he tino whai painga ngā rōpū whai whāinga mahinga tiketike** (furthermore, groups with high performance goals were extremely productive). **Kātahi anō** also gives a final point: **Kātahi anō, ka kitea ētahi rōpū rūpahu…** (finally, some protists were discovered)."
   ],
   "ex": [
    [
     "Ki tētahi atu kupu, ko ngā tohutohu e hono ana i te reo ki te hohenga.",
     "In other words, pragmatics link language to action."
    ],
    [
     "Kātahi anō, ka kitea ētahi rōpū rūpahu kāhore nei i mau i te pūkenga.",
     "Finally, some protists lacking mitochondria were discovered."
    ],
    [
     "I te mutunga ka uru a Gladys hei mahi tautoko i te takaro Broadway 1907, Nga Warrens o Virginia.",
     "Gladys finally landed a supporting role in a 1907 Broadway play, The Warrens of Virginia."
    ],
    [
     "Hei whakarāpopoto, he ara pai rawa te whakamahi i tō waka mō te haere i tētahi haerenga huarahi engari he iti noa ngā wā he ara pai hei “pūpahi”.",
     "In short, using your car is a great way to take a road trip but seldom in itself a way to \"camp\"."
    ],
    [
     "Ko te mutunga, he mea nui te whakamutunga mo te mōhiotanga o te hanga tauine nui o te ao.",
     "Finally, the latter is important for the understanding of the large-scale structure of the cosmos."
    ],
    [
     "Tērā anō, he tino whai painga ngā rōpū whai whāinga mahinga tiketike.",
     "Furthermore, groups with high performance goals were extremely productive."
    ]
   ],
   "drills": [
    [
     "Say in Māori: In other words, pragmatics link language to action.",
     [
      "Ki tētahi atu kupu, ko ngā tohutohu e hono ana i te reo ki te hohenga."
     ]
    ],
    [
     "Say in Māori: Furthermore, groups with high performance goals were extremely productive.",
     [
      "Tērā anō, he tino whai painga ngā rōpū whai whāinga mahinga tiketike."
     ]
    ],
    [
     "Say in Māori: Finally, the latter is important for the understanding of the large-scale structure of the cosmos.",
     [
      "Ko te mutunga, he mea nui te whakamutunga mo te mōhiotanga o te hanga tauine nui o te ao."
     ]
    ],
    [
     "Say in Māori: Finally, some protists lacking mitochondria were discovered.",
     [
      "Kātahi anō, ka kitea ētahi rōpū rūpahu kāhore nei i mau i te pūkenga."
     ]
    ],
    [
     "Say in Māori: Gladys finally landed a supporting role in a 1907 Broadway play, The Warrens of Virginia.",
     [
      "I te mutunga ka uru a Gladys hei mahi tautoko i te takaro Broadway 1907, Nga Warrens o Virginia."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The summary",
   "lines": [
    [
     "A",
     "Ki tētahi atu kupu, ko ngā tohutohu e hono ana i te reo ki te hohenga.",
     "In other words, pragmatics link language to action."
    ],
    [
     "B",
     "Tērā anō, he tino whai painga ngā rōpū whai whāinga mahinga tiketike.",
     "Furthermore, groups with high performance goals were extremely productive."
    ],
    [
     "A",
     "Kātahi anō, ka kitea ētahi rōpū rūpahu kāhore nei i mau i te pūkenga.",
     "Finally, some protists lacking mitochondria were discovered."
    ],
    [
     "B",
     "Ko te mutunga, he mea nui te whakamutunga mo te mōhiotanga o te hanga tauine nui o te ao.",
     "Finally, the latter is important for the understanding of the large-scale structure of the cosmos."
    ],
    [
     "A",
     "I te mutunga ka uru a Gladys hei mahi tautoko i te takaro Broadway 1907, Nga Warrens o Virginia.",
     "Gladys finally landed a supporting role in a 1907 Broadway play, The Warrens of Virginia."
    ],
    [
     "B",
     "Hei whakarāpopoto, he ara pai rawa te whakamahi i tō waka mō te haere i tētahi haerenga huarahi engari he iti noa ngā wā he ara pai hei “pūpahi”.",
     "In short, using your car is a great way to take a road trip but seldom in itself a way to \"camp\"."
    ]
   ],
   "qs": [
    {
     "q": "Which phrase begins the summary in the last line?",
     "a": [
      "Hei whakarāpopoto",
      "In short"
     ]
    },
    {
     "q": "Which groups were productive?",
     "a": [
      "Groups with high performance goals",
      "groups with high goals"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences that summarise an argument: say it in other words, add one more point, and close with a short summary. Use whakarāpopoto, tohutohu and mutunga with the signposts ki tētahi atu kupu, tērā anō and hei whakarāpopoto. Keep to the patterns practised in this unit.",
   "sub": "A good answer rephrases with ki tētahi atu kupu, adds a point with tērā anō, and ends with hei whakarāpopoto or ko te mutunga.",
   "use": [
    "whakarāpopoto",
    "tohutohu",
    "mutunga"
   ],
   "model": [
    "Ki tētahi atu kupu, ko ngā tohutohu e hono ana i te reo ki te hohenga. Tērā anō, he tino whai painga ngā rōpū whai whāinga mahinga tiketike. Ko te mutunga, he mea nui te whakamutunga mo te mōhiotanga o te hanga tauine nui o te ao. Hei whakarāpopoto, he ara pai rawa te whakamahi i tō waka mō te haere i tētahi haerenga huarahi engari he iti noa ngā wā he ara pai hei “pūpahi”.",
    "The model rephrases, adds a point, closes with ko te mutunga and ends with hei whakarāpopoto."
   ]
  }
 }
]);
