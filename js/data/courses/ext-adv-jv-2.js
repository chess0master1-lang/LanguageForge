import { advBlock } from './_adv.js';

// Javanese B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_JV_2 = advBlock('jv', 32, [
 {
  "level": "A1",
  "title": "Saying no: ora and dudu",
  "goal": "Deny a noun with dudu and deny a verb or state with ora, including “not at all” and “nothing”.",
  "can": [
   "Say Iki dudu iwak (This is not a fish) with dudu before a noun",
   "Say Aku ora isa lunga (I couldn’t go) with ora before a verb",
   "Add blas or apa-apa for “at all” and “anything”: Aku ora sinau blas"
  ],
  "words": [
   [
    "dudu",
    "is not (before a noun)",
    "particle",
    ""
   ],
   [
    "baja",
    "metal, steel",
    "n",
    ""
   ],
   [
    "dolanan",
    "toy",
    "n",
    ""
   ],
   [
    "iwak",
    "fish",
    "n",
    ""
   ],
   [
    "gelem",
    "willing, to want to",
    "v",
    ""
   ],
   [
    "blas",
    "at all (in a negative)",
    "adv",
    ""
   ],
   [
    "apa-apa",
    "anything, nothing",
    "pron",
    ""
   ],
   [
    "ngerti",
    "to know, understand",
    "v",
    ""
   ],
   [
    "kucing",
    "cat",
    "n",
    ""
   ],
   [
    "sinau",
    "to study, learn",
    "v",
    ""
   ]
  ],
  "grammar": {
   "title": "Negation: ora with verbs, dudu with nouns",
   "summary": "Javanese has two words for “not”: dudu before a noun (Iki dudu iwak, “This is not a fish”) and ora before a verb or adjective (Aku ora isa lunga, “I couldn’t go”).",
   "body": [
    "Use **dudu** when you deny what something is. It stands in front of the noun, where English would put “is not”: **Iki dudu** iwak (This is not a fish), **Kaé dudu** baja (They’re not metal) and **Iki dudu** dolanan! (This is not a toy!). There is no word for “is” to remove, so the sentence is just Iki + dudu + noun.",
    "Use **ora** when you deny an action, an ability or a state. It stands directly in front of the verb or adjective and the verb itself does not change, because Javanese verbs have no person endings: Aku **ora** isa lunga (I couldn’t go), Dhèwèké **ora** bisa nembang (He can’t sing), Tom **ora** wedi manèh (Tom is no longer afraid), Kucing **ora** ngombé tèh (Cats don’t drink tea).",
    "To make a denial stronger, add **blas** (“at all”) or **apa-apa** (“anything”) after the verb: Wingi aku ora sinau **blas** (I didn’t study at all yesterday) and Dhèwèké ora ngerti **apa-apa** (They don’t know anything). A question can also end in ora, as a tag for yes or no: Kowé nang kana **ora**? (Are you down there?)."
   ],
   "ex": [
    [
     "Iki dudu iwak.",
     "This is not a fish."
    ],
    [
     "Kaé dudu baja.",
     "They're not metal."
    ],
    [
     "Aku ora isa lunga.",
     "I couldn't go."
    ],
    [
     "Tom ora wedi manèh.",
     "Tom is no longer afraid."
    ],
    [
     "Wingi aku ora sinau blas.",
     "I didn't study at all yesterday."
    ],
    [
     "Dhèwèké ora ngerti apa-apa.",
     "They don't know anything."
    ]
   ],
   "drills": [
    [
     "Say in Javanese: “This is not a fish.”",
     [
      "Iki dudu iwak."
     ]
    ],
    [
     "Say in Javanese: “This is not a toy!”",
     [
      "Iki dudu dolanan!"
     ]
    ],
    [
     "Say in Javanese: “I couldn’t go.”",
     [
      "Aku ora isa lunga."
     ]
    ],
    [
     "Say in Javanese: “Cats don’t drink tea.”",
     [
      "Kucing ora ngombé tèh."
     ]
    ],
    [
     "Say in Javanese: “I didn’t study at all yesterday.”",
     [
      "Wingi aku ora sinau blas."
     ]
    ],
    [
     "Say in Javanese: “They don’t know anything.”",
     [
      "Dhèwèké ora ngerti apa-apa."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ora, dudu",
   "lines": [
    [
     "A",
     "Kowé ora pingin lunga, pa?",
     "Don't you want to go?"
    ],
    [
     "B",
     "Aku ora isa lunga.",
     "I couldn't go."
    ],
    [
     "A",
     "Dhèwèké ora ngerti apa-apa.",
     "They don't know anything."
    ],
    [
     "B",
     "Tom ora wedi manèh.",
     "Tom is no longer afraid."
    ],
    [
     "A",
     "Iki dudu dolanan!",
     "This is not a toy!"
    ],
    [
     "B",
     "Kaé dudu baja.",
     "They're not metal."
    ]
   ],
   "qs": [
    {
     "q": "Why does B not go?",
     "a": [
      "B cannot go",
      "B is not able to go"
     ]
    },
    {
     "q": "What does B say is not metal?",
     "a": [
      "Those things",
      "They are not metal"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5 or 6 short sentences saying what things are not and what people do not do. Use dudu for at least one noun and ora for at least one verb, and use at least two words from the list.",
   "sub": "A good answer uses dudu before a noun, ora before a verb, and one strengthening word such as blas or apa-apa.",
   "use": [
    "dudu",
    "baja"
   ],
   "model": [
    "Iki dudu iwak. Kaé dudu baja. Iki dudu kucing, iki asu. Kucing ora ngombé tèh. Dina iki aku ora isa lunga. Tom ora ngerti apa-apa.",
    "The model uses dudu three times before a noun, ora three times before a verb phrase, and apa-apa for “not … anything”."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Informal ngoko and polite krama: one sentence in two registers",
  "goal": "Turn an everyday ngoko sentence into polite krama word by word, and recognise the matching pairs.",
  "can": [
   "Say Aku duwé montor gedhé (ngoko) and Kula gadhah montor ageng (polite krama)",
   "Match ora with boten, kuwi with punika, sapa with sinten",
   "Choose one register and keep it for the whole sentence"
  ],
  "words": [
   [
    "gadhah",
    "to have (krama)",
    "v",
    ""
   ],
   [
    "ageng",
    "big (krama)",
    "adj",
    ""
   ],
   [
    "gedhé",
    "big (ngoko)",
    "adj",
    ""
   ],
   [
    "punika",
    "this, that (krama)",
    "pron",
    ""
   ],
   [
    "niku",
    "that (krama)",
    "pron",
    ""
   ],
   [
    "boten",
    "not (krama)",
    "particle",
    ""
   ],
   [
    "napa",
    "question word (krama)",
    "particle",
    ""
   ],
   [
    "gampil",
    "easy (krama)",
    "adj",
    ""
   ],
   [
    "sinten",
    "who (krama)",
    "pron",
    ""
   ],
   [
    "kédhé",
    "left-handed",
    "adj",
    ""
   ]
  ],
  "grammar": {
   "title": "Matching ngoko and krama: the same sentence, two registers",
   "summary": "Krama keeps the sentence order of ngoko and swaps the words: Aku duwé montor gedhé becomes Kula gadhah montor ageng (“I have a big car”).",
   "body": [
    "The data holds several matching pairs that mean exactly the same thing. The first is **Aku duwé montor gedhé** (ngoko, to friends) and **Kula gadhah montor ageng** (krama, polite). Compare them word by word: aku → **kula**, duwé → **gadhah**, gedhé → **ageng**. The noun montor and the order of the sentence do not change.",
    "The same happens with obligation: **Aku kudu tangi mruput** and **Kula kedah tangi mruput** (both: I have to get up early). Here kudu → **kedah** and aku → **kula**. In questions, kuwi → **punika** and pa → **napa**: **Tom kuwi kédhé, pa?** and **Tom punika kédhé, napa?** (Is Tom left-handed?). The question words follow the same rule: **Iki sapa?** (Who is this?) becomes **Punika sinten?**, and **Sapa teka?** becomes **Sinten rawuh?**",
    "For “not”, krama uses **boten** where ngoko uses ora: **Boten, niku boten gampil** (No, it’s not easy). Choose one register for the whole sentence, because a polite krama sentence mixed with ngoko words sounds wrong. In everyday life use ngoko with friends and krama with elders or strangers, as in the unit on greetings. The verb **rawuh** in the last pair is an honorific word for the other person’s coming; you will meet this kind of word again in honorific krama."
   ],
   "ex": [
    [
     "Aku duwé montor gedhé.",
     "I have a big car."
    ],
    [
     "Kula gadhah montor ageng.",
     "I have a big car."
    ],
    [
     "Aku kudu tangi mruput.",
     "I have to get up early."
    ],
    [
     "Kula kedah tangi mruput.",
     "I have to get up early."
    ],
    [
     "Tom kuwi kédhé, pa?",
     "Is Tom left-handed?"
    ],
    [
     "Tom punika kédhé, napa?",
     "Is Tom left-handed?"
    ],
    [
     "Iki sapa?",
     "Who is this?"
    ],
    [
     "Punika sinten?",
     "Who is this?"
    ]
   ],
   "drills": [
    [
     "Say in polite krama: “I have a big car.”",
     [
      "Kula gadhah montor ageng."
     ]
    ],
    [
     "Say in ngoko: “I have a big car.”",
     [
      "Aku duwé montor gedhé."
     ]
    ],
    [
     "Say in polite krama: “I have to get up early.”",
     [
      "Kula kedah tangi mruput."
     ]
    ],
    [
     "Ask in polite krama: “Is Tom left-handed?”",
     [
      "Tom punika kédhé, napa?"
     ]
    ],
    [
     "Ask in polite krama: “Who is this?”",
     [
      "Punika sinten?"
     ]
    ],
    [
     "Ask in ngoko: “Who is this?”",
     [
      "Iki sapa?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ngoko lan krama",
   "lines": [
    [
     "A",
     "Kula gadhah montor ageng.",
     "I have a big car."
    ],
    [
     "B",
     "Aku duwé montor gedhé.",
     "I have a big car."
    ],
    [
     "A",
     "Kula kedah tangi mruput.",
     "I have to get up early."
    ],
    [
     "B",
     "Aku kudu tangi mruput.",
     "I have to get up early."
    ],
    [
     "A",
     "Tom punika kédhé, napa?",
     "Is Tom left-handed?"
    ],
    [
     "B",
     "Tom kuwi kédhé, pa?",
     "Is Tom left-handed?"
    ]
   ],
   "qs": [
    {
     "q": "What does speaker A have?",
     "a": [
      "A big car",
      "A car"
     ]
    },
    {
     "q": "What must A do early?",
     "a": [
      "Get up",
      "Get up early"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You have just met an older stranger and want to say that you have a big car. Say it politely in krama.",
    "criteria": [
     "Uses kula instead of aku",
     "Uses gadhah and ageng instead of duwé and gedhé"
    ],
    "model": [
     "Kula gadhah montor ageng.",
     "I have a big car."
    ],
    "evidence": [
     "Aku duwé montor gedhé.",
     "I have a big car."
    ]
   },
   {
    "prompt": "Held back: ask an older person whether Tom is left-handed, in polite krama, and say that you have to get up early.",
    "criteria": [
     "Uses punika and napa in the question",
     "Uses kedah, not kudu, for “have to”",
     "Keeps one register in each sentence"
    ],
    "model": [
     "Tom punika kédhé, napa?",
     "Is Tom left-handed?"
    ],
    "evidence": [
     "Tom kuwi kédhé, pa?",
     "Is Tom left-handed?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Describing a country with figures: size, rank and compass points",
  "goal": "Describe a place precisely with dimensions, rankings, approximate figures and compass points.",
  "can": [
   "Give a size with luwih dawa saka … lan ambane …",
   "Rank with paling amba kaping 37 and approximate with meh or kira-kira",
   "Place seas and neighbours with ing kulon, ing lor and ing kidul"
  ],
  "words": [
   [
    "ambane",
    "its width",
    "n",
    ""
   ],
   [
    "dawa",
    "long",
    "adj",
    ""
   ],
   [
    "amba",
    "wide, large (area)",
    "adj",
    ""
   ],
   [
    "kaping",
    "the … -th (rank)",
    "particle",
    ""
   ],
   [
    "persen",
    "percent",
    "n",
    ""
   ],
   [
    "meh",
    "nearly",
    "adv",
    ""
   ],
   [
    "kira-kira",
    "about, approximately",
    "adv",
    ""
   ],
   [
    "lor",
    "north",
    "n",
    ""
   ],
   [
    "kidul",
    "south",
    "n",
    ""
   ],
   [
    "kulon",
    "west",
    "n",
    ""
   ],
   [
    "segara",
    "sea",
    "n",
    ""
   ],
   [
    "pulo",
    "island",
    "n",
    ""
   ],
   [
    "wilayah",
    "territory, region",
    "n",
    ""
   ],
   [
    "ukurane",
    "its size",
    "n",
    ""
   ]
  ],
  "grammar": {
   "title": "Describing size, rank and figures: dawa, ambane, kaping, persen",
   "summary": "Give dimensions with luwih dawa saka … lan ambane …, a rank with paling … kaping 37, and say where things lie with ing lor, ing kidul and ing kulon.",
   "body": [
    "A precise description starts with dimensions. The sentence about Turkey says it is **luwih dawa saka** 1.600 kilometer **lan ambane** 800 km: luwih dawa saka means “more than … long” and ambane (“its width”) introduces the second figure. Approximate figures use **meh** (“nearly”), as in Jepang nguasani **meh** 7,000 pulo, or **kira-kira** (“about”), as in kira-kira ukurane padha kaya Prancis.",
    "For ranking, place **paling** + adjective in front of **kaping** + number: negara **paling amba kaping 37** ing donya (the 37th-largest country in the world) and pulo **paling gedhe kaping 7** ing donya (the 7th-largest island). The words ing donya close the phrase and say “in the world”.",
    "Compass points follow the same pattern as other places with **ing**: Segara Aegan **ing kulon**, Segara Ireng **ing lor**, Segara Mediterania **ing kidul** (the Aegean Sea to the west, the Black Sea to the north and the Mediterranean Sea to the south). Percentages are attached to the group with sing: **29 persen sing** dipriksa percaya … (29 per cent of those surveyed believe …). Together these tools let you describe a country the way a reference text does."
   ],
   "ex": [
    [
     "Turki iku diubengi dening segara saka telung sisih: Segara Aegan ing kulon, Segara Ireng ing lor lan Segara Mediterania ing kidul.",
     "Turkey is encircled by seas on three sides: the Aegean Sea to the west, the Black Sea to the north and the Mediterranean Sea to the south."
    ],
    [
     "Wilayah Turki kuwi luwih dawa saka 1.600 kilometer (1,000 mi) lan ambane 800 km (500 mil), kanthi wujut kira-kira persagi.",
     "The territory of Turkey is more than 1,600 kilometres (1,000 mi) long and 800 km (500 mi) wide, with a roughly rectangular shape."
    ],
    [
     "Wilayah TUrki marakake iku negara paling amba kaping 37 ing donya, lan kira-kira ukurane padha kaya Prancis Metropolitn lan Inggris menawa digabung.",
     "Turkey's area makes it the world's 37th-largest country, and is about the size of Metropolitan France and the United Kingdom combined."
    ],
    [
     "Jepang nguasani meh 7,000 pulo (sing paling gedhe dadi Honshu), ndadekake Jepang pulo paling gedhe kaping 7 ing donya!",
     "Japans holds nearly 7,000 islands (the biggest being Honshu), making Japan the 7th largest island in the world!"
    ],
    [
     "Iki kepuloan kanthi 15 pulo nyebar ngliwati 2,2 yuta km2 segara.",
     "It is an archipelago with 15 islands spread out over 2.2 million km2 of ocean."
    ],
    [
     "Ing pungkasan seteman, 29 persen sing dipriksa percaya Australia kudu dadi republik sanalika bisa, dene 31 persen percaya Australia ora kudu dadi republik.",
     "At the extremes of the poll, 29 per cent of those surveyed believe Australia should become a republic as soon as possible, while 31 per cent believe Australia should never become a republic."
    ]
   ],
   "drills": [
    [
     "Give the sentence about Turkey’s length and width.",
     [
      "Wilayah Turki kuwi luwih dawa saka 1.600 kilometer (1,000 mi) lan ambane 800 km (500 mil), kanthi wujut kira-kira persagi."
     ]
    ],
    [
     "Give the sentence that says Turkey is the world’s 37th-largest country.",
     [
      "Wilayah TUrki marakake iku negara paling amba kaping 37 ing donya, lan kira-kira ukurane padha kaya Prancis Metropolitn lan Inggris menawa digabung."
     ]
    ],
    [
     "Give the sentence about Japan’s nearly 7,000 islands.",
     [
      "Jepang nguasani meh 7,000 pulo (sing paling gedhe dadi Honshu), ndadekake Jepang pulo paling gedhe kaping 7 ing donya!"
     ]
    ],
    [
     "Give the sentence that places the Aegean, Black and Mediterranean seas.",
     [
      "Turki iku diubengi dening segara saka telung sisih: Segara Aegan ing kulon, Segara Ireng ing lor lan Segara Mediterania ing kidul."
     ]
    ],
    [
     "Give the sentence about an archipelago of 15 islands.",
     [
      "Iki kepuloan kanthi 15 pulo nyebar ngliwati 2,2 yuta km2 segara."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Negara lan segara",
   "lines": [
    [
     "A",
     "Turki iku negara sing amba?",
     "Is Turkey a large country?"
    ],
    [
     "B",
     "Wilayah TUrki marakake iku negara paling amba kaping 37 ing donya, lan kira-kira ukurane padha kaya Prancis Metropolitn lan Inggris menawa digabung.",
     "Turkey's area makes it the world's 37th-largest country, and is about the size of Metropolitan France and the United Kingdom combined."
    ],
    [
     "A",
     "Segara apa ing lor?",
     "Which sea is in the north?"
    ],
    [
     "B",
     "Segara Ireng ing lor.",
     "The Black Sea is in the north."
    ],
    [
     "A",
     "Lan ing kidul?",
     "And in the south?"
    ],
    [
     "B",
     "Segara Mediterania ing kidul.",
     "The Mediterranean Sea is in the south."
    ]
   ],
   "qs": [
    {
     "q": "Which sea lies in the north?",
     "a": [
      "The Black Sea",
      "Segara Ireng"
     ]
    },
    {
     "q": "Which sea lies in the south?",
     "a": [
      "The Mediterranean",
      "The Mediterranean Sea"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe a country or a region in four or five sentences: give its length and width or its rank, and say which seas or neighbours lie to the north, south or west. Use at least two words from the list. Aim for roughly 80 to 150 words if you can; short sentences are fine.",
   "sub": "A good answer gives one dimension with luwih dawa saka … lan ambane …, one rank with paling … kaping …, and one compass-point phrase with ing lor, ing kidul or ing kulon.",
   "use": [
    "ambane",
    "segara"
   ],
   "model": [
    "Wilayah Turki kuwi luwih dawa saka 1.600 kilometer lan ambane 800 km, lan sebagean cilik wilayah kasebut, kira-kira 3%, ana ing Eropa. Kanthi amba 783.562 kilometer persegi, kalebu tlaga, Turki iku negara paling amba kaping 37 ing donya. Negara iki diubengi dening segara saka telung sisih: Segara Ireng ing lor, Segara Aegea ing kulon, lan Segara Mediterania ing kidul. Ing sisih wetan ana Georgia, Armenia lan Iran, ing sisih kidul ana Irak lan Suriah, dene Yunani lan Bulgaria dadi tanggane ing sisih lor kulon. Kutha krajane yaiku Ankara, nanging kutha sing paling gedhe yaiku Istanbul, sing dumunung ing Asia lan Eropa, mula kutha iku wiwit biyen dadi papan ketemune wong saka rong bawana.",
    "The model gives dimensions, then area and rank, then seas and neighbours by compass point, and ends with the cities, in the order a reference text would."
   ]
  }
 }
]);
