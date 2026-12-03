import { advBlock } from './_adv.js';

// Somali B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SO_2 = advBlock('so', 32, [
 {
  "level": "A1",
  "title": "Magacaygu, magaciisu, gurigaada: my, his, her, your",
  "goal": "Say whose name, house or mother something is using the endings on the noun.",
  "can": [
   "Say Magacaygu waa Tom and Magaciisu waa Cali",
   "Say Magaceedu waa Xaliimo for her name",
   "Say gurigaada and aqalkaagii for your house"
  ],
  "words": [
   [
    "magacaygu",
    "my name",
    "n"
   ],
   [
    "magaciisu",
    "his name",
    "n"
   ],
   [
    "magaceedu",
    "her name",
    "n"
   ],
   [
    "magacaa",
    "your name",
    "n"
   ],
   [
    "gurigaada",
    "your house",
    "n"
   ],
   [
    "aqalkaagii",
    "your house (the one)",
    "n"
   ],
   [
    "hooyadiis",
    "his mother",
    "n"
   ],
   [
    "lacagteeda",
    "her money",
    "n"
   ],
   [
    "afkiisa",
    "his muzzle, his mouth",
    "n"
   ],
   [
    "fasalkayga",
    "my class",
    "n"
   ],
   [
    "bisadood",
    "cats",
    "n"
   ],
   [
    "saddex",
    "three",
    "num"
   ],
   [
    "caawiyay",
    "helped",
    "v"
   ],
   [
    "leeyahay",
    "I have",
    "v"
   ]
  ],
  "grammar": {
   "title": "Whose? Endings on the noun for my, his, her, your",
   "summary": "Magacaygu waa Tom means My name is Tom: the ending -ayga marks my.",
   "body": [
    "Somali does not put a separate word for \"my\" before the noun. It adds an ending to the noun: **magacaygu** (my name), **magaciisu** (his name), **magaceedu** (her name). Compare **Magacaygu waa Tom** (My name is Tom), **Magaciisu waa Cali** (His name is Ali) and **Magaceedu waa Xaliimo** (Her name is Halima).",
    "The same endings work on other nouns. For \"his\": **Mennad ayaa caawiyay hooyadiis** (Mennad helped his mother) and **Tom fardaha afkiisa ayuu salaaxay** (Tom stroked the horse's muzzle). For \"her\": **Liza waxay lacagteeda oo dhan ku bixisaa dharka** (Liza spends all her money on clothes).",
    "For \"your\" the ending is **-aada** or **-aagii**: **Gurigaada joog** (Stay home) and **Kani ma aqalkaagii baa?** (Is this your house?). A shorter question for the name is **Magacaa?** (What's your name?). For \"my\" with another noun see **fasalkayga** (my class) in **Gabdhaha fasalkayga midkoodna kama qurux badna Linda**.",
    "To say how many you have, put the number before the noun, in line with the documented Numeral-Noun order: **Waxaan leeyahay saddex bisadood** (I have three cats)."
   ],
   "ex": [
    [
     "Magacaygu waa Tom.",
     "My name is Tom."
    ],
    [
     "Magaciisu waa Cali.",
     "His name is Ali."
    ],
    [
     "Magaceedu waa Xaliimo.",
     "Her name is Halima."
    ],
    [
     "Kani ma aqalkaagii baa?",
     "Is this your house?"
    ],
    [
     "Gurigaada joog.",
     "Stay home."
    ],
    [
     "Mennad ayaa caawiyay hooyadiis.",
     "Mennad helped his mother."
    ],
    [
     "Waxaan leeyahay saddex bisadood.",
     "I have three cats."
    ]
   ],
   "drills": [
    [
     "Say in Somali: My name is Tom.",
     [
      "Magacaygu waa Tom."
     ]
    ],
    [
     "Say in Somali: His name is Ali.",
     [
      "Magaciisu waa Cali."
     ]
    ],
    [
     "Say in Somali: Her name is Halima.",
     [
      "Magaceedu waa Xaliimo."
     ]
    ],
    [
     "Say in Somali: Is this your house?",
     [
      "Kani ma aqalkaagii baa?"
     ]
    ],
    [
     "Say in Somali: Stay home.",
     [
      "Gurigaada joog."
     ]
    ],
    [
     "Say in Somali: Mennad helped his mother.",
     [
      "Mennad ayaa caawiyay hooyadiis."
     ]
    ],
    [
     "Say in Somali: I have three cats.",
     [
      "Waxaan leeyahay saddex bisadood."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Magacaa?",
   "lines": [
    [
     "A",
     "Subax wanaagsan.",
     "Good morning."
    ],
    [
     "B",
     "Subax wanaagsan.",
     "Good morning."
    ],
    [
     "A",
     "Magacaa?",
     "What's your name?"
    ],
    [
     "B",
     "Magacaygu waa Maxamed.",
     "My name is Mohamed."
    ],
    [
     "A",
     "Kani ma aqalkaagii baa?",
     "Is this your house?"
    ],
    [
     "B",
     "Guri waan leeyahay. Waxaan leeyahay saddex bisadood.",
     "I have a house. I have three cats."
    ],
    [
     "A",
     "Magaciisu waa Cali?",
     "Is his name Ali?"
    ]
   ],
   "qs": [
    {
     "q": "What is B's name?",
     "a": [
      "Mohamed"
     ]
    },
    {
     "q": "How many cats does B have?",
     "a": [
      "Three"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five short sentences about your name, a house you have, how many cats or other things you have, and the name of another person (his or her name). Use magacaygu, a possessive ending and a number. Aim for about 80 words if you can; short and correct is better than long.",
   "sub": "A good answer puts the ending on the noun (magacaygu, magaciisu, magaceedu) and puts the number before the thing counted.",
   "use": [
    "magacaygu",
    "saddex"
   ],
   "model": [
    "Magacaygu waa Tom. Guri waan leeyahay. Waxaan leeyahay saddex bisadood. Magaciisu waa Cali. Magaceedu waa Xaliimo.",
    "The model uses three possessive endings and a number before the noun, all from attested sentences."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Polite register: titles, greetings and apologies",
  "goal": "Use a courtesy title, welcome one or several people and apologise.",
  "can": [
   "Say Subax wanaagsan and Hambalyo!",
   "Welcome one person with Ku soo dhawoow and several with Ku soo dhawaada",
   "Read Mudane before a name and Tom raaligelin ayuu ka bixiyay"
  ],
  "words": [
   [
    "subax",
    "morning",
    "n"
   ],
   [
    "wanaagsan",
    "good",
    "adj"
   ],
   [
    "hambalyo",
    "congratulations",
    "n"
   ],
   [
    "dhawoow",
    "welcome (to one person)",
    "v"
   ],
   [
    "dhawaada",
    "welcome (to several people)",
    "v"
   ],
   [
    "mudane",
    "Mr",
    "n"
   ],
   [
    "raaligelin",
    "apology",
    "n"
   ],
   [
    "bixiyay",
    "gave",
    "v"
   ],
   [
    "arrintaas",
    "that matter",
    "n"
   ],
   [
    "wuxuu",
    "he (subject word)",
    "pron"
   ],
   [
    "yiri",
    "said",
    "v"
   ]
  ],
  "grammar": {
   "title": "Courtesy phrases, titles and apologies",
   "summary": "Ku soo dhawoow Tatoeba! welcomes one person; Ku soo dhawaada Tatoeba! welcomes several.",
   "body": [
    "Everyday courtesy uses fixed phrases: **Subax wanaagsan** (Good morning) and **Hambalyo!** (Congratulations!). These work for anyone, from a friend to a stranger.",
    "A welcome has two forms, as the commands do: **Ku soo dhawoow Tatoeba!** (to one person) and **Ku soo dhawaada Tatoeba!** (to several). Both are glossed \"Welcome to Tatoeba!\" in the corpus.",
    "In news and formal speech a person is introduced with a title, as in **Mudane Costello wuxuu yiri …** (Mr Costello said …), whereas a friend appears with just a name: **Magacaygu waa Tom**. The title goes before the name and is followed by **wuxuu yiri** for \"he said\".",
    "To apologise the corpus uses a noun: **Tom raaligelin ayuu ka bixiyay arrintaas** (Tom apologized for that). Say it with the person and the matter you are sorry about; **ka bixiyay** means \"gave\" and **arrintaas** is \"that matter\"."
   ],
   "ex": [
    [
     "Subax wanaagsan.",
     "Good morning."
    ],
    [
     "Hambalyo!",
     "Congratulations!"
    ],
    [
     "Ku soo dhawoow Tatoeba!",
     "Welcome to Tatoeba!"
    ],
    [
     "Ku soo dhawaada Tatoeba!",
     "Welcome to Tatoeba!"
    ],
    [
     "Tom raaligelin ayuu ka bixiyay arrintaas.",
     "Tom apologized for that."
    ],
    [
     "Magacaygu waa Tom.",
     "My name is Tom."
    ]
   ],
   "drills": [
    [
     "Say in Somali: Good morning.",
     [
      "Subax wanaagsan."
     ]
    ],
    [
     "Say in Somali: Congratulations!",
     [
      "Hambalyo!"
     ]
    ],
    [
     "Welcome one person to Tatoeba.",
     [
      "Ku soo dhawoow Tatoeba!"
     ]
    ],
    [
     "Welcome several people to Tatoeba.",
     [
      "Ku soo dhawaada Tatoeba!"
     ]
    ],
    [
     "Say in Somali: Tom apologized for that.",
     [
      "Tom raaligelin ayuu ka bixiyay arrintaas."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Soo dhawaada",
   "lines": [
    [
     "A",
     "Subax wanaagsan.",
     "Good morning."
    ],
    [
     "B",
     "Subax wanaagsan.",
     "Good morning."
    ],
    [
     "A",
     "Ku soo dhawaada Tatoeba!",
     "Welcome to Tatoeba!"
    ],
    [
     "B",
     "Hambalyo!",
     "Congratulations!"
    ],
    [
     "A",
     "Tom raaligelin ayuu ka bixiyay arrintaas.",
     "Tom apologized for that."
    ],
    [
     "B",
     "Waan wanaagsanahay.",
     "I'm doing well."
    ]
   ],
   "qs": [
    {
     "q": "What does A say after the greeting?",
     "a": [
      "Welcome to Tatoeba"
     ]
    },
    {
     "q": "Who apologized?",
     "a": [
      "Tom"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Formal register: ku dhawaaqday and ka codsadeen in official reports",
  "goal": "Recognise formal announcing and requesting verbs in reports and tell them from plain sheegay and yiri.",
  "can": [
   "Read waxay ku dhawaaqday inay … as announced that she …",
   "Read ka codsadeen inay … as asked that they …",
   "Contrast Muxuu sheegay? with an official report"
  ],
  "words": [
   [
    "dhawaaqday",
    "announced",
    "v"
   ],
   [
    "codsadeen",
    "asked",
    "v"
   ],
   [
    "mudaaharaadayaasha",
    "the protesters",
    "n"
   ],
   [
    "booliisku",
    "the police",
    "n"
   ],
   [
    "waddada",
    "the road",
    "n"
   ],
   [
    "taraafigga",
    "the traffic",
    "n"
   ],
   [
    "tartamayso",
    "she will compete",
    "v"
   ],
   [
    "madaxwaynaha",
    "the president",
    "n"
   ],
   [
    "dastuurka",
    "the constitution",
    "n"
   ],
   [
    "diblomaasiyiinta",
    "the diplomats",
    "n"
   ],
   [
    "heleen",
    "they found",
    "v"
   ],
   [
    "baadhayaan",
    "they are investigating",
    "v"
   ]
  ],
  "grammar": {
   "title": "Formal register: announcing and requesting in reports",
   "summary": "Mrs. Kirchner waxay ku dhawaaqday inay … is an official announcement; Muxuu sheegay? is the plain question.",
   "body": [
    "In plain speech you ask **Muxuu sheegay?** (What did he say?) and **Muxuu yidhi?**. Reports of official statements use the same linking **in** but choose stronger verbs. **Mrs. Kirchner waxay ku dhawaaqday inay u tartamayso madaxwaynaha** (Mrs. Kirchner announced her intention to run for president).",
    "A request by an authority uses **ka codsadeen**: **Markay ahayd 11:20, booliisku waxay ka codsadeen mudaaharaadayaasha inay dib ugu noqdaan waddada laamiga** (At 11:20, the police asked the protesters to move back on to the pavement). The person asked comes after **ka codsadeen**, then **inay** and the verb.",
    "The title is placed before the name: **Mudane Costello wuxuu yiri …** (Mr Costello said …) is the polite way to introduce a speaker in a report, while the plain **Tom wuxuu yiri** (Tom said) is for everyday talk.",
    "A group of officials appears as a subject too: **Diblomaasiyiinta ayaa sheegay inay heleen hubniin la'aan ku filan** (Diplomats said that they had found enough ambiguity). Notice that every verb is followed by **inay** for \"they\" or \"she\", as with sheegay in reported speech."
   ],
   "ex": [
    [
     "Muxuu sheegay?",
     "What did he say?"
    ],
    [
     "Mrs. Kirchner waxay ku dhawaaqday inay u tartamayso madaxwaynaha Tiyaatarma Argentina, isla halkii ay 2005 kii ka bilaabi jirtay olalaheeda xubinta Senate ka ee gobolka Buenos Aires.",
     "Mrs. Kirchner announced her intention to run for president at the Argentine Theatre, the same location she used to start her 2005 campaign for the Senate as member of the Buenos Aires province delegation."
    ],
    [
     "Markay ahayd 11:20, booliisku waxay ka codsadeen mudaaharaadayaasha inay dib ugu noqdaan waddada laamiga, iyaga oo sheegay inay u baahan yihiin isku dheelitiranka xaqa ay u leeyihin mudaaharadka iyo saxmadda taraafigga ee dhismaysa.",
     "At 11:20, the police asked the protesters to move back on to the pavement, stating that they needed to balance the right to protest with the traffic building up."
    ],
    [
     "Mudane Costello wuxuu yiri awooda soo saarida nukliyeerka ay noqoneyso dhaqaale ahaan guuleysan kara, Australia waa in ay bilowda isticmaalidiisa.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ],
    [
     "Diblomaasiyiinta ayaa sheegay inay heleen hubniin la’aan ku filan dastuurka Afghanistan oo ay ku go’aamiyaan ku celinta marxaladda ugu dambeysay ee doorashadda in loo baahneen.",
     "Diplomats said that they had found enough ambiguity in the Afghan constitution to determine the runoff as unnecessary."
    ]
   ],
   "drills": [
    [
     "Say in Somali, in plain speech: What did he say?",
     [
      "Muxuu sheegay?",
      "Muxuu yidhi?"
     ]
    ],
    [
     "Say in Somali: Booliska ayaa sheegay … (Police said that they are investigating the accident): the US Navy also said they were investigating the incident.",
     [
      "Ciidamada Maraykanka ee badda ayaa iyana sheegay inay baadhayaan shilka."
     ]
    ],
    [
     "Say in Somali: waxay ka codsadeen mudaaharaadayaasha (they asked the protesters).",
     [
      "waxay ka codsadeen mudaaharaadayaasha"
     ]
    ],
    [
     "Say in Somali: Mrs. Kirchner announced her intention to run for president (start: Mrs. Kirchner waxay ku dhawaaqday).",
     [
      "Mrs. Kirchner waxay ku dhawaaqday inay u tartamayso madaxwaynaha"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Warbixin rasmi ah",
   "lines": [
    [
     "A",
     "Muxuu sheegay?",
     "What did he say?"
    ],
    [
     "B",
     "Mudane Costello wuxuu yiri Australia waa in ay bilowda isticmaalidiisa.",
     "Mr Costello said Australia should pursue its use."
    ],
    [
     "A",
     "Maxay sheegeen booliska?",
     "What did the police say?"
    ],
    [
     "B",
     "Booliska ayaa sheegay inay baadhayaan shilka.",
     "The police said they are investigating the incident."
    ],
    [
     "A",
     "Mrs. Kirchner maxay sheegtay?",
     "What did Mrs. Kirchner say?"
    ],
    [
     "B",
     "Mrs. Kirchner waxay ku dhawaaqday inay u tartamayso madaxwaynaha.",
     "Mrs. Kirchner announced her intention to run for president."
    ]
   ],
   "qs": [
    {
     "q": "What did Mrs. Kirchner announce?",
     "a": [
      "That she would run for president"
     ]
    },
    {
     "q": "Who said Australia should pursue its use?",
     "a": [
      "Mr Costello"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "Talking to a friend, you ask what someone just said.",
    "criteria": [
     "Uses the plain everyday question form with sheegay",
     "Asks what he said"
    ],
    "model": [
     "Muxuu sheegay?",
     "What did he say?"
    ],
    "evidence": [
     "Muxuu sheegay?",
     "What did he say?"
    ]
   },
   {
    "prompt": "You are writing a report and must say that Mr Costello stated that when nuclear power generation becomes economically viable, Australia should pursue its use.",
    "criteria": [
     "Places the title Mudane before the name",
     "Introduces the statement with wuxuu yiri"
    ],
    "model": [
     "Mudane Costello wuxuu yiri awooda soo saarida nukliyeerka ay noqoneyso dhaqaale ahaan guuleysan kara, Australia waa in ay bilowda isticmaalidiisa.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ],
    "evidence": [
     "Mudane Costello wuxuu yiri awooda soo saarida nukliyeerka ay noqoneyso dhaqaale ahaan guuleysan kara, Australia waa in ay bilowda isticmaalidiisa.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Informal commands and formal written instructions: register",
  "goal": "Tell a spoken order from the formal written wording of a rule or advice.",
  "can": [
   "Give a spoken order: Gurigaada joog",
   "State a written rule with waa in … : Ogolaansha waa in codsadaa mar hore",
   "Give formal advice with horey ka sii hubso"
  ],
  "words": [
   [
    "ogolaansha",
    "the permit, permission",
    "n"
   ],
   [
    "codsadaa",
    "you request",
    "v"
   ],
   [
    "fasax",
    "permit, leave",
    "n"
   ],
   [
    "heysata",
    "you have",
    "v"
   ],
   [
    "habeen",
    "night",
    "n"
   ],
   [
    "joogto",
    "you stay",
    "v"
   ],
   [
    "hubso",
    "check",
    "v"
   ],
   [
    "ogolyahay",
    "is allowed",
    "v"
   ],
   [
    "duubto",
    "you film",
    "v"
   ],
   [
    "shatiyada",
    "the licences",
    "n"
   ],
   [
    "dheeraadka",
    "additional",
    "adj"
   ],
   [
    "kamarada",
    "the camera",
    "n"
   ]
  ],
  "grammar": {
   "title": "Informal commands and formal written instructions",
   "summary": "Gurigaada joog is a spoken order; Ogolaansha waa in codsadaa mar hore is how a written rule reads.",
   "body": [
    "A spoken order is short and direct, built on the verb and the thing: **Gurigaada joog** (Stay home). It is what you say to someone at the same moment.",
    "A written rule states what is required with **waa in** (it must be that): **Ogolaansha waa in codsadaa mar hore. Waa in aad fasax u heysata in aad habeen joogto Sirena** (Permits must be reserved in advance. You must have a permit to stay overnight at Sirena). The required action follows **in**.",
    "Formal advice often opens with a condition and a careful instruction: **Hadii aad adeegsanayso kamarada duusha, horey ka sii hubso waxa laguu ogolyahay inaad duubto iyo ogolaanshiyaha ama shatiyada dheeraadka ah ee layska rabo** (If using a drone, check well in advance as to what you are allowed to film and what permits or additional licensing are required).",
    "Compare this with the personal obligation in speech, **Waa inaad qaadataa jaakadeyda** (You have to take in my jacket): the written rules speak to any reader, while speech addresses one person. Use waa in plus a clause in notices and manuals, a plain order with friends."
   ],
   "ex": [
    [
     "Gurigaada joog.",
     "Stay home."
    ],
    [
     "Waa inaad qaadataa jaakadeyda.",
     "You have to take in my jacket."
    ],
    [
     "Ogolaansha waa in codsadaa mar hore. Waa in aad fasax u heysata in aad habeen joogto Sirena.",
     "Permits must be reserved in advance. You must have a permit to stay overnight at Sirena."
    ],
    [
     "Hadii aad adeegsanayso kamarada duusha, horey ka sii hubso waxa laguu ogolyahay inaad duubto iyo ogolaanshiyaha ama shatiyada dheeraadka ah ee layska rabo.",
     "If using a drone, check well in advance as to what you are allowed to film and what permits or additional licensing are required."
    ]
   ],
   "drills": [
    [
     "Say in Somali, as a spoken order: Stay home.",
     [
      "Gurigaada joog."
     ]
    ],
    [
     "Say in Somali: You have to take in my jacket.",
     [
      "Waa inaad qaadataa jaakadeyda."
     ]
    ],
    [
     "Say in Somali, as a written rule: Permits must be reserved in advance.",
     [
      "Ogolaansha waa in codsadaa mar hore."
     ]
    ],
    [
     "Say in Somali: check well in advance.",
     [
      "horey ka sii hubso"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Xeerar iyo fasaxyo",
   "lines": [
    [
     "A",
     "Gurigaada joog.",
     "Stay home."
    ],
    [
     "B",
     "Waa inaad qaadataa jaakadeyda.",
     "You have to take in my jacket."
    ],
    [
     "A",
     "Ogolaansha waa in codsadaa mar hore.",
     "Permits must be reserved in advance."
    ],
    [
     "B",
     "Waa in aad fasax u heysata.",
     "You must have a permit."
    ],
    [
     "A",
     "Hadii aad adeegsanayso kamarada duusha, horey ka sii hubso.",
     "If using a drone, check well in advance."
    ],
    [
     "B",
     "Waa inaad qaadataa jaakadeyda.",
     "You have to take in my jacket."
    ]
   ],
   "qs": [
    {
     "q": "What must be requested in advance?",
     "a": [
      "Permits",
      "The permit"
     ]
    },
    {
     "q": "What must you check before using a drone?",
     "a": [
      "What you are allowed to film and which permits are required"
     ]
    }
   ]
  },
  "text": {
   "title": "Xeerarka goobta",
   "kind": "Article",
   "paras": [
    [
     "Ogolaansha waa in codsadaa mar hore. Waa in aad fasax u heysata in aad habeen joogto Sirena.",
     "Permits must be reserved in advance. You must have a permit to stay overnight at Sirena."
    ],
    [
     "Hadii aad adeegsanayso kamarada duusha, horey ka sii hubso waxa laguu ogolyahay inaad duubto iyo ogolaanshiyaha ama shatiyada dheeraadka ah ee layska rabo.",
     "If using a drone, check well in advance as to what you are allowed to film and what permits or additional licensing are required."
    ],
    [
     "Waa inaad qaadataa jaakadeyda.",
     "You have to take in my jacket."
    ]
   ],
   "qs": [
    {
     "q": "What must you have to stay overnight at Sirena?",
     "a": [
      "A permit"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are with a friend at the same moment and tell them to stay home.",
    "criteria": [
     "Uses a short direct spoken order",
     "Does not use the written waa in construction"
    ],
    "model": [
     "Gurigaada joog.",
     "Stay home."
    ],
    "evidence": [
     "Gurigaada joog.",
     "Stay home."
    ]
   },
   {
    "prompt": "You are writing a notice for all readers saying that permits must be reserved in advance and that a permit is needed to stay overnight at Sirena.",
    "criteria": [
     "States each requirement with waa in",
     "Addresses any reader rather than giving a one-person spoken order"
    ],
    "model": [
     "Ogolaansha waa in codsadaa mar hore. Waa in aad fasax u heysata in aad habeen joogto Sirena.",
     "Permits must be reserved in advance. You must have a permit to stay overnight at Sirena."
    ],
    "evidence": [
     "Ogolaansha waa in codsadaa mar hore. Waa in aad fasax u heysata in aad habeen joogto Sirena.",
     "Permits must be reserved in advance. You must have a permit to stay overnight at Sirena."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Describing figures: boqolkiiba, kaalinta, milyan, ka hor",
  "goal": "Report a percentage, a rank, a large number and an age in time with attested patterns.",
  "can": [
   "Say 32 boqolkiiba and kaalinta labaad",
   "Say In ka badan afar milyan oo qof for over four million people",
   "Say milyan sannadood ka hor for million years ago"
  ],
  "words": [
   [
    "boqolkiiba",
    "percent",
    "n"
   ],
   [
    "kaalinta",
    "the position",
    "n"
   ],
   [
    "labaad",
    "second",
    "adj"
   ],
   [
    "saddexaad",
    "third",
    "adj"
   ],
   [
    "milyan",
    "million",
    "num"
   ],
   [
    "sannadood",
    "years",
    "n"
   ],
   [
    "dhibcood",
    "points",
    "n"
   ],
   [
    "danbeeya",
    "behind",
    "adj"
   ],
   [
    "horeeya",
    "ahead",
    "adj"
   ],
   [
    "afar",
    "four",
    "num"
   ],
   [
    "qiime",
    "price, fee",
    "n"
   ],
   [
    "jirka",
    "aged",
    "adj"
   ],
   [
    "ilaa",
    "up to",
    "prep"
   ],
   [
    "afhayeenkii",
    "the speaker",
    "n"
   ]
  ],
  "grammar": {
   "title": "Precise description of figures and ranks",
   "summary": "Kaalinta labaad ku soo galay 32 boqolkiiba means came in second with 32 percent.",
   "body": [
    "A percentage uses the number and **boqolkiiba**: **Afhayeenkii hore Aqalka New Gingrich ayaa kaalinta labaad ku soo galay 32 boqolkiiba** (Former U.S. Speaker of the House Newt Gingrich came in second with 32 percent). The rank is **kaalinta labaad** (second place).",
    "Larger ranks and gaps are listed with **kaalinta saddexaad** (in third) and a distance: **Kaalinta saddexaad, Hamlin ayaa labaatan dhibcood danbeeya, balse shan ka horeeya Bowyer** (In third, Hamlin is twenty points behind, but five ahead of Bowyer). **Danbeeya** is behind and **ka horeeya** is ahead.",
    "\"More than\" a number is **In ka badan** followed by the figure: **In ka badan afar milyan oo qof ayaa aaday Rome si ay uga qayb galaan aaska** (Over four million people went to Rome to attend the funeral). The linking word **oo** joins the number to the noun.",
    "Time before now uses **ka hor** after the unit: **4.2-3.9 milyan sannadood ka hor** and **ilaa iyo 7 milyan oo sannadood ka hor** (as early as seven million years ago) in the Australopithecus sentence. A price or fee is given after **qiime**: **qiime lagu sheegay £27 milyan** (a reported fee of £27 million)."
   ],
   "ex": [
    [
     "Afhayeenkii hore Aqalka New Gingrich ayaa kaalinta labaad ku soo galay 32 boqolkiiba.",
     "Former U.S. Speaker of the House Newt Gingrich came in second with 32 percent."
    ],
    [
     "In ka badan afar milyan oo qof ayaa aaday Rome si ay uga qayb galaan aaska.",
     "Over four million people went to Rome to attend the funeral."
    ],
    [
     "Kaalinta saddexaad, Hamlin ayaa labaatan dhibcood danbeeya, balse shan ka horeeya Bowyer. Kahne iyo Truex, Jr. iyana waxay ku jiraan kaalinta shanaad iyo lixaad siday u kala horeeyaan iyagoo kala wata 2,220 iyo 2,207 dhibcood.",
     "In third, Hamlin is twenty points behind, but five ahead of Bowyer. Kahne and Truex, Jr. are fifth and sixth respectively with 2,220 and 2,207 points."
    ],
    [
     "21 sannadood jirka Ciise waxa uu ku biiray Manchester City sannadkii hore Janaayo 2017 isagoo ugaga yimu kooxda Reer Baraasiil ee Palmeiras qiime lagu sheegay £27 milyan.",
     "21-year-old Jesus joined Manchester City last year in January 2017 from Brazilian club Palmeiras for a reported fee of £27 million."
    ],
    [
     "Laba lugood ku socdayaasha ayaa laga helay hadhaada Australopithecus ee 4.2-3.9 milyan sannadood ka hor, in kastoo laga yaabo in Sahelanthropus ay laba lugood ku socdeen ilaa iyo 7 milyan oo sannadood ka hor.",
     "Bipedal specializations are found in Australopithecus fossils from 4.2-3.9 million years ago, although Sahelanthropus may have walked on two legs as early as seven million years ago."
    ]
   ],
   "drills": [
    [
     "Say in Somali: came in second with 32 percent.",
     [
      "kaalinta labaad ku soo galay 32 boqolkiiba"
     ]
    ],
    [
     "Say in Somali: Over four million people.",
     [
      "In ka badan afar milyan oo qof"
     ]
    ],
    [
     "Say in Somali: In third.",
     [
      "Kaalinta saddexaad"
     ]
    ],
    [
     "Say in Somali: twenty points behind.",
     [
      "labaatan dhibcood danbeeya"
     ]
    ],
    [
     "Say in Somali: five ahead of Bowyer.",
     [
      "shan ka horeeya Bowyer"
     ]
    ],
    [
     "Say in Somali: as early as seven million years ago.",
     [
      "ilaa iyo 7 milyan oo sannadood ka hor"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tirooyin",
   "lines": [
    [
     "A",
     "Kaalinta immisaad ku soo galay?",
     "What position did he come in?"
    ],
    [
     "B",
     "Kaalinta labaad ku soo galay 32 boqolkiiba.",
     "He came in second with 32 percent."
    ],
    [
     "A",
     "Immisa qof ayaa aaday Rome?",
     "How many people went to Rome?"
    ],
    [
     "B",
     "In ka badan afar milyan oo qof ayaa aaday Rome.",
     "Over four million people went to Rome."
    ],
    [
     "A",
     "Kaalinta saddexaad?",
     "In third?"
    ],
    [
     "B",
     "Hamlin ayaa labaatan dhibcood danbeeya.",
     "Hamlin is twenty points behind."
    ]
   ],
   "qs": [
    {
     "q": "What percentage did the second-placed candidate get?",
     "a": [
      "32 percent"
     ]
    },
    {
     "q": "How many people went to Rome?",
     "a": [
      "Over four million"
     ]
    }
   ]
  },
  "text": {
   "title": "Tirooyin iyo kaalmo",
   "kind": "Article",
   "paras": [
    [
     "Afhayeenkii hore Aqalka New Gingrich ayaa kaalinta labaad ku soo galay 32 boqolkiiba.",
     "Former U.S. Speaker of the House Newt Gingrich came in second with 32 percent."
    ],
    [
     "In ka badan afar milyan oo qof ayaa aaday Rome si ay uga qayb galaan aaska.",
     "Over four million people went to Rome to attend the funeral."
    ],
    [
     "Kaalinta saddexaad, Hamlin ayaa labaatan dhibcood danbeeya, balse shan ka horeeya Bowyer. Kahne iyo Truex, Jr. iyana waxay ku jiraan kaalinta shanaad iyo lixaad siday u kala horeeyaan iyagoo kala wata 2,220 iyo 2,207 dhibcood.",
     "In third, Hamlin is twenty points behind, but five ahead of Bowyer. Kahne and Truex, Jr. are fifth and sixth respectively with 2,220 and 2,207 points."
    ]
   ],
   "qs": [
    {
     "q": "How many points separate Hamlin from the leader of third place?",
     "a": [
      "Twenty behind"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences reporting figures: a percentage and a rank, a large number of people, and how many points one person is behind. Use boqolkiiba, kaalinta and milyan. Aim for about 80 words if you can; short and correct is better than long.",
   "sub": "A good answer gives a rank with kaalinta, a share with boqolkiiba, a large number with In ka badan … milyan and a gap with dhibcood.",
   "use": [
    "boqolkiiba",
    "milyan"
   ],
   "model": [
    "Afhayeenkii hore Aqalka New Gingrich ayaa kaalinta labaad ku soo galay 32 boqolkiiba. In ka badan afar milyan oo qof ayaa aaday Rome si ay uga qayb galaan aaska. Kaalinta saddexaad, Hamlin ayaa labaatan dhibcood danbeeya, balse shan ka horeeya Bowyer.",
    "The model combines a share, a large count and a gap in three attested sentences."
   ]
  }
 }
]);
