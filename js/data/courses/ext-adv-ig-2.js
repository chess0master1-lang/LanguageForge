import { advBlock } from './_adv.js';

// Igbo B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_IG_2 = advBlock('ig', 32, [
 {
  "level": "A1",
  "title": "Abụọ, atọ, iri na abụọ: counting things",
  "goal": "Count people and things: the number follows the noun, with iri na for the teens.",
  "can": [
   "Say a noun then its number: ụzọ abụọ, ụkwụ atọ",
   "Say iri na abụọ (twelve) and iri na itoolu (nineteen)",
   "Say nde mmadụ anọ (four million people) and otu puku afọ (a thousand years)"
  ],
  "words": [
   [
    "otu",
    "one, a",
    "adj"
   ],
   [
    "abụọ",
    "two",
    "adj"
   ],
   [
    "atọ",
    "three",
    "adj"
   ],
   [
    "anọ",
    "four",
    "adj"
   ],
   [
    "isii",
    "six",
    "adj"
   ],
   [
    "iri",
    "ten",
    "adj"
   ],
   [
    "nde",
    "million",
    "n"
   ],
   [
    "puku",
    "thousand",
    "n"
   ],
   [
    "narị",
    "hundred",
    "n"
   ],
   [
    "goolu",
    "goal",
    "n"
   ],
   [
    "ụkwụ",
    "leg, foot",
    "n"
   ],
   [
    "ụzọ",
    "way, direction",
    "n"
   ],
   [
    "mmadụ",
    "person",
    "n"
   ]
  ],
  "grammar": {
   "title": "Numbers: the number follows the noun",
   "summary": "E dochiri ụzọ abụọ dị ọkụ shows ụzọ abụọ, \"two beams\": the number comes after the noun.",
   "body": [
    "In Igbo the number comes after the noun it counts, which matches the documented Noun-Numeral order. Compare **ụzọ abụọ** (two beams), **ụkwụ atọ** (three legs, in a three-wheeled vehicle) and **goolu abụọ** (two goals): the noun is first and the number second.",
    "The number one is different. **Otu** stands before the noun, as in **Atọm haịdrojin abụọ na otu atọm ọksigin** (two hydrogen atoms and one oxygen atom): abụọ follows atọm haịdrojin, but otu comes before atọm ọksigin. It is also the word for \"a\" in **n'otu abalị** (in one night).",
    "For eleven and above, **iri** (ten) is joined to the units with **na**: **iri na abụọ** (twelve) in **ndị onya ụgbọ iri na abụọ ahụ** (the twelve crewmembers), and **iri na itoolu** (nineteen) in **Ụlọ ọrụ gọvanọ kwuru iri na itoolu na ndị merụrụ ahụ bụ ndị uwe ojii** (The governor's office said nineteen of the injured were police officers).",
    "Large numbers are built with **nde** (million), **puku** (thousand) and **narị** (hundred): **Ihe karịrị nde mmadụ anọ gara Rom** (over four million people went to Rome), **otu puku afọ** (a thousand years) and **otu narị afọ** (a century)."
   ],
   "ex": [
    [
     "E dochiri ụzọ abụọ dị ọkụ iji rụtụrụ mbara igwe n'otu abalị.",
     "Two beams of light have been rigged up to point skywards overnight."
    ],
    [
     "Mmiri bụ ọmụmaatụ ọzọ. Atọm haịdrojin abụọ na otu atọm ọksigin bụ ihe mebere mmiri.",
     "Water is another example. The compound water is made up of two hydrogen atoms and one oxygen atom."
    ],
    [
     "Ụlọ ọrụ gọvanọ kwuru iri na itoolu na ndị merụrụ ahụ bụ ndị uwe ojii.",
     "The governor's office said nineteen of the injured were police officers."
    ],
    [
     "Helịkọpta napụtara ndị onya ụgbọ iri na abụọ ahụ ma sọ mmerụ ahụ enwere bụ mgbawa imi.",
     "Helicopters rescued the twelve crewmembers and the only injury was a broken nose."
    ],
    [
     "Ihe karịrị nde mmadụ anọ gara Rom maka olili ahụ.",
     "Over four million people went to Rome to attend the funeral."
    ],
    [
     "Atụmatụ Amerịka dabeere na ijikọ aka wakpoo, site n'akụkụ atọ dị iche iche.",
     "The American plan relied on launching coordinated attacks from three different directions."
    ]
   ],
   "drills": [
    [
     "Say in Igbo: two beams (noun first, then the number).",
     [
      "ụzọ abụọ"
     ]
    ],
    [
     "Say in Igbo: twelve.",
     [
      "iri na abụọ"
     ]
    ],
    [
     "Say in Igbo: nineteen.",
     [
      "iri na itoolu"
     ]
    ],
    [
     "Say in Igbo: four million people.",
     [
      "nde mmadụ anọ"
     ]
    ],
    [
     "Say in Igbo: a thousand years.",
     [
      "otu puku afọ"
     ]
    ],
    [
     "Say in Igbo: two hydrogen atoms and one oxygen atom.",
     [
      "Atọm haịdrojin abụọ na otu atọm ọksigin"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ole?",
   "lines": [
    [
     "A",
     "Mmadụ ole?",
     "How many people?"
    ],
    [
     "B",
     "Mmadụ anọ.",
     "Four people."
    ],
    [
     "A",
     "Ụkwụ ole?",
     "How many legs?"
    ],
    [
     "B",
     "Ụkwụ atọ.",
     "Three legs."
    ],
    [
     "A",
     "Ndị onya ụgbọ ole?",
     "How many crewmembers?"
    ],
    [
     "B",
     "Ndị onya ụgbọ iri na abụọ.",
     "Twelve crewmembers."
    ],
    [
     "A",
     "Goolu ole?",
     "How many goals?"
    ],
    [
     "B",
     "Goolu abụọ.",
     "Two goals."
    ]
   ],
   "qs": [
    {
     "q": "How many crewmembers are there?",
     "a": [
      "Twelve"
     ]
    },
    {
     "q": "How many goals?",
     "a": [
      "Two"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four short sentences using numbers: say how many goals, how many people, how many crewmembers and a larger number. Put each number after its noun, and use otu in front of a noun at least once. Aim for about 80 words if you can; short and correct is better than long.",
   "sub": "A good answer places abụọ, atọ or anọ after the noun, writes iri na abụọ or iri na itoolu with na, and uses nde or puku for a big number.",
   "use": [
    "abụọ",
    "iri"
   ],
   "model": [
    "O nwere goolu abụọ. Ndị onya ụgbọ iri na abụọ nọ ebe ahụ. Ụlọ ọrụ gọvanọ kwuru iri na itoolu. Ihe karịrị nde mmadụ anọ gara Rom.",
    "The model puts each number after its noun and reuses attested number phrases."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Polite register: Biko, Ndo, Daalụ and plain commands",
  "goal": "Choose between a plain command and a polite request, and use apology and thanks.",
  "can": [
   "Say a plain command: Bịa!, Kwụsị!",
   "Ask politely with Biko + verb: Biko nyefee m …",
   "Say Ndo… to apologise, Daalụ! to thank and Ka emesịa! to part"
  ],
  "words": [
   [
    "ndo",
    "sorry",
    "phrase"
   ],
   [
    "kwụsị",
    "stop",
    "v"
   ],
   [
    "welie",
    "raise",
    "v"
   ],
   [
    "olu",
    "voice",
    "n"
   ],
   [
    "nyefee",
    "hand over",
    "v"
   ],
   [
    "mkpịsị",
    "finger, pen (in mkpịsị akwụkwọ)",
    "n"
   ],
   [
    "emesịa",
    "afterwards",
    "adv"
   ],
   [
    "kedụ",
    "how, hello",
    "phrase"
   ],
   [
    "gị",
    "your",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Plain commands and polite requests",
   "summary": "Kwụsị! is a plain command; Biko nyefee m mkpịsị akwụkwọ ahụ is the polite request.",
   "body": [
    "A plain command in Igbo is just the verb, often with an exclamation mark: **Bịa!** (Come!), **Kwụsị!** (Stop!), **Welie olu gị** (Raise your voice). These are direct and suit friends, children or emergencies.",
    "To ask politely, put **Biko** (please) in front of the request: **Biko nyefee m mkpịsị akwụkwọ ahụ** (Please hand that pen to me). Compare it with the plain **Welie olu gị**: the polite version adds Biko and names what the speaker wants.",
    "Other polite words are set phrases. **Ndo...** is said to say sorry, **Daalụ!** to say thanks, **Ndewo!** is a greeting (Hello!), **Kedụ?** is the short, friendly \"Hi\" in the corpus, as in **Tom Kedu** (Hello, Tom), and **Ka emesịa!** means goodbye.",
    "Choose by situation: say **Kwụsị!** to stop someone at once, but add **Biko** when you ask a favour, and use **Daalụ!** after you receive it."
   ],
   "ex": [
    [
     "Bịa!",
     "Come!"
    ],
    [
     "Kwụsị!",
     "Stop!"
    ],
    [
     "Welie olu gị.",
     "Raise your voice."
    ],
    [
     "Biko.",
     "Please."
    ],
    [
     "Biko nyefee m mkpịsị akwụkwọ ahụ.",
     "Please hand that pen to me."
    ],
    [
     "Ndo...",
     "Sorry..."
    ],
    [
     "Daalụ!",
     "Thanks!"
    ],
    [
     "Ka emesịa!",
     "Goodbye!"
    ]
   ],
   "drills": [
    [
     "Say in Igbo, as a plain command: Stop!",
     [
      "Kwụsị!"
     ]
    ],
    [
     "Say in Igbo, as a plain command: Come!",
     [
      "Bịa!"
     ]
    ],
    [
     "Say in Igbo, as a polite request: Please hand that pen to me.",
     [
      "Biko nyefee m mkpịsị akwụkwọ ahụ."
     ]
    ],
    [
     "Say in Igbo: Sorry...",
     [
      "Ndo..."
     ]
    ],
    [
     "Say in Igbo: Thanks!",
     [
      "Daalụ!"
     ]
    ],
    [
     "Say in Igbo: Goodbye!",
     [
      "Ka emesịa!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Biko!",
   "lines": [
    [
     "A",
     "Ndewo!",
     "Hello!"
    ],
    [
     "B",
     "Ndewo!",
     "Hello!"
    ],
    [
     "A",
     "Biko nyefee m mkpịsị akwụkwọ ahụ.",
     "Please hand that pen to me."
    ],
    [
     "B",
     "Ee.",
     "Yes."
    ],
    [
     "A",
     "Daalụ!",
     "Thanks!"
    ],
    [
     "B",
     "Ka emesịa!",
     "Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "What does A ask for politely?",
     "a": [
      "The pen",
      "To hand over the pen"
     ]
    },
    {
     "q": "How does A thank B?",
     "a": [
      "Daalụ"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are at a meeting with someone you do not know well and need them to pass you a pen. Ask courteously.",
    "criteria": [
     "Opens with the politeness word Biko",
     "Names the thing wanted (the pen)"
    ],
    "model": [
     "Biko nyefee m mkpịsị akwụkwọ ahụ.",
     "Please hand that pen to me."
    ],
    "evidence": [
     "Biko nyefee m mkpịsị akwụkwọ ahụ.",
     "Please hand that pen to me."
    ]
   },
   {
    "prompt": "A child is about to run into the road and you must stop them at once.",
    "criteria": [
     "Uses a one-word plain command",
     "Does not add a politeness word"
    ],
    "model": [
     "Kwụsị!",
     "Stop!"
    ],
    "evidence": [
     "Kwụsị!",
     "Stop!"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Formal register: titles, news style and public notices",
  "goal": "Recognise formal titles and notice style and tell them from a friendly greeting.",
  "can": [
   "Read Onyeisiala … bụ … as a title before a name",
   "Read a prohibition notice with Emebila …",
   "Contrast Tom Kedu with formal reports such as Ụlọ ọrụ gọvanọ kwuru …"
  ],
  "words": [
   [
    "onyeisiala",
    "president",
    "n"
   ],
   [
    "nabatara",
    "welcomed, accepted",
    "v"
   ],
   [
    "ọkwa",
    "announcement, rank",
    "n"
   ],
   [
    "gọvanọ",
    "governor",
    "n"
   ],
   [
    "emebila",
    "do not damage",
    "v"
   ],
   [
    "saịtị",
    "site",
    "n"
   ],
   [
    "owuwu",
    "building",
    "n"
   ],
   [
    "akara",
    "mark",
    "n"
   ],
   [
    "kwanyere",
    "respect",
    "v"
   ]
  ],
  "grammar": {
   "title": "Formal register: titles and public notices",
   "summary": "Tom Kedu is a friendly greeting; Onyeisiala mba Amerịka bụ George W. Bush nabatara ọkwa ahụ is news style.",
   "body": [
    "Everyday Igbo greets a person by name: **Tom Kedu** (Hello, Tom). News and official writing introduces a person with a title and often an explanatory **bụ** (is): **Onyeisiala mba Amerịka bụ George W. Bush nabatara ọkwa ahụ** (U.S. President George W. Bush welcomed the announcement).",
    "Institutions speak as one voice: **Ụlọ ọrụ gọvanọ kwuru iri na itoolu na ndị merụrụ ahụ bụ ndị uwe ojii** (The governor's office said nineteen of the injured were police officers). Honour is expressed with **akwanyere ugwu**: **Onye egwuregwu nke taa a na-akwanyere ugwu Taa bụ Alex Ovechkin** (Today's Player of the Day is Alex Ovechkin).",
    "A public notice speaks to every reader at once and forbids with **-la**: **Emebila saịtị ahụ site n'ise akara maọbụ ịkanye grafiti n'ime ihe ndi owuwu** (Do not deface the site by marking or scratching graffiti into structures). Compare the one-word plain command **Kwụsị!**",
    "So the formal register shows in three places: a title before the name, a reporting noun (ụlọ ọrụ …) instead of a person, and a notice with the negative form instead of a spoken order."
   ],
   "ex": [
    [
     "Tom Kedu.",
     "Hello, Tom."
    ],
    [
     "Onyeisiala mba Amerịka bụ George W. Bush nabatara ọkwa ahụ.",
     "U.S. President George W. Bush welcomed the announcement."
    ],
    [
     "Ụlọ ọrụ gọvanọ kwuru iri na itoolu na ndị merụrụ ahụ bụ ndị uwe ojii.",
     "The governor's office said nineteen of the injured were police officers."
    ],
    [
     "Onye egwuregwu nke taa a na-akwanyere ugwu Taa bụ Alex Ovechkin nke Washington Capitals.",
     "Today's Player of the Day is Alex Ovechkin of the Washington Capitals."
    ],
    [
     "Emebila saịtị ahụ site n'ise akara maọbụ ịkanye grafiti n'ime ihe ndi owuwu.",
     "Do not deface the site by marking or scratching graffiti into structures."
    ]
   ],
   "drills": [
    [
     "Say in Igbo, as a friendly greeting: Hello, Tom.",
     [
      "Tom Kedu."
     ]
    ],
    [
     "Say in Igbo, in news style: U.S. President George W. Bush welcomed the announcement.",
     [
      "Onyeisiala mba Amerịka bụ George W. Bush nabatara ọkwa ahụ."
     ]
    ],
    [
     "Say in Igbo: The governor's office said nineteen of the injured were police officers.",
     [
      "Ụlọ ọrụ gọvanọ kwuru iri na itoolu na ndị merụrụ ahụ bụ ndị uwe ojii."
     ]
    ],
    [
     "Say in Igbo, as a public notice: Do not deface the site by marking or scratching graffiti into structures.",
     [
      "Emebila saịtị ahụ site n'ise akara maọbụ ịkanye grafiti n'ime ihe ndi owuwu."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Akụkọ na ọkwa",
   "lines": [
    [
     "A",
     "Tom Kedu.",
     "Hello, Tom."
    ],
    [
     "B",
     "Ndewo!",
     "Hello!"
    ],
    [
     "A",
     "Ụlọ ọrụ gọvanọ kwuru ihe?",
     "What did the governor's office say?"
    ],
    [
     "B",
     "Ụlọ ọrụ gọvanọ kwuru iri na itoolu na ndị merụrụ ahụ bụ ndị uwe ojii.",
     "The governor's office said nineteen of the injured were police officers."
    ],
    [
     "A",
     "Onyeisiala nabatara ọkwa ahụ?",
     "Did the president welcome the announcement?"
    ],
    [
     "B",
     "Ee. Onyeisiala nabatara ọkwa ahụ.",
     "Yes. The president welcomed the announcement."
    ]
   ],
   "qs": [
    {
     "q": "Who said nineteen of the injured were police officers?",
     "a": [
      "The governor's office"
     ]
    },
    {
     "q": "Did the president welcome the announcement?",
     "a": [
      "Yes"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You meet your friend Tom in the street and greet him in a friendly everyday way.",
    "criteria": [
     "Greets Tom by name",
     "Uses the short friendly greeting Kedu, not a title or news style"
    ],
    "model": [
     "Tom Kedu.",
     "Hello, Tom."
    ],
    "evidence": [
     "Tom Kedu.",
     "Hello, Tom."
    ]
   },
   {
    "prompt": "You are writing a sign for visitors to a historic site telling every reader not to deface the structures by marking or scratching graffiti.",
    "criteria": [
     "Uses the negative form with -la (Emebila)",
     "Addresses all readers, not one person with a spoken order"
    ],
    "model": [
     "Emebila saịtị ahụ site n'ise akara maọbụ ịkanye grafiti n'ime ihe ndi owuwu.",
     "Do not deface the site by marking or scratching graffiti into structures."
    ],
    "evidence": [
     "Emebila saịtị ahụ site n'ise akara maọbụ ịkanye grafiti n'ime ihe ndi owuwu.",
     "Do not deface the site by marking or scratching graffiti into structures."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal register: written instructions and advice",
  "goal": "Give a step in a formal written instruction or piece of advice rather than a plain order.",
  "can": [
   "Open a formal step with Nke mbụ, ekwesịrị …",
   "Give advice with imperatives such as were ndụmọdụ, rube isi, gee ntị",
   "Contrast these with plain commands such as Kwụsị!"
  ],
  "words": [
   [
    "ekwesịrị",
    "it is necessary, should",
    "v"
   ],
   [
    "ịgbanyụ",
    "to turn off",
    "v"
   ],
   [
    "nke mbụ",
    "first",
    "phrase"
   ],
   [
    "ndụmọdụ",
    "advice",
    "n"
   ],
   [
    "were",
    "take",
    "v"
   ],
   [
    "rube",
    "obey",
    "v"
   ],
   [
    "ntị",
    "ear",
    "n"
   ],
   [
    "gee",
    "give, lend (in gee ntị)",
    "v"
   ],
   [
    "ịdọ",
    "to pull, to warn",
    "v"
   ],
   [
    "ọchịchị",
    "authority, government",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal register: instructions and advice",
   "summary": "Nke mbụ, ekwesịrị ịgbanyụ … is a formal first step; Kwụsị! is a plain command.",
   "body": [
    "A plain command is one word: **Kwụsị!** (Stop!). In a manual or formal text the same kind of instruction is introduced by an ordering word and **ekwesịrị** (it is necessary), followed by an ị-infinitive: **Nke mbụ, ekwesịrị ịgbanyụ ihe ngbanye ọkụ ma ọ bụ na-ewepụrụ ihe eriri ọkụ ya** (First, the switch for the light fixture needs to be turned off or the cable disconnected).",
    "Formal advice often uses a series of imperatives with **ma** (and) between them: **N'agbanyeghị, were ndụmọdụ si n'aka ndị nọ n'ọchịchị, rube isi n'ihe ntụaka niile, ma gee ntị nke ọma maka ịdọ aka na ntị nke nchekwa** (Still, take advice from authorities, obey all signs, and pay close attention to safety warnings). The opener **N'agbanyeghị** (still, however) ties it to the previous point.",
    "The speaker can also address the reader with **gị** for \"your\" and the verb **kwesịrị**: **Onye ọrụ ekwentị ebeụlọ gị kwesịrị inwe ike inyekwu ozi gbasara ị na-ejikọta n'ọrụ a** (Your local telephone service provider should be able to give more information).",
    "The meaning of the plain order and the formal step is similar; the register differs. Use **Kwụsị!** or **Bịa!** with people you know in speech, and **ekwesịrị …** or a list of imperatives when you write instructions for many readers."
   ],
   "ex": [
    [
     "Kwụsị!",
     "Stop!"
    ],
    [
     "Nke mbụ, ekwesịrị ịgbanyụ ihe ngbanye ọkụ ma ọ bụ na-ewepụrụ ihe eriri ọkụ ya",
     "First, the switch for the light fixture needs to be turned off or the cable disconnected."
    ],
    [
     "Onye ọrụ ekwentị ebeụlọ gị kwesịrị inwe ike inyekwu ozi gbasara ị na-ejikọta n'ọrụ a.",
     "Your local telephone service provider should be able to give more information about what you are connecting to this work."
    ]
   ],
   "drills": [
    [
     "Say in Igbo, as a plain command: Stop!",
     [
      "Kwụsị!"
     ]
    ],
    [
     "Say in Igbo, as a formal written step: First, the switch for the light fixture needs to be turned off or the cable disconnected.",
     [
      "Nke mbụ, ekwesịrị ịgbanyụ ihe ngbanye ọkụ ma ọ bụ na-ewepụrụ ihe eriri ọkụ ya"
     ]
    ],
    [
     "Say in Igbo: Come!",
     [
      "Bịa!"
     ]
    ],
    [
     "Say in Igbo, as written advice: take advice from authorities.",
     [
      "were ndụmọdụ si n'aka ndị nọ n'ọchịchị"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ndụmọdụ nchekwa",
   "lines": [
    [
     "A",
     "Kwụsị!",
     "Stop!"
    ],
    [
     "B",
     "Ndo...",
     "Sorry..."
    ],
    [
     "A",
     "Nke mbụ, ekwesịrị ịgbanyụ ihe ngbanye ọkụ.",
     "First, the switch needs to be turned off."
    ],
    [
     "B",
     "Ee. Daalụ!",
     "Yes. Thanks!"
    ],
    [
     "A",
     "Were ndụmọdụ si n'aka ndị nọ n'ọchịchị.",
     "Take advice from the authorities."
    ],
    [
     "B",
     "Ee. Ka emesịa!",
     "Yes. Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "What does A say needs to be turned off?",
     "a": [
      "The switch"
     ]
    },
    {
     "q": "Whose advice should be taken?",
     "a": [
      "The authorities"
     ]
    }
   ]
  },
  "text": {
   "title": "Ndụmọdụ nchekwa",
   "kind": "Article",
   "paras": [
    [
     "Nke mbụ, ekwesịrị ịgbanyụ ihe ngbanye ọkụ ma ọ bụ na-ewepụrụ ihe eriri ọkụ ya",
     "First, the switch for the light fixture needs to be turned off or the cable disconnected."
    ],
    [
     "N'agbanyeghị, were ndụmọdụ si n'aka ndị nọ n'ọchịchị, rube isi n'ihe ntụaka niile, ma gee ntị nke ọma maka ịdọ aka na ntị nke nchekwa.",
     "Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ],
    [
     "Onye ọrụ ekwentị ebeụlọ gị kwesịrị inwe ike inyekwu ozi gbasara ị na-ejikọta n'ọrụ a.",
     "Your local telephone service provider should be able to give more information."
    ]
   ],
   "qs": [
    {
     "q": "What should you do with the signs?",
     "a": [
      "Obey them"
     ]
    },
    {
     "q": "Who can give you more information?",
     "a": [
      "Your local telephone service provider"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "A friend is about to touch something dangerous and you say one word to halt them.",
    "criteria": [
     "Uses a one-word plain command",
     "Does not use the formal ekwesịrị construction"
    ],
    "model": [
     "Kwụsị!",
     "Stop!"
    ],
    "evidence": [
     "Kwụsị!",
     "Stop!"
    ]
   },
   {
    "prompt": "You are writing a manual for many readers and the first step is that the light switch must be turned off or the cable disconnected.",
    "criteria": [
     "Opens with the ordering word Nke mbụ",
     "Uses ekwesịrị followed by an ị-infinitive rather than a bare command"
    ],
    "model": [
     "Nke mbụ, ekwesịrị ịgbanyụ ihe ngbanye ọkụ ma ọ bụ na-ewepụrụ ihe eriri ọkụ ya",
     "First, the switch for the light fixture needs to be turned off or the cable disconnected."
    ],
    "evidence": [
     "Nke mbụ, ekwesịrị ịgbanyụ ihe ngbanye ọkụ ma ọ bụ na-ewepụrụ ihe eriri ọkụ ya",
     "First, the switch for the light fixture needs to be turned off or the cable disconnected."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Describing numbers and trends: ihe karịrị, ruru, mmaji",
  "goal": "Report a figure, a size and a growth using ihe karịrị, ruru and mmaji.",
  "can": [
   "Say more than with ihe karịrị",
   "Say reaches or amounts to with ruru and eru",
   "Say grown by so many times with mmaji … too"
  ],
  "words": [
   [
    "karịrị",
    "more than, exceeds",
    "v"
   ],
   [
    "ruru",
    "reached, amounted to",
    "v"
   ],
   [
    "eru",
    "reach",
    "v"
   ],
   [
    "mmaji",
    "times, multiple",
    "n"
   ],
   [
    "too",
    "grow",
    "v"
   ],
   [
    "akụnụba",
    "economy",
    "n"
   ],
   [
    "kachasị",
    "most, -est",
    "adv"
   ],
   [
    "maịlụ",
    "mile",
    "n"
   ],
   [
    "ihe dị ka",
    "about",
    "phrase"
   ],
   [
    "kemgbe",
    "since",
    "prep"
   ],
   [
    "mgbe ụfọdụ",
    "sometimes",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Precise description of numbers and trends",
   "summary": "Ihe karịrị nde mmadụ anọ gara Rom means over four million people went to Rome.",
   "body": [
    "To say \"more than\" a figure, begin with **ihe karịrị** and put the number after it: **Ihe karịrị nde mmadụ anọ gara Rom maka olili ahụ** (Over four million people went to Rome to attend the funeral).",
    "A figure that is reached is described with **ruru** or **eru** (reach): **Ewu yiri ka e buru ụzọ mee ya anụụlọ n'ihe ruru puku afọ iri gara aga** (Goats seem to have been first domesticated roughly 10,000 years ago), and **mgbe ụfọdụ ọ na-eru maịlụ isii** (at times it reaches six miles) in **Amazọn bụkwa osimiri kachasị saa mbara n'ụwa** (The Amazon is also the widest river on Earth).",
    "Growth is a multiple: **Kemgbe ahụ, akụnụba obodo Chaịna ejirila mmaji iri itolu too** (Since then, China's economic size has grown by 90 times). Here **kemgbe ahụ** gives the starting point and **mmaji iri itolu** the factor.",
    "**Kachasị** marks the top of a scale (the widest river, the worst disaster); it follows the adjective or noun: **osimiri kachasị saa mbara**."
   ],
   "ex": [
    [
     "Ihe karịrị nde mmadụ anọ gara Rom maka olili ahụ.",
     "Over four million people went to Rome to attend the funeral."
    ],
    [
     "Kemgbe ahụ, akụnụba obodo Chaịna ejirila mmaji iri itolu too.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "Amazọn bụkwa osimiri kachasị saa mbara n'ụwa, mgbe ụfọdụ ọ na-eru maịlụ isii.",
     "The Amazon is also the widest river on Earth, at times six miles wide."
    ],
    [
     "Ụlọ ọrụ gọvanọ kwuru iri na itoolu na ndị merụrụ ahụ bụ ndị uwe ojii.",
     "The governor's office said nineteen of the injured were police officers."
    ]
   ],
   "drills": [
    [
     "Say in Igbo: over four million people went to Rome to attend the funeral.",
     [
      "Ihe karịrị nde mmadụ anọ gara Rom maka olili ahụ."
     ]
    ],
    [
     "Say in Igbo: since then, China's economic size has grown by 90 times.",
     [
      "Kemgbe ahụ, akụnụba obodo Chaịna ejirila mmaji iri itolu too."
     ]
    ],
    [
     "Say in Igbo: at times it reaches six miles.",
     [
      "mgbe ụfọdụ ọ na-eru maịlụ isii"
     ]
    ],
    [
     "Say in Igbo: the widest river.",
     [
      "osimiri kachasị saa mbara"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ọnụọgụgụ",
   "lines": [
    [
     "A",
     "Mmadụ ole gara Rom?",
     "How many people went to Rome?"
    ],
    [
     "B",
     "Ihe karịrị nde mmadụ anọ gara Rom.",
     "Over four million people went to Rome."
    ],
    [
     "A",
     "Osimiri Amazọn dị ukwuu?",
     "Is the Amazon big?"
    ],
    [
     "B",
     "Amazọn bụ osimiri kachasị saa mbara n'ụwa.",
     "The Amazon is the widest river on Earth."
    ],
    [
     "A",
     "Akụnụba obodo Chaịna?",
     "And China's economy?"
    ],
    [
     "B",
     "Kemgbe ahụ, akụnụba obodo Chaịna ejirila mmaji iri itolu too.",
     "Since then, China's economy has grown by 90 times."
    ]
   ],
   "qs": [
    {
     "q": "How many people went to Rome?",
     "a": [
      "Over four million"
     ]
    },
    {
     "q": "By how much has China's economy grown?",
     "a": [
      "90 times"
     ]
    }
   ]
  },
  "text": {
   "title": "Ọnụọgụgụ n'akụkọ",
   "kind": "Article",
   "paras": [
    [
     "Ihe karịrị nde mmadụ anọ gara Rom maka olili ahụ.",
     "Over four million people went to Rome to attend the funeral."
    ],
    [
     "Amazọn bụkwa osimiri kachasị saa mbara n'ụwa, mgbe ụfọdụ ọ na-eru maịlụ isii.",
     "The Amazon is also the widest river on Earth, at times six miles wide."
    ],
    [
     "Kemgbe ahụ, akụnụba obodo Chaịna ejirila mmaji iri itolu too.",
     "Since then, China's economic size has grown by 90 times."
    ]
   ],
   "qs": [
    {
     "q": "How wide can the Amazon be?",
     "a": [
      "Six miles"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences reporting numbers: how many people did something, how wide or large something is, and how much something has grown. Use ihe karịrị, ruru or eru, and mmaji. Aim for about 80 words if you can; short and correct is better than long.",
   "sub": "A good answer puts ihe karịrị before the figure, uses eru or ruru for a size, and gives growth with kemgbe and mmaji.",
   "use": [
    "karịrị",
    "mmaji"
   ],
   "model": [
    "Ihe karịrị nde mmadụ anọ gara Rom maka olili ahụ. Amazọn bụkwa osimiri kachasị saa mbara n'ụwa, mgbe ụfọdụ ọ na-eru maịlụ isii. Kemgbe ahụ, akụnụba obodo Chaịna ejirila mmaji iri itolu too. Ụlọ ọrụ gọvanọ kwuru iri na itoolu.",
    "The model reports a count, a size and a growth in the attested patterns."
   ]
  }
 }
]);
