import { advBlock } from './_adv.js';

// Haitian Creole B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_HT_2 = advBlock('ht', 52, [
 {
  "level": "A1",
  "title": "Madanm mwen, chat nou yo: possessives after the noun",
  "goal": "Say what you love, see and need using mwen, nou and li after the noun.",
  "can": [
   "Put mwen, nou, li after the noun: madanm mwen, chat nou yo, èd li",
   "Use renmen and bezwen with a noun",
   "Say Mwen gen yon ti chen"
  ],
  "words": [
   [
    "bezwen",
    "to need",
    "v"
   ],
   [
    "fim",
    "film",
    "n"
   ],
   [
    "mont",
    "watch",
    "n"
   ],
   [
    "kouto",
    "knife",
    "n"
   ],
   [
    "ti",
    "small (before a noun)",
    "adj"
   ],
   [
    "èd",
    "help",
    "n"
   ],
   [
    "wè",
    "to see",
    "v"
   ],
   [
    "rayi",
    "to hate",
    "v"
   ]
  ],
  "grammar": {
   "title": "Possessives after the noun, with renmen and bezwen",
   "summary": "Mwen renmen madanm mwen means I love my wife: mwen comes after the noun.",
   "body": [
    "In Haitian Creole the possessive pronoun comes after the noun it belongs to: **madanm mwen** (my wife), **fanmi mwen** (my family), **vant mwen** (my stomach), **èd li** (her help). In **Mwen renmen chat nou yo** (I love our cats) nou comes after chat, and the plural marker yo follows at the very end.",
    "**Renmen** (love, like) takes a noun directly after it, with no preposition: **Mwen renmen madanm mwen**, **M renmen fim sa a** (I like this film), **Mwen renmen mont sa a** (I like this watch). The demonstrative **sa a** also follows the noun. Before a pronoun object the short form is joined with an apostrophe: **Mwen renmen'w** (I love you).",
    "**Bezwen** (need) works the same way: **Nou bezwen èd li** (We need her help). The subject comes first, then bezwen, then the thing needed.",
    "For possession use **gen**: **Mwen gen yon kouto** (I have a knife) and **Mwen gen yon ti chen** (I have a small dog). Note that **ti** (small) stands before the noun here, matching the documented 'Have' pattern for the language."
   ],
   "ex": [
    [
     "Mwen renmen madanm mwen.",
     "I love my wife."
    ],
    [
     "Mwen renmen chat nou yo.",
     "I love our cats."
    ],
    [
     "M renmen fim sa a.",
     "I like this film."
    ],
    [
     "Mwen renmen mont sa a.",
     "I like this watch."
    ],
    [
     "Nou bezwen èd li.",
     "We need her help."
    ],
    [
     "Mwen wè fanmi mwen.",
     "I see my family."
    ],
    [
     "Mwen gen yon ti chen.",
     "I have a small dog."
    ]
   ],
   "drills": [
    [
     "Say in Haitian Creole: I love my wife.",
     [
      "Mwen renmen madanm mwen."
     ]
    ],
    [
     "Say in Haitian Creole: I love our cats.",
     [
      "Mwen renmen chat nou yo."
     ]
    ],
    [
     "Say in Haitian Creole: We need her help.",
     [
      "Nou bezwen èd li.",
      "Nou bezwen konkou li."
     ]
    ],
    [
     "Say in Haitian Creole: I like this watch.",
     [
      "Mwen renmen mont sa a."
     ]
    ],
    [
     "Say in Haitian Creole: I see my family.",
     [
      "Mwen wè fanmi mwen."
     ]
    ],
    [
     "Say in Haitian Creole: I have a small dog.",
     [
      "Mwen gen yon ti chen."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Sa ou gen?",
   "lines": [
    [
     "A",
     "Kisa ou gen?",
     "What do you have?"
    ],
    [
     "B",
     "Mwen gen yon kouto. Mwen gen yon ti chen tou.",
     "I have a knife. I have a small dog too."
    ],
    [
     "A",
     "Mwen renmen ti chen.",
     "I like small dogs."
    ],
    [
     "B",
     "Mwen renmen chat nou yo tou.",
     "I love our cats too."
    ],
    [
     "A",
     "Ou wè fanmi ou?",
     "Do you see your family?"
    ],
    [
     "B",
     "Mwen wè fanmi mwen. Nou bezwen èd li.",
     "I see my family. We need her help."
    ]
   ],
   "qs": [
    {
     "q": "What does B have?",
     "a": [
      "A knife and a small dog"
     ]
    },
    {
     "q": "What do B and the family need?",
     "a": [
      "Her help"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences about what you have, who you love and what your family needs. Use mwen, nou or li after the noun at least twice, and use bezwen once. Aim for about 80 words if you can; short and correct is better than long.",
   "sub": "A good answer puts the possessive after the noun (madanm mwen, chat nou yo), uses renmen with a noun, and uses bezwen with a noun.",
   "use": [
    "bezwen"
   ],
   "model": [
    "Mwen gen yon ti chen. Mwen renmen madanm mwen. Mwen renmen chat nou yo. Mwen wè fanmi mwen. Nou bezwen èd li.",
    "The model keeps each possessive after its noun and reuses bezwen, renmen and gen from attested sentences."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Ka and kapab: what can happen",
  "goal": "Say what someone can or cannot do and what may happen, using ka and kapab.",
  "can": [
   "Use ka before a verb: Tom pa ka fè fòt",
   "Use kapab for what is possible: kapab tonbe",
   "Use ta ka for a possible change"
  ],
  "words": [
   [
    "posib",
    "possible",
    "adj"
   ],
   [
    "enfekte",
    "infected",
    "adj"
   ],
   [
    "kontamine",
    "to infect",
    "v"
   ],
   [
    "tonbe",
    "to fall",
    "v"
   ],
   [
    "fele",
    "crack",
    "n"
   ],
   [
    "refèmen",
    "to close again",
    "v"
   ],
   [
    "chanje",
    "to change",
    "v"
   ],
   [
    "sèk",
    "dry",
    "adj"
   ],
   [
    "mouye",
    "wet",
    "adj"
   ],
   [
    "kiri",
    "curry",
    "n"
   ],
   [
    "achte",
    "to buy",
    "v"
   ],
   [
    "avyon",
    "aeroplane",
    "n"
   ]
  ],
  "grammar": {
   "title": "Ka and kapab: ability and possibility",
   "summary": "Tom pa ka fè fòt means Tom cannot make mistakes: ka comes after pa.",
   "body": [
    "**Ka** goes directly before the verb to say someone can do something. For \"cannot\", put **pa** before it: **Tom pa ka fè fòt** (Tom cannot make mistakes). It also appears after **pou** to say \"so that we can\": **Li te mouri pou nou ka viv** (He died so that we may live).",
    "**Ka** works with a general subject too: **Nan lespas yon lane, yon moun enfekte ka kontamine 10 a 15 moun pwòch** (In one year's time, an infected person may infect 10 to 15 close contacts).",
    "**Kapab** says what is possible or may happen. It comes before a verb: **Mi yo ak do gwòt glas yo kapab tonbe epi fele yo kapab refèmen** (The walls and roofs of ice caves can collapse and cracks can get closed). It can also come before an adjective: **Yon kiri kapab \"sèk\" oswa \"mouye\"** (A curry can be \"dry\" or \"wet\").",
    "For a possible change use **ta ka**: **Menmsi eta fizik li ta ka chanje, eta chimik li rete menm jan an** (Although its physical state may change, its chemical state remains the same). To say something is impossible, the corpus uses **pa posib pou** with a verb: **li pa posib pou achte nouvo avyon**."
   ],
   "ex": [
    [
     "Tom pa ka fè fòt.",
     "Tom cannot make mistakes."
    ],
    [
     "Li te mouri pou nou ka viv.",
     "He died so that we may live."
    ],
    [
     "Nan lespas yon lane, yon moun enfekte ka kontamine 10 a 15 moun pwòch.",
     "In one year's time, an infected person may infect 10 to 15 close contacts."
    ],
    [
     "Mi yo ak do gwòt glas yo kapab tonbe epi fele yo kapab refèmen.",
     "The walls and roofs of ice caves can collapse and cracks can get closed."
    ],
    [
     "Yon kiri kapab \"sèk\" oswa \"mouye\" sa pral depann de kantite likid la.",
     "A curry can be either \"dry\" or \"wet\" depending on the amount of liquid."
    ],
    [
     "Menmsi eta fizik li ta ka chanje, eta chimik li rete menm jan an.",
     "Although its physical state may change, its chemical state remains the same."
    ]
   ],
   "drills": [
    [
     "Say in Haitian Creole: Tom cannot make mistakes.",
     [
      "Tom pa ka fè fòt."
     ]
    ],
    [
     "Say in Haitian Creole: He died so that we may live.",
     [
      "Li te mouri pou nou ka viv."
     ]
    ],
    [
     "Say in Haitian Creole: In one year's time, an infected person may infect 10 to 15 close contacts.",
     [
      "Nan lespas yon lane, yon moun enfekte ka kontamine 10 a 15 moun pwòch."
     ]
    ],
    [
     "Say in Haitian Creole: The walls and roofs of ice caves can collapse and cracks can get closed.",
     [
      "Mi yo ak do gwòt glas yo kapab tonbe epi fele yo kapab refèmen."
     ]
    ],
    [
     "Say in Haitian Creole: Although its physical state may change, its chemical state remains the same.",
     [
      "Menmsi eta fizik li ta ka chanje, eta chimik li rete menm jan an."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Sa ki ka rive",
   "lines": [
    [
     "A",
     "Èske Tom ka fè fòt?",
     "Can Tom make mistakes?"
    ],
    [
     "B",
     "Non, Tom pa ka fè fòt.",
     "No, Tom cannot make mistakes."
    ],
    [
     "A",
     "Yon moun enfekte ka kontamine moun?",
     "Can an infected person infect people?"
    ],
    [
     "B",
     "Yon moun enfekte ka kontamine 10 a 15 moun pwòch.",
     "An infected person may infect 10 to 15 close contacts."
    ],
    [
     "A",
     "Mi yo kapab tonbe?",
     "Can the walls fall?"
    ],
    [
     "B",
     "Mi yo ak do gwòt glas yo kapab tonbe.",
     "The walls and roofs of ice caves can collapse."
    ]
   ],
   "qs": [
    {
     "q": "Can Tom make mistakes?",
     "a": [
      "No"
     ]
    },
    {
     "q": "How many close contacts may an infected person infect?",
     "a": [
      "10 to 15"
     ]
    }
   ]
  },
  "text": {
   "title": "Sa ki kapab rive",
   "kind": "Article",
   "paras": [
    [
     "Nan lespas yon lane, yon moun enfekte ka kontamine 10 a 15 moun pwòch.",
     "In one year's time, an infected person may infect 10 to 15 close contacts."
    ],
    [
     "Mi yo ak do gwòt glas yo kapab tonbe epi fele yo kapab refèmen.",
     "The walls and roofs of ice caves can collapse and cracks can get closed."
    ],
    [
     "Menmsi eta fizik li ta ka chanje, eta chimik li rete menm jan an. Sanksyon entènasyonal yo ta vle di ke li pa posib pou achte nouvo avyon.",
     "Although its physical state may change, its chemical state remains the same. International sanctions have meant that new aircraft cannot be purchased."
    ]
   ],
   "qs": [
    {
     "q": "What can happen to the walls of ice caves?",
     "a": [
      "They can collapse"
     ]
    },
    {
     "q": "What remains the same when the physical state changes?",
     "a": [
      "The chemical state"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences about what a person can and cannot do, and what may happen. Use ka and kapab at least once each, and use pa ka once. Aim for about 80 words if you can; short and correct is better than long.",
   "sub": "A good answer uses pa ka for something impossible, ka after pou or a subject, and kapab for what may happen.",
   "use": [
    "tonbe",
    "fele"
   ],
   "model": [
    "Tom pa ka fè fòt. Li te mouri pou nou ka viv. Yon kiri kapab sèk oswa mouye. Mi yo kapab tonbe epi fele yo kapab refèmen.",
    "The model reuses ka and kapab in the patterns the corpus attests."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Polite register: tanpri, souple and titles",
  "goal": "Choose between an everyday polite request, a written notice and a title before a name.",
  "can": [
   "Say Tanpri ban m youn in speech and recognise Souple in a notice",
   "Greet with Bon maten, Mike and recognise titles in news style",
   "Use set phrases such as Byen veni and Felisitasyon"
  ],
  "words": [
   [
    "souple",
    "please (in notices)",
    "phrase"
   ],
   [
    "felisitasyon",
    "congratulations",
    "n"
   ],
   [
    "prezidan",
    "president",
    "n"
   ],
   [
    "komisè",
    "commissioner",
    "n"
   ],
   [
    "diyite",
    "dignity",
    "n"
   ],
   [
    "respè",
    "respect",
    "n"
   ],
   [
    "trete",
    "to treat",
    "v"
   ],
   [
    "merite",
    "to deserve",
    "v"
   ],
   [
    "blag",
    "joke",
    "n"
   ],
   [
    "anons",
    "announcement",
    "n"
   ],
   [
    "felisite",
    "to welcome, to congratulate",
    "v"
   ],
   [
    "ameriken",
    "American",
    "adj"
   ],
   [
    "byen",
    "well",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Polite register: please, titles and greetings",
   "summary": "Tanpri ban m youn is a spoken request; Souple trete sit la is how a written notice asks.",
   "body": [
    "In speech you ask politely with **tanpri**: **Tanpri ban m youn** (Please give me one). In a public notice the corpus uses **souple** at the front: **Souple trete sit la avèk tout diyite, gravite epi respè li merite** (Please treat the site with all the dignity, solemnity and respect it deserves). Both mean \"please\"; the second is the written, formal choice.",
    "Greetings have set polite forms: **Bon maten, Mike** (Good morning, Mike), **Bonjou!**, **Bon apre-midi!**, **Byen veni** (Welcome) and **Felisitasyon!** (Congratulations!). When you greet a friend you name them by first name, as in **Bon maten, Mike.**",
    "In news and official writing a person is introduced with a title instead: **M. Pittman te fè konnen kondisyon yo pral amelyore avan semèn pwochèn lan**, **Prezidan ameriken an George W. Bush te felisite pou anons sa**. Compare these with the first-name greeting above to see the change of register.",
    "A notice also keeps a negative command short and direct: the same row continues **Pa fè blag sou Holocauste oswa Nazis yo** (Do not make jokes about the Holocaust or Nazis), just as everyday speech says **Pa manje vyann!**."
   ],
   "ex": [
    [
     "Tanpri ban m youn.",
     "Please give me one."
    ],
    [
     "Bon maten, Mike.",
     "Good morning, Mike."
    ],
    [
     "Byen veni.",
     "Welcome."
    ],
    [
     "Felisitasyon!",
     "Congratulations!"
    ],
    [
     "M. Pittman te fè konnen kondisyon yo pral amelyore avan semèn pwochèn lan.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    [
     "Prezidan ameriken an George W. Bush te felisite pou anons sa.",
     "U.S. President George W. Bush welcomed the announcement."
    ],
    [
     "Souple trete sit la avèk tout diyite, gravite epi respè li merite. Pa fè blag sou Holocauste oswa Nazis yo.",
     "Please treat the site with all of the dignity, solemnity and respect it deserves. Do not make jokes about the Holocaust or Nazis."
    ]
   ],
   "drills": [
    [
     "Say in Haitian Creole, in everyday speech: Please give me one.",
     [
      "Tanpri ban m youn."
     ]
    ],
    [
     "Greet Mike in the morning.",
     [
      "Bon maten, Mike."
     ]
    ],
    [
     "Say in Haitian Creole: Welcome.",
     [
      "Byen veni."
     ]
    ],
    [
     "Say in Haitian Creole: Congratulations!",
     [
      "Felisitasyon!"
     ]
    ],
    [
     "Say in Haitian Creole, as a written notice: Please treat the site with all the dignity, solemnity and respect it deserves. Do not make jokes about the Holocaust or Nazis.",
     [
      "Souple trete sit la avèk tout diyite, gravite epi respè li merite. Pa fè blag sou Holocauste oswa Nazis yo."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Bon apre-midi!",
   "lines": [
    [
     "A",
     "Bon apre-midi! Byen veni.",
     "Good afternoon! Welcome."
    ],
    [
     "B",
     "Bon apre-midi! Tanpri ban m youn.",
     "Good afternoon! Please give me one."
    ],
    [
     "A",
     "Konbyen li koute?",
     "How much does it cost?"
    ],
    [
     "B",
     "Felisitasyon!",
     "Congratulations!"
    ],
    [
     "A",
     "Bon maten, Mike.",
     "Good morning, Mike."
    ],
    [
     "B",
     "Bon maten!",
     "Good morning!"
    ]
   ],
   "qs": [
    {
     "q": "What does B ask for?",
     "a": [
      "One"
     ]
    },
    {
     "q": "Who does A greet by name?",
     "a": [
      "Mike"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are at a market stall and ask the seller to give you one of the items.",
    "criteria": [
     "Uses tanpri",
     "Makes a spoken request"
    ],
    "model": [
     "Tanpri ban m youn.",
     "Please give me one."
    ],
    "evidence": [
     "Tanpri ban m youn.",
     "Please give me one."
    ]
   },
   {
    "prompt": "You write a public notice asking visitors to treat a memorial site with respect.",
    "criteria": [
     "Opens with souple (written please)",
     "Uses trete sit la"
    ],
    "model": [
     "Souple trete sit la avèk tout diyite, gravite epi respè li merite.",
     "Please treat the site with all of the dignity, solemnity and respect it deserves."
    ],
    "evidence": [
     "Souple trete sit la avèk tout diyite, gravite epi respè li merite. Pa fè blag sou Holocauste oswa Nazis yo.",
     "Please treat the site with all of the dignity, solemnity and respect it deserves. Do not make jokes about the Holocaust or Nazis."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal and informal register: commands and written instructions",
  "goal": "Tell a direct everyday command from a formal written instruction with ou dwe.",
  "can": [
   "Give a plain command: Fèmen pòt sa a!, Pa manje vyann!",
   "Write a formal step with Dabò, ou dwe …",
   "Mark an object that must be done with dwe: Anpoul la dwe alò ranplase"
  ],
  "words": [
   [
    "dabò",
    "first of all",
    "adv"
   ],
   [
    "entèriptè",
    "switch",
    "n"
   ],
   [
    "debranche",
    "to unplug",
    "v"
   ],
   [
    "kab",
    "cable",
    "n"
   ],
   [
    "anpoul",
    "light bulb",
    "n"
   ],
   [
    "ranplase",
    "to replace",
    "v"
   ],
   [
    "pridan",
    "careful",
    "adj"
   ],
   [
    "ranplasman",
    "replacement",
    "n"
   ],
   [
    "pèmi",
    "permit",
    "n"
   ],
   [
    "alavans",
    "in advance",
    "adv"
   ],
   [
    "alò",
    "then",
    "adv"
   ],
   [
    "fèmen",
    "to close",
    "v"
   ],
   [
    "konpayi",
    "company",
    "n"
   ]
  ],
  "grammar": {
   "title": "Informal commands and formal written instructions",
   "summary": "Fèmen pòt sa a! is a plain command; Dabò, ou dwe fèmen entèriptè a is a formal written step.",
   "body": [
    "Everyday commands use the bare verb, often with an exclamation mark: **Fèmen pòt sa a!** (Close that door!). The negative adds **pa** in front: **Pa manje vyann!** (Don't eat meat!). A short command like **Pote'l pi pre** (Bring it closer) is typical of speech between people who know each other.",
    "Written instructions, as in manuals and notices, prefer **ou dwe** (you must) and a sequence word: **Dabò, ou dwe fèmen entèriptè aparèy ekleraj la oswa debranche kab la** (First, the switch for the light fixture needs to be turned off or the cable disconnected). The next step follows with **alò**: **Anpoul la dwe alò ranplase** (The light bulb then needs replacing).",
    "The object can also be the subject of **dwe**, which sounds impersonal and formal: **Pèmi yo dwe rezève alavans** (Permits must be reserved in advance). The writer then adds a warning in the same style: **Ou dwe pridan pandan ranplasman anpoul la** (It is necessary to be careful in replacing the light bulb).",
    "So the choice is register, not meaning: say **Fèmen pòt sa a!** to someone beside you, but write **ou dwe fèmen …** in a procedure that many readers will follow."
   ],
   "ex": [
    [
     "Fèmen pòt sa a!",
     "Close that door!"
    ],
    [
     "Pa manje vyann!",
     "Don't eat meat!"
    ],
    [
     "Dabò, ou dwe fèmen entèriptè aparèy ekleraj la oswa debranche kab la.",
     "First, the switch for the light fixture needs to be turned off or the cable disconnected."
    ],
    [
     "Anpoul la dwe alò ranplase. Ou dwe pridan pandan ranplasman anpoul la.",
     "The light bulb then needs replacing. It is necessary to be careful in replacing the light bulb."
    ],
    [
     "Pèmi yo dwe rezève alavans. Ou dwe gen yon pèmi pou pase nwit lan nan Sirena.",
     "Permits must be reserved in advance. You must have a permit to stay overnight at Sirena."
    ]
   ],
   "drills": [
    [
     "Say in Haitian Creole, as a plain command: Close that door!",
     [
      "Fèmen pòt sa a!"
     ]
    ],
    [
     "Say in Haitian Creole, as a plain command: Don't eat meat!",
     [
      "Pa manje vyann!"
     ]
    ],
    [
     "Say in Haitian Creole, as a written step: First, the switch for the light fixture needs to be turned off or the cable disconnected.",
     [
      "Dabò, ou dwe fèmen entèriptè aparèy ekleraj la oswa debranche kab la."
     ]
    ],
    [
     "Say in Haitian Creole, as a written step: The light bulb then needs replacing.",
     [
      "Anpoul la dwe alò ranplase."
     ]
    ],
    [
     "Say in Haitian Creole, as a written step: Permits must be reserved in advance.",
     [
      "Pèmi yo dwe rezève alavans."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kijan pou ranplase anpoul la",
   "lines": [
    [
     "A",
     "Kisa mwen dwe fè?",
     "What must I do?"
    ],
    [
     "B",
     "Dabò, ou dwe fèmen entèriptè a.",
     "First, you must turn off the switch."
    ],
    [
     "A",
     "Epi?",
     "And?"
    ],
    [
     "B",
     "Ou dwe debranche kab la.",
     "You must unplug the cable."
    ],
    [
     "A",
     "Anpoul la dwe alò ranplase?",
     "Must the light bulb then be replaced?"
    ],
    [
     "B",
     "Wi, ou dwe pridan.",
     "Yes, you must be careful."
    ]
   ],
   "qs": [
    {
     "q": "What must A do first?",
     "a": [
      "Turn off the switch"
     ]
    },
    {
     "q": "What must A be during the replacement?",
     "a": [
      "Careful"
     ]
    }
   ]
  },
  "text": {
   "title": "Enstriksyon ak avètisman",
   "kind": "Article",
   "paras": [
    [
     "Dabò, ou dwe fèmen entèriptè aparèy ekleraj la oswa debranche kab la.",
     "First, the switch for the light fixture needs to be turned off or the cable disconnected."
    ],
    [
     "Anpoul la dwe alò ranplase. Ou dwe pridan pandan ranplasman anpoul la.",
     "The light bulb then needs replacing. It is necessary to be careful in replacing the light bulb."
    ],
    [
     "Pèmi yo dwe rezève alavans. Ou dwe gen yon pèmi pou pase nwit lan nan Sirena.",
     "Permits must be reserved in advance. You must have a permit to stay overnight at Sirena."
    ]
   ],
   "qs": [
    {
     "q": "What must you have to stay overnight at Sirena?",
     "a": [
      "A permit"
     ]
    },
    {
     "q": "What comes after turning off the switch?",
     "a": [
      "Replacing the light bulb"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences as a written instruction telling a reader what to do first, what to do next and what to be careful about. Use ou dwe and dwe, and a sequence word. Aim for about 80 words if you can; short and correct is better than long.",
   "sub": "A good answer uses Dabò for the first step, ou dwe + verb for each action, and ends with a warning using pridan.",
   "use": [
    "dabò",
    "pridan"
   ],
   "model": [
    "Dabò, ou dwe fèmen entèriptè a. Ou dwe debranche kab la. Anpoul la dwe alò ranplase. Ou dwe pridan pandan ranplasman anpoul la.",
    "The model keeps the formal ou dwe pattern throughout and orders the steps with Dabò and alò."
   ]
  },
  "situations": [
   {
    "prompt": "You tell the person standing beside you, whom you know, to shut the door.",
    "criteria": [
     "Uses a bare verb command",
     "Does not use ou dwe"
    ],
    "model": [
     "Fèmen pòt sa a!",
     "Close that door!"
    ],
    "evidence": [
     "Fèmen pòt sa a!",
     "Close that door!"
    ]
   },
   {
    "prompt": "You write the first step of a printed manual for changing a light bulb: the power must be switched off.",
    "criteria": [
     "Opens with a sequence word (dabò)",
     "Uses ou dwe"
    ],
    "model": [
     "Dabò, ou dwe fèmen entèriptè aparèy ekleraj la oswa debranche kab la.",
     "First, the switch for the light fixture needs to be turned off or the cable disconnected."
    ],
    "evidence": [
     "Dabò, ou dwe fèmen entèriptè aparèy ekleraj la oswa debranche kab la.",
     "First, the switch for the light fixture needs to be turned off or the cable disconnected."
    ]
   }
  ]
 }
]);
