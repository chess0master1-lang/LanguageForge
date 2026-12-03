import { advBlock } from './_adv.js';

// Toki Pona B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TOK_2 = advBlock('tok', 27, [
 {
  "level": "A2",
  "title": "Polite address: calling a person with o",
  "goal": "I can call a person by name or title with o and ask politely for a word or permission.",
  "can": [
   "I can call someone with jan Ton o, ...",
   "I can address a man with mije o, ...",
   "I can ask permission with mi ken ala ken awen?"
  ],
  "words": [
   [
    "open",
    "begin",
    "v"
   ],
   [
    "soweli",
    "animal",
    "n"
   ],
   [
    "a",
    "emphasis, by all means",
    "particle"
   ],
   [
    "kalama",
    "sound, noise",
    "n"
   ],
   [
    "wawa",
    "strong, loud",
    "adj"
   ],
   [
    "ni",
    "this, that",
    "particle"
   ],
   [
    "sina",
    "you",
    "pron"
   ],
   [
    "Mewi",
    "Mary",
    "n"
   ]
  ],
  "grammar": {
   "title": "Addressing people politely with o and ken ala ken",
   "summary": "jan Ton o, mi open lon sina means Tom, we'll begin with you.",
   "body": [
    "To call a person, put the name or title first and then **o**: **jan Ton o, mi open lon sina.** (Tom, we'll begin with you.) The person is named before the message begins, as in a polite call for attention.",
    "The same pattern works with a title for a man: **mije o, esun ni li pana ala e pan soweli.** (Sir, we don't sell burgers here.) Here **mije o** addresses a man politely and the rest of the sentence is an ordinary statement. This register reading awaits native-speaker review.",
    "Permission is asked with **ken ala ken**: **mi ken ala ken awen?** (May I continue?) The question repeats ken with ala between, and the answer in the corpus is **ken a!** (By all means). A request for privacy is **sina pi wan taso o toki tawa mi.** (Could I talk to you in private?)",
    "Compare with a plain call without a title: **jan Ton o awen e jan Mewi.** (Tom is supposed to protect Mary.) Here o follows the name too, but the sentence continues as an instruction. Use a name or title plus o to get attention, and ken ala ken to ask permission.",
    "A plain command also begins with o: **o pini e kalama uta wawa sina!** (Stop yelling!) Compare it with the polite calls above, where o comes after the name."
   ],
   "ex": [
    [
     "jan Ton o, mi open lon sina.",
     "Tom, we'll begin with you."
    ],
    [
     "mije o, esun ni li pana ala e pan soweli.",
     "Sir, we don't sell burgers here."
    ],
    [
     "mi ken ala ken awen?",
     "May I continue?"
    ],
    [
     "sina pi wan taso o toki tawa mi.",
     "Could I talk to you in private?"
    ],
    [
     "jan Ton o awen e jan Mewi.",
     "Tom is supposed to protect Mary."
    ],
    [
     "o pini e kalama uta wawa sina!",
     "Stop yelling!"
    ]
   ],
   "drills": [
    [
     "Say in Toki Pona: Tom, we'll begin with you.",
     [
      "jan Ton o, mi open lon sina.",
      "jan Ton o, mi open lon sina"
     ]
    ],
    [
     "Say in Toki Pona: Sir, we don't sell burgers here.",
     [
      "mije o, esun ni li pana ala e pan soweli.",
      "mije o, esun ni li pana ala e pan soweli"
     ]
    ],
    [
     "Say in Toki Pona: May I continue?",
     [
      "mi ken ala ken awen?",
      "mi ken ala ken awen"
     ]
    ],
    [
     "Say in Toki Pona: Could I talk to you in private?",
     [
      "sina pi wan taso o toki tawa mi.",
      "sina pi wan taso o toki tawa mi"
     ]
    ],
    [
     "Say in Toki Pona: Tom is supposed to protect Mary.",
     [
      "jan Ton o awen e jan Mewi.",
      "jan Ton o awen e jan Mewi"
     ]
    ],
    [
     "Say in Toki Pona: Stop yelling!",
     [
      "o pini e kalama uta wawa sina!",
      "o pini e kalama uta wawa sina"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "lon esun",
   "lines": [
    [
     "A",
     "jan Ton o, mi open lon sina.",
     "Tom, we'll begin with you."
    ],
    [
     "B",
     "mi ken ala ken awen?",
     "May I continue?"
    ],
    [
     "A",
     "ken a!",
     "By all means."
    ],
    [
     "B",
     "sina pi wan taso o toki tawa mi.",
     "Could I talk to you in private?"
    ],
    [
     "A",
     "mije o, esun ni li pana ala e pan soweli.",
     "Sir, we don't sell burgers here."
    ],
    [
     "B",
     "jan Ton o awen e jan Mewi.",
     "Tom is supposed to protect Mary."
    ]
   ],
   "qs": [
    {
     "q": "What does B ask permission to do?",
     "a": [
      "To continue",
      "Continue"
     ]
    },
    {
     "q": "What does A say the shop does not sell?",
     "a": [
      "Burgers",
      "Hamburgers"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 4 to 5 short sentences in Toki Pona in which you call a person by name, ask for permission, and ask to talk in private. A full answer of 80 to 150 words would add English notes on how the polite forms work.",
   "sub": "A good answer calls the person with name plus o, asks with ken ala ken, and keeps the sentences short.",
   "use": [
    "open"
   ],
   "model": [
    "jan Ton o, mi open lon sina. mi ken ala ken awen? sina pi wan taso o toki tawa mi. mije o, esun ni li pana ala e pan soweli.",
    "The model calls a person by name, asks permission, asks for privacy and then addresses a man politely."
   ]
  },
  "situations": [
   {
    "prompt": "You work at a stall and a man asks for a burger. Politely address him by his title and tell him you do not sell burgers here.",
    "criteria": [
     "Calls the man with the title mije followed by o",
     "Says burgers are not sold here"
    ],
    "model": [
     "mije o, esun ni li pana ala e pan soweli.",
     "Sir, we don't sell burgers here."
    ],
    "evidence": [
     "mije o, esun ni li pana ala e pan soweli.",
     "Sir, we don't sell burgers here."
    ]
   },
   {
    "prompt": "You are giving a talk and want to ask the person in charge whether you may carry on speaking.",
    "criteria": [
     "Asks permission with the ken ala ken pattern",
     "Verb awen between the repeated ken"
    ],
    "model": [
     "mi ken ala ken awen?",
     "May I continue?"
    ],
    "evidence": [
     "mi ken ala ken awen?",
     "May I continue?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Polite requests: ken ala ken versus o",
  "goal": "I can ask for help in a polite way with ken ala ken or o pana e pona.",
  "can": [
   "I can offer help with mi ken ala ken pali e pona tawa sina?",
   "I can ask politely with o pana e pona tawa mi.",
   "I can make an offer with sina wile e ni, la mi seli e moku tawa sina."
  ],
  "words": [
   [
    "pana",
    "give",
    "v"
   ],
   [
    "Epanja",
    "Spanish",
    "adj"
   ],
   [
    "kiwen",
    "hard thing, card",
    "n"
   ],
   [
    "kala",
    "fish",
    "n"
   ],
   [
    "la",
    "context marker, if",
    "particle"
   ],
   [
    "lupa",
    "door, hole",
    "n"
   ],
   [
    "ilo",
    "tool",
    "n"
   ],
   [
    "alasa",
    "hunt, seek",
    "v"
   ]
  ],
  "grammar": {
   "title": "Polite requests with ken ala ken, o and la",
   "summary": "mi ken ala ken pali e pona tawa sina? means Can I help you?",
   "body": [
    "A polite offer or question uses **ken ala ken**: **mi ken ala ken pali e pona tawa sina?** (Can I help you?) and **mi ken ala ken kepeken e lipu kiwen pi mani?** (Can I use a credit card?) In both, the verb comes between ken ala and ken's second use.",
    "A direct request uses **o** at the start: **o pana e pona tawa mi tawa kama sona e toki Epanja.** (Please help me learn Spanish.) The phrase **pana e pona tawa** names the person who receives the help. Compare **o tawa, o pana e pona tawa meli sama sina.** (Go and help your sister.) This register reading awaits native-speaker review.",
    "An offer can be phrased with a condition: **sina wile e ni, la mi seli e moku tawa sina.** (If you want, I'll cook for you.) The part before **la** gives the condition and the part after it gives the offer.",
    "Another easy request in the corpus is permission about time: **tenpo ale la sina ken toki tawa mi.** (You can talk to me anytime.)",
    "A service can also be offered with **mi ken pana e sona pi alasa kala tawa sina.** (I can teach you how to fish.) A complaint can be a question: **sina pini e lupa tomo kepeken ilo pi tawa ala tan seme?** (Why are you locking the door?)"
   ],
   "ex": [
    [
     "mi ken ala ken pali e pona tawa sina?",
     "Can I help you?"
    ],
    [
     "mi ken ala ken kepeken e lipu kiwen pi mani?",
     "Can I use a credit card?"
    ],
    [
     "o pana e pona tawa mi tawa kama sona e toki Epanja.",
     "Please help me learn Spanish."
    ],
    [
     "o tawa, o pana e pona tawa meli sama sina.",
     "Go and help your sister."
    ],
    [
     "sina wile e ni, la mi seli e moku tawa sina.",
     "If you want, I'll cook for you."
    ],
    [
     "mi ken pana e sona pi alasa kala tawa sina.",
     "I can teach you how to fish."
    ],
    [
     "sina pini e lupa tomo kepeken ilo pi tawa ala tan seme?",
     "Why are you locking the door?"
    ]
   ],
   "drills": [
    [
     "Say in Toki Pona: Can I help you?",
     [
      "mi ken ala ken pali e pona tawa sina?",
      "mi ken ala ken pali e pona tawa sina"
     ]
    ],
    [
     "Say in Toki Pona: Can I use a credit card?",
     [
      "mi ken ala ken kepeken e lipu kiwen pi mani?",
      "mi ken ala ken kepeken e lipu kiwen pi mani"
     ]
    ],
    [
     "Say in Toki Pona: Please help me learn Spanish.",
     [
      "o pana e pona tawa mi tawa kama sona e toki Epanja.",
      "o pana e pona tawa mi tawa kama sona e toki Epanja"
     ]
    ],
    [
     "Say in Toki Pona: Go and help your sister.",
     [
      "o tawa, o pana e pona tawa meli sama sina.",
      "o tawa, o pana e pona tawa meli sama sina"
     ]
    ],
    [
     "Say in Toki Pona: If you want, I'll cook for you.",
     [
      "sina wile e ni, la mi seli e moku tawa sina.",
      "sina wile e ni, la mi seli e moku tawa sina"
     ]
    ],
    [
     "Say in Toki Pona: I can teach you how to fish.",
     [
      "mi ken pana e sona pi alasa kala tawa sina.",
      "mi ken pana e sona pi alasa kala tawa sina"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "tomo moku",
   "lines": [
    [
     "A",
     "mi ken ala ken pali e pona tawa sina?",
     "Can I help you?"
    ],
    [
     "B",
     "o pana e pona tawa mi tawa kama sona e toki Epanja.",
     "Please help me learn Spanish."
    ],
    [
     "A",
     "mi ken ala ken kepeken e lipu kiwen pi mani?",
     "Can I use a credit card?"
    ],
    [
     "B",
     "sina wile e ni, la mi seli e moku tawa sina.",
     "If you want, I'll cook for you."
    ],
    [
     "A",
     "o tawa, o pana e pona tawa meli sama sina.",
     "Go and help your sister."
    ],
    [
     "B",
     "tenpo ale la sina ken toki tawa mi.",
     "You can talk to me anytime."
    ]
   ],
   "qs": [
    {
     "q": "What does B want to learn?",
     "a": [
      "Spanish",
      "To learn Spanish"
     ]
    },
    {
     "q": "What will B cook, if you want?",
     "a": [
      "Food for you",
      "Food"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 4 to 5 short sentences in Toki Pona in which you offer help with ken ala ken, ask for help with o, and make one conditional offer with la. A full answer of 80 to 150 words would add English notes.",
   "sub": "A good answer shows ken ala ken for polite questions, o for requests and la for a condition.",
   "use": [],
   "model": [
    "mi ken ala ken pali e pona tawa sina? o pana e pona tawa mi tawa kama sona e toki Epanja. sina wile e ni, la mi seli e moku tawa sina. tenpo ale la sina ken toki tawa mi.",
    "The model offers help, asks for help, makes a conditional offer and ends with an open invitation."
   ]
  },
  "situations": [
   {
    "prompt": "A customer looks lost in your shop. Politely offer your help as a question.",
    "criteria": [
     "Uses the offer question ken ala ken",
     "Offers to help the listener"
    ],
    "model": [
     "mi ken ala ken pali e pona tawa sina?",
     "Can I help you?"
    ],
    "evidence": [
     "mi ken ala ken pali e pona tawa sina?",
     "Can I help you?"
    ]
   },
   {
    "prompt": "You want a friend to help you learn Spanish. Make a direct request.",
    "criteria": [
     "Begins the request with o",
     "Names the helper's action and the help for the speaker"
    ],
    "model": [
     "o pana e pona tawa mi tawa kama sona e toki Epanja.",
     "Please help me learn Spanish."
    ],
    "evidence": [
     "o pana e pona tawa mi tawa kama sona e toki Epanja.",
     "Please help me learn Spanish."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal and informal register: toki e ni versus mi sona ala e ni",
  "goal": "I can report a position formally with toki e ni and speak informally with mi sona ala e ni.",
  "can": [
   "I can report an argument with ona li toki e ni:",
   "I can voice a doubt informally with mi pilin ala e ni:",
   "I can say what I do not know with mi sona ala e ni:"
  ],
  "words": [
   [
    "ona",
    "he, she, they",
    "pron"
   ],
   [
    "poka",
    "side, neighbour",
    "n"
   ],
   [
    "lanpan",
    "steal",
    "v"
   ],
   [
    "Mali",
    "Mary",
    "n"
   ],
   [
    "Ton",
    "Tom",
    "n"
   ],
   [
    "mi",
    "I, we",
    "pron"
   ],
   [
    "li",
    "predicate marker",
    "particle"
   ],
   [
    "e",
    "object marker",
    "particle"
   ]
  ],
  "grammar": {
   "title": "Reporting formally and speaking informally",
   "summary": "ona li toki e ni: kulupu lawa li wile kama jo e mani lon nasin ante means He argues that the administration must look for alternative sources of revenue.",
   "body": [
    "A formal report names a person and then a statement after a colon: **ona li toki e ni: kulupu lawa li wile kama jo e mani lon nasin ante.** (He argues that the administration must look for alternative sources of revenue.) The word **ni** points ahead to the statement after the colon.",
    "The same frame is used when a person reports what someone said to someone else: **jan Ton li toki e ni tawa jan Mali : ona li wile ala pali e ni.** (Tom told Mary that he had never really intended to do that.) Here **tawa** names the listener.",
    "Informal first-person talk uses the same frame with mi: **mi sona ala e ni: tan seme la sina pana ala e sitelen toki tawa mi.** (I do not know what reason there was why you did not send me a letter.) and **mi pilin ala e ni: jan Ton li sona e ni: seme li kama?** (I don't think Tom understood what happened.) This register reading awaits native-speaker review.",
    "A third-person thought uses **pilin e ni**: **jan Ton li pilin e ni: jan poka ona li lanpan e waso ona.** (Tom suspects his neighbor of stealing his hens.) So the choice is who speaks: ona or a named person for a formal report, mi for personal speech."
   ],
   "ex": [
    [
     "ona li toki e ni: kulupu lawa li wile kama jo e mani lon nasin ante.",
     "He argues that the administration must look for alternative sources of revenue."
    ],
    [
     "jan Ton li toki e ni tawa jan Mali : ona li wile ala pali e ni.",
     "Tom told Mary that he had never really intended to do that."
    ],
    [
     "mi sona ala e ni: tan seme la sina pana ala e sitelen toki tawa mi.",
     "I do not know what reason there was why you did not send me a letter."
    ],
    [
     "mi pilin ala e ni: jan Ton li sona e ni: seme li kama?",
     "I don't think Tom understood what happened."
    ],
    [
     "jan Ton li pilin e ni: jan poka ona li lanpan e waso ona.",
     "Tom suspects his neighbor of stealing his hens."
    ]
   ],
   "drills": [
    [
     "Say in Toki Pona: He argues that the administration must look for alternative sources of revenue.",
     [
      "ona li toki e ni: kulupu lawa li wile kama jo e mani lon nasin ante.",
      "ona li toki e ni: kulupu lawa li wile kama jo e mani lon nasin ante"
     ]
    ],
    [
     "Say in Toki Pona: Tom told Mary that he had never really intended to do that.",
     [
      "jan Ton li toki e ni tawa jan Mali : ona li wile ala pali e ni.",
      "jan Ton li toki e ni tawa jan Mali : ona li wile ala pali e ni"
     ]
    ],
    [
     "Say in Toki Pona: I do not know what reason there was why you did not send me a letter.",
     [
      "mi sona ala e ni: tan seme la sina pana ala e sitelen toki tawa mi.",
      "mi sona ala e ni: tan seme la sina pana ala e sitelen toki tawa mi"
     ]
    ],
    [
     "Say in Toki Pona: I don't think Tom understood what happened.",
     [
      "mi pilin ala e ni: jan Ton li sona e ni: seme li kama?",
      "mi pilin ala e ni: jan Ton li sona e ni: seme li kama"
     ]
    ],
    [
     "Say in Toki Pona: Tom suspects his neighbor of stealing his hens.",
     [
      "jan Ton li pilin e ni: jan poka ona li lanpan e waso ona.",
      "jan Ton li pilin e ni: jan poka ona li lanpan e waso ona"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "toki lon tomo pali",
   "lines": [
    [
     "A",
     "ona li toki e ni: kulupu lawa li wile kama jo e mani lon nasin ante.",
     "He argues that the administration must look for alternative sources of revenue."
    ],
    [
     "B",
     "mi pilin ala e ni: jan Ton li sona e ni: seme li kama?",
     "I don't think Tom understood what happened."
    ],
    [
     "A",
     "jan Ton li pilin e ni: jan poka ona li lanpan e waso ona.",
     "Tom suspects his neighbor of stealing his hens."
    ],
    [
     "B",
     "mi sona ala e ni: tan seme la sina pana ala e sitelen toki tawa mi.",
     "I do not know what reason there was why you did not send me a letter."
    ],
    [
     "A",
     "jan Ton li toki e ni tawa jan Mali : ona li wile ala pali e ni.",
     "Tom told Mary that he had never really intended to do that."
    ],
    [
     "B",
     "ken la sina wile moku.",
     "Perhaps you want to eat."
    ]
   ],
   "qs": [
    {
     "q": "What does B not know?",
     "a": [
      "Why the letter was not sent",
      "What reason there was for not sending a letter"
     ]
    },
    {
     "q": "Who does Tom suspect?",
     "a": [
      "His neighbor",
      "The neighbor"
     ]
    }
   ]
  },
  "text": {
   "title": "toki pi tenpo ni",
   "kind": "Article",
   "paras": [
    [
     "ona li toki e ni: kulupu lawa li wile kama jo e mani lon nasin ante. jan Ton li pilin e ni: jan poka ona li lanpan e waso ona.",
     "He argues that the administration must look for alternative sources of revenue. Tom suspects his neighbor of stealing his hens."
    ],
    [
     "jan Ton li toki e ni tawa jan Mali : ona li wile ala pali e ni. mi pilin ala e ni: jan Ton li sona e ni: seme li kama?",
     "Tom told Mary that he had never really intended to do that. I don't think Tom understood what happened."
    ],
    [
     "mi sona ala e ni: tan seme la sina pana ala e sitelen toki tawa mi. ken la sina wile moku.",
     "I do not know what reason there was why you did not send me a letter. Perhaps you want to eat."
    ]
   ],
   "qs": [
    {
     "q": "What does the administration have to do?",
     "a": [
      "Look for alternative sources of revenue",
      "Find other sources of money"
     ]
    },
    {
     "q": "Who told Mary something?",
     "a": [
      "Tom",
      "Tom did"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 4 to 5 sentences in Toki Pona. Report one position in a formal way with toki e ni, then say in an informal first-person way what you do not know or do not think. A full answer of 80 to 150 words would add English notes about register.",
   "sub": "A good answer shows ona li toki e ni for the formal report and mi sona ala e ni or mi pilin ala e ni for informal speech.",
   "use": [],
   "model": [
    "ona li toki e ni: kulupu lawa li wile kama jo e mani lon nasin ante. mi pilin ala e ni: jan Ton li sona e ni: seme li kama? mi sona ala e ni: tan seme la sina pana ala e sitelen toki tawa mi.",
    "The model gives one formal report and two informal first-person statements."
   ]
  },
  "situations": [
   {
    "prompt": "In a formal report, state what the administration argues: that it must look for other sources of revenue.",
    "criteria": [
     "Uses the frame toki e ni with a colon",
     "Subject is a third party (ona), not the speaker"
    ],
    "model": [
     "ona li toki e ni: kulupu lawa li wile kama jo e mani lon nasin ante.",
     "He argues that the administration must look for alternative sources of revenue."
    ],
    "evidence": [
     "ona li toki e ni: kulupu lawa li wile kama jo e mani lon nasin ante.",
     "He argues that the administration must look for alternative sources of revenue."
    ]
   },
   {
    "prompt": "Speaking for yourself, in personal informal talk, say you do not know why a friend did not send you a letter.",
    "criteria": [
     "Uses the first-person frame mi sona ala e ni",
     "Follows the colon with the question about the reason"
    ],
    "model": [
     "mi sona ala e ni: tan seme la sina pana ala e sitelen toki tawa mi.",
     "I do not know what reason there was why you did not send me a letter."
    ],
    "evidence": [
     "mi sona ala e ni: tan seme la sina pana ala e sitelen toki tawa mi.",
     "I do not know what reason there was why you did not send me a letter."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Cohesion: sama la, ni la and ni li",
  "goal": "I can link sentences and paragraphs with sama la and ni la, and sum up with ni.",
  "can": [
   "I can add a likewise point with sama la.",
   "I can draw a consequence with ni la.",
   "I can introduce a summary with jan Salatusa li toki e ni."
  ],
  "words": [
   [
    "Salatusa",
    "Zarathustra",
    "n"
   ],
   [
    "ale",
    "all",
    "adj"
   ],
   [
    "len",
    "cloth",
    "n"
   ],
   [
    "wan",
    "one, unite",
    "adj"
   ],
   [
    "tu",
    "two",
    "adj"
   ],
   [
    "nanpa",
    "number",
    "n"
   ],
   [
    "anu",
    "or",
    "conj"
   ],
   [
    "moli",
    "death, die",
    "n"
   ]
  ],
  "grammar": {
   "title": "Linking sentences with sama la and ni la",
   "summary": "jan Ton li suli. sama la ona li wawa. means Tom is tall and likewise strong.",
   "body": [
    "To add a second point of the same kind, start a sentence with **sama la**: **sama la mi pilin pona tan ni: mi kama sona e sina.** (Likewise, it was nice to meet you.) The phrase **sama la** says that the new sentence is parallel to the earlier one.",
    "To mark a consequence, start with **ni la**: **ni la ona li kama pilin e ni: mi pali ala e ike.** (Thus they decided that I was innocent.) The **ni** refers back to what was just said, and **la** closes the opening phrase.",
    "A summary or a conclusion can be introduced with **ni** and a colon: **sona pi ijo lili ale li weka e len pi toki ni: ale li wan.** (Quantum physics thus reveals a basic oneness of the universe.) The colon points to the statement that follows ni.",
    "A quotation formula is also attested: **jan Salatusa li toki e ni.** (Thus spoke Zarathustra.) Here ni stands for a whole text not repeated in the sentence.",
    "A cause-and-result link is **tan ni la**: **tan ni la mi kama jo e len ni lon esun: jan li wile ala lipu e ona.** (I'm hopeless at ironing so I buy permanent press clothes.) Reference back with ni also appears in **meli sama tu tu li pona lukin. meli sama ni taso li pona lukin mute: ona li jan lili nanpa wan.** (The four sisters are wonderful. The eldest is the most beautiful.)"
   ],
   "ex": [
    [
     "sama la mi pilin pona tan ni: mi kama sona e sina.",
     "Likewise, it was nice to meet you."
    ],
    [
     "ni la ona li kama pilin e ni: mi pali ala e ike.",
     "Thus they decided that I was innocent."
    ],
    [
     "sona pi ijo lili ale li weka e len pi toki ni: ale li wan.",
     "Quantum physics thus reveals a basic oneness of the universe."
    ],
    [
     "jan Salatusa li toki e ni.",
     "Thus spoke Zarathustra."
    ],
    [
     "tan ni la mi kama jo e len ni lon esun: jan li wile ala lipu e ona.",
     "I'm hopeless at ironing so I buy permanent press clothes."
    ],
    [
     "meli sama tu tu li pona lukin. meli sama ni taso li pona lukin mute: ona li jan lili nanpa wan.",
     "The four sisters are wonderful. The eldest is the most beautiful."
    ]
   ],
   "drills": [
    [
     "Say in Toki Pona: Likewise, it was nice to meet you.",
     [
      "sama la mi pilin pona tan ni: mi kama sona e sina.",
      "sama la mi pilin pona tan ni: mi kama sona e sina"
     ]
    ],
    [
     "Say in Toki Pona: Thus they decided that I was innocent.",
     [
      "ni la ona li kama pilin e ni: mi pali ala e ike.",
      "ni la ona li kama pilin e ni: mi pali ala e ike"
     ]
    ],
    [
     "Say in Toki Pona: Quantum physics thus reveals a basic oneness of the universe.",
     [
      "sona pi ijo lili ale li weka e len pi toki ni: ale li wan.",
      "sona pi ijo lili ale li weka e len pi toki ni: ale li wan"
     ]
    ],
    [
     "Say in Toki Pona: Thus spoke Zarathustra.",
     [
      "jan Salatusa li toki e ni.",
      "jan Salatusa li toki e ni"
     ]
    ],
    [
     "Say in Toki Pona: Thus spoke Zarathustra. (again, short form)",
     [
      "jan Salatusa li toki e ni.",
      "jan Salatusa li toki e ni"
     ]
    ],
    [
     "Say in Toki Pona: I'm hopeless at ironing so I buy permanent press clothes.",
     [
      "tan ni la mi kama jo e len ni lon esun: jan li wile ala lipu e ona.",
      "tan ni la mi kama jo e len ni lon esun: jan li wile ala lipu e ona"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "toki pi ni la",
   "lines": [
    [
     "A",
     "sama la mi pilin pona tan ni: mi kama sona e sina.",
     "Likewise, it was nice to meet you."
    ],
    [
     "B",
     "ni la ona li kama pilin e ni: mi pali ala e ike.",
     "Thus they decided that I was innocent."
    ],
    [
     "A",
     "sona pi ijo lili ale li weka e len pi toki ni: ale li wan.",
     "Quantum physics thus reveals a basic oneness of the universe."
    ],
    [
     "B",
     "jan Salatusa li toki e ni.",
     "Thus spoke Zarathustra."
    ],
    [
     "A",
     "kin la mi ken tawa waso.",
     "Moreover, I can fly."
    ],
    [
     "B",
     "ken la mi wile ala e ona.",
     "Maybe I don't need him."
    ],
    [
     "A",
     "sina sona wawa e ni anu seme: sina wile ala e ni: mi pana e sina lon tomo pi pona sijelo?",
     "Are you sure you don't want me to take you to the hospital?"
    ],
    [
     "B",
     "mi mute li utala li moli la ni li ike lili. mi mute li moli ala li anpa la ni li ike mute.",
     "Better to die on our feet, than to live on our knees."
    ]
   ],
   "qs": [
    {
     "q": "What does the quantum physics sentence say it reveals?",
     "a": [
      "A basic oneness of the universe",
      "Oneness of the universe"
     ]
    },
    {
     "q": "What did they decide about the speaker?",
     "a": [
      "That the speaker was innocent",
      "That I was innocent"
     ]
    }
   ]
  },
  "text": {
   "title": "lipu pi ni la",
   "kind": "Opinion",
   "paras": [
    [
     "sama la mi pilin pona tan ni: mi kama sona e sina. ni la ona li kama pilin e ni: mi pali ala e ike.",
     "Likewise, it was nice to meet you. Thus they decided that I was innocent."
    ],
    [
     "sona pi ijo lili ale li weka e len pi toki ni: ale li wan. kin la mi ken tawa waso.",
     "Quantum physics thus reveals a basic oneness of the universe. Moreover, I can fly."
    ],
    [
     "ken la mi wile ala e ona. jan Salatusa li toki e ni.",
     "Maybe I don't need him. Thus spoke Zarathustra."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer say is nice?",
     "a": [
      "Meeting you",
      "Getting to know you"
     ]
    },
    {
     "q": "Who spoke in the last line?",
     "a": [
      "Zarathustra",
      "Jan Salatusa"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 4 sentences in Toki Pona that use sama la, ni la and a final ni with a colon. Add English notes if you write 80 to 150 words in total.",
   "sub": "A good answer links sentences with sama la, draws a consequence with ni la and ends with a summary after ni.",
   "use": [
    "ale",
    "wan"
   ],
   "model": [
    "sama la mi pilin pona tan ni: mi kama sona e sina. ni la ona li kama pilin e ni: mi pali ala e ike. sona pi ijo lili ale li weka e len pi toki ni: ale li wan. jan Salatusa li toki e ni.",
    "The model links with sama la and ni la, then states a summary and closes with a quotation."
   ]
  }
 }
]);
