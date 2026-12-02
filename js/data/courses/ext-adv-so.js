import { advBlock } from './_adv.js';

// Somali B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SO = advBlock('so', 25, [
 {
  "level": "A2",
  "title": "Sidee bay u egtahay? Describing people and places",
  "goal": "Describe where you were born, where you live and what people and places look like.",
  "can": [
   "Say what someone looks like with u eg (Waxay u egtahay hooyadeed)",
   "Say where you live with ku nool (Ma magaalaad ku nooshahay?)",
   "Say where a place is with ku taal and ku yaal"
  ],
  "words": [
   [
    "u eg",
    "look like, resemble",
    "phrase"
   ],
   [
    "ku nool",
    "living in",
    "phrase"
   ],
   [
    "jasiirad",
    "island",
    "n"
   ],
   [
    "xeebta",
    "the coast, the beach",
    "n"
   ],
   [
    "buur",
    "mountain",
    "n"
   ],
   [
    "quruxsan",
    "beautiful",
    "adj"
   ],
   [
    "qurux badan",
    "very beautiful",
    "phrase"
   ],
   [
    "dheer",
    "tall, long",
    "adj"
   ],
   [
    "gaaban",
    "short",
    "adj"
   ],
   [
    "caan",
    "famous",
    "adj"
   ],
   [
    "dal",
    "country",
    "n"
   ],
   [
    "ku taal",
    "is located (feminine noun)",
    "phrase"
   ],
   [
    "ku yaal",
    "is located (masculine or plural noun)",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Describing with u eg, ku nool and ku taal",
   "summary": "Use u eg to say what something looks like: Way ka caqli badan tahay sida ay u egtahay (She's a lot smarter than she looks).",
   "body": [
    "To say what someone or something looks like, Somali uses **u eg** (resemble, look like). The little word **u** comes first and the thing compared stands before it: **Dhirtan ayaa u eg geedka qumbaha** (These plants look like a palm tree). Like a verb, it takes person endings: **sida ay u egtahay** (how she looks), and for they **u eeg yihiin**, as in **Waxay u eeg yihiin qollaal** (They looked like rooms); the spelling eeg also occurs.",
    "**ku nool** means living in. The particle **ku** (in) points to the place, and the ending shows the person: **Ma magaalaad ku nooshahay?** (Do you live in a city?) uses **nooshahay** for you; for I the form is **noolahay**, so Waxaan ku noolahay magaalo weyn means I live in a big city.",
    "To say where a place or thing is, use **ku taal** with feminine nouns and **ku yaal** with masculine and plural nouns. Compare **bangiga keli oo ku yaalo jasiiradda** (the only bank, which is on the island) with **Kashiwazaki Kariwa ee ku taalo Niigata** (the plant located in Niigata): bangi is masculine, warshad (plant) is feminine. Inside a relative clause the forms end in -o.",
    "Adjectives follow the noun (WALS: Noun-Adjective): **Waa nin xun** (He is a bad man). To add a second description, join it with **oo**: **magaalo qurux badan oo leh xeeb weyn** (a beautiful town with a big beach), where **oo leh** means which has."
   ],
   "ex": [
    [
     "Way ka caqli badan tahay sida ay u egtahay.",
     "She's a lot smarter than she looks."
    ],
    [
     "Ma magaalaad ku nooshahay?",
     "Do you live in a city?"
    ],
    [
     "Ayslaan waa jasiirad.",
     "Iceland is an island."
    ],
    [
     "Waxaan ku dhashay magaalo.",
     "I was born in a city."
    ],
    [
     "Waa nin xun.",
     "He is a bad man."
    ]
   ],
   "drills": [
    [
     "Say in Somali: Iceland is an island.",
     [
      "Ayslaan waa jasiirad."
     ]
    ],
    [
     "Ask a friend in Somali: Do you live in a city?",
     [
      "Ma magaalaad ku nooshahay?"
     ]
    ],
    [
     "Say in Somali: I was born in a city.",
     [
      "Waxaan ku dhashay magaalo."
     ]
    ],
    [
     "Say in Somali: I live in a big city.",
     [
      "Waxaan ku noolahay magaalo weyn."
     ]
    ],
    [
     "Say in Somali: She looks like her mother.",
     [
      "Waxay u egtahay hooyadeed."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Magaaladaada",
   "lines": [
    [
     "A",
     "Xaggaad ku dhalatay?",
     "Where were you born?"
    ],
    [
     "B",
     "Waxaan ku dhashay magaalo yar oo ku taal xeebta.",
     "I was born in a small town on the coast."
    ],
    [
     "A",
     "Halkaas ma weli ku nooshahay?",
     "Do you still live there?"
    ],
    [
     "B",
     "Maya, hadda waxaan ku noolahay magaalo weyn.",
     "No, now I live in a big city."
    ],
    [
     "A",
     "Magaaladaada yar sidee bay u egtahay?",
     "What does your small town look like?"
    ],
    [
     "B",
     "Waa magaalo qurux badan oo leh xeeb weyn.",
     "It is a very beautiful town with a big beach."
    ],
    [
     "A",
     "Adiga, ma u egtahay aabbahaa?",
     "And you, do you look like your father?"
    ],
    [
     "B",
     "Haa, waxaan u egahay aabbahay.",
     "Yes, I look like my father."
    ]
   ],
   "qs": [
    {
     "q": "Where was B born?",
     "a": [
      "In a small town on the coast",
      "in a small town",
      "on the coast"
     ]
    },
    {
     "q": "Who does B look like?",
     "a": [
      "Their father",
      "B's father",
      "his father",
      "her father"
     ]
    }
   ]
  },
  "text": {
   "title": "Meelo caan ah",
   "kind": "Article",
   "paras": [
    [
     "Ayslaan waa jasiirad. Waa dal qabow. Dad yar ayaa ku nool.",
     "Iceland is an island. It is a cold country. Few people live there."
    ],
    [
     "Anta aartika waa meesha ugu qaboow Dhulka, waxayna ku wareegsan tahay Cidhifka Koonfureed. Waa meel baraf badan.",
     "Antarctica is the coldest place on Earth, and surrounds the South Pole. It is a place with a lot of snow."
    ],
    [
     "Burj Khalifa waa dhismaha hadda adduunka ugu dheer. Dhismahan dheer wuxuu ku yaal magaalo weyn.",
     "Burj Khalifa is currently the tallest skyscraper in the world. This tall building is in a big city."
    ]
   ],
   "qs": [
    {
     "q": "What kind of place is Iceland?",
     "a": [
      "An island",
      "a cold island",
      "a cold country"
     ]
    },
    {
     "q": "What is the coldest place on Earth?",
     "a": [
      "Antarctica"
     ]
    },
    {
     "q": "What is Burj Khalifa?",
     "a": [
      "The tallest building in the world",
      "the tallest skyscraper in the world",
      "a skyscraper"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short description of the town where you were born and the place where you live now. Say where each place is, what it looks like, and who in your family you look like.",
   "sub": "A good answer uses ku dhashay and ku nool for places, ku taal or ku yaal for location, adjectives after the noun, and u eg for resemblance.",
   "use": [
    "ku nool",
    "quruxsan",
    "ku taal"
   ],
   "model": [
    "Waxaan ku dhashay magaalo yar oo ku taal xeebta. Waa magaalo quruxsan oo leh xeeb weyn. Hadda waxaan ku noolahay magaalo weyn. Magaaladan waxaa ku nool dad badan. Waxaan u egahay aabbahay, walaashayna waxay u egtahay hooyaday.",
    "The model moves from birthplace to present home and ends with family resemblance using u eg."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Wuxuu sheegay in…: reporting what people said",
  "goal": "Report what someone said or announced, including negative statements, and ask what was said.",
  "can": [
   "Report a statement with sheegay / sheegtay in … (Booliska ayaa sheegay inay baadhayaan shilka)",
   "Choose inuu, inay or inaan for the reported subject",
   "Ask Muxuu yidhi? and Maxaad sheegtay?"
  ],
  "words": [
   [
    "sheegay",
    "said, told (he; reduced form)",
    "v"
   ],
   [
    "sheegtay",
    "said, told (she)",
    "v"
   ],
   [
    "yidhi",
    "said (before a quotation)",
    "v"
   ],
   [
    "warbixin",
    "report",
    "n"
   ],
   [
    "booliska",
    "the police",
    "n"
   ],
   [
    "shil",
    "accident",
    "n"
   ],
   [
    "dhaawac",
    "injury",
    "n"
   ],
   [
    "wararka",
    "the news",
    "n"
   ],
   [
    "weydii",
    "ask",
    "v"
   ],
   [
    "jawaab",
    "answer",
    "n"
   ],
   [
    "su'aal",
    "question",
    "n"
   ],
   [
    "inay",
    "that they, that she",
    "conj"
   ],
   [
    "inuu",
    "that he",
    "conj"
   ]
  ],
  "grammar": {
   "title": "Reporting statements with sheeg and in",
   "summary": "Report a statement with sheegay in: Ciidamada Maraykanka ee badda ayaa iyana sheegay inay baadhayaan shilka (The US Navy also said they were investigating the incident).",
   "body": [
    "To report what someone said, Somali uses the verb **sheeg** (say, tell) followed by a clause that begins with **in** (that). The subject of the reported clause is joined to **in** as a short pronoun: **inay** (that they, that she), **inuu** (that he), **inaan** (that I, that we). Example: **Ciidamada Maraykanka ee badda ayaa iyana sheegay inay baadhayaan shilka** (The US Navy also said they were investigating the incident).",
    "The form of sheeg depends on the speaker. After a subject marked with **ayaa** the verb takes a short form, so a plural subject still has **sheegay**, as in the example above; a feminine subject has **sheegtay**: **NHK ayaa sidoo kale sheegtay in warshadda … ay si caadi ah u shaqaynaysay** (NHK also reported that the plant was operating normally). With **waxay** the plural form appears: **Booliska waxa ay sheegen** (Police said).",
    "To report a negative statement, use **inaanay** (that … not) with the negative verb: **wuxu sheegay inaanay jirin wax dhaawac ah** (said that there were no damages). The ending -in on **jirin** marks the negative.",
    "For a direct quotation Somali often uses **yidhi** (said): **Wuu sii socday oo yidhi, \"Kiiskani waa khatar.\"** (He went on to say, \"This case is serious.\"). To ask what was said, use **Muxuu yidhi?** or **Muxuu sheegay?** (What did he say?) and, to a woman or to you, **Maxaad sheegtay?** (What did you say?)."
   ],
   "ex": [
    [
     "Ciidamada Maraykanka ee badda ayaa iyana sheegay inay baadhayaan shilka.",
     "The US Navy also said they were investigating the incident."
    ],
    [
     "NHK ayaa sidoo kale sheegtay in warshadda quwadda nukliyeerka Kashiwazaki Kariwa ee ku taalo Niigata ay si caadi ah u shaqaynaysay.",
     "NHK also reported that the Kashiwazaki Kariwa nuclear power plant in Niigata prefecture was operating normally."
    ],
    [
     "Xafiiska maareynta arimaha gargaarka ah ee Nothern Marianas wuxu sheegay inaanay jirin wax dhaawac ah oo dalka laga soo sheegay.",
     "The Northern Marianas emergency management office said that there were no damages reported in the nation."
    ],
    [
     "Muxuu yidhi?",
     "What did he say?"
    ],
    [
     "Maxaad sheegtay?",
     "What did you say?"
    ]
   ],
   "drills": [
    [
     "Ask in Somali: What did he say?",
     [
      "Muxuu yidhi?",
      "Muxuu sheegay?"
     ]
    ],
    [
     "Ask in Somali: What did you say?",
     [
      "Maxaad sheegtay?"
     ]
    ],
    [
     "Say in Somali: The police said they were investigating the accident.",
     [
      "Booliska ayaa sheegay inay baadhayaan shilka."
     ]
    ],
    [
     "Say in Somali: He said that he was tired.",
     [
      "Wuxuu sheegay inuu daallan yahay."
     ]
    ],
    [
     "Say in Somali: She said that she was tired.",
     [
      "Waxay sheegtay inay daallan tahay."
     ]
    ],
    [
     "Say in Somali: They said there were no injuries.",
     [
      "Waxay sheegeen inaanay jirin wax dhaawac ah."
     ]
    ]
   ],
   "mistake": [
    "Wuxuu sheegay inay daallan yahay.",
    "Wuxuu sheegay inuu daallan yahay.",
    "The pronoun joined to in must match the reported subject: inuu for he, inay for she or they."
   ]
  },
  "dialogue": {
   "title": "Shilka",
   "lines": [
    [
     "A",
     "Maxaa dhacay?",
     "What happened?"
    ],
    [
     "B",
     "Shil baa dhacay. Booliska ayaa sheegay inay baadhayaan shilka.",
     "There was an accident. The police said they were investigating the accident."
    ],
    [
     "A",
     "Darawalku muxuu yidhi?",
     "What did the driver say?"
    ],
    [
     "B",
     "Wuxuu sheegay inuu daallan yahay.",
     "He said that he was tired."
    ],
    [
     "A",
     "Dhaawac ma jiraa?",
     "Is anyone injured?"
    ],
    [
     "B",
     "Maya. Waxay sheegeen inaanay jirin wax dhaawac ah.",
     "No. They said there were no injuries."
    ],
    [
     "A",
     "Wararku maxay sheegeen?",
     "What did the news say?"
    ],
    [
     "B",
     "Waxay sheegeen in shilku dhacay shalay.",
     "They said that the accident happened yesterday."
    ]
   ],
   "qs": [
    {
     "q": "Who is investigating the accident?",
     "a": [
      "The police",
      "police"
     ]
    },
    {
     "q": "What did the driver say?",
     "a": [
      "That he was tired",
      "he was tired"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Haddii aad timaaddo…: real conditions",
  "goal": "Talk about real possibilities and their results with haddii and the -o verb form.",
  "can": [
   "Open a condition with haddii, hadaad (Haddii roob da'o, …)",
   "Use the -o form in the if-clause (noqoto, gudubto, haysato)",
   "Put the result in the future or with karaa (waan heli doonaa, loo heli karaa)"
  ],
  "words": [
   [
    "hadaad",
    "if you",
    "conj"
   ],
   [
    "gudub",
    "cross",
    "v"
   ],
   [
    "buundada",
    "the bridge",
    "n"
   ],
   [
    "heli",
    "get, find",
    "v"
   ],
   [
    "suurto gal",
    "possible",
    "adj"
   ],
   [
    "cabbitaanka",
    "drinking; the drink",
    "n"
   ],
   [
    "biyaha",
    "the water",
    "n"
   ],
   [
    "haysato",
    "you have (in an if-clause)",
    "v"
   ],
   [
    "waqti",
    "time",
    "n"
   ],
   [
    "ganacsi",
    "trade, commerce",
    "n"
   ],
   [
    "noqoto",
    "becomes (in an if-clause)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Real conditions with haddii",
   "summary": "Haddii opens a real condition: Haddii ay noqoto ganacsi, waan heli doonaa (If it becomes commercial, we should have it).",
   "body": [
    "**haddii** (if) opens a condition that can really happen. The if-clause usually comes first, then a comma, then the result: **Haddii ay noqoto ganacsi, waan heli doonaa** (If it becomes commercial, we should have it). Somali verbs stand at the end of their clause (WALS: SOV), so each clause ends in its own verb.",
    "In the if-clause the verb does not end in -aa as in a plain statement but in **-o**: **noqoto** (becomes), **gudubto** (you cross), **baqdo** (you are afraid), **haysato** (you have). Compare **kuwa caagadahana si hawl yarbaa loo heli karaa hadii aad baqdo** (bottled water is easy to find if you are fearful).",
    "**haddii aad** is often written together as **hadaad**, and the spellings **hadii** and **haddi** also occur: **Gaadhi xero ka dhigashadu waxay suurto gal tahay hadaad haysato gaari wayn** (Car camping is possible if you have a large car) and **Waxa aad loo huba in aad qoyneyso haddi aad gudubto buundada** (You are guaranteed to get wet if you cross the bridge). Here the if-clause comes second, which is also possible.",
    "The result clause uses the forms you already know: the future with **doonaa** (**waan heli doonaa**), ability with **karaa** (**loo heli karaa**, can be found), or a plain statement (**waxay suurto gal tahay**, it is possible)."
   ],
   "ex": [
    [
     "Haddii ay noqoto ganacsi, waan heli doonaa.",
     "If it becomes commercial, we should have it."
    ],
    [
     "Biyaha qasabada ee deegaanku aad bay ugu habboon yihiin cabbitaanka, kuwa caagadahana si hawl yarbaa loo heli karaa hadii aad baqdo.",
     "The local tap water is perfectly safe to drink, but bottled water is easy to find if you are fearful."
    ],
    [
     "Waxa aad loo huba in aad qoyneyso haddi aad gudubto buundada ama aad ku kor socoto biraha loo socdo biyaha buur ka soo dadanayo.",
     "You are guaranteed to get wet if you cross the bridge or walk along the trails winding near the Falls."
    ],
    [
     "Gaadhi xero ka dhigashadu waxay suurto gal tahay hadaad haysato gaari wayn, SUV, Sedan ama Station Wagon leh kuraasi la dejiyay.",
     "Car camping is possible if you have a large minivan, SUV, Sedan or Station Wagon with seats that lay down."
    ]
   ],
   "drills": [
    [
     "Say in Somali: If it rains, I will stay at home.",
     [
      "Haddii roob da'o, guriga ayaan joogi doonaa."
     ]
    ],
    [
     "Say in Somali: If I find time, I will come.",
     [
      "Haddii aan waqti helo, waan iman doonaa."
     ]
    ],
    [
     "Say in Somali: If you come, I will make you tea.",
     [
      "Haddii aad timaaddo, shaah ayaan kuu samayn doonaa."
     ]
    ],
    [
     "Say in Somali: If it becomes commercial, we should have it.",
     [
      "Haddii ay noqoto ganacsi, waan heli doonaa."
     ]
    ],
    [
     "Say in Somali: If I can't come, I will call you.",
     [
      "Haddii aan imaan waayo, waan ku soo wici doonaa."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Berri",
   "lines": [
    [
     "A",
     "Berri ma iman doontaa?",
     "Will you come tomorrow?"
    ],
    [
     "B",
     "Haddii aan waqti helo, waan iman doonaa.",
     "If I find time, I will come."
    ],
    [
     "A",
     "Haddii roob da'o, maxaad samayn doontaa?",
     "If it rains, what will you do?"
    ],
    [
     "B",
     "Haddii roob da'o, guriga ayaan joogi doonaa.",
     "If it rains, I will stay at home."
    ],
    [
     "A",
     "Haddii aad timaaddo, shaah ayaan kuu samayn doonaa.",
     "If you come, I will make you tea."
    ],
    [
     "B",
     "Mahadsanid. Haddii aan imaan waayo, waan ku soo wici doonaa.",
     "Thank you. If I can't come, I will call you."
    ]
   ],
   "qs": [
    {
     "q": "What will B do if it rains?",
     "a": [
      "Stay at home",
      "stay home"
     ]
    },
    {
     "q": "What will A do if B comes?",
     "a": [
      "Make tea",
      "make B tea",
      "make tea for B"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Markii aan gaadhay…: telling a story in order",
  "goal": "Tell what happened in order with marka hore, kadibna, markii, ka dib and kahor intaan.",
  "can": [
   "Order events with marka hore and kadibna",
   "Link events in time with markii (when) and ka dib (after)",
   "Say before with kahor intaan and the negative-looking verb (kahor intaanan guriga ku noqon)"
  ],
  "words": [
   [
    "markii",
    "when (in the past)",
    "conj"
   ],
   [
    "marka hore",
    "first, at first",
    "adv"
   ],
   [
    "kadibna",
    "and then",
    "adv"
   ],
   [
    "ka dib",
    "after",
    "prep"
   ],
   [
    "kahor",
    "before",
    "prep"
   ],
   [
    "suuqa",
    "the market",
    "n"
   ],
   [
    "dukaan",
    "shop",
    "n"
   ],
   [
    "istaagay",
    "stopped",
    "v"
   ],
   [
    "iibsaday",
    "bought",
    "v"
   ],
   [
    "khudaar",
    "vegetables",
    "n"
   ],
   [
    "hilib",
    "meat",
    "n"
   ],
   [
    "gaadhay",
    "reached, arrived at",
    "v"
   ]
  ],
  "grammar": {
   "title": "Sequencing past events",
   "summary": "Use markii for when: Markii sarkaalku yimi, ayuu gurigu qarxay (When the official arrived, the apartment exploded).",
   "body": [
    "**markii** (when) introduces a past event, and the main event follows after a comma: **Markii sarkaalku yimi, ayuu gurigu qarxay** (When the official arrived, the apartment exploded). The main clause often opens with a focus marker such as **ayuu**.",
    "**ka dib** (after) follows the noun it refers to: **Piquet Jr. Ayaa shaqada laga saaray taratanka Hungarian Grand Prix dhacay 2009 ka dib** (Piquet Jr. was sacked after the 2009 Hungarian Grand Prix). Before a verb it combines with **intuu**, **intaan** and similar forms: **Ka dib intuu u guuray caasimadda Catalan, Vidal ayaa kooxda u ciyaaray 49 ciyaar** (Since moving to the Catalan capital, Vidal had played 49 games for the club).",
    "**kahor** (before) also follows its noun, and before a verb Somali says **kahor intaan** with a verb in the negative-looking form ending in -in or the bare stem, even though the meaning is positive: **Qiyaastii toban daqiiqo kahor intaanu dagin** (about ten minutes before it was due to land). For I the pattern is **kahor intaanan guriga ku noqon** (before I went back home).",
    "To list steps, start with **marka hore** (first) and continue with **kadibna** (and then): **Marka hore shaah ayaan cabbay, kadibna waxaan aaday suuqa** (First I drank tea, and then I went to the market)."
   ],
   "ex": [
    [
     "Markii sarkaalku yimi, ayuu gurigu qarxay.",
     "When the official arrived, the apartment exploded."
    ],
    [
     "Piquet Jr. Ayaa shaqada laga saaray taratanka Hungarian Grand Prix dhacay 2009 ka dib.",
     "Piquet Jr. was sacked after the 2009 Hungarian Grand Prix."
    ],
    [
     "Ka dib intuu u guuray caasimadda Catalan, Vidal ayaa kooxda u ciyaaray 49 ciyaar.",
     "Since moving to the Catalan-capital, Vidal had played 49 games for the club."
    ],
    [
     "Qiyaastii toban daqiiqo kahor intaanu dagin wajihidiisa labaad ayaa la waayay.",
     "About ten minutes before it was due to land from its second approach it disappeared."
    ],
    [
     "Engiriiska ayaa helay waqti dheer oo nabad marka uu Danelaw dib u qabsaday.",
     "England had experienced a long period of peace after the reconquest of the Danelaw."
    ]
   ],
   "drills": [
    [
     "Say in Somali: First I drank tea, and then I went to the market.",
     [
      "Marka hore shaah ayaan cabbay, kadibna waxaan aaday suuqa."
     ]
    ],
    [
     "Say in Somali: When I reached the market, it rained.",
     [
      "Markii aan suuqa gaadhay, roob baa da'ay."
     ]
    ],
    [
     "Say in Somali: After the rain, I bought vegetables.",
     [
      "Roobka ka dib, waxaan iibsaday khudaar."
     ]
    ],
    [
     "Say in Somali: When the official arrived, the apartment exploded.",
     [
      "Markii sarkaalku yimi, ayuu gurigu qarxay."
     ]
    ],
    [
     "Say in Somali: Before I went back home, I spoke with my friend.",
     [
      "Kahor intaanan guriga ku noqon, saaxiibkay ayaan la hadlay."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Shalay maxaad samaysay?",
   "lines": [
    [
     "A",
     "Shalay maxaad samaysay?",
     "What did you do yesterday?"
    ],
    [
     "B",
     "Marka hore shaah ayaan cabbay, kadibna waxaan aaday suuqa.",
     "First I drank tea, and then I went to the market."
    ],
    [
     "A",
     "Markii aad suuqa gaadhay, maxaa dhacay?",
     "When you reached the market, what happened?"
    ],
    [
     "B",
     "Markii aan suuqa gaadhay, roob baa da'ay.",
     "When I reached the market, it rained."
    ],
    [
     "A",
     "Roobka ka dib maxaad iibsatay?",
     "After the rain, what did you buy?"
    ],
    [
     "B",
     "Roobka ka dib, waxaan iibsaday khudaar iyo hilib.",
     "After the rain, I bought vegetables and meat."
    ],
    [
     "A",
     "Kadibna guriga ma ku noqotay?",
     "And then did you go back home?"
    ],
    [
     "B",
     "Haa, laakiin kahor intaanan guriga ku noqon, saaxiibkay ayaan la hadlay.",
     "Yes, but before I went back home, I spoke with my friend."
    ]
   ],
   "qs": [
    {
     "q": "What did B do first?",
     "a": [
      "Drank tea",
      "drank some tea"
     ]
    },
    {
     "q": "What did B buy after the rain?",
     "a": [
      "Vegetables and meat",
      "vegetables",
      "meat"
     ]
    }
   ]
  },
  "text": {
   "title": "Maalin roob leh",
   "kind": "Story",
   "paras": [
    [
     "Shalay subax ayaan soo kacay. Marka hore, shaah ayaan cabbay, kadibna waxaan aaday suuqa.",
     "Yesterday I got up in the morning. First I drank tea, and then I went to the market."
    ],
    [
     "Markii aan suuqa gaadhay, roob baa da'ay. Waxaan galay dukaan yar, waxaanan sugay ilaa roobku istaagay.",
     "When I reached the market, it rained. I went into a small shop and waited until the rain stopped."
    ],
    [
     "Roobka ka dib, waxaan iibsaday khudaar iyo hilib. Kahor intaanan guriga ku noqon, saaxiibkay ayaan la hadlay.",
     "After the rain, I bought vegetables and meat. Before I went back home, I spoke with my friend."
    ]
   ],
   "qs": [
    {
     "q": "What happened when the narrator reached the market?",
     "a": [
      "It rained",
      "it started raining"
     ]
    },
    {
     "q": "Where did the narrator wait?",
     "a": [
      "In a small shop",
      "in a shop"
     ]
    },
    {
     "q": "What did the narrator do before going home?",
     "a": [
      "Spoke with a friend",
      "talked to a friend"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Weligaa ma tagtay…? Experiences so far",
  "goal": "Ask and say whether you have ever done something, what you have already done, and what has not happened yet.",
  "can": [
   "Ask Weligaa ma …? (Have you ever …?)",
   "Say never with weli- and a negative verb (Weligeen sidaas kumaanaan samayn)",
   "Use horey (already), wali (yet, still) and ilaa hadda (so far)"
  ],
  "words": [
   [
    "weligaa",
    "ever (you)",
    "adv"
   ],
   [
    "weligeen",
    "ever (we)",
    "adv"
   ],
   [
    "horey",
    "already, before",
    "adv"
   ],
   [
    "wali",
    "still, yet",
    "adv"
   ],
   [
    "ilaa hadda",
    "so far, until now",
    "phrase"
   ],
   [
    "dalxiis",
    "tourism, a holiday trip",
    "n"
   ],
   [
    "arag",
    "see",
    "v"
   ],
   [
    "jeer",
    "time, occasion (laba jeer, twice)",
    "n"
   ],
   [
    "fikrad",
    "idea",
    "n"
   ],
   [
    "soo socda",
    "next, coming",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Experiences and results with weli-, horey and wali",
   "summary": "Weli- with a negative verb means never: Weligeen sidaas kumaanaan samayn (We've never done it that way).",
   "body": [
    "Somali has no separate 'have done' tense (WALS: no grammatical perfective marking): the simple past covers both I did and I have done. **Horey ayaan ula hadlay iyada** means I've already spoken to her, with **horey** (already, before) carrying the sense of already.",
    "**weli-** (also spelled wali-) takes a possessive ending for the person: **weligeen** (we, ever), **waligiis** (he, ever), **weligaa** (you, ever). With a negative verb it means never: **Weligeen sidaas kumaanaan samayn** (We've never done it that way). Note the negative past: **kuma** plus the bare verb **samayn**, without the -ay ending.",
    "To ask Have you ever …?, put **weligaa** with a **ma** question in the past: **Weligaa ma tagtay Muqdisho?** (Have you ever been to Mogadishu?). The question particle **ma** works as in **Ma dareentay gariir?** (Did you feel a vibration?) (WALS: question particle).",
    "**wali** with a negative verb means not yet, and **ilaa hadda** means so far: **Kiisas H5N1 … ayaan wali xaqiijin** (Suspected cases of H5N1 remain unconfirmed) and **Maamuladu magaciisa ma yaqaaniin ilaa hadda** (His name is still unknown to authorities)."
   ],
   "ex": [
    [
     "Horey ayaan ula hadlay iyada.",
     "I've already spoken to her."
    ],
    [
     "Weligeen sidaas kumaanaan samayn.",
     "We've never done it that way."
    ],
    [
     "Tom si dhib yar waligiis guriga uma joogo Sabtiyada.",
     "Tom hardly ever stays home on Saturdays."
    ],
    [
     "Kiisas H5N1 looga shakisan yahay Kuraweeshiya iyo Dheemaak ayaan wali xaqiijin.",
     "Suspected cases of H5N1 in Croatia and Denmark remain unconfirmed."
    ],
    [
     "Dhawr la afduubeyaala ayaa la badbaadiyay ugu yaraana lix ayaa la xaqiijiyay inay dhinteen ilaa hadda.",
     "Several hostages have been rescued and at least six have been confirmed dead so far."
    ],
    [
     "Ma dareentay gariir?",
     "Did you feel a vibration?"
    ]
   ],
   "drills": [
    [
     "Say in Somali: I've already spoken to her.",
     [
      "Horey ayaan ula hadlay iyada."
     ]
    ],
    [
     "Say in Somali: We've never done it that way.",
     [
      "Weligeen sidaas kumaanaan samayn."
     ]
    ],
    [
     "Ask a friend in Somali: Have you ever been to Mogadishu?",
     [
      "Weligaa ma tagtay Muqdisho?",
      "Weligaa Muqdisho ma tagtay?"
     ]
    ],
    [
     "Say in Somali: I have never been to Mogadishu.",
     [
      "Weligay Muqdisho ma tagin."
     ]
    ],
    [
     "Say in Somali: I haven't read the book yet.",
     [
      "Buugga wali ma akhriyin."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Safarro",
   "lines": [
    [
     "A",
     "Weligaa ma tagtay Muqdisho?",
     "Have you ever been to Mogadishu?"
    ],
    [
     "B",
     "Haa, horey ayaan u tagay. Laba jeer ayaan tagay.",
     "Yes, I have been there before. I went twice."
    ],
    [
     "A",
     "Xeebta ma aragtay?",
     "Did you see the beach?"
    ],
    [
     "B",
     "Haa, waa xeeb aad u qurux badan. Adiguna?",
     "Yes, it is a very beautiful beach. And you?"
    ],
    [
     "A",
     "Aniga weligay Muqdisho ma tagin.",
     "I have never been to Mogadishu."
    ],
    [
     "B",
     "Wali ma tagin? Sanadka soo socda waan wada tagi karnaa.",
     "Not yet? Next year we can go together."
    ],
    [
     "A",
     "Waa fikrad wanaagsan!",
     "That's a good idea!"
    ]
   ],
   "qs": [
    {
     "q": "How many times has B been to Mogadishu?",
     "a": [
      "Twice",
      "two times"
     ]
    },
    {
     "q": "When could they go together?",
     "a": [
      "Next year"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph about your travels: a place you have already been to, what you saw there, a place you have never been to, and what you want to do next.",
   "sub": "A good answer uses horey for already, weligay with a negative verb for never, wali for not yet or still, and ilaa hadda for so far.",
   "use": [
    "horey",
    "ilaa hadda",
    "wali"
   ],
   "model": [
    "Horey ayaan u tagay Muqdisho, laba jeer. Waxaan arkay xeeb aad u qurux badan. Weligay Hargeysa ma tagin, laakiin sanadka soo socda waan tagi doonaa. Ilaa hadda dalxiis badan ma samayn. Wali waxaan doonayaa inaan arko dalal kale.",
    "The model contrasts places already visited with places never visited and closes with a plan."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Wuxuu u maleynayay in…: reported thoughts, beliefs and requests",
  "goal": "Report what people thought or believed, what they asked others to do, and what advice they gave.",
  "can": [
   "Report a thought with u maleyn in … (Tom wuxuu u maleynayay inaan guuleysan doonin)",
   "Report a belief with aaminsan and rumaysan",
   "Report a request with ka codso … inay … (ka codsadeen inay dib ugu noqdaan)"
  ],
  "words": [
   [
    "u maleynayay",
    "thought, was thinking",
    "v"
   ],
   [
    "aaminsan",
    "believing, convinced",
    "adj"
   ],
   [
    "rumaysan",
    "believe",
    "v"
   ],
   [
    "ka codsadeen",
    "asked, requested (they)",
    "v"
   ],
   [
    "talo",
    "advice",
    "n"
   ],
   [
    "maamulka",
    "the authorities, the administration",
    "n"
   ],
   [
    "ogolaansho",
    "permission, permit",
    "n"
   ],
   [
    "cilmi baadhisyada",
    "studies, research",
    "n"
   ],
   [
    "guuleysan",
    "win, succeed",
    "v"
   ],
   [
    "sug",
    "wait",
    "v"
   ]
  ],
  "grammar": {
   "title": "Reported thoughts, beliefs and requests",
   "summary": "Report a thought with u maleyn: Tom wuxuu u maleynayay inaan guuleysan doonin (Tom thought I might not win).",
   "body": [
    "Thinking is reported with **u maleyn** (think) and an **in** clause, just like speech: **Tom wuxuu u maleynayay inaan guuleysan doonin** (Tom thought I might not win). The ongoing form **maleynayay** presents the thought as a state, and the reported clause keeps its own negative future, **guuleysan doonin**.",
    "Belief is reported with **aaminsan** (believing) or **rumaysan** (believe). **aaminsan** behaves like an adjective and takes **yahay / yihiin**: **sida uu aaminsan yahay Dr. Moll** (as Dr. Moll believes), and **Cilmi baadhisyada qaar baa aaminsan in cuduradu …** (Some studies suggest that the disease …). **rumaysan** works the same way: **Bayltonoloojiyiin ayaa maanta rumaysan in koox dhaynasooro ah ay badbaadeen** (Many paleontologists today believe that one group of dinosaurs survived).",
    "A request is reported with **ka codso** (ask of): the person asked is marked with **ka**, and what they are asked to do follows in an **in** clause with the verb in **-aan / -o**: **booliisku waxay ka codsadeen mudaaharaadayaasha inay dib ugu noqdaan waddada laamiga** (the police asked the protesters to move back on to the pavement). With me, **i + ka** becomes **iga**: Waxay iga codsadeen inaan sugo (They asked me to wait).",
    "Advice uses **talo** (advice): **talo ka qaado** means take advice from: **Weli, waa inaad talo ka qaadato maamulka** (Still, take advice from authorities). The passive-like form **loogu talinaya** reports general advice: **4x4 ayaa si wayn loogu talinaya** (a 4x4 is highly advised)."
   ],
   "ex": [
    [
     "Tom wuxuu u maleynayay inaan guuleysan doonin.",
     "Tom thought I might not win."
    ],
    [
     "Bayltonoloojiyiin ayaa maanta rumaysan in koox dhaynasooro ah ay badbaadeen oo weli nool yihiin. Waxaynu u naqaanaa shimbiro.",
     "Many paleontologists today believe that one group of dinosaurs survived and is alive today. We call them birds."
    ],
    [
     "Markay ahayd 11:20, booliisku waxay ka codsadeen mudaaharaadayaasha inay dib ugu noqdaan waddada laamiga, iyaga oo sheegay inay u baahan yihiin isku dheelitiranka xaqa ay u leeyihin mudaaharadka iyo saxmadda taraafigga ee dhismaysa.",
     "At 11:20, the police asked the protesters to move back on to the pavement, stating that they needed to balance the right to protest with the traffic building up."
    ],
    [
     "Weli, waa inaad talo ka qaadato maamulka, adeecdo dhammaan calaamadaha, oo aad fiiro dhow u yeelato digniinaha badbaado.",
     "Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ],
    [
     "Dhowr bukaan ayaa la filayaa inay cudurka ka soo qaadeen cusbitaalka, sida uu aaminsan yahay Dr. Moll, ugu yaraa laba ka mid ah waxay ahaayeen shaqaalaha caafimaadka ee cusbitaalka.",
     "Some patients might have contracted the bug in the hospital, Dr. Moll thinks, and at least two were hospital health workers."
    ]
   ],
   "drills": [
    [
     "Say in Somali: Tom thought I might not win.",
     [
      "Tom wuxuu u maleynayay inaan guuleysan doonin."
     ]
    ],
    [
     "Say in Somali: I thought that he was tired.",
     [
      "Waxaan u maleynayay inuu daallan yahay."
     ]
    ],
    [
     "Say in Somali: I asked the teacher to help me.",
     [
      "Waxaan macallinka ka codsaday inuu i caawiyo."
     ]
    ],
    [
     "Say in Somali: They asked me to wait two days.",
     [
      "Waxay iga codsadeen inaan sugo laba maalmood."
     ]
    ],
    [
     "Say in Somali: Still, you must take advice from the authorities.",
     [
      "Weli, waa inaad talo ka qaadato maamulka."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ogolaanshaha safarka",
   "lines": [
    [
     "A",
     "Safarka ma u diyaar tahay?",
     "Are you ready for the trip?"
    ],
    [
     "B",
     "Haa, laakiin waxaan u maleynayaa in safarku adag yahay.",
     "Yes, but I think the trip is hard."
    ],
    [
     "A",
     "Talo ka qaado maamulka. Waxay sheegeen in wadadu furan tahay.",
     "Take advice from the authorities. They said the road is open."
    ],
    [
     "B",
     "Waan ka codsaday inay i siiyaan ogolaansho.",
     "I asked them to give me a permit."
    ],
    [
     "A",
     "Maxay sheegeen?",
     "What did they say?"
    ],
    [
     "B",
     "Waxay iga codsadeen inaan sugo laba maalmood.",
     "They asked me to wait two days."
    ],
    [
     "A",
     "Waxaan u maleynayaa inay taasi fikrad wanaagsan tahay.",
     "I think that is a good idea."
    ]
   ],
   "qs": [
    {
     "q": "What did B ask the authorities for?",
     "a": [
      "A permit",
      "permission"
     ]
    },
    {
     "q": "How long was B asked to wait?",
     "a": [
      "Two days"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ilbaxnimada iyo la'aanta: abstract nouns",
  "goal": "Recognise and use abstract nouns in -nimo, -aansho and la'aan to discuss social questions.",
  "can": [
   "Form abstract nouns with -nimo (ilbaxnimo, daacadnimada)",
   "Recognise -aansho nouns (kala duwanaansho, ogolaanshaha)",
   "Express lack with la'aan (shaqo la'aan, waxbarasho la'aan)"
  ],
  "words": [
   [
    "ilbaxnimo",
    "civilisation",
    "n"
   ],
   [
    "daacadnimada",
    "honesty",
    "n"
   ],
   [
    "la'aan",
    "lack, without",
    "n"
   ],
   [
    "shaqo la'aan",
    "unemployment",
    "n"
   ],
   [
    "waxbarasho",
    "education",
    "n"
   ],
   [
    "kala duwanaansho",
    "difference, variation",
    "n"
   ],
   [
    "bulsho",
    "society",
    "n"
   ],
   [
    "dhalinyaro",
    "young people",
    "n"
   ],
   [
    "xal",
    "solution",
    "n"
   ],
   [
    "furaha",
    "the key",
    "n"
   ],
   [
    "kordhi",
    "increase",
    "v"
   ],
   [
    "muhiim",
    "important",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Nominalisation: -nimo, -aansho and la'aan",
   "summary": "The suffix -nimo makes abstract nouns: Ilbaxnimadu waa dhaqan keliya oo ay wadaagaan dad badan (A civilization is a singular culture shared by many people).",
   "body": [
    "Somali is strongly suffixing (WALS), and many abstract nouns are built with suffixes. **-nimo** turns a noun or adjective into a quality or state: **ilbaxnimo** (civilisation), **daacadnimo** (honesty), **jacaylnimo** (romanticism). These nouns are feminine and take **-da**: **Ilbaxnimadu waa dhaqan keliya oo ay wadaagaan dad badan** (A civilization is a singular culture shared by a large group of people).",
    "**-aansho** (definite **-aanshaha**) makes nouns from adjectives and verbs: **kala duwanaanshaha heerkulka** (the temperature variations) comes from kala duwan (different), and **ogolaashaha horjoogahooda** (their superiors' approval), the same noun as **ogolaansho** (permission), from ogol (agree, permit).",
    "**la'aan** (lack) follows a noun and means lack of or without: **laxaad la'aanta** (disability), **faa'iido la'aanta** (the disadvantage), **qas la'aan** (without disturbance). **shaqo la'aan** (lack of work) is the usual word for unemployment. As a noun it is feminine: **la'aanta**.",
    "Abstract nouns can be the subject of a sentence and then take the subject ending **-u**: **Ilbaxnimadu**, **Jacaylnimadu waxay leedahay qayb wayn dhaqan goaameed ah** (Romanticism had a large element of cultural determinism). The verb agrees in the feminine: **leedahay**."
   ],
   "ex": [
    [
     "Ilbaxnimadu waa dhaqan keliya oo ay wadaagaan dad badan oo si wada jir ah u wada nool una wada shaqeeya, bulsho.",
     "A civilization is a singular culture shared by a significant large group of people who live and work co-operatively, a society."
    ],
    [
     "Jacaylnimadu waxay leedahay qayb wayn dhaqan goaameed ah, kuwaasoo laga soo qaatay qoraayada sida Goethe, Fichte, iyo Schlegel.",
     "Romanticism had a large element of cultural determinism, drawn from writers such as Goethe, Fichte, and Schlegel."
    ],
    [
     "Shaqaalaha waa inay had iyo jeer helaan ogolaashaha horjoogahooda wixii go'aan ah ee ay gaadhaan, waxaana laga filayaa inay u hoggaansamaan awaamiirta kormeerahooda iyagoo aan su'aal la weydiinin.",
     "Workers must often get their superiors' approval for any decisions they make, and are expected to obey their superiors' instructions without question."
    ]
   ],
   "drills": [
    [
     "Say in Somali: Unemployment is a big problem.",
     [
      "Shaqo la'aantu waa dhibaato weyn."
     ]
    ],
    [
     "Say in Somali: Education is important.",
     [
      "Waxbarashadu waa muhiim."
     ]
    ],
    [
     "Say in Somali: Honesty is important.",
     [
      "Daacadnimadu waa muhiim."
     ]
    ],
    [
     "Say in Somali: Education is the key to development.",
     [
      "Waxbarashadu waa furaha horumarka."
     ]
    ],
    [
     "Say in Somali: Society must work together.",
     [
      "Bulshadu waa inay wada shaqeyso."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Shaqo la'aanta",
   "lines": [
    [
     "A",
     "Maxaad ka qabtaa shaqo la'aanta dhalinyarada?",
     "What do you think about youth unemployment?"
    ],
    [
     "B",
     "Waxay ila tahay inay tahay dhibaato weyn.",
     "I think it is a big problem."
    ],
    [
     "A",
     "Sababtu maxay tahay?",
     "What is the reason?"
    ],
    [
     "B",
     "Waxbarasho la'aantu waa sababta ugu weyn.",
     "Lack of education is the main reason."
    ],
    [
     "A",
     "Xalku muxuu yahay?",
     "What is the solution?"
    ],
    [
     "B",
     "Waxbarashada iyo daacadnimada madaxda ayaa muhiim ah.",
     "Education and the honesty of leaders are important."
    ],
    [
     "A",
     "Bulshada ka waran?",
     "And what about society?"
    ],
    [
     "B",
     "Bulshadu waa inay wada shaqeyso.",
     "Society must work together."
    ]
   ],
   "qs": [
    {
     "q": "What does B think is the main reason for youth unemployment?",
     "a": [
      "Lack of education",
      "no education"
     ]
    },
    {
     "q": "What must society do?",
     "a": [
      "Work together"
     ]
    }
   ]
  },
  "text": {
   "title": "Shaqo la'aanta iyo waxbarashada",
   "kind": "Opinion",
   "paras": [
    [
     "Shaqo la'aantu waa dhibaato weyn oo dalal badan ka jirta. Dhalinyaro badan ayaa shaqo la'aan ah.",
     "Unemployment is a big problem that exists in many countries. Many young people are unemployed."
    ],
    [
     "Waxbarashadu waa furaha horumarka. Waxbarasho la'aanta ayaa shaqo la'aanta sii kordhisa.",
     "Education is the key to development. Lack of education increases unemployment further."
    ],
    [
     "Daacadnimada madaxda iyo dowladnimada wanaagsan ayaa xal u noqon kara. Bulshadu waa inay wada shaqeyso.",
     "The honesty of leaders and good governance can become a solution. Society must work together."
    ]
   ],
   "qs": [
    {
     "q": "According to the writer, what is the key to development?",
     "a": [
      "Education"
     ]
    },
    {
     "q": "What makes unemployment worse?",
     "a": [
      "Lack of education",
      "no education"
     ]
    },
    {
     "q": "What two things can become a solution?",
     "a": [
      "The honesty of leaders and good governance",
      "honesty of leaders and good government"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short opinion paragraph about a social problem in your country, such as unemployment. Name the problem, give its main cause, and suggest a solution, using abstract nouns.",
   "sub": "A good answer uses at least three abstract nouns (for example shaqo la'aan, waxbarasho, daacadnimada), names a cause, and ends with a solution using waa inay.",
   "use": [
    "shaqo la'aan",
    "waxbarasho",
    "daacadnimada"
   ],
   "model": [
    "Shaqo la'aantu waa dhibaato weyn oo dalal badan ka jirta. Waxbarasho la'aanta ayaa shaqo la'aanta sii kordhisa. Waxbarashadu waa furaha horumarka. Daacadnimada madaxda iyo dowladnimada wanaagsan ayaa xal u noqon kara. Bulshadu waa inay wada shaqeyso.",
    "The model names the problem, gives a cause and a solution, and uses several abstract nouns."
   ]
  }
 }
]);
