import { advBlock } from './_adv.js';

// Malagasy B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MG_2 = advBlock('mg', 32, [
 {
  "level": "A1",
  "title": "Describing things: colour, quality and likeness",
  "goal": "Describe a thing with a quality word, deny a quality with tsy, and say that one thing is like another with toy and tahaka.",
  "can": [
   "Say what something is not with tsy + quality: Tsy fotsy ny soavaly",
   "Say that one thing is like another with toy ny … and tahaka ny …",
   "Name a thing with a noun phrase: Firenena nosy i Madagasikara"
  ],
  "words": [
   [
    "fotsy",
    "white",
    "adj"
   ],
   [
    "soavaly",
    "horse",
    "n"
   ],
   [
    "toy",
    "like, as",
    "prep"
   ],
   [
    "tahaka",
    "like, the same as",
    "prep"
   ],
   [
    "hitovy",
    "similar, alike",
    "adj"
   ],
   [
    "mangarahara",
    "transparent",
    "adj"
   ],
   [
    "manidina",
    "to fly",
    "v"
   ],
   [
    "tsipika",
    "arrow",
    "n"
   ],
   [
    "somary",
    "somewhat, fairly",
    "adv"
   ],
   [
    "mahazatra",
    "ordinary, regular",
    "adj"
   ],
   [
    "kintana",
    "star",
    "n"
   ]
  ],
  "grammar": {
   "title": "Describing things: quality words, toy and tahaka",
   "summary": "Put the quality word first and the thing last: **Tsy fotsy ny soavaly** (The horse is not white).",
   "body": [
    "A quality word comes before the thing it describes when it is the main statement: **Tsy fotsy ny soavaly** (The horse is not white). The negative **tsy** stands in front of the colour word **fotsy**, and the thing described, **ny soavaly**, comes last, as in the word order you met in unit 1.",
    "When a quality word describes a noun, it follows the noun: in **Ny Persianina dia manana fitsipi-pitenenana somary mora sy mahazatra ihany** (Persian has a relatively easy and mostly regular grammar) the qualities **mora** and **mahazatra** come after **fitsipi-pitenenana** (grammar), and **somary** (somewhat) comes before the first of them. A noun can also follow a noun to say what kind it is: **Firenena nosy i Madagasikara** (Madagascar is an island country).",
    "To say that one thing is like another, put **toy** and then **ny** + the thing compared: **Manidina toy ny tsipika ny fotoana** (Time flies like an arrow), **Mangarahara toy ny rano izy** (It is transparent just the way water is).",
    "**Tahaka** works the same way: **Tahaka ny efitra ireo** (They looked like rooms) and, before a name, **tahaka an’I Grande Bretagne** (just like Britain) in **I Japana dia firenena nosy tahaka an’I Grande Bretagne**. A stronger \"very similar\" is **hitovy be amin’ny …**, as in the sentence about the capsule and the shooting star."
   ],
   "ex": [
    [
     "Tsy fotsy ny soavaly.",
     "The horse is not white."
    ],
    [
     "Firenena nosy i Madagasikara.",
     "Madagascar is an island country."
    ],
    [
     "Manidina toy ny tsipika ny fotoana.",
     "Time flies like an arrow."
    ],
    [
     "Hanao toy ny rano izy. Mangarahara toy ny rano izy.",
     "It's going to behave like water. It's transparent just the way water is."
    ],
    [
     "Tahaka ny efitra ireo. Izy no olona voalohany nandinika sela maty.",
     "They looked like rooms. He was the first person to observe dead cells"
    ],
    [
     "Hitovy be amin’ny kintana manan-drambo mamakivaky ny lanitra ilay kapisily.",
     "The capsule will look much like a shooting star going across the sky."
    ],
    [
     "Ny Persianina dia manana fitsipi-pitenenana somary mora sy mahazatra ihany.",
     "Persian has a relatively easy and mostly regular grammar."
    ]
   ],
   "drills": [
    [
     "Say in Malagasy: The horse is not white.",
     [
      "Tsy fotsy ny soavaly."
     ]
    ],
    [
     "Say in Malagasy: Time flies like an arrow.",
     [
      "Manidina toy ny tsipika ny fotoana."
     ]
    ],
    [
     "Say in Malagasy: Madagascar is an island country.",
     [
      "Firenena nosy i Madagasikara."
     ]
    ],
    [
     "Say in Malagasy: They looked like rooms. (use tahaka)",
     [
      "Tahaka ny efitra ireo."
     ]
    ],
    [
     "Say in Malagasy: It is transparent just the way water is. (use toy)",
     [
      "Mangarahara toy ny rano izy."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A quiz: certainly or wrong?",
   "lines": [
    [
     "A",
     "Firenena nosy i Madagasikara.",
     "Madagascar is an island country."
    ],
    [
     "B",
     "Izay mihitsy.",
     "Certainly."
    ],
    [
     "A",
     "Tsy fotsy ny soavaly.",
     "The horse is not white."
    ],
    [
     "B",
     "Diso.",
     "Wrong."
    ],
    [
     "A",
     "Manidina toy ny tsipika ny fotoana.",
     "Time flies like an arrow."
    ],
    [
     "B",
     "Izay mihitsy.",
     "Certainly."
    ]
   ],
   "qs": [
    {
     "q": "What does A say Madagascar is?",
     "a": [
      "an island country"
     ]
    },
    {
     "q": "What does B answer to the sentence about the horse?",
     "a": [
      "Wrong",
      "Diso"
     ]
    },
    {
     "q": "What does A say flies like an arrow?",
     "a": [
      "time"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four short sentences in Malagasy describing things: say what a thing is, say what colour or quality it does not have with tsy, and compare two things with toy or tahaka. Use only the patterns shown in this unit.",
   "sub": "A good answer has a tsy + quality sentence, a noun-noun description and at least one comparison with toy ny … or tahaka ny ….",
   "use": [
    "toy",
    "tahaka"
   ],
   "model": [
    "Firenena nosy i Madagasikara. Tsy fotsy ny soavaly. Manidina toy ny tsipika ny fotoana. Tahaka ny efitra ireo.",
    "The model names a thing, denies a colour with tsy, and compares with toy and tahaka, all in attested sentences."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Polite and informal address: tompoko, azafady and friendly greetings",
  "goal": "Choose between short friendly forms and polite forms when you greet, invite, apologise and thank.",
  "can": [
   "Invite politely with Mandrosoa tompoko ô!",
   "Apologise or ask politely with Azafady",
   "Choose between Manao ahoana e!, Manao ahoana ianao! and Manao ahoana ny fahasalamanao?"
  ],
  "words": [
   [
    "tompoko",
    "polite address (sir, madam)",
    "particle"
   ],
   [
    "mandrosoa",
    "come in, welcome in (invitation)",
    "v"
   ],
   [
    "miarahaba",
    "to greet",
    "v"
   ],
   [
    "ra-namana",
    "my friend",
    "n"
   ],
   [
    "fahasalamana",
    "health",
    "n"
   ],
   [
    "fisaorana",
    "thanks",
    "n"
   ],
   [
    "betsaka",
    "much, many",
    "adj"
   ],
   [
    "ô",
    "O (calling or inviting someone)",
    "particle"
   ],
   [
    "e",
    "particle closing a greeting",
    "particle"
   ],
   [
    "anao",
    "you (object form of ianao)",
    "pron"
   ],
   [
    "misaotra betsaka",
    "thank you very much",
    "phrase"
   ],
   [
    "tsy misy fisaorana",
    "you are welcome",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Polite and informal address: tompoko, azafady, ianao and friendly greetings",
   "summary": "Add **tompoko** to an invitation to make it polite: **Mandrosoa tompoko ô!** (Come in!).",
   "body": [
    "Malagasy pronouns do not change for politeness, so politeness is shown with other words. The one word for \"you\" in these examples is **ianao**, as in **Manao ahoana ianao!** (Good morning!), and its object form is **anao**, as in **Faly miarahaba anao, ra-namana!** (Hello, my friend!).",
    "To invite someone politely, use **Mandrosoa** with the respectful address **tompoko**: **Mandrosoa tompoko ô!** (Come in!). The plain command you know, such as **Avia!**, has no such address word; **tompoko** is what makes the invitation courteous.",
    "**Azafady** is the polite word for apologising and asking: **Azafady...** (Sorry...). You also met it closing an order in the market unit.",
    "Greetings run from short to warm to full: **Manao ahoana e!** (Good day!), **Manao ahoana ianao!** (Good morning!), **Faly miarahaba anao, ra-namana!** (Hello, my friend!), and the full **Manao ahoana ny fahasalamanao?** (Hello and how are you?), which names the person's health, **fahasalamana**.",
    "To thank, say **Misaotra!** or the stronger **Misaotra betsaka!** (Thank you very much!); the reply is **Tsy misy fisaorana.** (You're welcome)."
   ],
   "ex": [
    [
     "Mandrosoa tompoko ô!",
     "Come in!"
    ],
    [
     "Azafady...",
     "Sorry..."
    ],
    [
     "Manao ahoana ianao!",
     "Good morning!"
    ],
    [
     "Manao ahoana e!",
     "Good day!"
    ],
    [
     "Faly miarahaba anao, ra-namana!",
     "Hello, my friend!"
    ],
    [
     "Manao ahoana ny fahasalamanao?",
     "Hello and how are you?"
    ],
    [
     "Misaotra betsaka!",
     "Thank you very much!"
    ],
    [
     "Tsy misy fisaorana.",
     "You're welcome."
    ]
   ],
   "drills": [
    [
     "Say in Malagasy, politely: Come in!",
     [
      "Mandrosoa tompoko ô!"
     ]
    ],
    [
     "Say in Malagasy: Sorry...",
     [
      "Azafady..."
     ]
    ],
    [
     "Say in Malagasy: Thank you very much!",
     [
      "Misaotra betsaka!"
     ]
    ],
    [
     "Say in Malagasy: You're welcome.",
     [
      "Tsy misy fisaorana."
     ]
    ],
    [
     "Say in Malagasy: Hello and how are you?",
     [
      "Manao ahoana ny fahasalamanao?"
     ]
    ],
    [
     "Say in Malagasy: Hello, my friend!",
     [
      "Faly miarahaba anao, ra-namana!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Welcoming a guest",
   "lines": [
    [
     "A",
     "Manao ahoana ianao!",
     "Good morning!"
    ],
    [
     "B",
     "Tsara fa, misaotra!",
     "I'm fine, thank you!"
    ],
    [
     "A",
     "Mandrosoa tompoko ô!",
     "Come in!"
    ],
    [
     "B",
     "Misaotra betsaka!",
     "Thank you very much!"
    ],
    [
     "A",
     "Tsy misy fisaorana.",
     "You're welcome."
    ],
    [
     "B",
     "Veloma",
     "Good-Bye!"
    ]
   ],
   "qs": [
    {
     "q": "How does A invite B in politely?",
     "a": [
      "Mandrosoa tompoko ô!",
      "with tompoko"
     ]
    },
    {
     "q": "What does A answer when B says thank you very much?",
     "a": [
      "You're welcome",
      "Tsy misy fisaorana"
     ]
    },
    {
     "q": "How does B say goodbye?",
     "a": [
      "Veloma"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "A respected elder arrives at your door. Invite the elder in courteously, with the respectful address word.",
    "criteria": [
     "Uses Mandrosoa",
     "Adds the respectful address tompoko",
     "Invites the person to come in"
    ],
    "model": [
     "Mandrosoa tompoko ô!",
     "Come in!"
    ],
    "evidence": [
     "Mandrosoa tompoko ô!",
     "Come in!"
    ]
   },
   {
    "prompt": "You accidentally bump into a stranger on the street and apologise politely.",
    "criteria": [
     "Uses the polite word azafady",
     "Does not use a bare command",
     "Expresses an apology"
    ],
    "model": [
     "Azafady...",
     "Sorry..."
    ],
    "evidence": [
     "Azafady...",
     "Sorry..."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Describing figures and trends: manodidina, manakaiky, niakatra",
  "goal": "Report figures, ranges, estimates and changes precisely, as a news or study report does.",
  "can": [
   "Give a rounded figure with manodidina, eo ho eo and manakaiky",
   "Give a range, an estimate and a measurement with sy, tombana and mirefy",
   "Report a change with niakatra"
  ],
  "words": [
   [
    "manodidina",
    "around, about (a figure)",
    "adv"
   ],
   [
    "manakaiky",
    "nearly, close to",
    "adv"
   ],
   [
    "eo ho eo",
    "about, around (after a figure)",
    "phrase"
   ],
   [
    "niakatra",
    "rose, went up",
    "v"
   ],
   [
    "varotra",
    "sales",
    "n"
   ],
   [
    "mirefy",
    "to measure",
    "v"
   ],
   [
    "tombana",
    "estimate, estimated",
    "n"
   ],
   [
    "miovaova",
    "varying, to vary",
    "v"
   ],
   [
    "tapitrisa",
    "million",
    "num"
   ],
   [
    "tapakila",
    "ticket",
    "n"
   ],
   [
    "ankamaroan’ny",
    "most of",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Describing figures and trends",
   "summary": "Round a figure with **manodidina**: **manodidina ny 3,7 tapitrisa** (around 3.7 million).",
   "body": [
    "To round a figure, put **manodidina** in front of it: in **Izmir no tanandehibe fahatelo lehibe indrindra … izay manana mponina manodidina ny 3,7 tapitrisa** the city has \"inhabitants around 3.7 million\". **Eo ho eo** does the same job after the figure: **… amidy ¥7,000 eo ho eo** (… sold at about ¥7,000).",
    "**Manakaiky** says \"nearly\" in **manakaiky ny mponina 100 no nafindra toerana** (nearly 100 residents were evacuated). A range joins its two ends with **sy**: **Hamidy ¥2,500 sy ¥130,000 ny ankamaroan’ny tapakila** (most tickets will cost between ¥2,500 and ¥130,000), and **nefa** brings in the typical figure that stands against that range.",
    "Estimates and positions in a ranking are marked as such: **Ireo dia tombana miovaova** (These are varying estimates) and **Heverina ho eo anelan’ireo fiteny faharoa sy fahefatra …** (It is estimated to be between the second and fourth …).",
    "A measurement uses **mirefy** followed by the number and its unit: **lalan-tongotra mirefy 1.600 km** (a trail measuring 1,600 km). A change is reported with a past form such as **niakatra** (rose): **Nilaza i Siminoff fa niakatra ny varotra taorian’ny …** (Siminoff said sales rose after …)."
   ],
   "ex": [
    [
     "Hamidy ¥2,500 sy ¥130,000 ny ankamaroan’ny tapakila amin’ny hetsika , nefa ny tapakila tsotra dia amidy ¥7,000 eo ho eo.",
     "It's expected that most event tickets will cost between ¥2,500 and ¥130,000, with typical tickets costing around ¥7,000."
    ],
    [
     "Ireo dia tombana miovaova ahitana hoe firy ny olona miteny Hindi. Heverina ho eo anelan’ireo fiteny faharoa sy fahefatra izay be mpiresaka indrindra maneran-tany izany.",
     "There are varying estimates for how many people speak Hindi. It is estimated to be between the second and fourth most commonly spoken language in the world."
    ],
    [
     "Izmir no tanandehibe fahatelo lehibe indrindra ao Tiorkia izay manana mponina manodidina ny 3,7 tapitrisa, seranantsambo faharoa lehibe indrindra aorian’i Istanbul, ary ivontoeram-pitaterana tena tsara.",
     "İzmir is the third largest city in Turkey with a population of around 3.7 million, the second biggest port after Istanbul, and a very good transport hub."
    ],
    [
     "Ny South Pole Traverse (na Highway) dia lalan-tongotra mirefy 1.600 km avy eo amin’ny fiantsonana McMurdo ambonin'ny ranomasina Ross ka hatrany amin’ny Tendrontany.",
     "The South Pole Traverse (or Highway) is a 1600 km trail from McMurdo Station on the Ross Sea to the Pole."
    ],
    [
     "Nilaza i Siminoff fa niakatra ny varotra taorian’ny fisehoany tanatina fizarana Shark Tank iray tamin’ny 2013 izay nandavan’ny vaomieran’ny fandaharana ny hamatsy vola an’ilay orinasa vao misandratra.",
     "Siminoff said sales boosted after his 2013 appearance in a Shark Tank episode where the show panel declined funding the startup."
    ],
    [
     "Tamin’izany fotoana izany dia manakaiky ny mponina 100 no nafindra toerana.",
     "At the time, nearly 100 residents were evacuated from the area."
    ]
   ],
   "drills": [
    [
     "Say in Malagasy: \"around\" (before a figure, as in \"around 3.7 million\").",
     [
      "manodidina"
     ]
    ],
    [
     "Say in Malagasy: \"nearly\" (as in \"nearly 100 residents\").",
     [
      "manakaiky"
     ]
    ],
    [
     "Say in Malagasy: \"rose\" (as in \"sales rose\").",
     [
      "niakatra"
     ]
    ],
    [
     "Say in Malagasy: \"measuring\" (as in \"a trail measuring 1,600 km\").",
     [
      "mirefy"
     ]
    ],
    [
     "Say in Malagasy: \"varying\" (as in \"varying estimates\").",
     [
      "miovaova"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Two analysts read out figures",
   "lines": [
    [
     "A",
     "Izmir no tanandehibe fahatelo lehibe indrindra ao Tiorkia izay manana mponina manodidina ny 3,7 tapitrisa, seranantsambo faharoa lehibe indrindra aorian’i Istanbul, ary ivontoeram-pitaterana tena tsara.",
     "İzmir is the third largest city in Turkey with a population of around 3.7 million, the second biggest port after Istanbul, and a very good transport hub."
    ],
    [
     "B",
     "Tamin’izany fotoana izany dia manakaiky ny mponina 100 no nafindra toerana.",
     "At the time, nearly 100 residents were evacuated from the area."
    ],
    [
     "A",
     "Hamidy ¥2,500 sy ¥130,000 ny ankamaroan’ny tapakila amin’ny hetsika , nefa ny tapakila tsotra dia amidy ¥7,000 eo ho eo.",
     "It's expected that most event tickets will cost between ¥2,500 and ¥130,000, with typical tickets costing around ¥7,000."
    ],
    [
     "B",
     "Ireo dia tombana miovaova ahitana hoe firy ny olona miteny Hindi. Heverina ho eo anelan’ireo fiteny faharoa sy fahefatra izay be mpiresaka indrindra maneran-tany izany.",
     "There are varying estimates for how many people speak Hindi. It is estimated to be between the second and fourth most commonly spoken language in the world."
    ],
    [
     "A",
     "Nilaza i Siminoff fa niakatra ny varotra taorian’ny fisehoany tanatina fizarana Shark Tank iray tamin’ny 2013 izay nandavan’ny vaomieran’ny fandaharana ny hamatsy vola an’ilay orinasa vao misandratra.",
     "Siminoff said sales boosted after his 2013 appearance in a Shark Tank episode where the show panel declined funding the startup."
    ],
    [
     "B",
     "Ny South Pole Traverse (na Highway) dia lalan-tongotra mirefy 1.600 km avy eo amin’ny fiantsonana McMurdo ambonin'ny ranomasina Ross ka hatrany amin’ny Tendrontany.",
     "The South Pole Traverse (or Highway) is a 1600 km trail from McMurdo Station on the Ross Sea to the Pole."
    ]
   ],
   "qs": [
    {
     "q": "Which city does A say is the third largest in Turkey?",
     "a": [
      "Izmir"
     ]
    },
    {
     "q": "What happened to sales according to Siminoff?",
     "a": [
      "they rose",
      "they went up"
     ]
    },
    {
     "q": "How long is the trail B reads about?",
     "a": [
      "1,600 km",
      "1600 km"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short report of four sentences in Malagasy that gives a population figure with manodidina, a nearly-figure with manakaiky, a range or an estimate, and a change with niakatra. Use only forms shown in the examples.",
   "sub": "A good answer rounds a figure with manodidina, reports a change with niakatra, and keeps each figure next to its noun.",
   "use": [
    "manodidina",
    "niakatra"
   ],
   "model": [
    "Izmir no tanandehibe fahatelo lehibe indrindra ao Tiorkia izay manana mponina manodidina ny 3,7 tapitrisa, seranantsambo faharoa lehibe indrindra aorian’i Istanbul, ary ivontoeram-pitaterana tena tsara. Tamin’izany fotoana izany dia manakaiky ny mponina 100 no nafindra toerana. Hamidy ¥2,500 sy ¥130,000 ny ankamaroan’ny tapakila amin’ny hetsika , nefa ny tapakila tsotra dia amidy ¥7,000 eo ho eo. Nilaza i Siminoff fa niakatra ny varotra taorian’ny fisehoany tanatina fizarana Shark Tank iray tamin’ny 2013 izay nandavan’ny vaomieran’ny fandaharana ny hamatsy vola an’ilay orinasa vao misandratra.",
    "The model chains four attested sentences: a rounded figure, a nearly-figure, a range and a reported rise."
   ]
  }
 }
]);
