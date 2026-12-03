import { advBlock } from './_adv.js';

// Faroese B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_FAO_2 = advBlock('fao', 27, [
 {
  "level": "A2",
  "title": "Register of address: tú and tín, tit and tykkara",
  "goal": "Address and refer to one person with tú, tín and teg, and recognise tykkara for a group.",
  "can": [
   "Say 'your' for one person with tín",
   "Say 'yours' for a group with tykkara",
   "Use tú and teg when speaking to one person"
  ],
  "words": [
   [
    "tín",
    "your (one person)",
    "pron"
   ],
   [
    "tykkara",
    "yours (a group)",
    "pron"
   ],
   [
    "mín",
    "mine",
    "pron"
   ],
   [
    "hundur",
    "dog",
    "n"
   ],
   [
    "móður",
    "mother",
    "n"
   ],
   [
    "vakrari",
    "prettier",
    "adj"
   ],
   [
    "heim",
    "home",
    "adv"
   ],
   [
    "Føroyar",
    "Faroe Islands",
    "n"
   ],
   [
    "teg",
    "you (object)",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Speaking to one person or to a group",
   "summary": "Tað er tín hundur means 'Here is your dog', said to one person.",
   "body": [
    "When you speak to one person, Faroese uses **tú** for 'you' and **tín** for 'your'. In **Tað er tín hundur. Hvar er mín?** the speaker uses **tín** for 'your' and **mín** for 'mine'. The same **tín** appears in **Eg er ikki tín móður**.",
    "The form for 'you' as an object is **teg**: **Eg gloymi teg ongantíð** and **Eg eri sera fegin at síggja teg**. The subject form is **tú**, as in **Hví trýrt tú Tom?** and **Nær kemur tú heim til Føroyar?**",
    "When the owners are a group, the sentence **Hesin bilurin er vakrari enn tykkara** uses **tykkara** for 'yours'. The course word list gives **tit** as the pronoun for the group being addressed, so tykkara is the matching form for a group."
   ],
   "ex": [
    [
     "Tað er tín hundur. Hvar er mín?",
     "Here is your dog. Where is mine?"
    ],
    [
     "Hesin bilurin er vakrari enn tykkara.",
     "This car is prettier than yours."
    ],
    [
     "Eg er ikki tín móður.",
     "I'm not your mother."
    ],
    [
     "Hví trýrt tú Tom?",
     "Why do you believe Tom?"
    ],
    [
     "Eg gloymi teg ongantíð.",
     "I'll never forget you."
    ]
   ],
   "drills": [
    [
     "Say in Faroese, to one person: Here is your dog. Where is mine?",
     [
      "Tað er tín hundur. Hvar er mín?"
     ]
    ],
    [
     "Say in Faroese: This car is prettier than yours (a group's car).",
     [
      "Hesin bilurin er vakrari enn tykkara."
     ]
    ],
    [
     "Say in Faroese: I'm not your mother.",
     [
      "Eg er ikki tín móður."
     ]
    ],
    [
     "Say in Faroese: Why do you believe Tom?",
     [
      "Hví trýrt tú Tom?"
     ]
    ],
    [
     "Say in Faroese: I'll never forget you.",
     [
      "Eg gloymi teg ongantíð."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Talking to a friend",
   "lines": [
    [
     "A",
     "Nær kemur tú heim til Føroyar?",
     "When are you coming home to the Faroe Islands?"
    ],
    [
     "B",
     "Eg flúgvi til Hanoi í morgin.",
     "I'm flying to Hanoi tomorrow."
    ],
    [
     "A",
     "Tað er tín hundur. Hvar er mín?",
     "Here is your dog. Where is mine?"
    ],
    [
     "B",
     "Hesin bilurin er vakrari enn tykkara.",
     "This car is prettier than yours."
    ],
    [
     "A",
     "Eg gloymi teg ongantíð.",
     "I'll never forget you."
    ],
    [
     "B",
     "Eg eri sera fegin at síggja teg.",
     "I am very glad to see you."
    ]
   ],
   "qs": [
    {
     "q": "Where is the speaker flying tomorrow?",
     "a": [
      "Hanoi",
      "to Hanoi"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80 to 150 words as a short note to a friend. Use words for 'your' and 'you' correctly, and say something about a dog and a car.",
   "sub": "At least one tín, one tykkara and one teg, in complete sentences.",
   "use": [
    "tín",
    "tykkara",
    "hundur"
   ],
   "model": [
    "Tað er tín hundur. Hvar er mín? Hesin bilurin er vakrari enn tykkara. Eg gloymi teg ongantíð. Eg eri sera fegin at síggja teg.",
    "Uses tín for one person, tykkara for a group and teg as an object."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Informal commands and formal obligation: a register contrast",
  "goal": "Give an informal command with a bare imperative and state a formal obligation about a thing or group.",
  "can": [
   "Give a command with a bare imperative such as Dryssa or Spill ikki",
   "State what must be done about a thing with má",
   "Say what a group should do with eiga at"
  ],
  "words": [
   [
    "dryssa",
    "sprinkle",
    "v"
   ],
   [
    "sukur",
    "sugar",
    "n"
   ],
   [
    "spill",
    "deface",
    "v"
   ],
   [
    "staðin",
    "the site",
    "n"
   ],
   [
    "skava",
    "to scratch",
    "v"
   ],
   [
    "bygningar",
    "buildings",
    "n"
   ],
   [
    "avbrótarin",
    "the switch",
    "n"
   ],
   [
    "leidningurin",
    "the cable",
    "n"
   ],
   [
    "servenjing",
    "professional training",
    "n"
   ],
   [
    "krígsøki",
    "war zone",
    "n"
   ],
   [
    "ætla",
    "plan",
    "v"
   ]
  ],
  "grammar": {
   "title": "Commands and obligations in two registers",
   "summary": "Dryssa sukur á means 'sprinkle sugar on', a bare imperative with no subject.",
   "body": [
    "An informal instruction addressed straight to the reader is a bare imperative with no subject: **Dryssa sukur á tá tær eru bakaðar** ('Sprinkle sugar on when they are baked') and **Ikki arbeiða ov hart!** ('Don't work too hard!').",
    "A negative command keeps the ordinary negative: **Spill ikki staðin við at merkja ella skava veggjakrutl á bygningar** has **ikki** after the verb, while **Ikki arbeiða ov hart!** puts it first. Both are attested.",
    "The formal, written alternative makes a thing the subject: **Fyrst má avbrótarin til ljósútgerðina brótast av ella leidningurin takast úr**. Nobody is addressed; **má** says what needs to be done.",
    "A group can also be the subject: **Øll, sum ætla at vitja eitt land, sum kann síggjast sum eitt krígsøki, eiga at fáa servenjing**. Here **eiga at** says what the group should do."
   ],
   "ex": [
    [
     "Dryssa sukur á tá tær eru bakaðar.",
     "Sprinkle sugar on when they are baked."
    ],
    [
     "Spill ikki staðin við at merkja ella skava veggjakrutl á bygningar.",
     "Do not deface the site by marking or scratching graffiti into structures."
    ],
    [
     "Ikki arbeiða ov hart!",
     "Don't work too hard!"
    ],
    [
     "Fyrst má avbrótarin til ljósútgerðina brótast av ella leidningurin takast úr.",
     "First, the switch for the light fixture needs to be turned off or the cable disconnected."
    ],
    [
     "Øll, sum ætla at vitja eitt land, sum kann síggjast sum eitt krígsøki, eiga at fáa servenjing.",
     "Anyone planning a visit to a country that could be considered a war zone should get professional training."
    ]
   ],
   "drills": [
    [
     "Say in Faroese, as an informal command: Sprinkle sugar on when they are baked.",
     [
      "Dryssa sukur á tá tær eru bakaðar."
     ]
    ],
    [
     "Say in Faroese, as a negative command: Do not deface the site by marking or scratching graffiti into structures.",
     [
      "Spill ikki staðin við at merkja ella skava veggjakrutl á bygningar."
     ]
    ],
    [
     "Say in Faroese, as a short command: Don't work too hard!",
     [
      "Ikki arbeiða ov hart!"
     ]
    ],
    [
     "Say in Faroese, in formal style: First, the switch for the light fixture needs to be turned off or the cable disconnected.",
     [
      "Fyrst má avbrótarin til ljósútgerðina brótast av ella leidningurin takast úr."
     ]
    ],
    [
     "Say in Faroese, in formal style about a group: Anyone planning a visit to a country that could be considered a war zone should get professional training.",
     [
      "Øll, sum ætla at vitja eitt land, sum kann síggjast sum eitt krígsøki, eiga at fáa servenjing."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Instructions",
   "lines": [
    [
     "A",
     "Ikki arbeiða ov hart!",
     "Don't work too hard!"
    ],
    [
     "B",
     "Eg eri sera fegin at síggja teg.",
     "I am very glad to see you."
    ],
    [
     "A",
     "Dryssa sukur á tá tær eru bakaðar.",
     "Sprinkle sugar on when they are baked."
    ],
    [
     "B",
     "Hvat fara vit at gera við tað?",
     "What are we going to do about it?"
    ],
    [
     "A",
     "Fyrst má avbrótarin til ljósútgerðina brótast av ella leidningurin takast úr.",
     "First, the switch for the light fixture needs to be turned off or the cable disconnected."
    ],
    [
     "B",
     "Vit mugu fara.",
     "We have to go."
    ]
   ],
   "qs": [
    {
     "q": "What does the first speaker say not to do too hard?",
     "a": [
      "work",
      "work too hard"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80 to 150 words of instructions for a visitor. Give one informal command and one formal statement of what must be done.",
   "sub": "A bare imperative, a negative command, and one formal sentence with má or eiga at.",
   "use": [
    "dryssa",
    "sukur",
    "spill"
   ],
   "model": [
    "Dryssa sukur á tá tær eru bakaðar. Spill ikki staðin við at merkja ella skava veggjakrutl á bygningar. Fyrst má avbrótarin til ljósútgerðina brótast av ella leidningurin takast úr.",
    "Gives an informal command, a negative command and a formal obligation."
   ]
  },
  "situations": [
   {
    "prompt": "A friend of yours is overdoing it at work. Tell them in a plain, direct way not to work too hard.",
    "criteria": [
     "Bare imperative with no subject",
     "Uses ikki for the negative command"
    ],
    "model": [
     "Ikki arbeiða ov hart!",
     "Don't work too hard!"
    ],
    "evidence": [
     "Ikki arbeiða ov hart!",
     "Don't work too hard!"
    ]
   },
   {
    "prompt": "You are writing a formal written instruction in which nobody is addressed: first the switch for the light fixture needs to be turned off or the cable disconnected.",
    "criteria": [
     "A thing is the subject",
     "Uses má to say what needs to be done",
     "No imperative"
    ],
    "model": [
     "Fyrst má avbrótarin til ljósútgerðina brótast av ella leidningurin takast úr.",
     "First, the switch for the light fixture needs to be turned off or the cable disconnected."
    ],
    "evidence": [
     "Fyrst má avbrótarin til ljósútgerðina brótast av ella leidningurin takast úr.",
     "First, the switch for the light fixture needs to be turned off or the cable disconnected."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Informal register: advice to tú with tær, tín and tínum",
  "goal": "Give direct advice to tú using tær, tín and tínum, and tell it from formal third-person advice with teirra.",
  "can": [
   "Use tær and tín in direct advice",
   "Use tínum after hjá, av and í",
   "Contrast tú advice with formal statements about ferðafólk"
  ],
  "words": [
   [
    "tínum",
    "your (dative)",
    "pron"
   ],
   [
    "teirra",
    "their",
    "pron"
   ],
   [
    "tryggja",
    "to ensure",
    "v"
   ],
   [
    "tryggleika",
    "safety",
    "n"
   ],
   [
    "avrit",
    "copies",
    "n"
   ],
   [
    "tryggingarbrævi",
    "insurance policy",
    "n"
   ],
   [
    "tryggjara",
    "insurer",
    "n"
   ],
   [
    "heimstaði",
    "home region",
    "n"
   ],
   [
    "avmarkingarnar",
    "the limitations",
    "n"
   ],
   [
    "kunnugur",
    "familiar",
    "adj"
   ],
   [
    "meta",
    "to assess",
    "v"
   ],
   [
    "ferðafólk",
    "travellers",
    "n"
   ]
  ],
  "grammar": {
   "title": "Direct advice to tú",
   "summary": "Mást tú meta um støðuna says 'you must assess the situation', addressed directly.",
   "body": [
    "Informal advice speaks to one person with **tú**, **tær** and **tín**: **Fyri at kanna tann løstaða, mást tú meta um støðuna, fyri at tryggja tær tín egna tryggleika**. Here **tær** is 'for yourself' and **tín** goes with the object.",
    "The possessive changes form with its role. **tín bil** and **tín egna tryggleika** are objects, while **tínum** follows **av** and **hjá** and appears in **í tínum heimstaði**: **Ger og hav við tær avrit av tínum tryggingarbrævi og samskiftisupplýsingum hjá tínum tryggjara**.",
    "Direct advice can also describe what is probably true of the reader: **Øvut størri bilum, so ert tú helst longu kunnugur við tín bil og kennir avmarkingarnar**.",
    "The formal alternative talks about a group in the third person: **Ferðafólk verða staðiliga mæld til, at vera vitandi um vandar fyri harðveðri í teirra økjum**. Here the possessive is **teirra**, and nobody is addressed as tú."
   ],
   "ex": [
    [
     "Fyri at kanna tann løstaða, mást tú meta um støðuna, fyri at tryggja tær tín egna tryggleika.",
     "To Check the victim, you must first survey the scene to ensure your safety."
    ],
    [
     "Ger og hav við tær avrit av tínum tryggingarbrævi og samskiftisupplýsingum hjá tínum tryggjara.",
     "Make and carry copies of your policy and your insurer's contact details with you."
    ],
    [
     "Øvut størri bilum, so ert tú helst longu kunnugur við tín bil og kennir avmarkingarnar.",
     "Unlike larger vehicles, you are probably already familiar with driving your car and know its limitations."
    ],
    [
     "Kaffi er ein tann mest keypta rávøran í heiminum, og tú finnur helst nógv ymisk sløg í tínum heimstaði.",
     "Coffee is one of the world's most traded commodities, and you can probably find many types in your home region."
    ],
    [
     "Ferðafólk verða staðiliga mæld til, at vera vitandi um vandar fyri harðveðri í teirra økjum, tí at teir kunnu ávirka ferðaætlanir.",
     "Travellers are strongly advised to be aware of any risk of severe weather affecting their area as they may affect any travel plans."
    ]
   ],
   "drills": [
    [
     "Say in Faroese, to one person: To check the victim, you must first survey the scene to ensure your safety.",
     [
      "Fyri at kanna tann løstaða, mást tú meta um støðuna, fyri at tryggja tær tín egna tryggleika."
     ]
    ],
    [
     "Say in Faroese, to one person: Make and carry copies of your policy and your insurer's contact details with you.",
     [
      "Ger og hav við tær avrit av tínum tryggingarbrævi og samskiftisupplýsingum hjá tínum tryggjara."
     ]
    ],
    [
     "Say in Faroese, to one person: Unlike larger vehicles, you are probably already familiar with driving your car and know its limitations.",
     [
      "Øvut størri bilum, so ert tú helst longu kunnugur við tín bil og kennir avmarkingarnar."
     ]
    ],
    [
     "Say in Faroese, to one person: Coffee is one of the world's most traded commodities, and you can probably find many types in your home region.",
     [
      "Kaffi er ein tann mest keypta rávøran í heiminum, og tú finnur helst nógv ymisk sløg í tínum heimstaði."
     ]
    ],
    [
     "Say in Faroese, in formal third-person style: Travellers are strongly advised to be aware of any risk of severe weather affecting their area as they may affect any travel plans.",
     [
      "Ferðafólk verða staðiliga mæld til, at vera vitandi um vandar fyri harðveðri í teirra økjum, tí at teir kunnu ávirka ferðaætlanir."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Advice for a traveller",
   "lines": [
    [
     "A",
     "Fyri at kanna tann løstaða, mást tú meta um støðuna, fyri at tryggja tær tín egna tryggleika.",
     "To Check the victim, you must first survey the scene to ensure your safety."
    ],
    [
     "B",
     "Nær kemur tú heim til Føroyar?",
     "When are you coming home to the Faroe Islands?"
    ],
    [
     "A",
     "Ger og hav við tær avrit av tínum tryggingarbrævi og samskiftisupplýsingum hjá tínum tryggjara.",
     "Make and carry copies of your policy and your insurer's contact details with you."
    ],
    [
     "B",
     "Eg flúgvi til Hanoi í morgin.",
     "I'm flying to Hanoi tomorrow."
    ],
    [
     "A",
     "Øvut størri bilum, so ert tú helst longu kunnugur við tín bil og kennir avmarkingarnar.",
     "Unlike larger vehicles, you are probably already familiar with driving your car and know its limitations."
    ],
    [
     "B",
     "Eg eri sera fegin at síggja teg.",
     "I am very glad to see you."
    ]
   ],
   "qs": [
    {
     "q": "What should the traveller carry with them?",
     "a": [
      "copies of the policy",
      "copies of the insurance policy and contact details"
     ]
    }
   ]
  },
  "text": {
   "title": "Advice to tú and to travellers",
   "kind": "Article",
   "paras": [
    [
     "Fyri at kanna tann løstaða, mást tú meta um støðuna, fyri at tryggja tær tín egna tryggleika. Ger og hav við tær avrit av tínum tryggingarbrævi og samskiftisupplýsingum hjá tínum tryggjara.",
     "To Check the victim, you must first survey the scene to ensure your safety. Make and carry copies of your policy and your insurer's contact details with you."
    ],
    [
     "Øvut størri bilum, so ert tú helst longu kunnugur við tín bil og kennir avmarkingarnar. Kaffi er ein tann mest keypta rávøran í heiminum, og tú finnur helst nógv ymisk sløg í tínum heimstaði.",
     "Unlike larger vehicles, you are probably already familiar with driving your car and know its limitations. Coffee is one of the world's most traded commodities, and you can probably find many types in your home region."
    ],
    [
     "Ferðafólk verða staðiliga mæld til, at vera vitandi um vandar fyri harðveðri í teirra økjum, tí at teir kunnu ávirka ferðaætlanir. Royn og práta við so nógv fólk sum møguligt. Aftaná eina løtu fara øll at kenna teg, og so geva tey tær ábendingar um bátar, ið leita eftir onkrum.",
     "Travellers are strongly advised to be aware of any risk of severe weather affecting their area as they may affect any travel plans. Try to talk to as many people as possible. After a while everyone will know you and will give you hints as to which boat is looking for someone."
    ]
   ],
   "qs": [
    {
     "q": "What does the last paragraph advise doing?",
     "a": [
      "talk to as many people as possible",
      "talk to people"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80 to 150 words of advice to a friend who is going abroad, using direct advice to tú and one formal sentence about travellers.",
   "sub": "Direct advice with tær, tín or tínum, plus one formal sentence with teirra.",
   "use": [
    "tínum",
    "tryggja",
    "avrit"
   ],
   "model": [
    "Fyri at kanna tann løstaða, mást tú meta um støðuna, fyri at tryggja tær tín egna tryggleika. Ger og hav við tær avrit av tínum tryggingarbrævi og samskiftisupplýsingum hjá tínum tryggjara. Ferðafólk verða staðiliga mæld til, at vera vitandi um vandar fyri harðveðri í teirra økjum, tí at teir kunnu ávirka ferðaætlanir.",
    "Gives direct advice with tær, tín and tínum, then a formal statement."
   ]
  },
  "situations": [
   {
    "prompt": "You are giving informal, direct advice to one person: tell them to make and carry copies of their insurance policy and their insurer's contact details.",
    "criteria": [
     "Addresses one person directly with tær and the possessive tínum",
     "Uses an informal imperative"
    ],
    "model": [
     "Ger og hav við tær avrit av tínum tryggingarbrævi og samskiftisupplýsingum hjá tínum tryggjara.",
     "Make and carry copies of your policy and your insurer's contact details with you."
    ],
    "evidence": [
     "Ger og hav við tær avrit av tínum tryggingarbrævi og samskiftisupplýsingum hjá tínum tryggjara.",
     "Make and carry copies of your policy and your insurer's contact details with you."
    ]
   },
   {
    "prompt": "In a formal advisory notice, say that travellers are strongly advised to be aware of the risk of severe weather in their area, speaking about them in the third person.",
    "criteria": [
     "Third-person subject (travellers), nobody addressed as tú",
     "Uses the possessive teirra"
    ],
    "model": [
     "Ferðafólk verða staðiliga mæld til, at vera vitandi um vandar fyri harðveðri í teirra økjum, tí at teir kunnu ávirka ferðaætlanir.",
     "Travellers are strongly advised to be aware of any risk of severe weather affecting their area as they may affect any travel plans."
    ],
    "evidence": [
     "Ferðafólk verða staðiliga mæld til, at vera vitandi um vandar fyri harðveðri í teirra økjum, tí at teir kunnu ávirka ferðaætlanir.",
     "Travellers are strongly advised to be aware of any risk of severe weather affecting their area as they may affect any travel plans."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Altso, at enda, tó: restating, concluding and contrasting",
  "goal": "Restate a point with altso, conclude with at enda and contrast with tó or kortini, then write a short summary.",
  "can": [
   "Restate an idea with altso",
   "Open a conclusion with at enda",
   "Contrast with tó and kortini, keeping the verb second"
  ],
  "words": [
   [
    "altso",
    "in other words",
    "conj"
   ],
   [
    "at enda",
    "eventually",
    "phrase"
   ],
   [
    "tó",
    "however",
    "conj"
   ],
   [
    "kortini",
    "nevertheless",
    "adv"
   ],
   [
    "byggipallar",
    "scaffolds",
    "n"
   ],
   [
    "kelda",
    "source",
    "n"
   ],
   [
    "kanningina",
    "the investigation",
    "n"
   ],
   [
    "bilførarin",
    "the driver",
    "n"
   ],
   [
    "álvarsamar",
    "serious",
    "adj"
   ],
   [
    "skaðar",
    "injuries",
    "n"
   ],
   [
    "fortalt",
    "told",
    "v"
   ]
  ],
  "grammar": {
   "title": "Restating, concluding and contrasting",
   "summary": "Tó fekk bilførarin álvarsamar skaðar í høvdið means 'However, the driver sustained serious injuries to the head'.",
   "body": [
    "**Altso** restates a point in other words, inside the sentence between commas: **Byggipallar kunnu bæði vera tykisligir og veruligir, altso, ein lærari er eitt slag av byggipalli, men tað er lítli klips-maðurin í Microsoft Office eisini**.",
    "**At enda** opens a conclusion: **At enda, eftir fleiri túsund ella enntá milliónir ár, síggja hesir báðir stovnarnir so ymiskir út, at teir ikki kunnu nevnast sama slag**.",
    "**Tó** and **kortini** open a contrasting sentence, and the verb comes directly after them: **Tó fekk bilførarin álvarsamar skaðar í høvdið**, **Tó hevur ein kelda við vitan um kanningina fortalt Minneapolis Star-Tribune...** and **Kortini vórðu teir fyrstu rættiligu kikararnar bygdir í Evropa seint í 16. øld**.",
    "A summary can stack them: restate with altso, contrast with tó, close with at enda."
   ],
   "ex": [
    [
     "Byggipallar kunnu bæði vera tykisligir og veruligir, altso, ein lærari er eitt slag av byggipalli, men tað er lítli klips-maðurin í Microsoft Office eisini.",
     "Scaffolds can be both virtual and real, in other words, a teacher is a form of scaffold but so is the little paperclip man in Microsoft Office."
    ],
    [
     "At enda, eftir fleiri túsund ella enntá milliónir ár, síggja hesir báðir stovnarnir so ymiskir út, at teir ikki kunnu nevnast sama slag.",
     "Eventually, after thousands or even millions of years, the two populations will look so different that they can't be called the same species."
    ],
    [
     "Tó fekk bilførarin álvarsamar skaðar í høvdið.",
     "However, the driver sustained serious injuries to the head."
    ],
    [
     "Tó hevur ein kelda við vitan um kanningina fortalt Minneapolis Star-Tribune, at tað var Louis Jourdain, ein 16-ára gamal sonur Red Lake Tribal formanninum Floyd Jourdain.",
     "However, a source with knowledge of the investigation told the Minneapolis Star-Tribune that it was Louis Jourdain, 16-year old son of Red Lake Tribal Chairman Floyd Jourdain."
    ],
    [
     "Kortini vórðu teir fyrstu rættiligu kikararnar bygdir í Evropa seint í 16. øld.",
     "However, the first true telescopes were made in Europe in the late 16th century."
    ]
   ],
   "drills": [
    [
     "Say in Faroese: Scaffolds can be both virtual and real, in other words, a teacher is a form of scaffold but so is the little paperclip man in Microsoft Office.",
     [
      "Byggipallar kunnu bæði vera tykisligir og veruligir, altso, ein lærari er eitt slag av byggipalli, men tað er lítli klips-maðurin í Microsoft Office eisini."
     ]
    ],
    [
     "Say in Faroese: Eventually, after thousands or even millions of years, the two populations will look so different that they can't be called the same species.",
     [
      "At enda, eftir fleiri túsund ella enntá milliónir ár, síggja hesir báðir stovnarnir so ymiskir út, at teir ikki kunnu nevnast sama slag."
     ]
    ],
    [
     "Say in Faroese: However, the driver sustained serious injuries to the head.",
     [
      "Tó fekk bilførarin álvarsamar skaðar í høvdið."
     ]
    ],
    [
     "Say in Faroese: However, a source with knowledge of the investigation told the Minneapolis Star-Tribune that it was Louis Jourdain, 16-year old son of Red Lake Tribal Chairman Floyd Jourdain.",
     [
      "Tó hevur ein kelda við vitan um kanningina fortalt Minneapolis Star-Tribune, at tað var Louis Jourdain, ein 16-ára gamal sonur Red Lake Tribal formanninum Floyd Jourdain."
     ]
    ],
    [
     "Say in Faroese: However, the first true telescopes were made in Europe in the late 16th century.",
     [
      "Kortini vórðu teir fyrstu rættiligu kikararnar bygdir í Evropa seint í 16. øld."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Summing up",
   "lines": [
    [
     "A",
     "Byggipallar kunnu bæði vera tykisligir og veruligir, altso, ein lærari er eitt slag av byggipalli, men tað er lítli klips-maðurin í Microsoft Office eisini.",
     "Scaffolds can be both virtual and real, in other words, a teacher is a form of scaffold but so is the little paperclip man in Microsoft Office."
    ],
    [
     "B",
     "Tó fekk bilførarin álvarsamar skaðar í høvdið.",
     "However, the driver sustained serious injuries to the head."
    ],
    [
     "A",
     "At enda, eftir fleiri túsund ella enntá milliónir ár, síggja hesir báðir stovnarnir so ymiskir út, at teir ikki kunnu nevnast sama slag.",
     "Eventually, after thousands or even millions of years, the two populations will look so different that they can't be called the same species."
    ],
    [
     "B",
     "Kortini vórðu teir fyrstu rættiligu kikararnar bygdir í Evropa seint í 16. øld.",
     "However, the first true telescopes were made in Europe in the late 16th century."
    ],
    [
     "A",
     "Tó hevur ein kelda við vitan um kanningina fortalt Minneapolis Star-Tribune, at tað var Louis Jourdain, ein 16-ára gamal sonur Red Lake Tribal formanninum Floyd Jourdain.",
     "However, a source with knowledge of the investigation told the Minneapolis Star-Tribune that it was Louis Jourdain, 16-year old son of Red Lake Tribal Chairman Floyd Jourdain."
    ],
    [
     "B",
     "At enda, eftir fleiri túsund ella enntá milliónir ár, síggja hesir báðir stovnarnir so ymiskir út, at teir ikki kunnu nevnast sama slag.",
     "Eventually, after thousands or even millions of years, the two populations will look so different that they can't be called the same species."
    ]
   ],
   "qs": [
    {
     "q": "What did the driver sustain?",
     "a": [
      "serious injuries",
      "serious injuries to the head"
     ]
    }
   ]
  },
  "text": {
   "title": "Contrast and conclusion",
   "kind": "Article",
   "paras": [
    [
     "Byggipallar kunnu bæði vera tykisligir og veruligir, altso, ein lærari er eitt slag av byggipalli, men tað er lítli klips-maðurin í Microsoft Office eisini.",
     "Scaffolds can be both virtual and real, in other words, a teacher is a form of scaffold but so is the little paperclip man in Microsoft Office."
    ],
    [
     "At enda, eftir fleiri túsund ella enntá milliónir ár, síggja hesir báðir stovnarnir so ymiskir út, at teir ikki kunnu nevnast sama slag. Kortini vórðu teir fyrstu rættiligu kikararnar bygdir í Evropa seint í 16. øld.",
     "Eventually, after thousands or even millions of years, the two populations will look so different that they can't be called the same species. However, the first true telescopes were made in Europe in the late 16th century."
    ],
    [
     "Tó fekk bilførarin álvarsamar skaðar í høvdið. Tó hevur ein kelda við vitan um kanningina fortalt Minneapolis Star-Tribune, at tað var Louis Jourdain, ein 16-ára gamal sonur Red Lake Tribal formanninum Floyd Jourdain.",
     "However, the driver sustained serious injuries to the head. However, a source with knowledge of the investigation told the Minneapolis Star-Tribune that it was Louis Jourdain, 16-year old son of Red Lake Tribal Chairman Floyd Jourdain."
    ]
   ],
   "qs": [
    {
     "q": "When were the first true telescopes made in Europe?",
     "a": [
      "in the late 16th century",
      "late 16th century"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a summary of 80 to 150 words of a news item. Restate with altso, contrast with tó and conclude with at enda.",
   "sub": "A restated point, a contrast with the verb second, and a clear conclusion.",
   "use": [
    "altso",
    "tó",
    "kelda"
   ],
   "model": [
    "Byggipallar kunnu bæði vera tykisligir og veruligir, altso, ein lærari er eitt slag av byggipalli, men tað er lítli klips-maðurin í Microsoft Office eisini. Tó hevur ein kelda við vitan um kanningina fortalt Minneapolis Star-Tribune, at tað var Louis Jourdain, ein 16-ára gamal sonur Red Lake Tribal formanninum Floyd Jourdain. At enda, eftir fleiri túsund ella enntá milliónir ár, síggja hesir báðir stovnarnir so ymiskir út, at teir ikki kunnu nevnast sama slag.",
    "Restates a point, contrasts with tó and closes with at enda."
   ]
  }
 }
]);
