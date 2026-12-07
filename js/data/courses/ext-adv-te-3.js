import { advBlock } from './_adv.js';

// Telugu B1–C2 depth block: 15 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TE_3 = advBlock('te', 35, [
 {
  "level": "A1",
  "title": "మీద, కింద, దగ్గర: where things are",
  "goal": "Say where a thing or a person is, and say that it is not there.",
  "can": [
   "Say “on” with మీద and “under” with కింద or క్రింద",
   "Say “near, at” with దగ్గర and “in” with -లో",
   "Say that several things are not somewhere with లేవు"
  ],
  "words": [
   [
    "మీద",
    "on, on top of",
    "prep",
    "mīda"
   ],
   [
    "కింద",
    "under, below",
    "prep",
    "kinda"
   ],
   [
    "క్రింద",
    "under, below (another spelling of కింద)",
    "prep",
    "krinda"
   ],
   [
    "సోఫా",
    "sofa",
    "n",
    "sōphā"
   ],
   [
    "డబ్బాలో",
    "in the box",
    "phrase",
    "ḍabbālō"
   ],
   [
    "పెట్టె",
    "box, trunk",
    "n",
    "peṭṭe"
   ],
   [
    "బల్ల",
    "bench, table",
    "n",
    "balla"
   ],
   [
    "తలుపు",
    "door",
    "n",
    "talupu"
   ],
   [
    "పులి",
    "tiger",
    "n",
    "puli"
   ],
   [
    "ఇక్కడ",
    "here",
    "adv",
    "ikkaḍa"
   ],
   [
    "లేవు",
    "are not there (said of several things)",
    "v",
    "lēvu"
   ],
   [
    "నిల్చుని",
    "standing",
    "v",
    "nilcuni"
   ]
  ],
  "grammar": {
   "title": "Where things are: మీద, కింద, దగ్గర",
   "summary": "The place word comes after the noun: సోఫా మీద లేవు (sōphā mīda lēvu), “They are not on the sofa.”",
   "body": [
    "English puts “on” and “under” before the noun. Telugu puts them after it: **మీద** means “on” and **కింద** means “under”. **సోఫా మీద లేవు.** is word for word “sofa on are-not”.",
    "**కింద** is also written **క్రింద**: **నా మంచం క్రింద ఒక పులి ఉంది.** (“There is a tiger under my bed.”) Both spellings have the same meaning.",
    "**దగ్గర** means “near” or “at”: **అమ్మ తలుపు దగ్గర నిల్చుని ఉంది.** (“Ma is standing at the door.”) For “in”, the ending **-లో** joins the noun: **డబ్బాలో లేవు.** (“They are not in the box.”)",
    "For one thing that is not there you already know **లేదు**. For several things use **లేవు**, as in **డబ్బాలో లేవు.** In **మంచం కిందా లేవు.** the long **-ా** at the end of **కిందా** adds “either”: not under the cot either."
   ],
   "ex": [
    [
     "సోఫా మీద లేవు.",
     "sōphā mīda lēvu. — They are not on the sofa."
    ],
    [
     "మంచం కిందా లేవు.",
     "mañcaṁ kindā lēvu. — They are not under the cot either."
    ],
    [
     "డబ్బాలో లేవు.",
     "ḍabbālō lēvu. — They are not in the box."
    ],
    [
     "నా మంచం క్రింద ఒక పులి ఉంది.",
     "nā mañcaṁ krinda oka puli undi. — There is a tiger under my bed."
    ],
    [
     "అమ్మ తలుపు దగ్గర నిల్చుని ఉంది.",
     "amma talupu daggara nilcuni undi. — Ma is standing at the door."
    ],
    [
     "ఆమె బల్ల మీద కూర్చుంది .",
     "āme balla mīda kūrcundi . — She sat on the bench."
    ]
   ],
   "drills": [
    [
     "Say in Telugu (about several things): They are not on the sofa.",
     [
      "సోఫా మీద లేవు."
     ]
    ],
    [
     "Say in Telugu (about several things): They are not in the box.",
     [
      "డబ్బాలో లేవు."
     ]
    ],
    [
     "Say in Telugu: There is a tiger under my bed.",
     [
      "నా మంచం క్రింద ఒక పులి ఉంది.",
      "నా మంచం కింద ఒక పులి ఉంది."
     ]
    ],
    [
     "Complete with one word: ఆమె బల్ల ___ కూర్చుంది. (She sat on the bench.)",
     [
      "మీద"
     ]
    ],
    [
     "Complete with one word: అమ్మ తలుపు ___ నిల్చుని ఉంది. (Ma is standing at the door.)",
     [
      "దగ్గర"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "నా పుస్తకం ఎక్కడ?",
   "lines": [
    [
     "A",
     "నా పుస్తకం ఎక్కడ పెట్టావ్?",
     "nā pustakaṁ ekkaḍa peṭṭāv? — Where did you put my book?"
    ],
    [
     "B",
     "బల్ల మీద ఉంది.",
     "balla mīda undi. — It is on the table."
    ],
    [
     "A",
     "బల్ల మీద లేదు.",
     "balla mīda lēdu. — It is not on the table."
    ],
    [
     "B",
     "మంచం కింద చూడు.",
     "mañcaṁ kinda cūḍu. — Look under the bed."
    ],
    [
     "A",
     "మంచం కిందా లేదు.",
     "mañcaṁ kindā lēdu. — It is not under the bed either."
    ],
    [
     "B",
     "పెట్టె లో ఏముంది?",
     "peṭṭe lō ēmundi? — What's in the box?"
    ],
    [
     "A",
     "ఆహా! నా పుస్తకం ఇక్కడ ఉంది!",
     "āhā! nā pustakaṁ ikkaḍa undi! — Ah! My book is here!"
    ]
   ],
   "qs": [
    {
     "q": "Where does B first say the book is?",
     "a": [
      "on the table",
      "on the bench",
      "the table"
     ]
    },
    {
     "q": "Where is the book in the end?",
     "a": [
      "in the box",
      "the box",
      "in the trunk"
     ]
    }
   ]
  },
  "text": {
   "title": "నా మంచం క్రింద పులి",
   "kind": "Story",
   "paras": [
    [
     "నాకు కొంచెం మంచి నీళ్ళు కావాలి. కానీ నా మంచం క్రింద ఒక పులి ఉంది.",
     "nāku koñceṁ mañci nīḷḷu kāvāli. kānī nā mañcaṁ krinda oka puli undi. — I want some water. But there is a tiger under my bed."
    ],
    [
     "ఇప్పుడు నేను ఏం చెయ్యాలి? నేను అమ్మను పిలవనా?",
     "ippuḍu nēnu ēṁ ceyyāli? nēnu ammanu pilavanā? — Now what should I do? Should I call Ma?"
    ],
    [
     "అమ్మ తలుపు దగ్గర నిల్చుని ఉంది. అమ్మ నాకు కొంచెం మంచి నీళ్ళు తెచ్చింది. ఏయ్, ఇది పులి కాదు.",
     "amma talupu daggara nilcuni undi. amma nāku koñceṁ mañci nīḷḷu teccindi. ēy, idi puli kādu. — Ma is standing at the door. Ma brought me some water. Hey, this is not a tiger."
    ]
   ],
   "qs": [
    {
     "q": "What does the child want?",
     "a": [
      "water",
      "some water"
     ]
    },
    {
     "q": "Where does the child think the tiger is?",
     "a": [
      "under the bed",
      "under my bed"
     ]
    },
    {
     "q": "Who is at the door?",
     "a": [
      "Ma",
      "the mother",
      "mother",
      "mum"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your room to a friend in 5–6 short sentences: what is in it, what is on the table, what is under the bed and who is near the door.",
   "sub": "Place words after the noun (మీద, కింద, దగ్గర), -లో for “in”, and ఉంది for one thing, ఉన్నాయి for several things.",
   "use": [
    "మీద",
    "కింద"
   ],
   "model": [
    "ఇది మా ఇల్లు. నా గదిలో ఒక మంచం, ఒక బల్ల ఉన్నాయి. నా పుస్తకం బల్ల మీద ఉంది. నా చెప్పులు మంచం కింద ఉన్నాయి. అమ్మ తలుపు దగ్గర నిల్చుని ఉంది. నాకు నా గది చాలా ఇష్టం.",
    "Every place word follows its noun, and ఉంది and ఉన్నాయి match one thing and several things."
   ]
  }
 },
 {
  "level": "A2",
  "title": "నాన్నగారు, ఆయన: formal and informal ways to talk about people",
  "goal": "Talk about older relatives and respected people politely, and about brothers, children and friends informally.",
  "can": [
   "Show respect for the person you talk about with -గారు and a verb in -ారు (నాన్నగారు … కొన్నారు)",
   "Use the informal -ాడు for a younger brother or a boy (తమ్ముడు … కూర్చున్నాడు)",
   "Switch between the two within one conversation"
  ],
  "words": [
   [
    "నాన్నగారు",
    "father (respectful)",
    "n",
    "nānnagāru"
   ],
   [
    "అమ్మగారు",
    "mother (respectful)",
    "n",
    "ammagāru"
   ],
   [
    "తాతగారు",
    "grandfather (respectful)",
    "n",
    "tātagāru"
   ],
   [
    "బామ్మగారు",
    "grandmother (respectful)",
    "n",
    "bāmmagāru"
   ],
   [
    "ఆయన",
    "he (respectful)",
    "pron",
    "āyana"
   ],
   [
    "సహాయం",
    "help",
    "n",
    "sahāyaṁ"
   ],
   [
    "కర్రని",
    "the stick (as object)",
    "n",
    "karrani"
   ],
   [
    "మూల",
    "corner",
    "n",
    "mūla"
   ],
   [
    "బయట",
    "outside",
    "adv",
    "bayaṭa"
   ],
   [
    "హెల్మెట్",
    "helmet",
    "n",
    "helmeṭ"
   ],
   [
    "కొన్నారు",
    "bought (respectful, or they)",
    "v",
    "konnāru"
   ],
   [
    "కూర్చున్నాడు",
    "he sat, he is sitting (informal)",
    "v",
    "kūrcunnāḍu"
   ],
   [
    "కుటుంబంతో",
    "with the family",
    "phrase",
    "kuṭumbantō"
   ]
  ],
  "grammar": {
   "title": "Respect for the person you talk about: -గారు and -ారు",
   "summary": "An older relative gets the respectful verb: నాన్న ఢిల్లీ వెళ్ళారు. (nānna ḍhillī veḷḷāru), “Father has gone to Delhi.”",
   "body": [
    "Telugu shows respect to the person you talk **about**, not only to the person you talk **to**. In **నాన్న ఢిల్లీ వెళ్ళారు.** one father has gone, but the verb ends in **-ారు**, the ending you know from “they”.",
    "The ending **-గారు** on a family word adds respect: **నాన్నగారు**, **తాతగారు**, **అమ్మగారు**. The verb follows: **మా నాన్నగారు చింటూకి రంగు కళ్ళద్దాలు కొన్నారు.** (“Papa bought Chintu fancy glasses.”)",
    "The respectful word for “he” is **ఆయన**: **ఆయన మాకెప్పుడూ సహాయం చేస్తారు.** (“He always helps us.”)",
    "A younger brother or a boy takes the informal **-ాడు**: **మా తమ్ముడు కుర్చీ మీద కూర్చున్నాడు.** The informal form is also found for one’s own father, as in **మా నాన్న ప్రస్తుతం ఇంటి దగ్గర లేడు** (“My dad is not at home for the moment”), but with other people’s parents the respectful form is the safe choice."
   ],
   "ex": [
    [
     "నాన్న ఢిల్లీ వెళ్ళారు.",
     "nānna ḍhillī veḷḷāru. — Father has gone to Delhi. (respectful)"
    ],
    [
     "మా నాన్నగారు చింటూకి రంగు కళ్ళద్దాలు కొన్నారు.",
     "mā nānnagāru ciṇṭūki raṅgu kaḷḷaddālu konnāru. — Our father bought Chintu coloured glasses. (respectful)"
    ],
    [
     "ఆయన మాకెప్పుడూ సహాయం చేస్తారు.",
     "āyana mākeppuḍū sahāyaṁ cēstāru. — He always helps us. (respectful)"
    ],
    [
     "మా తమ్ముడు కుర్చీ మీద కూర్చున్నాడు.",
     "mā tammuḍu kurcī mīda kūrcunnāḍu. — Our younger brother sat on the chair. (informal)"
    ],
    [
     "మా నాన్న ప్రస్తుతం ఇంటి దగ్గర లేడు",
     "mā nānna prastutaṁ iṇṭi daggara lēḍu — My dad is not at home for the moment. (informal)"
    ],
    [
     "మామయ్య విజయవాడ నుంచి ఎప్పుడు వస్తారు?",
     "māmayya vijayavāḍa nuñci eppuḍu vastāru? — When will uncle come from Vijayawada? (respectful)"
    ]
   ],
   "drills": [
    [
     "Say in Telugu, respectfully: Father has gone to Delhi.",
     [
      "నాన్న ఢిల్లీ వెళ్ళారు.",
      "నాన్నగారు ఢిల్లీ వెళ్ళారు."
     ]
    ],
    [
     "Say in Telugu, respectfully: He always helps us.",
     [
      "ఆయన మాకెప్పుడూ సహాయం చేస్తారు."
     ]
    ],
    [
     "Say in Telugu, informally: Our younger brother sat on the chair.",
     [
      "మా తమ్ముడు కుర్చీ మీద కూర్చున్నాడు."
     ]
    ],
    [
     "Complete with “bought”, respectfully: మా నాన్నగారు రంగు కళ్ళద్దాలు ___.",
     [
      "కొన్నారు"
     ]
    ],
    [
     "Ask in Telugu, respectfully: When will uncle come from Vijayawada?",
     [
      "మామయ్య విజయవాడ నుంచి ఎప్పుడు వస్తారు?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "మీ నాన్నగారు ఉన్నారా?",
   "lines": [
    [
     "A",
     "నమస్కారం. మీ నాన్నగారు ఇంటి దగ్గర ఉన్నారా?",
     "namaskāraṁ. mī nānnagāru iṇṭi daggara unnārā? — Hello. Is your father at home?"
    ],
    [
     "B",
     "లేరు. నాన్నగారు ఢిల్లీ వెళ్ళారు.",
     "lēru. nānnagāru ḍhillī veḷḷāru. — No. Father has gone to Delhi."
    ],
    [
     "A",
     "మీ అమ్మగారు ఎలా వున్నారు?",
     "mī ammagāru elā vunnāru? — How is your mother?"
    ],
    [
     "B",
     "అమ్మగారు చాలా సంతోషంగా ఉన్నారు.",
     "ammagāru cālā santōṣaṅgā unnāru. — Mother is very happy."
    ],
    [
     "A",
     "మీ తమ్ముడు ఎక్కడ ఉన్నాడు?",
     "mī tammuḍu ekkaḍa unnāḍu? — Where is your younger brother?"
    ],
    [
     "B",
     "మా తమ్ముడు బడికి వెళ్ళాడు.",
     "mā tammuḍu baḍiki veḷḷāḍu. — My younger brother went to school."
    ],
    [
     "A",
     "నాన్నగారు ఎప్పుడు వస్తారు?",
     "nānnagāru eppuḍu vastāru? — When will your father come?"
    ],
    [
     "B",
     "రేపు వస్తారు.",
     "rēpu vastāru. — He will come tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "Where has the father gone?",
     "a": [
      "Delhi",
      "to Delhi"
     ]
    },
    {
     "q": "Who is spoken about informally?",
     "a": [
      "the younger brother",
      "the brother",
      "brother"
     ]
    }
   ]
  },
  "text": {
   "title": "మా ఇల్లు",
   "kind": "Story",
   "paras": [
    [
     "నా మొత్తం కుటుంబంతో నేను ఇక్కడ నివసిస్తున్నాను. మా తాతగారు తన కర్రని ఈ మూల పెడతారు.",
     "nā mottaṁ kuṭumbantō nēnu ikkaḍa nivasistunnānu. mā tātagāru tana karrani ī mūla peḍatāru. — I live here with my whole family. My grandfather keeps his stick in this corner."
    ],
    [
     "మా నాన్నగారు తన మోటారుసైకిలుని బయట ఉంచుతారు. కానీ, ఆయన హెల్మెట్ అల్మరా పైన ఉంచుతారు.",
     "mā nānnagāru tana mōṭārusaikiluni bayaṭa uñcutāru. kānī, āyana helmeṭ almarā paina uñcutāru. — My father keeps his motorcycle outside. But he keeps his helmet on the cupboard."
    ],
    [
     "మా అమ్మగారు, బామ్మగారు తమ చీరల్ని ఈ పెట్టెలో ఉంచుతారు. మీరు మాయింటికి ఓసారి వచ్చి చూడండి.",
     "mā ammagāru, bāmmagāru tama cīralni ī peṭṭelō uñcutāru. mīru māyiṇṭiki ōsāri vacci cūḍaṇḍi. — My mother and grandmother keep their saris in this trunk. Come and see our home some time."
    ]
   ],
   "qs": [
    {
     "q": "What does the grandfather keep in the corner?",
     "a": [
      "his stick",
      "a stick",
      "stick"
     ]
    },
    {
     "q": "Where is the helmet?",
     "a": [
      "on the cupboard",
      "on top of the cupboard",
      "the cupboard"
     ]
    },
    {
     "q": "What is in the trunk?",
     "a": [
      "saris",
      "the saris",
      "their saris"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "A guest at your home asks where your father keeps his motorcycle. Answer respectfully: he keeps it outside.",
    "criteria": [
     "Calls the father నాన్నగారు",
     "Ends the verb in the respectful -ారు"
    ],
    "model": [
     "మా నాన్నగారు తన మోటారుసైకిలుని బయట ఉంచుతారు.",
     "mā nānnagāru tana mōṭārusaikiluni bayaṭa uñcutāru. — My father keeps his motorcycle outside."
    ],
    "evidence": [
     "మా తాతగారు తన కర్రని ఈ మూల పెడతారు.",
     "mā tātagāru tana karrani ī mūla peḍatāru. — My grandfather keeps his stick in the corner."
    ]
   },
   {
    "prompt": "An elderly neighbour asks about your father and your little brother. Say that father has gone to Delhi and that your little brother is sitting on the chair, choosing the right form for each.",
    "criteria": [
     "Uses the respectful వెళ్ళారు for the father",
     "Uses the informal కూర్చున్నాడు for the younger brother"
    ],
    "model": [
     "నాన్న ఢిల్లీ వెళ్ళారు. మా తమ్ముడు కుర్చీ మీద కూర్చున్నాడు.",
     "nānna ḍhillī veḷḷāru. mā tammuḍu kurcī mīda kūrcunnāḍu. — Father has gone to Delhi. My younger brother is sitting on the chair."
    ],
    "evidence": [
     "నాన్న ఢిల్లీ వెళ్ళారు.",
     "nānna ḍhillī veḷḷāru. — Father has gone to Delhi."
    ]
   },
   {
    "prompt": "You phone your aunt to ask about her husband, whom you respect. Ask when uncle will come.",
    "criteria": [
     "Uses the respectful verb వస్తారు, not వస్తాడు",
     "Asks with ఎప్పుడు"
    ],
    "model": [
     "మామయ్య ఎప్పుడు వస్తారు?",
     "māmayya eppuḍu vastāru? — When will uncle come?"
    ],
    "evidence": [
     "మామయ్య విజయవాడ నుంచి ఎప్పుడు వస్తారు?",
     "māmayya vijayavāḍa nuñci eppuḍu vastāru? — When will uncle come from Vijayawada?"
    ]
   }
  ]
 },
 {
  "level": "A2",
  "title": "వెళ్ళాలని ఉంది: what you feel like doing",
  "goal": "Say what you want to do, and what you do not feel like doing, through an ordinary day.",
  "can": [
   "Say “I want to …” with నాకు … -ఆలని ఉంది",
   "Say “I don’t want to …” with -ఆలని లేదు",
   "Talk about getting up, washing and going to school"
  ],
  "words": [
   [
    "బడికి",
    "to school",
    "phrase",
    "baḍiki"
   ],
   [
    "వెళ్ళాలని",
    "(wanting) to go",
    "v",
    "veḷḷālani"
   ],
   [
    "మేల్కోవాలని",
    "(wanting) to wake up",
    "v",
    "mēlkōvālani"
   ],
   [
    "చెయ్యాలని",
    "(wanting) to do",
    "v",
    "ceyyālani"
   ],
   [
    "తోముకోవాలని",
    "(wanting) to brush (one’s teeth)",
    "v",
    "tōmukōvālani"
   ],
   [
    "పళ్ళు",
    "teeth",
    "n",
    "paḷḷu"
   ],
   [
    "స్నానం",
    "bath",
    "n",
    "snānaṁ"
   ],
   [
    "లేవండి",
    "get up (polite, or to several people)",
    "v",
    "lēvaṇḍi"
   ],
   [
    "రోజూ",
    "every day",
    "adv",
    "rōjū"
   ],
   [
    "అసలు",
    "actually; at all",
    "adv",
    "asalu"
   ],
   [
    "సమయం",
    "time",
    "n",
    "samayaṁ"
   ],
   [
    "భోజనం",
    "meal",
    "n",
    "bhōjanaṁ"
   ],
   [
    "ముక్క",
    "piece, slice",
    "n",
    "mukka"
   ],
   [
    "ఇంట్లోనే",
    "at home (and nowhere else)",
    "adv",
    "iṇṭlōnē"
   ]
  ],
  "grammar": {
   "title": "Wanting to do something: -ఆలని ఉంది / లేదు",
   "summary": "The wish is “to me”: నాకు బడికి వెళ్ళాలని ఉంది. (nāku baḍiki veḷḷālani undi), “I want to go to school.”",
   "body": [
    "You know **నాకు … కావాలి** for wanting a thing. For wanting to do something, put **-ఆలని** on the verb and finish with **ఉంది**: **నాకు బడికి వెళ్ళాలని ఉంది.** (“I do want to go to school.”)",
    "The person who wants is “to me”, **నాకు**, not **నేను**. The word can move: **మేల్కోవాలని నాకు లేదు!** (“I don’t want to wake up!”)",
    "To refuse, change **ఉంది** to **లేదు**: **స్నానం చెయ్యాలని లేదు!** (“I don’t want to have a bath!”) When it is clear who is speaking, **నాకు** can be left out, as here.",
    "The thing you want to do comes before the verb as usual: **పళ్ళు తోముకోవాలని లేదు!** (“I don’t want to brush my teeth!”)"
   ],
   "ex": [
    [
     "నాకు బడికి వెళ్ళాలని ఉంది.",
     "nāku baḍiki veḷḷālani undi. — I DO want to go to school!"
    ],
    [
     "మేల్కోవాలని నాకు లేదు!",
     "mēlkōvālani nāku lēdu! — I DON'T want to wake up!"
    ],
    [
     "పళ్ళు తోముకోవాలని లేదు!",
     "paḷḷu tōmukōvālani lēdu! — I DON'T want to brush my teeth!"
    ],
    [
     "స్నానం చెయ్యాలని లేదు!",
     "snānaṁ ceyyālani lēdu! — I DON'T want to have a bath!"
    ],
    [
     "నాకు టామ్‌ను భయపెట్టాలని లేదు.",
     "nāku ṭāmnu bhayapeṭṭālani lēdu. — I don't want to scare Tom."
    ]
   ],
   "drills": [
    [
     "Say in Telugu: I want to go to school.",
     [
      "నాకు బడికి వెళ్ళాలని ఉంది.",
      "బడికి వెళ్ళాలని ఉంది."
     ]
    ],
    [
     "Say in Telugu: I don’t want to wake up!",
     [
      "మేల్కోవాలని నాకు లేదు!",
      "నాకు మేల్కోవాలని లేదు!",
      "మేల్కోవాలని లేదు!"
     ]
    ],
    [
     "Say in Telugu: I don’t want to brush my teeth!",
     [
      "పళ్ళు తోముకోవాలని లేదు!",
      "నాకు పళ్ళు తోముకోవాలని లేదు!"
     ]
    ],
    [
     "Say in Telugu: I don’t want to have a bath!",
     [
      "స్నానం చెయ్యాలని లేదు!",
      "నాకు స్నానం చెయ్యాలని లేదు!"
     ]
    ],
    [
     "Complete with “to me”: ___ బడికి వెళ్ళాలని ఉంది.",
     [
      "నాకు"
     ]
    ]
   ],
   "mistake": [
    "నేను బడికి వెళ్ళాలని ఉంది.",
    "నాకు బడికి వెళ్ళాలని ఉంది.",
    "The wish is “to me”: the person is నాకు, because ఉంది here does not agree with నేను."
   ]
  },
  "dialogue": {
   "title": "ఇక లేవండి!",
   "lines": [
    [
     "A",
     "ఇక లేవండి!",
     "ika lēvaṇḍi! — Time to wake up."
    ],
    [
     "B",
     "మేల్కోవాలని నాకు లేదు!",
     "mēlkōvālani nāku lēdu! — I DON'T want to wake up!"
    ],
    [
     "A",
     "నీ పళ్ళు రోజూ తోముకో",
     "nī paḷḷu rōjū tōmukō — Brush your teeth every day."
    ],
    [
     "B",
     "పళ్ళు తోముకోవాలని లేదు!",
     "paḷḷu tōmukōvālani lēdu! — I DON'T want to brush my teeth!"
    ],
    [
     "A",
     "స్కూలుకి బయలుదేరే సమయం అయ్యింది, కాదా",
     "skūluki bayaludērē samayaṁ ayyindi, kādā — It is time to leave for school, isn’t it?"
    ],
    [
     "B",
     "అసలు... బడికి వెళ్ళాలని లేదు.",
     "asalu... baḍiki veḷḷālani lēdu. — Actually… I don’t want to go to school."
    ],
    [
     "A",
     "లత బడికి వెళ్ళింది.",
     "lata baḍiki veḷḷindi. — Lata has gone to school."
    ],
    [
     "B",
     "అవునా ? నాకు బడికి వెళ్ళాలని ఉంది.",
     "avunā ? nāku baḍiki veḷḷālani undi. — Really? I do want to go to school."
    ]
   ],
   "qs": [
    {
     "q": "Name one thing B does not want to do.",
     "a": [
      "wake up",
      "brush teeth",
      "brush his teeth",
      "brush her teeth",
      "go to school"
     ]
    },
    {
     "q": "Who has already gone to school?",
     "a": [
      "Lata"
     ]
    }
   ]
  },
  "text": {
   "title": "అమ్ము ఇంట్లో ఉంది",
   "kind": "Story",
   "paras": [
    [
     "ఆమె ఆరోగ్యం పాడయ్యింది. అందుచేత అమ్ము స్కూల్ కి వెళ్ళడం మానేసింది.",
     "āme ārōgyaṁ pāḍayyindi. anducēta ammu skūl ki veḷḷaḍaṁ mānēsindi. — She fell ill. So Ammu stopped going to school."
    ],
    [
     "ఆమె రోజంతా పక్క మీద పడుకునే ఉంది. రోజు మొత్తంలో ఒకే ఒక బ్రెడ్ ముక్క తింది.",
     "āme rōjantā pakka mīda paḍukunē undi. rōju mottaṁlō okē oka breḍ mukka tindi. — She lay in bed all day. In the whole day she ate just one slice of bread."
    ],
    [
     "“ఈరోజు ఇంట్లోనే ఉండు”, అంది అమ్మ. కానీ ఇప్పుడు ఆమెకు బడికి వెళ్ళాలని ఉంది.",
     "“īrōju iṇṭlōnē uṇḍu”, andi amma. kānī ippuḍu āmeku baḍiki veḷḷālani undi. — “Stay at home today,” said Amma. But now she wants to go to school."
    ]
   ],
   "qs": [
    {
     "q": "Why did Ammu miss school?",
     "a": [
      "she was ill",
      "she fell ill",
      "she was sick",
      "illness"
     ]
    },
    {
     "q": "What did she eat?",
     "a": [
      "a slice of bread",
      "one slice of bread",
      "bread"
     ]
    },
    {
     "q": "What does she want to do now?",
     "a": [
      "go to school",
      "to go to school"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message to a friend in 6–8 sentences. You are ill today: say what you do not feel like doing, what you need, what your mother said, and what you want to do tomorrow.",
   "sub": "నాకు with -ఆలని ఉంది for wishes and -ఆలని లేదు for refusals, plus a reason and a plan for tomorrow.",
   "use": [
    "బడికి",
    "భోజనం"
   ],
   "model": [
    "ఈ రోజు నాకు జ్వరం ఉంది. నాకు బడికి వెళ్ళాలని లేదు. భోజనం చెయ్యాలని కూడా లేదు. నాకు కొంచెం మంచి నీళ్ళు కావాలి. “ఈరోజు ఇంట్లోనే ఉండు”, అంది అమ్మ. నేను రోజంతా పుస్తకాలు చదువుతాను. రేపు నాకు బడికి వెళ్ళాలని ఉంది.",
    "The message separates wanting a thing (కావాలి) from wanting to do something (-ఆలని ఉంది)."
   ]
  }
 },
 {
  "level": "B2",
  "title": "ఎవరు గెలిచారో: questions inside sentences",
  "goal": "Build a question into a longer sentence: I don’t know who won, show me where it hurts.",
  "can": [
   "Turn a question into part of a sentence with -ఓ on the verb (ఎవరు గెలిచారో)",
   "Say “what to do, which to buy” with -ఆలో (కొనుక్కోవాలో)",
   "Say “whether or not” with -ఓ లేదో"
  ],
  "words": [
   [
    "గెలిచారో",
    "who won (inside a longer sentence)",
    "v",
    "gelicārō"
   ],
   [
    "తెలియదు",
    "is not known (నాకు తెలియదు: I don’t know)",
    "v",
    "teliyadu"
   ],
   [
    "చూపించు",
    "to show; show!",
    "v",
    "cūpiñcu"
   ],
   [
    "పుడుతుందో",
    "(where) it arises, (where) it hurts",
    "v",
    "puḍutundō"
   ],
   [
    "తోచలేదు",
    "did not occur (to someone)",
    "v",
    "tōcalēdu"
   ],
   [
    "జవాబు",
    "answer",
    "n",
    "javābu"
   ],
   [
    "చెప్పాలో",
    "(what) to say",
    "v",
    "ceppālō"
   ],
   [
    "కొనుక్కోవాలో",
    "(which) to buy",
    "v",
    "konukkōvālō"
   ],
   [
    "తెలిసింది",
    "became known",
    "v",
    "telisindi"
   ],
   [
    "చివరికి",
    "finally, in the end",
    "adv",
    "civariki"
   ],
   [
    "ఆవిరి",
    "steam",
    "n",
    "āviri"
   ],
   [
    "వస్తోందో",
    "(how) it is coming",
    "v",
    "vastōndō"
   ],
   [
    "ఎంతో",
    "how much (inside a longer sentence); very much",
    "adv",
    "entō"
   ],
   [
    "వెల",
    "price",
    "n",
    "vela"
   ],
   [
    "కథలు",
    "stories",
    "n",
    "kathalu"
   ]
  ],
  "grammar": {
   "title": "Embedded questions with -ఓ",
   "summary": "The verb of the inner question takes -ఓ: ఎవరు గెలిచారో నాకు తెలియదు (evaru gelicārō nāku teliyadu), “I don’t know who won.”",
   "body": [
    "Keep the question word where it is and add **-ఓ** to the verb of the inner question. The question “Who won?” becomes **ఎవరు గెలిచారో** in **ఎవరు గెలిచారో నాకు తెలియదు** (“I don’t know who won”).",
    "The inner verb keeps its own person ending before **-ఓ**: **వాళ్ళు ఎక్కడ ఉన్నారో నాకు తెలియదు** (“I don’t know where they are”). The main verb can also be a request: **ఎక్కడ నొప్పి పుడుతుందో నాకు చూపించు** (“Show me where it hurts”).",
    "For “what to say” or “which to buy”, the inner verb is the **-ఆలి** form with **-ఓ**, giving **-ఆలో**: **చివరికి ఏ పుస్తకాలు కొనుక్కోవాలో తెలిసింది.** (“Finally, we knew which books to buy.”)",
    "The inner question may also follow the main verb for effect: **చూడండి ఆవిరి ఎలా బయటికి వస్తోందో.** (“See how the steam is coming out.”) “Whether … or not” pairs the verb with **లేదో**: **వస్తుందోలేదో** (“whether she will come or not”)."
   ],
   "ex": [
    [
     "ఎవరు గెలిచారో నాకు తెలియదు",
     "evaru gelicārō nāku teliyadu — I don't know who won."
    ],
    [
     "వాళ్ళు ఎక్కడ ఉన్నారో నాకు తెలియదు",
     "vāḷḷu ekkaḍa unnārō nāku teliyadu — I don't know where they are."
    ],
    [
     "ఎక్కడ నొప్పి పుడుతుందో నాకు చూపించు",
     "ekkaḍa noppi puḍutundō nāku cūpiñcu — Show me where it hurts."
    ],
    [
     "చివరికి ఏ పుస్తకాలు కొనుక్కోవాలో తెలిసింది.",
     "civariki ē pustakālu konukkōvālō telisindi. — Finally, we knew which books to buy."
    ],
    [
     "ఆమెకి ఇంకేం జవాబు చెప్పాలో తోచలేదు.",
     "āmeki iṅkēṁ javābu ceppālō tōcalēdu. — She didn't know what else to say."
    ],
    [
     "చూడండి ఆవిరి ఎలా బయటికి వస్తోందో.",
     "cūḍaṇḍi āviri elā bayaṭiki vastōndō. — See how the steam is coming out."
    ]
   ],
   "drills": [
    [
     "Say in Telugu: I don’t know who won.",
     [
      "ఎవరు గెలిచారో నాకు తెలియదు"
     ]
    ],
    [
     "Say in Telugu: I don’t know where they are.",
     [
      "వాళ్ళు ఎక్కడ ఉన్నారో నాకు తెలియదు"
     ]
    ],
    [
     "Say in Telugu to a friend: Show me where it hurts.",
     [
      "ఎక్కడ నొప్పి పుడుతుందో నాకు చూపించు"
     ]
    ],
    [
     "Complete with the -ఆలో form “(which) to buy”: చివరికి ఏ పుస్తకాలు ___ తెలిసింది.",
     [
      "కొనుక్కోవాలో"
     ]
    ],
    [
     "Complete with the -ఆలో form of చెప్పు: ఆమెకి ఇంకేం జవాబు ___ తోచలేదు.",
     [
      "చెప్పాలో"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ఏ పుస్తకం?",
   "lines": [
    [
     "A",
     "ఏ పుస్తకాలు కొనుక్కోవాలో నాకు తెలియదు.",
     "ē pustakālu konukkōvālō nāku teliyadu. — I don’t know which books to buy."
    ],
    [
     "B",
     "నీకు ఏ పుస్తకాలు ఇష్టం?",
     "nīku ē pustakālu iṣṭaṁ? — Which books do you like?"
    ],
    [
     "A",
     "నాకు కథలు చదవడం ఇష్టం.",
     "nāku kathalu cadavaḍaṁ iṣṭaṁ. — I like reading stories."
    ],
    [
     "B",
     "ఆ పుస్తకం వెల ఎంత ?",
     "ā pustakaṁ vela enta ? — What is the price of that book?"
    ],
    [
     "A",
     "వెల ఎంతో నాకు తెలియదు.",
     "vela entō nāku teliyadu. — I don’t know what the price is."
    ],
    [
     "B",
     "దేని గురించి ఆలోచిస్తున్నావో చెప్పగలవా?",
     "dēni guriñci ālōcistunnāvō ceppagalavā? — Can you tell me what you're thinking about?"
    ],
    [
     "A",
     "చివరికి ఏ పుస్తకాలు కొనుక్కోవాలో తెలిసింది!",
     "civariki ē pustakālu konukkōvālō telisindi! — At last I know which books to buy!"
    ]
   ],
   "qs": [
    {
     "q": "What does A like reading?",
     "a": [
      "stories"
     ]
    },
    {
     "q": "What does A not know about the book?",
     "a": [
      "the price",
      "its price",
      "how much it costs"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "నువ్వే, మాత్రమే: emphasis and focus",
  "goal": "Put the weight of a sentence on one word: it was you, only that, not only this but that too.",
  "can": [
   "Single out a word with the ending -ఏ (నువ్వే, స్నేహితులే)",
   "Say “only” with మాత్రమే after the word it limits",
   "Grant a point and turn it with -ఏ కానీ"
  ],
  "words": [
   [
    "మాత్రమే",
    "only",
    "adv",
    "mātramē"
   ],
   [
    "మనుష్యులు",
    "human beings",
    "n",
    "manuṣyulu"
   ],
   [
    "జంతువులే",
    "animals (with emphasis)",
    "n",
    "jantuvulē"
   ],
   [
    "స్నేహితులే",
    "friends (with emphasis)",
    "n",
    "snēhitulē"
   ],
   [
    "నువ్వే",
    "you (and no one else)",
    "pron",
    "nuvvē"
   ],
   [
    "నేనే",
    "I myself, I and no one else",
    "pron",
    "nēnē"
   ],
   [
    "కాపలా",
    "guard, watch",
    "n",
    "kāpalā"
   ],
   [
    "కాయడమే",
    "keeping, watching (with emphasis)",
    "n",
    "kāyaḍamē"
   ],
   [
    "అందుచేత",
    "therefore, so",
    "conj",
    "anducēta"
   ],
   [
    "చిన్నదే",
    "small (granted)",
    "adj",
    "cinnadē"
   ],
   [
    "అందులో",
    "in it, among them",
    "adv",
    "andulō"
   ],
   [
    "నిన్నే",
    "you (as object, with emphasis)",
    "pron",
    "ninnē"
   ],
   [
    "నిందించాల్సి",
    "having to blame",
    "v",
    "nindiñcālsi"
   ],
   [
    "గొప్ప",
    "great",
    "adj",
    "goppa"
   ],
   [
    "చీకట్లోనూ",
    "even in the dark",
    "adv",
    "cīkaṭlōnū"
   ],
   [
    "సరిగానే",
    "correctly (with emphasis)",
    "adv",
    "sarigānē"
   ]
  ],
  "grammar": {
   "title": "Emphasis and focus with -ఏ and మాత్రమే",
   "summary": "The ending -ఏ singles a word out: అది నువ్వే అనుకుంటా (adi nuvvē anukuṇṭā), “I think it was you.”",
   "body": [
    "English says “it was **you**” with the voice or with “it was … who”. Telugu adds **-ఏ** to the word that matters: **నువ్వు** becomes **నువ్వే** in **అది నువ్వే అనుకుంటా** (“I think it was you”).",
    "On the second half of an “A is B” sentence, **-ఏ** insists on the identity: **పుస్తకాలు కూడా నా స్నేహితులే!** (“Books are my friends too!”) An action can be singled out in the same way through its **-డం** form: **ఇంటి కాపలా కాయడమే నా పని** (“guarding the house is my job”).",
    "**మాత్రమే** (“only”) follows the word it limits: **మీరు జంతువులు మాత్రమే!** (“You are only animals!”)",
    "**-ఏ కానీ** grants one point and turns to another: **దుకాణం చిన్నదే కానీ, అందులో చాలా పుస్తకాలుంటాయి.** (“The shop is small, but it has many books.”) For “not only … but also”, use **-ఏ కాదు … కూడా**: **నిన్నే కాదు నన్ను కూడా నిందించాల్సి వుంది** (“Not only you but I too was to blame”)."
   ],
   "ex": [
    [
     "అది నువ్వే అనుకుంటా",
     "adi nuvvē anukuṇṭā — I think it was you."
    ],
    [
     "పుస్తకాలు కూడా నా స్నేహితులే!",
     "pustakālu kūḍā nā snēhitulē! — Books are my friends too!"
    ],
    [
     "అందుచేత ఇంటి కాపలా కాయడమే నా పని.",
     "anducēta iṇṭi kāpalā kāyaḍamē nā pani. — So guarding the house is my job."
    ],
    [
     "అయితే! మీరు జంతువులు మాత్రమే! నాకు తెలుసు మరి!",
     "ayitē! mīru jantuvulu mātramē! nāku telusu mari! — So then! You are only animals! I know that!"
    ],
    [
     "దుకాణం చిన్నదే కానీ, అందులో చాలా పుస్తకాలుంటాయి.",
     "dukāṇaṁ cinnadē kānī, andulō cālā pustakāluṇṭāyi. — The shop is small, but it has many books."
    ],
    [
     "నిన్నే కాదు నన్ను కూడా నిందించాల్సి వుంది",
     "ninnē kādu nannu kūḍā nindiñcālsi vundi — Not only you but I too was to blame."
    ]
   ],
   "drills": [
    [
     "Say in Telugu, stressing “you” (friend): I think it was you.",
     [
      "అది నువ్వే అనుకుంటా"
     ]
    ],
    [
     "Say in Telugu, with -ఏ: Books are my friends too!",
     [
      "పుస్తకాలు కూడా నా స్నేహితులే!"
     ]
    ],
    [
     "Say in Telugu, with -ఏ: Humans are animals too!",
     [
      "మనుష్యులు కూడా జంతువులే!"
     ]
    ],
    [
     "Complete with “only”: మీరు జంతువులు ___!",
     [
      "మాత్రమే"
     ]
    ],
    [
     "Complete with “small (granted)”: దుకాణం ___ కానీ, అందులో చాలా పుస్తకాలుంటాయి.",
     [
      "చిన్నదే"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "నేనే గొప్ప",
   "lines": [
    [
     "A",
     "నేనే గొప్ప.",
     "nēnē goppa. — I am the best!"
    ],
    [
     "B",
     "అయితే ఏం!",
     "ayitē ēṁ! — So what?"
    ],
    [
     "A",
     "నాకన్నీ తెలుసు.",
     "nākannī telusu. — I know it all!"
    ],
    [
     "B",
     "మనుష్యులు కూడా జంతువులే!",
     "manuṣyulu kūḍā jantuvulē! — Humans are animals too."
    ],
    [
     "A",
     "అయితే! మీరు జంతువులు మాత్రమే! నాకు తెలుసు మరి!",
     "ayitē! mīru jantuvulu mātramē! nāku telusu mari! — So then! You are only animals! I know that!"
    ],
    [
     "B",
     "మేము చీకట్లోనూ చూడగలం.",
     "mēmu cīkaṭlōnū cūḍagalaṁ. — We can see even in the dark."
    ],
    [
     "A",
     "నీవు సరిగానే చెప్పావేమో!",
     "nīvu sarigānē ceppāvēmō! — You may be right."
    ]
   ],
   "qs": [
    {
     "q": "What does B say humans are?",
     "a": [
      "animals",
      "animals too"
     ]
    },
    {
     "q": "What can B’s kind do in the dark?",
     "a": [
      "see",
      "they can see"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "కూర్చోవడం, వినటం: actions as nouns",
  "goal": "Turn actions into nouns to judge them, begin them or give them up.",
  "can": [
   "Make a noun from a verb with -డం or -టం (కూర్చోవడం, వినటం)",
   "Judge an action with కష్టం, మంచిది కాదు, తమాషాగా ఉంటుంది",
   "Say that someone gave up or began an action (వెళ్ళడం మానేసింది, చదవడం మొదలు పెట్టారు)"
  ],
  "words": [
   [
    "కదలకుండా",
    "without moving",
    "adv",
    "kadalakuṇḍā"
   ],
   [
    "ఉండడం",
    "being, staying",
    "n",
    "uṇḍaḍaṁ"
   ],
   [
    "గమ్మున",
    "quietly, without a word",
    "adv",
    "gammuna"
   ],
   [
    "మరీ",
    "even more; too",
    "adv",
    "marī"
   ],
   [
    "కష్టం",
    "difficult; difficulty",
    "adj",
    "kaṣṭaṁ"
   ],
   [
    "శరీరం",
    "body",
    "n",
    "śarīraṁ"
   ],
   [
    "వినటం",
    "listening",
    "n",
    "vinaṭaṁ"
   ],
   [
    "తమాషాగా",
    "fun, in an amusing way",
    "adv",
    "tamāṣāgā"
   ],
   [
    "కూర్చోవడం",
    "sitting",
    "n",
    "kūrcōvaḍaṁ"
   ],
   [
    "రోజంతా",
    "all day",
    "adv",
    "rōjantā"
   ],
   [
    "మానేసింది",
    "she stopped, she gave up",
    "v",
    "mānēsindi"
   ],
   [
    "చదవడం",
    "reading",
    "n",
    "cadavaḍaṁ"
   ],
   [
    "నడవడం",
    "walking",
    "n",
    "naḍavaḍaṁ"
   ],
   [
    "త్రొక్కడం",
    "pedalling, riding (a bicycle)",
    "n",
    "trokkaḍaṁ"
   ],
   [
    "పైకెత్తడానికి",
    "to lift up",
    "n",
    "paikettaḍāniki"
   ],
   [
    "సాహసించలేదు",
    "did not dare",
    "v",
    "sāhasiñcalēdu"
   ]
  ],
  "grammar": {
   "title": "Nominalisation: verbs as nouns in -డం and -టం",
   "summary": "An action becomes the topic of the sentence: రోజంతా కూర్చోవడం నీకు మంచిది కాదు (rōjantā kūrcōvaḍaṁ nīku mañcidi kādu), “Sitting down all day is bad for you.”",
   "body": [
    "Add **-డం** to a verb and it becomes a noun, like English “-ing”: **కూర్చోవడం** is “sitting”. It keeps its own time words and objects: **రోజంతా కూర్చోవడం నీకు మంచిది కాదు** (“Sitting down all day is bad for you”).",
    "The ending **-టం** is used in the same way: **నా శరీరం చెప్పేది వినటం చాలా తమాషాగా ఉంటుంది.** (“It is fun listening to my body.”)",
    "Because it is a noun, it can be compared and judged: **కదలకుండా ఉండడం ఎంతో కష్టం, గమ్మున ఉండడం మరీ కష్టం.** (“It’s hard to be still, it’s harder to be quiet.”) It can also be the thing you stop: **స్కూల్ కి వెళ్ళడం మానేసింది** (“she stopped going to school”).",
    "It takes case endings too: **పైకెత్తడం** becomes **పైకెత్తడానికి** in **తలను పైకెత్తడానికి సాహసించలేదు** (“did not dare to lift her head”)."
   ],
   "ex": [
    [
     "కదలకుండా ఉండడం ఎంతో కష్టం, గమ్మున ఉండడం మరీ కష్టం.",
     "kadalakuṇḍā uṇḍaḍaṁ entō kaṣṭaṁ, gammuna uṇḍaḍaṁ marī kaṣṭaṁ. — It is very hard to be still, and harder to be quiet."
    ],
    [
     "రోజంతా కూర్చోవడం నీకు మంచిది కాదు",
     "rōjantā kūrcōvaḍaṁ nīku mañcidi kādu — Sitting down all day is bad for you."
    ],
    [
     "నా శరీరం చెప్పేది వినటం చాలా తమాషాగా ఉంటుంది.",
     "nā śarīraṁ ceppēdi vinaṭaṁ cālā tamāṣāgā uṇṭundi. — It is fun listening to my body."
    ],
    [
     "అందుచేత అమ్ము స్కూల్ కి వెళ్ళడం మానేసింది.",
     "anducēta ammu skūl ki veḷḷaḍaṁ mānēsindi. — So Ammu stopped going to school."
    ],
    [
     "తొందర్లోనే కథలు కూడా చదవడం మొదలు పెట్టారు.",
     "tondarlōnē kathalu kūḍā cadavaḍaṁ modalu peṭṭāru. — Before long they began reading stories too."
    ],
    [
     "శాంతి తల ఆడించిందే గానీ, తలను పైకెత్తడానికి సాహసించలేదు.",
     "śānti tala āḍiñcindē gānī, talanu paikettaḍāniki sāhasiñcalēdu. — Shanti nodded, but did not dare to lift her head."
    ]
   ],
   "drills": [
    [
     "Say in Telugu to a friend: Sitting down all day is bad for you (“not good”).",
     [
      "రోజంతా కూర్చోవడం నీకు మంచిది కాదు"
     ]
    ],
    [
     "Complete with the -టం form “listening”, from విను: నా శరీరం చెప్పేది ___ చాలా తమాషాగా ఉంటుంది.",
     [
      "వినటం"
     ]
    ],
    [
     "Complete with “being, staying”: గమ్మున ___ మరీ కష్టం.",
     [
      "ఉండడం",
      "ఉండటం"
     ]
    ],
    [
     "Complete with the -డం form “going”: అమ్ము స్కూల్ కి ___ మానేసింది.",
     [
      "వెళ్ళడం"
     ]
    ],
    [
     "Say in Telugu: I like cycling.",
     [
      "నాకు సైకిల్ త్రొక్కడం ఇష్టం."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "రోజంతా కూర్చోవడం",
   "lines": [
    [
     "A",
     "రోజంతా కూర్చోవడం నీకు మంచిది కాదు.",
     "rōjantā kūrcōvaḍaṁ nīku mañcidi kādu. — Sitting down all day is bad for you."
    ],
    [
     "B",
     "నాకు తెలుసు, కానీ నడవడం కష్టం.",
     "nāku telusu, kānī naḍavaḍaṁ kaṣṭaṁ. — I know, but walking is hard."
    ],
    [
     "A",
     "నీకు ఏం చేయడం ఇష్టం?",
     "nīku ēṁ cēyaḍaṁ iṣṭaṁ? — What do you like doing?"
    ],
    [
     "B",
     "నాకు సైకిల్ త్రొక్కడం ఇష్టం.",
     "nāku saikil trokkaḍaṁ iṣṭaṁ. — I like cycling."
    ],
    [
     "A",
     "అద్భుతం! రోజూ సైకిల్ త్రొక్కడం మంచిది.",
     "adbhutaṁ! rōjū saikil trokkaḍaṁ mañcidi. — Wonderful! Cycling every day is good."
    ],
    [
     "B",
     "తప్పకుండా! రేపు మొదలుపెడతాను.",
     "tappakuṇḍā! rēpu modalupeḍatānu. — Definitely! I will start tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "What is bad for B?",
     "a": [
      "sitting all day",
      "sitting down all day",
      "sitting"
     ]
    },
    {
     "q": "What does B like doing?",
     "a": [
      "cycling",
      "riding a bicycle",
      "riding a bike"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "ముందుగా … ఆ తరువాత: describing how something is done",
  "goal": "Describe a process step by step without naming who does it.",
  "can": [
   "Describe steps with a verb in -ారు and no subject (నింపుతున్నారు, వదిలేస్తారు)",
   "Name the means with ద్వారా or -ని ఉపయోగించి",
   "Say “so that it does not …” with -కుండా"
  ],
  "words": [
   [
    "ముందుగా",
    "first, first of all",
    "adv",
    "mundugā"
   ],
   [
    "నేడు",
    "today, nowadays",
    "adv",
    "nēḍu"
   ],
   [
    "యంత్రాల",
    "of machines",
    "n",
    "yantrāla"
   ],
   [
    "ద్వారా",
    "by means of, through",
    "prep",
    "dvārā"
   ],
   [
    "నింపుతున్నారు",
    "(they) are filling; are being filled",
    "v",
    "nimputunnāru"
   ],
   [
    "నింపరు",
    "(they) do not fill; are not filled",
    "v",
    "nimparu"
   ],
   [
    "అంచువరకు",
    "up to the brim",
    "adv",
    "añcuvaraku"
   ],
   [
    "వీలుగా",
    "so as to make it possible, conveniently",
    "adv",
    "vīlugā"
   ],
   [
    "అంగుళం",
    "inch",
    "n",
    "aṅguḷaṁ"
   ],
   [
    "వదిలేస్తారు",
    "(they) leave; is left",
    "v",
    "vadilēstāru"
   ],
   [
    "మూత",
    "lid, cap",
    "n",
    "mūta"
   ],
   [
    "బిగించి",
    "having tightened",
    "v",
    "bigiñci"
   ],
   [
    "కారకుండా",
    "so that it does not leak",
    "adv",
    "kārakuṇḍā"
   ],
   [
    "ఉపయోగించి",
    "using, by using",
    "v",
    "upayōgiñci"
   ],
   [
    "రంధ్రం",
    "hole",
    "n",
    "randhraṁ"
   ],
   [
    "సిద్ధంగా",
    "ready",
    "adv",
    "siddhaṅgā"
   ]
  ],
  "grammar": {
   "title": "Processes: the subjectless -ారు verb, ద్వారా and -కుండా",
   "summary": "No one is named, only the step: కానీ ట్యూబులని అంచువరకు నింపరు. (kānī ṭyūbulani añcuvaraku nimparu), “But the tubes are not filled to the brim.”",
   "body": [
    "Where English uses the passive (“the tubes are filled”), Telugu can use the **-ారు** form with no subject: **టూత్‌పేస్ట్ ట్యూబులను యంత్రాల ద్వారా నింపుతున్నారు** (“toothpaste tubes are filled by machines”). The negative here is **నింపరు**: **కానీ ట్యూబులని అంచువరకు నింపరు.**",
    "Name the means with **ద్వారా** (“by means of”) or with an object and **ఉపయోగించి** (“using”): **ఇప్పుడు ఫోర్క్ ని ఉపయోగించి పూరీకి రంధ్రం చేయండి.** (“Now, using a fork, make a hole in the poori.”)",
    "Give the reason for a step with **-కుండా** for what must not happen, as in **పేస్టు కారకుండా** (“so that the paste does not leak”), or with **వీలుగా**: **సీల్ చెయ్యడానికి వీలుగా అర అంగుళం వదిలేస్తారు.** (“Half an inch is left so that it can be sealed.”)",
    "Order the steps with **ముందుగా** (first), **ఆ తరువాత** (after that) and **చివరికి** (finally). One story lines up all three: **ముందుగా, పక్షులు వచ్చాయి. ఆ తరువాత జంతువులు వచ్చాయి. చివరికి, పాములు వచ్చాయి.** (“First came the birds. Next came the animals. Finally came the snakes.”)"
   ],
   "ex": [
    [
     "నేడు, టూత్‌పేస్ట్ ట్యూబులను యంత్రాల ద్వారా నింపుతున్నారు.",
     "nēḍu, ṭūtpēsṭ ṭyūbulanu yantrāla dvārā nimputunnāru. — Today, toothpaste tubes are filled using machines."
    ],
    [
     "కానీ ట్యూబులని అంచువరకు నింపరు.",
     "kānī ṭyūbulani añcuvaraku nimparu. — But the tubes are not filled to the brim."
    ],
    [
     "సీల్ చెయ్యడానికి వీలుగా అర అంగుళం వదిలేస్తారు.",
     "sīl ceyyaḍāniki vīlugā ara aṅguḷaṁ vadilēstāru. — Half an inch is left so that it can be sealed."
    ],
    [
     "ఆ తరువాత చేయాల్సిందల్లా పేస్టు కారకుండా ఆ వైపుని గట్టిగా మూసివేయడమే.",
     "ā taruvāta cēyālsindallā pēsṭu kārakuṇḍā ā vaipuni gaṭṭigā mūsivēyaḍamē. — After that, all you have to do is seal the end tight so that the paste will not leak."
    ],
    [
     "ఇప్పుడు ఫోర్క్ ని ఉపయోగించి పూరీకి రంధ్రం చేయండి.",
     "ippuḍu phōrk ni upayōgiñci pūrīki randhraṁ cēyaṇḍi. — Now, using a fork, make a hole in the poori."
    ]
   ],
   "drills": [
    [
     "Say in Telugu: But the tubes (ట్యూబులని) are not filled to the brim.",
     [
      "కానీ ట్యూబులని అంచువరకు నింపరు."
     ]
    ],
    [
     "Complete with “by means of”: ట్యూబులను యంత్రాల ___ నింపుతున్నారు.",
     [
      "ద్వారా"
     ]
    ],
    [
     "Complete with “using”: ఫోర్క్ ని ___ పూరీకి రంధ్రం చేయండి.",
     [
      "ఉపయోగించి"
     ]
    ],
    [
     "Complete with “so that it does not leak”: పేస్టు ___ ఆ వైపుని గట్టిగా మూసివేయడమే.",
     [
      "కారకుండా"
     ]
    ],
    [
     "Say in Telugu: First, the birds came.",
     [
      "ముందుగా, పక్షులు వచ్చాయి."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "పూరీలో ఏముంది?",
   "lines": [
    [
     "A",
     "ఇప్పుడేం చేయడం?",
     "ippuḍēṁ cēyaḍaṁ? — Now what shall we do?"
    ],
    [
     "B",
     "ఇప్పుడు ఫోర్క్ ని ఉపయోగించి పూరీకి రంధ్రం చేయండి.",
     "ippuḍu phōrk ni upayōgiñci pūrīki randhraṁ cēyaṇḍi. — Now, using a fork, make a hole in the poori."
    ],
    [
     "A",
     "చూడండి ఆవిరి ఎలా బయటికి వస్తోందో.",
     "cūḍaṇḍi āviri elā bayaṭiki vastōndō. — See how the steam is coming out."
    ],
    [
     "B",
     "అందువలన పొంగిన పూరీ లో గాలి ఉండదు.",
     "anduvalana poṅgina pūrī lō gāli uṇḍadu. — So there is no air in a puffed poori."
    ],
    [
     "A",
     "మరి పూరీ లో ఏముంది?",
     "mari pūrī lō ēmundi? — Then what is in the poori?"
    ],
    [
     "B",
     "దానిలో ఆవిరి ఉంటుంది; సరేనా?",
     "dānilō āviri uṇṭundi; sarēnā? — It has steam in it, right?"
    ]
   ],
   "qs": [
    {
     "q": "What tool is used to make the hole?",
     "a": [
      "a fork",
      "fork"
     ]
    },
    {
     "q": "What is inside a puffed poori?",
     "a": [
      "steam"
     ]
    }
   ]
  },
  "text": {
   "title": "టూత్‌పేస్ట్ ట్యూబ్",
   "kind": "Article",
   "paras": [
    [
     "అవును, వాళ్లు మూత బిగించి ఉంచి రెండవ వైపు తెరిచారు! ఆ తరువాత చేయాల్సిందల్లా పేస్టు కారకుండా ఆ వైపుని గట్టిగా మూసివేయడమే.",
     "avunu, vāḷlu mūta bigiñci uñci reṇḍava vaipu tericāru! ā taruvāta cēyālsindallā pēsṭu kārakuṇḍā ā vaipuni gaṭṭigā mūsivēyaḍamē. — Yes, they kept the cap screwed on tight and opened the other end! After that, all you have to do is seal that end tight so that the paste does not leak."
    ],
    [
     "నేడు, టూత్‌పేస్ట్ ట్యూబులను యంత్రాల ద్వారా నింపుతున్నారు. కానీ ట్యూబులని అంచువరకు నింపరు.",
     "nēḍu, ṭūtpēsṭ ṭyūbulanu yantrāla dvārā nimputunnāru. kānī ṭyūbulani añcuvaraku nimparu. — Today, toothpaste tubes are filled using machines. But the tubes are not filled to the brim."
    ],
    [
     "సీల్ చెయ్యడానికి వీలుగా అర అంగుళం వదిలేస్తారు. ఇప్పుడు పేస్ట్ వత్తుకోడానికి ట్యూబ్ సిద్ధంగా ఉంది!",
     "sīl ceyyaḍāniki vīlugā ara aṅguḷaṁ vadilēstāru. ippuḍu pēsṭ vattukōḍāniki ṭyūb siddhaṅgā undi! — Half an inch is left so that it can be sealed. Now the tube is ready to be squeezed!"
    ]
   ],
   "qs": [
    {
     "q": "Which end of the tube is opened for filling?",
     "a": [
      "the other end",
      "the second end",
      "the end without the cap"
     ]
    },
    {
     "q": "How are the tubes filled today?",
     "a": [
      "by machines",
      "using machines",
      "with machines",
      "machines"
     ]
    },
    {
     "q": "How much space is left empty?",
     "a": [
      "half an inch",
      "half inch"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Explain to a visitor how an everyday product, such as a tube of toothpaste, is filled and closed. Give the steps in order, name the means used, explain one precaution and finish with the result. Write 70–100 words.",
   "sub": "Subjectless -ారు verbs, ముందుగా and ఆ తరువాత for order, ద్వారా or ఉపయోగించి for the means, and -కుండా for what must not happen.",
   "use": [
    "ముందుగా",
    "ద్వారా",
    "కారకుండా"
   ],
   "model": [
    "మీరు రోజూ టూత్‌పేస్ట్ ఉపయోగిస్తారు. కానీ ఆ ట్యూబ్ ఎలా తయారవుతుంది, మీకు తెలుసా? నేడు, టూత్‌పేస్ట్ ట్యూబులను యంత్రాల ద్వారా నింపుతున్నారు. ముందుగా మూత బిగించి ఉంచి రెండవ వైపు నుంచి ట్యూబులను నింపుతారు. కానీ ట్యూబులని అంచువరకు నింపరు. సీల్ చెయ్యడానికి వీలుగా అర అంగుళం వదిలేస్తారు. పేస్ట్ బయటికి రాకుండా ఇలా చేస్తారు. ఆ తరువాత చేయాల్సిందల్లా పేస్టు కారకుండా ఆ వైపుని గట్టిగా మూసివేయడమే. ఈ పని కూడా యంత్రాల ద్వారా చేస్తారు. అందుకే ఈ పని చాలా వేగంగా పూర్తి అవుతుంది. చివరికి ట్యూబులను పెట్టెలో పెడతారు. ఇప్పుడు పేస్ట్ వత్తుకోడానికి ట్యూబ్ సిద్ధంగా ఉంది!",
    "Each step is a subjectless -ారు verb, and the precaution (కారకుండా) is tied to the step that needs it."
   ]
  }
 },
 {
  "level": "B2",
  "title": "చెప్పగలవా, చెప్పగలరా: formal and informal requests",
  "goal": "Make the same request to a friend and to a stranger, changing every verb that has to change.",
  "can": [
   "Ask a friend with -గలవా? or -తావా? and a stranger with -గలరా?",
   "Carry the formal form through both verbs of a long request",
   "Soften with కొంచెం and forbid politely with దయచేసి … -వద్దు"
  ],
  "words": [
   [
    "చెప్పగలరా",
    "could you tell (formal)",
    "v",
    "ceppagalarā"
   ],
   [
    "చెప్తావా",
    "will you tell (informal)",
    "v",
    "ceptāvā"
   ],
   [
    "కొంచెం",
    "a little; just (softens a request)",
    "adv",
    "koñceṁ"
   ],
   [
    "దేని",
    "of what",
    "pron",
    "dēni"
   ],
   [
    "గురించి",
    "about",
    "prep",
    "guriñci"
   ],
   [
    "ఆలోచిస్తున్నారో",
    "(what) you are thinking (formal)",
    "v",
    "ālōcistunnārō"
   ],
   [
    "మాట్లాడారు",
    "you talked (formal); they talked",
    "v",
    "māṭlāḍāru"
   ],
   [
    "మాట్లాడావు",
    "you talked (informal)",
    "v",
    "māṭlāḍāvu"
   ],
   [
    "దగ్గరలో",
    "nearby",
    "adv",
    "daggaralō"
   ],
   [
    "క్షమించు",
    "forgive (informal)",
    "v",
    "kṣamiñcu"
   ],
   [
    "నిజంగా",
    "really",
    "adv",
    "nijaṅgā"
   ],
   [
    "చేయవద్దు",
    "do not do",
    "v",
    "cēyavaddu"
   ],
   [
    "ప్రతి",
    "every",
    "adj",
    "prati"
   ],
   [
    "నిమిషాలకు",
    "(every so many) minutes",
    "n",
    "nimiṣālaku"
   ],
   [
    "బయలుదేరుతుంది",
    "leaves, sets out",
    "v",
    "bayaludērutundi"
   ]
  ],
  "grammar": {
   "title": "Formal and informal requests: -గలవా and -గలరా",
   "summary": "One request, two registers: చెప్పగలవా? (ceppagalavā) to a friend, చెప్పగలరా? (ceppagalarā) to someone you treat formally.",
   "body": [
    "Compare **దేని గురించి ఆలోచిస్తున్నావో చెప్పగలవా?** with **మీరు దేని గురించి ఆలోచిస్తున్నారో చెప్పగలరా?** Both mean “Can you tell me what you’re thinking about?” In the formal version the inner verb (**-ారో**) and the main verb (**-గలరా**) both change. Changing only one of them mixes the registers.",
    "The same switch runs through plain questions: **నువ్వు దేని గురించి మాట్లాడావు ?** to a friend, **మీరు దేని గురించి మాట్లాడారు.** to someone you treat formally or to several people.",
    "**కొంచెం** (“a little”) softens a request without making it formal: **దగ్గరలో వున్న బస్ స్టాప్ ఎక్కడో కొంచెం చెప్తావా** asks a friend or a younger person for the nearest bus stop. To an older stranger, finish with **చెప్పగలరా** instead.",
    "To ask someone not to do something, put **దయచేసి** before **-వద్దు**: **“దయచేసి ఆ పని చేయవద్దు, నీళ్లు లేకపోతే చేపలు చచ్చిపోతాయి,” అన్నది.** (“Please don’t do that,” she said, “without water, the fish will die.”) An apology between friends uses the informal **క్షమించు**: **నిన్న రాత్రికి నన్ను నిజంగా క్షమించు** (“I’m really sorry about last night”)."
   ],
   "ex": [
    [
     "దేని గురించి ఆలోచిస్తున్నావో చెప్పగలవా?",
     "dēni guriñci ālōcistunnāvō ceppagalavā? — Can you tell me what you’re thinking about? (informal)"
    ],
    [
     "మీరు దేని గురించి ఆలోచిస్తున్నారో చెప్పగలరా?",
     "mīru dēni guriñci ālōcistunnārō ceppagalarā? — Can you tell me what you’re thinking about? (formal)"
    ],
    [
     "నువ్వు దేని గురించి మాట్లాడావు ?",
     "nuvvu dēni guriñci māṭlāḍāvu ? — What did you talk about? (informal)"
    ],
    [
     "మీరు దేని గురించి మాట్లాడారు.",
     "mīru dēni guriñci māṭlāḍāru. — What did you talk about? (formal)"
    ],
    [
     "దగ్గరలో వున్న బస్ స్టాప్ ఎక్కడో కొంచెం చెప్తావా",
     "daggaralō vunna bas sṭāp ekkaḍō koñceṁ ceptāvā — Can you tell me where the nearest bus stop is? (informal)"
    ],
    [
     "“దయచేసి ఆ పని చేయవద్దు, నీళ్లు లేకపోతే చేపలు చచ్చిపోతాయి,” అన్నది.",
     "“dayacēsi ā pani cēyavaddu, nīḷlu lēkapōtē cēpalu caccipōtāyi,” annadi. — “Please don’t do that,” she said, “without water, the fish will die.”"
    ]
   ],
   "drills": [
    [
     "Ask a friend in Telugu: Can you tell me what you’re thinking about?",
     [
      "దేని గురించి ఆలోచిస్తున్నావో చెప్పగలవా?",
      "నువ్వు దేని గురించి ఆలోచిస్తున్నావో చెప్పగలవా?"
     ]
    ],
    [
     "Ask your manager in Telugu: Can you tell me what you’re thinking about?",
     [
      "మీరు దేని గురించి ఆలోచిస్తున్నారో చెప్పగలరా?",
      "దేని గురించి ఆలోచిస్తున్నారో చెప్పగలరా?"
     ]
    ],
    [
     "Ask a friend in Telugu: What did you talk about?",
     [
      "నువ్వు దేని గురించి మాట్లాడావు ?",
      "దేని గురించి మాట్లాడావు?"
     ]
    ],
    [
     "Ask two officials in Telugu: What did you talk about?",
     [
      "మీరు దేని గురించి మాట్లాడారు.",
      "దేని గురించి మాట్లాడారు?"
     ]
    ],
    [
     "Say in Telugu, courteously: Please don’t do that (“that work”).",
     [
      "దయచేసి ఆ పని చేయవద్దు"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "బస్ స్టాప్ ఎక్కడ?",
   "lines": [
    [
     "A",
     "దగ్గరలో వున్న బస్ స్టాప్ ఎక్కడో కొంచెం చెప్తావా",
     "daggaralō vunna bas sṭāp ekkaḍō koñceṁ ceptāvā — Can you tell me where the nearest bus stop is? (to a friend)"
    ],
    [
     "B",
     "నాకు తెలియదు. ఆయనను అడుగు.",
     "nāku teliyadu. āyananu aḍugu. — I don’t know. Ask that gentleman."
    ],
    [
     "A",
     "నమస్కారం. దగ్గరలో వున్న బస్ స్టాప్ ఎక్కడో కొంచెం చెప్పగలరా?",
     "namaskāraṁ. daggaralō vunna bas sṭāp ekkaḍō koñceṁ ceppagalarā? — Hello. Could you tell me where the nearest bus stop is? (to a stranger)"
    ],
    [
     "C",
     "స్టేషన్ దగ్గర ఉంది. మీరు ఎక్కడికి వెళ్ళాలి?",
     "sṭēṣan daggara undi. mīru ekkaḍiki veḷḷāli? — It is near the station. Where do you have to go?"
    ],
    [
     "A",
     "నేను విజయవాడ వెళ్ళాలి.",
     "nēnu vijayavāḍa veḷḷāli. — I have to go to Vijayawada."
    ],
    [
     "C",
     "ప్రతి పది నిమిషాలకు బస్ బయలుదేరుతుంది.",
     "prati padi nimiṣālaku bas bayaludērutundi. — The bus leaves every ten minutes."
    ],
    [
     "A",
     "ధన్యవాదాలు.",
     "dhanyavādālu. — Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Where is the bus stop?",
     "a": [
      "near the station",
      "by the station"
     ]
    },
    {
     "q": "How often does the bus leave?",
     "a": [
      "every ten minutes",
      "every 10 minutes"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "In a meeting your senior manager has gone quiet. Ask, formally, whether the manager can tell you what he or she is thinking about.",
    "criteria": [
     "Uses the formal inner verb ఆలోచిస్తున్నారో",
     "Ends the request with చెప్పగలరా"
    ],
    "model": [
     "మీరు దేని గురించి ఆలోచిస్తున్నారో చెప్పగలరా?",
     "mīru dēni guriñci ālōcistunnārō ceppagalarā? — Can you tell me what you're thinking about?"
    ],
    "evidence": [
     "మీరు దేని గురించి ఆలోచిస్తున్నారో చెప్పగలరా?",
     "mīru dēni guriñci ālōcistunnārō ceppagalarā? — Can you tell me what you're thinking about?"
    ]
   },
   {
    "prompt": "You let an old friend down last night. Apologise informally, the way close friends do.",
    "criteria": [
     "Uses the informal క్షమించు",
     "Mentions last night"
    ],
    "model": [
     "నిన్న రాత్రికి నన్ను నిజంగా క్షమించు",
     "ninna rātriki nannu nijaṅgā kṣamiñcu — I'm really sorry about last night."
    ],
    "evidence": [
     "నిన్న రాత్రికి నన్ను నిజంగా క్షమించు",
     "ninna rātriki nannu nijaṅgā kṣamiñcu — I'm really sorry about last night."
    ]
   },
   {
    "prompt": "You have just asked a classmate for the nearest bus stop and the classmate does not know. Turn to an elderly stranger and ask the same thing in the right register.",
    "criteria": [
     "Changes చెప్తావా to చెప్పగలరా",
     "Keeps the softener కొంచెం or adds a polite greeting"
    ],
    "model": [
     "దగ్గరలో వున్న బస్ స్టాప్ ఎక్కడో కొంచెం చెప్పగలరా?",
     "daggaralō vunna bas sṭāp ekkaḍō koñceṁ ceppagalarā? — Could you tell me where the nearest bus stop is?"
    ],
    "evidence": [
     "మీరు దేని గురించి ఆలోచిస్తున్నారో చెప్పగలరా?",
     "mīru dēni guriñci ālōcistunnārō ceppagalarā? — Can you tell me what you're thinking about?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "మాట నిలబెట్టుకో: idioms and fixed expressions",
  "goal": "Recognise and use fixed expressions whose meaning goes beyond their separate words.",
  "can": [
   "Talk about promises with మాట నిలబెట్టుకొను and ఒట్టు మీద నిలబడు",
   "Read body-part expressions such as తోక ముడిచి and చెవులు రిక్కించింది",
   "Use fixed noun and verb pairs such as ప్రతీకారం తీర్చుకొను"
  ],
  "words": [
   [
    "మాట",
    "word; what one has said",
    "n",
    "māṭa"
   ],
   [
    "నిలబెట్టుకోలేదు",
    "did not keep (one’s word)",
    "v",
    "nilabeṭṭukōlēdu"
   ],
   [
    "ఒట్టు",
    "oath, vow",
    "n",
    "oṭṭu"
   ],
   [
    "నిలబడటం",
    "standing; standing by",
    "n",
    "nilabaḍaṭaṁ"
   ],
   [
    "తోక",
    "tail",
    "n",
    "tōka"
   ],
   [
    "ముడిచి",
    "having folded, tucked",
    "v",
    "muḍici"
   ],
   [
    "పరుగుతీసింది",
    "ran off",
    "v",
    "parugutīsindi"
   ],
   [
    "చెవులు",
    "ears",
    "n",
    "cevulu"
   ],
   [
    "రిక్కించింది",
    "pricked up",
    "v",
    "rikkiñcindi"
   ],
   [
    "ఫక్కున",
    "with a burst (of laughter)",
    "adv",
    "phakkuna"
   ],
   [
    "ప్రతీకారం",
    "revenge",
    "n",
    "pratīkāraṁ"
   ],
   [
    "తీర్చుకున్నాడు",
    "he took (revenge)",
    "v",
    "tīrcukunnāḍu"
   ],
   [
    "పిచ్చి",
    "madness, craze",
    "n",
    "picci"
   ],
   [
    "గాడిద",
    "donkey",
    "n",
    "gāḍida"
   ],
   [
    "వదిలేస్తాను",
    "I will let go, I will let it pass",
    "v",
    "vadilēstānu"
   ]
  ],
  "grammar": {
   "title": "Idioms: promises, tails and ears",
   "summary": "A promise is a word you make stand: అతను తన మాట నిలబెట్టుకోలేదు (atanu tana māṭa nilabeṭṭukōlēdu), “He didn’t keep his word.”",
   "body": [
    "Promises “stand” in Telugu. **మాట** is “word”, and keeping it is **నిలబెట్టుకొను**, to make it stand: **అతను తన మాట నిలబెట్టుకోలేదు** (“He didn’t keep his word”). In the same picture you stand on a vow: **ఒట్టు మీద ఎలా నిలబడటం?** (“How can I keep my promise?”)",
    "Animal body parts give expressions close to English ones. A frightened animal leaves with its tail folded: **గాడిద కంగారు పడి తోక ముడిచి పరుగుతీసింది.** (“The donkey tucked his tail between his legs and ran off.”) An alert one pricks up its ears: **అది ఒక్కసారిగా చెవులు రిక్కించింది.**",
    "Some nouns come with their own verb, and the pair must be learnt together. Revenge is “settled”: **అతను ప్రతీకారం తీర్చుకున్నాడు** (“He took revenge”). A sudden laugh goes with **ఫక్కున**: **\"అలాగే\" అంటూ ఫక్కున నవ్వింది చిట్టెలుక.** (“‘Alright,’ laughed the mouse.”)",
    "A passion is a “madness”: **మా అక్కకి టెన్నిసంటే పిచ్చి** (“My sister is crazy about tennis”). The person takes **-కి** and the passion takes **అంటే**, here joined to the noun."
   ],
   "ex": [
    [
     "అతను తన మాట నిలబెట్టుకోలేదు",
     "atanu tana māṭa nilabeṭṭukōlēdu — He didn't keep his word."
    ],
    [
     "జుట్టు కత్తిరించుకుంటానన్న ఒట్టు మీద ఎలా నిలబడటం?",
     "juṭṭu kattiriñcukuṇṭānanna oṭṭu mīda elā nilabaḍaṭaṁ? — How can I keep my promise to cut my hair?"
    ],
    [
     "గాడిద కంగారు పడి తోక ముడిచి పరుగుతీసింది.",
     "gāḍida kaṅgāru paḍi tōka muḍici parugutīsindi. — The donkey tucked his tail between his legs and ran off."
    ],
    [
     "అది ఒక్కసారిగా చెవులు రిక్కించింది.",
     "adi okkasārigā cevulu rikkiñcindi. — All at once it pricked up its ears."
    ],
    [
     "అతను ప్రతీకారం తీర్చుకున్నాడు",
     "atanu pratīkāraṁ tīrcukunnāḍu — He took revenge."
    ],
    [
     "మా అక్కకి టెన్నిసంటే పిచ్చి",
     "mā akkaki ṭennisaṇṭē picci — My sister is crazy about tennis."
    ]
   ],
   "drills": [
    [
     "Say in Telugu: He didn’t keep his word.",
     [
      "అతను తన మాట నిలబెట్టుకోలేదు"
     ]
    ],
    [
     "Say in Telugu: He took revenge.",
     [
      "అతను ప్రతీకారం తీర్చుకున్నాడు"
     ]
    ],
    [
     "Say in Telugu: My sister is crazy about tennis.",
     [
      "మా అక్కకి టెన్నిసంటే పిచ్చి"
     ]
    ],
    [
     "Complete with “tail”: గాడిద కంగారు పడి ___ ముడిచి పరుగుతీసింది.",
     [
      "తోక"
     ]
    ],
    [
     "Complete with “ears”: అది ఒక్కసారిగా ___ రిక్కించింది.",
     [
      "చెవులు"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "అతను రాలేదు",
   "lines": [
    [
     "A",
     "రాముడు ఎక్కడ ఉన్నాడు?",
     "rāmuḍu ekkaḍa unnāḍu? — Where is Ramudu?"
    ],
    [
     "B",
     "రాలేదు. అతను తన మాట నిలబెట్టుకోలేదు.",
     "rālēdu. atanu tana māṭa nilabeṭṭukōlēdu. — He hasn’t come. He didn’t keep his word."
    ],
    [
     "A",
     "అతనికి క్రికెట్ అంటే పిచ్చి.",
     "ataniki krikeṭ aṇṭē picci. — He is crazy about cricket."
    ],
    [
     "B",
     "నాకు తెలుసు. నిన్న కూడా రాలేదు.",
     "nāku telusu. ninna kūḍā rālēdu. — I know. He didn’t come yesterday either."
    ],
    [
     "A",
     "నీకు కోపమొచ్చిందా?",
     "nīku kōpamoccindā? — Are you angry?"
    ],
    [
     "B",
     "అవును. కానీ నేను ఈసారికి వదిలేస్తాను.",
     "avunu. kānī nēnu īsāriki vadilēstānu. — Yes. But I’ll let it go this time."
    ]
   ],
   "qs": [
    {
     "q": "What did Ramudu fail to do?",
     "a": [
      "keep his word",
      "keep his promise",
      "come"
     ]
    },
    {
     "q": "What does B decide?",
     "a": [
      "to let it go",
      "to let it go this time",
      "let it go"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "ఉండేది, చేసేవాడు: telling a story in layered time",
  "goal": "Set a scene with past habits, then break into it with a single event.",
  "can": [
   "Describe past habits with -ఏవాడు, -ఏది, -ఏవారు",
   "Say what never used to happen with -ఏది కాదు",
   "Move from habit to event with ఒక రోజు and the plain past"
  ],
  "words": [
   [
    "ప్రాణస్నేహితులు",
    "very close friends",
    "n",
    "prāṇasnēhitulu"
   ],
   [
    "తరగతిగదిలో",
    "in the classroom",
    "phrase",
    "taragatigadilō"
   ],
   [
    "రహస్యాలను",
    "secrets (as object)",
    "n",
    "rahasyālanu"
   ],
   [
    "పంచుకొనేవారు",
    "they used to share",
    "v",
    "pañcukonēvāru"
   ],
   [
    "పాఠశాల",
    "school",
    "n",
    "pāṭhaśāla"
   ],
   [
    "పరుగు",
    "run, running",
    "n",
    "parugu"
   ],
   [
    "పందేలను",
    "races, contests (as object)",
    "n",
    "pandēlanu"
   ],
   [
    "పెట్టుకొనేవారు",
    "they used to hold",
    "v",
    "peṭṭukonēvāru"
   ],
   [
    "చిరునవ్వులు",
    "smiles",
    "n",
    "cirunavvulu"
   ],
   [
    "చిందిస్తూ",
    "scattering, spilling",
    "v",
    "cindistū"
   ],
   [
    "బుగ్గలు",
    "cheeks",
    "n",
    "buggalu"
   ],
   [
    "ఎరుపెక్కాయి",
    "turned red",
    "v",
    "erupekkāyi"
   ],
   [
    "నవ్వించాలని",
    "(wanting) to make someone laugh",
    "v",
    "navviñcālani"
   ],
   [
    "వ్యాయామం",
    "exercise",
    "n",
    "vyāyāmaṁ"
   ],
   [
    "చేసేవాడు",
    "he used to do",
    "v",
    "cēsēvāḍu"
   ],
   [
    "క్రీడాకారుడు",
    "sportsman, player",
    "n",
    "krīḍākāruḍu"
   ]
  ],
  "grammar": {
   "title": "Past habit and single event: -ఏవాడు beside the plain past",
   "summary": "Habit first: పహెల్వాన్ ప్రతి రోజూ వ్యాయామం చేసేవాడు. (pahelvān prati rōjū vyāyāmaṁ cēsēvāḍu), “Pehelwaan used to exercise every day.”",
   "body": [
    "For what used to happen, Telugu adds a person ending to the **-ఏ** form of the verb. For a man the ending is **-వాడు**: **పహెల్వాన్ ప్రతి రోజూ వ్యాయామం చేసేవాడు.** For several people, or one respected person, it is **-వారు**: **తరగతిగదిలో ఎన్నో రహస్యాలను పంచుకొనేవారు.** (“They used to share many secrets in class.”)",
    "For a girl, an animal or a thing it is **-ది**: **శాంతి ఎప్పుడూ చిరునవ్వులు చిందిస్తూ ఉండేది.** (“Shanti was always full of smiles.”)",
    "The sources make the negative with **కాదు** after the **-ఏది** form: **తిరిగివచ్చేది కాదు** in **మునియా ఆ తరువాత బయటకు వెళ్లి చాలాసేపటివరకు తిరిగివచ్చేది కాదు.** (“Then Munia would go out and not come back for a long time.”)",
    "A single event breaks the habit. **ఒక రోజు** and the plain past mark the change: **ఒక రోజు పహెల్వాన్ క్రీడాకారుడు అవాలనుకొన్నాడు.** (“One day Pehelwaan wanted to be a player.”) Keep the **-ఏ** forms for background and the plain past for what moves the story on."
   ],
   "ex": [
    [
     "పహెల్వాన్ ప్రతి రోజూ వ్యాయామం చేసేవాడు.",
     "pahelvān prati rōjū vyāyāmaṁ cēsēvāḍu. — Pehelwaan used to exercise every day."
    ],
    [
     "తరగతిగదిలో ఎన్నో రహస్యాలను పంచుకొనేవారు.",
     "taragatigadilō ennō rahasyālanu pañcukonēvāru. — They used to share many secrets in class."
    ],
    [
     "పాఠశాల నుండి ఇంటికి వెళుతూ పరుగు పందేలను పెట్టుకొనేవారు.",
     "pāṭhaśāla nuṇḍi iṇṭiki veḷutū parugu pandēlanu peṭṭukonēvāru. — On the way home from school they used to run races."
    ],
    [
     "శాంతి ఎప్పుడూ చిరునవ్వులు చిందిస్తూ ఉండేది.",
     "śānti eppuḍū cirunavvulu cindistū uṇḍēdi. — Shanti was always full of smiles."
    ],
    [
     "మునియా ఆ తరువాత బయటకు వెళ్లి చాలాసేపటివరకు తిరిగివచ్చేది కాదు.",
     "muniyā ā taruvāta bayaṭaku veḷli cālāsēpaṭivaraku tirigivaccēdi kādu. — Then Munia would go out and not come back for a long time."
    ],
    [
     "ఒక రోజు పహెల్వాన్ క్రీడాకారుడు అవాలనుకొన్నాడు.",
     "oka rōju pahelvān krīḍākāruḍu avālanukonnāḍu. — One day Pehelwaan wanted to be a player."
    ]
   ],
   "drills": [
    [
     "Complete with “used to do” (a man): పహెల్వాన్ ప్రతి రోజూ వ్యాయామం ___.",
     [
      "చేసేవాడు"
     ]
    ],
    [
     "Say in Telugu: They used to share many secrets in the classroom.",
     [
      "తరగతిగదిలో ఎన్నో రహస్యాలను పంచుకొనేవారు."
     ]
    ],
    [
     "Complete with “used to be” (a girl): శాంతి ఎప్పుడూ చిరునవ్వులు చిందిస్తూ ___.",
     [
      "ఉండేది"
     ]
    ],
    [
     "Complete so that she would not come back: మునియా చాలాసేపటివరకు తిరిగివచ్చేది ___.",
     [
      "కాదు"
     ]
    ],
    [
     "Complete with “one day”: ___ పహెల్వాన్ క్రీడాకారుడు అవాలనుకొన్నాడు.",
     [
      "ఒక రోజు"
     ]
    ]
   ],
   "mistake": [
    "శాంతి ఎప్పుడూ చిరునవ్వులు చిందిస్తూ ఉండేవాడు.",
    "శాంతి ఎప్పుడూ చిరునవ్వులు చిందిస్తూ ఉండేది.",
    "Shanti is a girl, so the habit form ends in -ది; -వాడు is for a man or a boy."
   ]
  },
  "dialogue": {
   "title": "మా తాతగారు",
   "lines": [
    [
     "A",
     "మీ తాతగారు ఎక్కడ ఉండేవారు?",
     "mī tātagāru ekkaḍa uṇḍēvāru? — Where did your grandfather use to live?"
    ],
    [
     "B",
     "ఒక చిన్న పల్లెటూళ్ళో ఉండేవారు.",
     "oka cinna palleṭūḷḷō uṇḍēvāru. — He used to live in a small village."
    ],
    [
     "A",
     "ఆయన రోజూ ఏం చేసేవారు?",
     "āyana rōjū ēṁ cēsēvāru? — What did he use to do every day?"
    ],
    [
     "B",
     "ప్రతి రోజూ వ్యాయామం చేసేవారు.",
     "prati rōjū vyāyāmaṁ cēsēvāru. — He used to exercise every day."
    ],
    [
     "A",
     "ఆ పల్లెటూళ్ళో ఏం ఉండేది?",
     "ā palleṭūḷḷō ēṁ uṇḍēdi? — What was there in that village?"
    ],
    [
     "B",
     "ఒక చిన్న కాలవ ఉండేది. ఒక రోజు నా టోపీ ఆ కాలవలో పడింది!",
     "oka cinna kālava uṇḍēdi. oka rōju nā ṭōpī ā kālavalō paḍindi! — There was a little stream. One day my cap fell into that stream!"
    ]
   ],
   "qs": [
    {
     "q": "What did the grandfather do every day?",
     "a": [
      "exercise",
      "exercised",
      "he exercised"
     ]
    },
    {
     "q": "What happened one day?",
     "a": [
      "B’s cap fell into the stream",
      "his cap fell into the stream",
      "the cap fell into the stream",
      "a cap fell into the stream"
     ]
    }
   ]
  },
  "text": {
   "title": "శాంతి, అరుణ్",
   "kind": "Story",
   "paras": [
    [
     "శాంతి మరియు అరుణ్ ప్రాణస్నేహితులు. తరగతిగదిలో ఎన్నో రహస్యాలను పంచుకొనేవారు.",
     "śānti mariyu aruṇ prāṇasnēhitulu. taragatigadilō ennō rahasyālanu pañcukonēvāru. — Shanti and Arun were very close friends. They used to share many secrets in class."
    ],
    [
     "పాఠశాల నుండి ఇంటికి వెళుతూ పరుగు పందేలను పెట్టుకొనేవారు. శాంతి ఎప్పుడూ చిరునవ్వులు చిందిస్తూ ఉండేది.",
     "pāṭhaśāla nuṇḍi iṇṭiki veḷutū parugu pandēlanu peṭṭukonēvāru. śānti eppuḍū cirunavvulu cindistū uṇḍēdi. — On the way home from school they used to run races. Shanti was always full of smiles."
    ],
    [
     "కానీ ఒక రోజు ఆమె బుగ్గలు ఎరుపెక్కాయి, జ్వరంగా ఉన్నట్లు కనిపించింది. అరుణ్ కూడా ఆమెను ఎలా ఐనా నవ్వించాలని అనుకొన్నాడు.",
     "kānī oka rōju āme buggalu erupekkāyi, jvaraṅgā unnaṭlu kanipiñcindi. aruṇ kūḍā āmenu elā ainā navviñcālani anukonnāḍu. — But one day her cheeks turned red, and it looked as if she had a fever. Arun too wanted to make her laugh somehow."
    ]
   ],
   "qs": [
    {
     "q": "What did the friends do on the way home?",
     "a": [
      "run races",
      "ran races",
      "they ran races"
     ]
    },
    {
     "q": "What was Shanti usually like?",
     "a": [
      "cheerful",
      "smiling",
      "always smiling",
      "full of smiles"
     ]
    },
    {
     "q": "What did Arun want to do?",
     "a": [
      "make her laugh",
      "make her smile",
      "to make her laugh"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a memory of childhood in two layers: first what people used to do, then one day when something happened and how it ended. Write 100–130 words.",
   "sub": "-ఏవారు, -ఏది and -ఏవి for the background, ఒక రోజు to turn, and the plain past for the events.",
   "use": [
    "ప్రాణస్నేహితులు",
    "పాఠశాల",
    "వ్యాయామం"
   ],
   "model": [
    "మా తాతగారు ఒక చిన్న పల్లెటూళ్ళో ఉండేవారు. ఆ పల్లెటూళ్ళో ఒక చిన్న కాలవ ఉండేది. ఆ కాలవలో కప్పలు, తాబేళ్ళూ, చేపల కుటుంబాలు సంతోషంగా కలిసిమెలిసి నివసించేవి. తాతగారు ప్రతి రోజూ ఉదయం వ్యాయామం చేసేవారు. మా అక్క, అరుణ్ ప్రాణస్నేహితులు. తరగతిగదిలో ఎన్నో రహస్యాలను పంచుకొనేవారు. పాఠశాల నుండి ఇంటికి వెళుతూ పరుగు పందేలను పెట్టుకొనేవారు. మా అక్క ఎప్పుడూ చిరునవ్వులు చిందిస్తూ ఉండేది. ఒక రోజు మేమందరమూ దసరా సంతకు వెళ్ళాము. మా నాన్నగారు నాకు ఒక టోపీ కొన్నారు. మేము ఇంటికి వెళ్తుండగా, గాలి గట్టిగా వీచి నా టోపీ ఎగిరిపోయింది. నా టోపీ ఒక రావి చెట్టు కొమ్మకు చిక్కుకుంది. నేను చాలా ఏడ్చాను. రాత్రి భోజనం కూడా చెయ్యలేదు. మా అక్క నన్ను ఎలా ఐనా నవ్వించాలని అనుకుంది. మర్నాడు స్కూలు తరువాత నాకు మా అమ్మ మెరుస్తున్న ఎర్రరంగు టోపీని ఇచ్చింది. ఆ రోజు రాత్రి నేను ఆనందంగా చిరునవ్వు నవ్వాను.",
    "The habit forms paint the background, and after ఒక రోజు every verb is in the plain past, so the event stands out."
   ]
  }
 },
 {
  "level": "C1",
  "title": "అరుస్తూ, చూడక ముందే: long sentences in one breath",
  "goal": "Link several actions into one well-ordered sentence with a single finite verb.",
  "can": [
   "Chain finished actions with -ఇ and -ని (సరిచేసి, సవరించుకుని)",
   "Add an accompanying action with -తూ (అరుస్తూ)",
   "Place an action before another with -ఏ ముందు and -అక ముందే"
  ],
  "words": [
   [
    "గడియారాన్ని",
    "the clock (as object)",
    "n",
    "gaḍiyārānni"
   ],
   [
    "సరిచేసి",
    "having set right, adjusted",
    "v",
    "saricēsi"
   ],
   [
    "అలారం",
    "alarm",
    "n",
    "alāraṁ"
   ],
   [
    "మోగేలా",
    "so that it rings",
    "v",
    "mōgēlā"
   ],
   [
    "కన్నీరు",
    "tears",
    "n",
    "kannīru"
   ],
   [
    "కారుస్తూ",
    "shedding",
    "v",
    "kārustū"
   ],
   [
    "గూటికి",
    "to the nest",
    "n",
    "gūṭiki"
   ],
   [
    "చేరుకుంది",
    "she reached, it reached",
    "v",
    "cērukundi"
   ],
   [
    "అరుస్తూ",
    "shouting, calling",
    "v",
    "arustū"
   ],
   [
    "బంధువుల్ని",
    "relatives (as object)",
    "n",
    "bandhuvulni"
   ],
   [
    "విందుకు",
    "to the feast",
    "n",
    "vinduku"
   ],
   [
    "ఆహ్వానించింది",
    "she invited",
    "v",
    "āhvāniñcindi"
   ],
   [
    "నిద్రమత్తులో",
    "drowsily, half asleep",
    "adv",
    "nidramattulō"
   ],
   [
    "నులుముకుంటూ",
    "rubbing",
    "v",
    "nulumukuṇṭū"
   ],
   [
    "చూడక",
    "not seeing (చూడక ముందే: before … sees)",
    "v",
    "cūḍaka"
   ],
   [
    "చక్కగా",
    "nicely, well",
    "adv",
    "cakkagā"
   ]
  ],
  "grammar": {
   "title": "Chained actions: -ఇ, -తూ, -కుండా, -అక ముందే",
   "summary": "Only the last verb is finite: కన్నీరు కారుస్తూ తన గూటికి చేరుకుంది. (kannīru kārustū tana gūṭiki cērukundi), “Shedding tears, she returned to her nest.”",
   "body": [
    "A long Telugu sentence usually has one finite verb, at the end. The earlier verbs show how they relate to it. **-ఇ** marks an action finished first: **నిద్రపోయే ముందు గడియారాన్ని సరిచేసి అలారం మోగేలా పెట్టింది.** (“Before going to sleep she adjusted the clock and set the alarm to ring.”) The **-ఏలా** in **మోగేలా** means “so that it rings”.",
    "**-తూ** marks an action going on at the same time: **కన్నీరు కారుస్తూ తన గూటికి చేరుకుంది.** After some verbs it appears as **-టూ**: **నిద్రమత్తులో కళ్లు నులుముకుంటూ చాపమీద కూర్చుంది.** (“She sat on the mat, rubbing her eyes sleepily.”)",
    "**-కుండా** says what is left out: **ఆమె పిల్లలు మాట్లాడకుండా చక్కగా చదువుకుంటున్నారు కదా!** (“Her children are reading nicely without talking!”)",
    "“Before” has two forms. With one subject, the sources use **-ఏ ముందు** (**నిద్రపోయే ముందు**). To beat someone else to it, they use **-అక ముందే**: **ఎలుక చూడక ముందే మంచం కిందకి దూరాడు** (“he got under the bed before the mouse could see him”)."
   ],
   "ex": [
    [
     "నిద్రపోయే ముందు గడియారాన్ని సరిచేసి అలారం మోగేలా పెట్టింది.",
     "nidrapōyē mundu gaḍiyārānni saricēsi alāraṁ mōgēlā peṭṭindi. — Before going to sleep she adjusted the clock and set the alarm to ring."
    ],
    [
     "కన్నీరు కారుస్తూ తన గూటికి చేరుకుంది.",
     "kannīru kārustū tana gūṭiki cērukundi. — Shedding tears, she returned to her nest."
    ],
    [
     "నిద్రమత్తులో కళ్లు నులుముకుంటూ చాపమీద కూర్చుంది.",
     "nidramattulō kaḷlu nulumukuṇṭū cāpamīda kūrcundi. — She sat on the mat, rubbing her eyes sleepily."
    ],
    [
     "ఆమె పిల్లలు మాట్లాడకుండా చక్కగా చదువుకుంటున్నారు కదా!",
     "āme pillalu māṭlāḍakuṇḍā cakkagā caduvukuṇṭunnāru kadā! — Her children are reading nicely without talking!"
    ],
    [
     "అతడు జాగ్రత్తగా కిందకి దిగి, ఎలుక చూడక ముందే మంచం కిందకి దూరాడు!",
     "ataḍu jāgrattagā kindaki digi, eluka cūḍaka mundē mañcaṁ kindaki dūrāḍu! — He climbed down carefully and got under the bed before the mouse could see him!"
    ],
    [
     "పెద్దగా కావ్ కావ్ మని అరుస్తూ తన స్నేహితుల్ని, బంధువుల్ని విందుకు ఆహ్వానించింది.",
     "peddagā kāv kāv mani arustū tana snēhitulni, bandhuvulni vinduku āhvāniñcindi. — Cawing loudly, she invited her friends and relatives to the feast."
    ]
   ],
   "drills": [
    [
     "Say in Telugu: Shedding tears, she returned to her nest.",
     [
      "కన్నీరు కారుస్తూ తన గూటికి చేరుకుంది."
     ]
    ],
    [
     "Complete with “having adjusted”: నిద్రపోయే ముందు గడియారాన్ని ___ అలారం మోగేలా పెట్టింది.",
     [
      "సరిచేసి"
     ]
    ],
    [
     "Complete with “rubbing”: నిద్రమత్తులో కళ్లు ___ చాపమీద కూర్చుంది.",
     [
      "నులుముకుంటూ"
     ]
    ],
    [
     "Complete with “without talking”: ఆమె పిల్లలు ___ చక్కగా చదువుకుంటున్నారు కదా!",
     [
      "మాట్లాడకుండా"
     ]
    ],
    [
     "Complete with two words, “before (it) saw”: ఎలుక ___ మంచం కిందకి దూరాడు!",
     [
      "చూడక ముందే"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "కాకి కథ",
   "lines": [
    [
     "A",
     "కాకి ఏం చేసింది?",
     "kāki ēṁ cēsindi? — What did the crow do?"
    ],
    [
     "B",
     "కన్నీరు కారుస్తూ తన గూటికి చేరుకుంది.",
     "kannīru kārustū tana gūṭiki cērukundi. — Shedding tears, she returned to her nest."
    ],
    [
     "A",
     "ఆ తరువాత ఏం జరిగింది?",
     "ā taruvāta ēṁ jarigindi? — What happened after that?"
    ],
    [
     "B",
     "నిద్రపోయే ముందు గడియారాన్ని సరిచేసి అలారం మోగేలా పెట్టింది.",
     "nidrapōyē mundu gaḍiyārānni saricēsi alāraṁ mōgēlā peṭṭindi. — Before going to sleep she adjusted the clock and set the alarm to ring."
    ],
    [
     "A",
     "మర్నాడు ఉదయం ఏం చేసింది?",
     "marnāḍu udayaṁ ēṁ cēsindi? — What did she do the next morning?"
    ],
    [
     "B",
     "పెద్దగా కావ్ కావ్ మని అరుస్తూ తన స్నేహితుల్ని, బంధువుల్ని విందుకు ఆహ్వానించింది.",
     "peddagā kāv kāv mani arustū tana snēhitulni, bandhuvulni vinduku āhvāniñcindi. — Cawing loudly, she invited her friends and relatives to the feast."
    ]
   ],
   "qs": [
    {
     "q": "What did the crow set before sleeping?",
     "a": [
      "an alarm",
      "the alarm",
      "the alarm clock",
      "the clock"
     ]
    },
    {
     "q": "Whom did she invite?",
     "a": [
      "friends and relatives",
      "her friends and relatives",
      "family and friends"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "అంతేకాదు, వాటన్నింటిలోనూ: holding a text together",
  "goal": "Make sentences point back and forward so that a paragraph reads as one piece.",
  "can": [
   "Point back to a group with వీటిలో and వాటన్నింటిలోనూ",
   "Add and compare with అంతేకాదు and అదేవిధంగా",
   "Pick up a whole event with అది విన్న"
  ],
  "words": [
   [
    "అంతేకాదు",
    "not only that, what is more",
    "conj",
    "antēkādu"
   ],
   [
    "గౌరవింపబడేది",
    "used to be respected",
    "v",
    "gauravimpabaḍēdi"
   ],
   [
    "అదేవిధంగా",
    "similarly, in the same way",
    "adv",
    "adēvidhaṅgā"
   ],
   [
    "ఒకదానికొకటి",
    "to one another (of things)",
    "adv",
    "okadānikokaṭi"
   ],
   [
    "అంటుకుని",
    "sticking, clinging",
    "v",
    "aṇṭukuni"
   ],
   [
    "వీటిలో",
    "among these",
    "adv",
    "vīṭilō"
   ],
   [
    "కొంగలు",
    "storks, cranes",
    "n",
    "koṅgalu"
   ],
   [
    "బాతులు",
    "ducks",
    "n",
    "bātulu"
   ],
   [
    "వాటన్నింటిలోనూ",
    "among all of them",
    "adv",
    "vāṭanniṇṭilōnū"
   ],
   [
    "కాలవ",
    "canal, stream",
    "n",
    "kālava"
   ],
   [
    "కప్పలు",
    "frogs",
    "n",
    "kappalu"
   ],
   [
    "కలిసిమెలిసి",
    "together, in harmony",
    "adv",
    "kalisimelisi"
   ],
   [
    "భయానకమైన",
    "frightening",
    "adj",
    "bhayānakamaina"
   ],
   [
    "వార్త",
    "piece of news",
    "n",
    "vārta"
   ],
   [
    "సంగతి",
    "matter",
    "n",
    "saṅgati"
   ],
   [
    "కలతచెందాడు",
    "he was troubled",
    "v",
    "kalatacendāḍu"
   ]
  ],
  "grammar": {
   "title": "Cohesion: pointing back, adding and comparing",
   "summary": "One word carries the last sentence into the next: అది విన్న గ్రామ పెద్ద కూడా కలతచెందాడు. (adi vinna grāma pedda kūḍā kalatacendāḍu), “Hearing that, the headman was worried too.”",
   "body": [
    "A reader needs to know what each sentence is still talking about. **వీటిలో** (“among these”) and **వాటన్నింటిలోనూ** (“among all of them”) point back to a group already named: **వాటన్నింటిలోనూ చేపల కుటుంబం చాలా పెద్దది.** (“Among all of them the fish family was the largest.”)",
    "**అంతేకాదు** adds a further and stronger point about the same topic: **అంతేకాదు, ఆ చేపల కుటుంబం అన్నిటికంటే ఎక్కువగా గౌరవింపబడేది.** (“What is more, the fish family was the most respected of all.”)",
    "**అదేవిధంగా** sets a second case beside the first: after children who hold hands in a chain come molecules, **అదేవిధంగా ఈ మాలిక్యూల్స్ ఒకదానికొకటి అంటుకుని నెట్ వర్క్ లా తయారవుతాయి.** (“Similarly, these molecules stick together and form a network.”)",
    "**అది** can stand for a whole event. In **అది విన్న గ్రామ పెద్ద** (“the headman, who heard that”), **అది** is all the news that was just told. A noun can also be left out once it is clear: **తన దగ్గర రెండు పెన్సిళ్ళు వున్నాయి. ఒకటి పొడుగు ఇంకోటి పొట్టి** (“He has two pencils. One is long and the other is short”)."
   ],
   "ex": [
    [
     "వాటన్నింటిలోనూ చేపల కుటుంబం చాలా పెద్దది.",
     "vāṭanniṇṭilōnū cēpala kuṭumbaṁ cālā peddadi. — Among all of them the fish family was the largest."
    ],
    [
     "అంతేకాదు, ఆ చేపల కుటుంబం అన్నిటికంటే ఎక్కువగా గౌరవింపబడేది.",
     "antēkādu, ā cēpala kuṭumbaṁ anniṭikaṇṭē ekkuvagā gauravimpabaḍēdi. — What is more, the fish family was the most respected of all."
    ],
    [
     "అదేవిధంగా ఈ మాలిక్యూల్స్ ఒకదానికొకటి అంటుకుని నెట్ వర్క్ లా తయారవుతాయి.",
     "adēvidhaṅgā ī mālikyūls okadānikokaṭi aṇṭukuni neṭ vark lā tayāravutāyi. — Similarly, these molecules stick together and form a network."
    ],
    [
     "వీటిలో రాబందులు, గూడబాతులు, కొంగలు మరియు బాతులు ఉన్నాయి.",
     "vīṭilō rābandulu, gūḍabātulu, koṅgalu mariyu bātulu unnāyi. — Among these were vultures, pelicans, storks and ducks."
    ],
    [
     "అది విన్న గ్రామ పెద్ద కూడా కలతచెందాడు.",
     "adi vinna grāma pedda kūḍā kalatacendāḍu. — Hearing that, the village headman was troubled too."
    ],
    [
     "తన దగ్గర రెండు పెన్సిళ్ళు వున్నాయి. ఒకటి పొడుగు ఇంకోటి పొట్టి",
     "tana daggara reṇḍu pensiḷḷu vunnāyi. okaṭi poḍugu iṅkōṭi poṭṭi — He has two pencils. One is long and the other is short."
    ]
   ],
   "drills": [
    [
     "Complete with “among all of them”: ___ చేపల కుటుంబం చాలా పెద్దది.",
     [
      "వాటన్నింటిలోనూ"
     ]
    ],
    [
     "Complete with “what is more”: ___, ఆ చేపల కుటుంబం అన్నిటికంటే ఎక్కువగా గౌరవింపబడేది.",
     [
      "అంతేకాదు"
     ]
    ],
    [
     "Complete with “similarly”: ___ ఈ మాలిక్యూల్స్ ఒకదానికొకటి అంటుకుని నెట్ వర్క్ లా తయారవుతాయి.",
     [
      "అదేవిధంగా",
      "అదే విధంగా"
     ]
    ],
    [
     "Complete with “among these”: ___ కొంగలు మరియు బాతులు ఉన్నాయి.",
     [
      "వీటిలో"
     ]
    ],
    [
     "Say in Telugu: Hearing that, the village headman was troubled too.",
     [
      "అది విన్న గ్రామ పెద్ద కూడా కలతచెందాడు."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "చేపల కుటుంబం",
   "lines": [
    [
     "A",
     "ఆ కాలవలో ఏముంది?",
     "ā kālavalō ēmundi? — What is there in that stream?"
    ],
    [
     "B",
     "కప్పలు, చేపలు ఉన్నాయి. వాటన్నింటిలోనూ చేపల కుటుంబం చాలా పెద్దది.",
     "kappalu, cēpalu unnāyi. vāṭanniṇṭilōnū cēpala kuṭumbaṁ cālā peddadi. — There are frogs and fish. Among all of them the fish family is the largest."
    ],
    [
     "A",
     "అవునా ?",
     "avunā ? — Really?"
    ],
    [
     "B",
     "అంతేకాదు, ఆ చేపల కుటుంబం అన్నిటికంటే ఎక్కువగా గౌరవింపబడేది.",
     "antēkādu, ā cēpala kuṭumbaṁ anniṭikaṇṭē ekkuvagā gauravimpabaḍēdi. — What is more, the fish family was the most respected of all."
    ],
    [
     "A",
     "గ్రామ పెద్ద ఎందుకు వచ్చాడు?",
     "grāma pedda enduku vaccāḍu? — Why did the headman come?"
    ],
    [
     "B",
     "తాతయ్య చేప ఒక భయానకమైన వార్త చెప్పింది. అది విన్న గ్రామ పెద్ద కూడా కలతచెందాడు.",
     "tātayya cēpa oka bhayānakamaina vārta ceppindi. adi vinna grāma pedda kūḍā kalatacendāḍu. — Grandpa Fish told him a frightening piece of news. Hearing that, the headman was troubled too."
    ]
   ],
   "qs": [
    {
     "q": "Which family is the largest?",
     "a": [
      "the fish family",
      "the fish",
      "fish"
     ]
    },
    {
     "q": "What troubled the headman?",
     "a": [
      "the news",
      "a frightening piece of news",
      "frightening news"
     ]
    }
   ]
  },
  "text": {
   "title": "కాలవలో చేపలు",
   "kind": "Story",
   "paras": [
    [
     "అనగా అనగా ఒక చిన్న పల్లెటూరు. ఆ పల్లెటూళ్ళో ఒక చిన్న కాలవ. ఆ కాలవలో కప్పలు, తాబేళ్ళూ, చేపల కుటుంబాలు సంతోషంగా కలిసిమెలిసి నివసించేవి.",
     "anagā anagā oka cinna palleṭūru. ā palleṭūḷḷō oka cinna kālava. ā kālavalō kappalu, tābēḷḷū, cēpala kuṭumbālu santōṣaṅgā kalisimelisi nivasiñcēvi. — Once upon a time there was a little village. In that village was a little stream. In that stream families of frogs, tortoises and fish lived happily together."
    ],
    [
     "వాటన్నింటిలోనూ చేపల కుటుంబం చాలా పెద్దది. అంతేకాదు, ఆ చేపల కుటుంబం అన్నిటికంటే ఎక్కువగా గౌరవింపబడేది. తాతయ్య చేపా, ఊరిపెద్ద చాలాకాలంగా స్నేహితులు.",
     "vāṭanniṇṭilōnū cēpala kuṭumbaṁ cālā peddadi. antēkādu, ā cēpala kuṭumbaṁ anniṭikaṇṭē ekkuvagā gauravimpabaḍēdi. tātayya cēpā, ūripedda cālākālaṅgā snēhitulu. — Among all of them the fish family was the largest. What is more, it was the most respected of all. Grandpa Fish and the headman had been friends for a long time."
    ],
    [
     "గ్రామ పెద్ద వెంటనే వచ్చాడు. ఆ తర్వాత తాను రేడియోలో విన్న భయానకమైన వార్త సంగతి గ్రామ పెద్దకి చెప్పింది. అది విన్న గ్రామ పెద్ద కూడా కలతచెందాడు.",
     "grāma pedda veṇṭanē vaccāḍu. ā tarvāta tānu rēḍiyōlō vinna bhayānakamaina vārta saṅgati grāma peddaki ceppindi. adi vinna grāma pedda kūḍā kalatacendāḍu. — The headman came at once. Then Grandpa Fish told him about the frightening news he had heard on the radio. Hearing that, the headman was troubled too."
    ]
   ],
   "qs": [
    {
     "q": "Which animals lived in the stream?",
     "a": [
      "frogs, tortoises and fish",
      "frogs tortoises fish",
      "frogs, tortoises, fish"
     ]
    },
    {
     "q": "Who was Grandpa Fish’s old friend?",
     "a": [
      "the headman",
      "the village headman",
      "headman"
     ]
    },
    {
     "q": "Where had Grandpa Fish heard the news?",
     "a": [
      "on the radio",
      "the radio",
      "radio"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "ఎంత … అంత: scale, degree and proportion",
  "goal": "Say exactly how much: so much that, enough to, as far as, the more the more.",
  "can": [
   "Link two rising quantities with ఎంత … అంత and -ఏ కొద్దీ",
   "Say “so … that” with ఎంత … అంటే",
   "Say “enough to” and “as far as” with -ఏంత and -ఇనంత"
  ],
  "words": [
   [
    "తొందరగా",
    "quickly",
    "adv",
    "tondaragā"
   ],
   [
    "కొట్టుకుంటే",
    "if they beat",
    "v",
    "koṭṭukuṇṭē"
   ],
   [
    "అంతగా",
    "to that extent",
    "adv",
    "antagā"
   ],
   [
    "శబ్దం",
    "sound, noise",
    "n",
    "śabdaṁ"
   ],
   [
    "కలిగిందంటే",
    "(so much) arose that",
    "v",
    "kaligindaṇṭē"
   ],
   [
    "ఏడవడం",
    "crying",
    "n",
    "ēḍavaḍaṁ"
   ],
   [
    "మాట్లాడేంత",
    "enough to talk",
    "adj",
    "māṭlāḍēnta"
   ],
   [
    "తెలిసినంత",
    "as much as is known",
    "adj",
    "telisinanta"
   ],
   [
    "మటుకు",
    "as far as, up to",
    "prep",
    "maṭuku"
   ],
   [
    "పెళ్లి",
    "wedding, marriage",
    "n",
    "peḷli"
   ],
   [
    "చెట్టంత",
    "as big as a tree",
    "adj",
    "ceṭṭanta"
   ],
   [
    "ఎత్తు",
    "height",
    "n",
    "ettu"
   ],
   [
    "కొద్దీ",
    "the more …, as …",
    "prep",
    "koddī"
   ],
   [
    "కేంద్రం",
    "centre",
    "n",
    "kēndraṁ"
   ],
   [
    "దూరం",
    "distance",
    "n",
    "dūraṁ"
   ],
   [
    "పొడుగు",
    "tall, long; length",
    "adj",
    "poḍugu"
   ]
  ],
  "grammar": {
   "title": "Degree and proportion: ఎంత, అంత and -అంత",
   "summary": "Ask “how much” and answer “that much” in one sentence: ఎంత తొందరగా కొట్టుకుంటే, అంతగా … (enta tondaragā koṭṭukuṇṭē, antagā), “the quicker they beat, the more …”.",
   "body": [
    "**ఎంత** (“how much”) with a **-తే** verb, answered by **అంత** or **అంతగా** (“that much”), ties two quantities together: **అవి ఎంత తొందరగా కొట్టుకుంటే, అంతగా ఝంకార శబ్దం వస్తుంది.** (“The quicker they beat, the louder the buzz.”) A steady change can use **-ఏ కొద్దీ**: **ఎక్కువ దూరం వెళ్లే కొద్దీ** (“the farther you go”).",
    "“So much that” is **ఎంత** with **అంటే** joined to the verb, and the result follows: **ఎంత బాధ కలిగిందంటే, కూర్చుని ఏడవడం మొదలు బెట్టాడు.** (“He felt so sad that he sat down and began to cry.”)",
    "Added to the **-ఏ** form, **అంత** means “enough to”: **నాకు ఇప్పుడు మాట్లాడేంత సమయం లేదు** (“I don’t have time to talk right now”). Added to the past participle it means “as much as”: **నాకు తెలిసినంత మటుకు** (“as far as I know”).",
    "It also joins nouns to give a size: **అది చెట్టంత ఎత్తు ఉంటుంది.** (“It stands as tall as a tree.”)"
   ],
   "ex": [
    [
     "అవి ఎంత తొందరగా కొట్టుకుంటే, అంతగా ఝంకార శబ్దం వస్తుంది.",
     "avi enta tondaragā koṭṭukuṇṭē, antagā jhaṅkāra śabdaṁ vastundi. — The quicker they beat, the louder the buzz."
    ],
    [
     "ఎంత బాధ కలిగిందంటే, కూర్చుని ఏడవడం మొదలు బెట్టాడు.",
     "enta bādha kaligindaṇṭē, kūrcuni ēḍavaḍaṁ modalu beṭṭāḍu. — He felt so sad that he sat down and began to cry."
    ],
    [
     "నాకు ఇప్పుడు మాట్లాడేంత సమయం లేదు",
     "nāku ippuḍu māṭlāḍēnta samayaṁ lēdu — I don't have time to talk right now."
    ],
    [
     "నాకు తెలిసినంత మటుకు తనకింకా పెళ్లి కాలేదు.",
     "nāku telisinanta maṭuku tanakiṅkā peḷli kālēdu. — As far as I know, she's not yet married."
    ],
    [
     "అది చెట్టంత ఎత్తు ఉంటుంది.",
     "adi ceṭṭanta ettu uṇṭundi. — It stands as tall as a tree."
    ],
    [
     "సూర్యుని కేంద్రం నుండి ఎక్కువ దూరం వెళ్లే కొద్దీ గ్యాస్ తక్కువ బరువు అవుతుంది.",
     "sūryuni kēndraṁ nuṇḍi ekkuva dūraṁ veḷlē koddī gyās takkuva baruvu avutundi. — The farther you go from the centre of the Sun, the lighter the gas becomes."
    ]
   ],
   "drills": [
    [
     "Say in Telugu: I don’t have time to talk right now.",
     [
      "నాకు ఇప్పుడు మాట్లాడేంత సమయం లేదు"
     ]
    ],
    [
     "Say in Telugu: It stands as tall as a tree.",
     [
      "అది చెట్టంత ఎత్తు ఉంటుంది."
     ]
    ],
    [
     "Complete with two words, “as far as (I) know”: నాకు ___ తనకింకా పెళ్లి కాలేదు.",
     [
      "తెలిసినంత మటుకు"
     ]
    ],
    [
     "Complete with “to that extent”: అవి ఎంత తొందరగా కొట్టుకుంటే, ___ ఝంకార శబ్దం వస్తుంది.",
     [
      "అంతగా"
     ]
    ],
    [
     "Complete with “(so much) arose that”: ఎంత బాధ ___, కూర్చుని ఏడవడం మొదలు బెట్టాడు.",
     [
      "కలిగిందంటే"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "నాకు తెలిసినంత మటుకు",
   "lines": [
    [
     "A",
     "లలిత పెళ్లి ఎప్పుడు?",
     "lalita peḷli eppuḍu? — When is Lalita’s wedding?"
    ],
    [
     "B",
     "నాకు తెలిసినంత మటుకు తనకింకా పెళ్లి కాలేదు.",
     "nāku telisinanta maṭuku tanakiṅkā peḷli kālēdu. — As far as I know, she’s not yet married."
    ],
    [
     "A",
     "ఆమె ఎంత పొడుగు ?",
     "āme enta poḍugu ? — How tall is she?"
    ],
    [
     "B",
     "చెట్టంత ఎత్తు ఉంటుంది!",
     "ceṭṭanta ettu uṇṭundi! — She’s as tall as a tree!"
    ],
    [
     "A",
     "ఆ! ఇది నిజమా?",
     "ā! idi nijamā? — Oh! Is it true?"
    ],
    [
     "B",
     "అంత కాదు, కానీ నాకంటే పొడుగు.",
     "anta kādu, kānī nākaṇṭē poḍugu. — Not that much, but taller than me."
    ],
    [
     "A",
     "ఇంకా చెప్పు.",
     "iṅkā ceppu. — Tell me more."
    ],
    [
     "B",
     "నాకు ఇప్పుడు మాట్లాడేంత సమయం లేదు.",
     "nāku ippuḍu māṭlāḍēnta samayaṁ lēdu. — I don’t have time to talk right now."
    ]
   ],
   "qs": [
    {
     "q": "Is Lalita married, as far as B knows?",
     "a": [
      "no",
      "not yet",
      "not yet married"
     ]
    },
    {
     "q": "Why does B stop talking?",
     "a": [
      "no time",
      "there is no time",
      "not enough time",
      "B has no time"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "అనగా, అనేది, అంటారు: defining and rewording",
  "goal": "Define a term, say where it comes from and put an idea in other words.",
  "can": [
   "Name a thing with … ని … అంటారు",
   "Give a meaning with అనగా or అంటే",
   "Introduce a term for comment with అనేది"
  ],
  "words": [
   [
    "అనేది",
    "that which is called; (marks a term as topic)",
    "particle",
    "anēdi"
   ],
   [
    "అనగా",
    "that is to say, meaning",
    "conj",
    "anagā"
   ],
   [
    "అంటారు",
    "(they) call; is called",
    "v",
    "aṇṭāru"
   ],
   [
    "శిశిరం",
    "winter (Sanskrit name of the season)",
    "n",
    "śiśiraṁ"
   ],
   [
    "సంస్కృతంలో",
    "in Sanskrit",
    "phrase",
    "saṁskr̥taṁlō"
   ],
   [
    "లాటిన్",
    "Latin",
    "adj",
    "lāṭin"
   ],
   [
    "పదం",
    "word",
    "n",
    "padaṁ"
   ],
   [
    "కళాకృతులు",
    "works of art",
    "n",
    "kaḷākr̥tulu"
   ],
   [
    "నిర్లక్ష్యంగా",
    "carelessly",
    "adv",
    "nirlakṣyaṅgā"
   ],
   [
    "గ్రాఫిటీ",
    "graffiti",
    "n",
    "grāphiṭī"
   ],
   [
    "కూర",
    "curry, cooked dish",
    "n",
    "kūra"
   ],
   [
    "మూలికలు",
    "herbs",
    "n",
    "mūlikalu"
   ],
   [
    "వంటకం",
    "dish, recipe",
    "n",
    "vaṇṭakaṁ"
   ],
   [
    "మాంసం",
    "meat",
    "n",
    "māṁsaṁ"
   ],
   [
    "సామాజిక",
    "social",
    "adj",
    "sāmājika"
   ],
   [
    "గుంపుల్లో",
    "in groups",
    "phrase",
    "gumpullō"
   ]
  ],
  "grammar": {
   "title": "Definitions: … ని … అంటారు, అనగా, అనేది",
   "summary": "Name a thing in one pattern: సంస్కృతంలో చలి కాలాన్ని శిశిరం అంటారు. (saṁskr̥taṁlō cali kālānni śiśiraṁ aṇṭāru), “In Sanskrit winter is called shishira.”",
   "body": [
    "To name a thing, put the thing in the object form, then the name, then **అంటారు** (“they call”): **సంస్కృతంలో చలి కాలాన్ని శిశిరం అంటారు.** The description of the thing can be long: **అవసరం లేని కళాకృతులు లేదా నిర్లక్ష్యంగా గీసినవాటిని గ్రాఫిటీ అంటారు.** (“Unwanted works of art or careless drawings are called graffiti.”)",
    "To give the meaning of a word, put **అనగా** between the word and the meaning: **సెల్ అనగా చిన్న గది** (“cell means small room”). In conversation the question is **… అంటే ఏమిటి?** (“What does … mean?”), as in the source text **సెల్ అంటే ఏమిటి?**",
    "**అనేది** picks out a term so that you can say something about it: **సెల్ అనేది లాటిన్ పదం సెల్లా నుండి వచ్చింది** (“Cell comes from the Latin word cella”). A full definition often opens this way: **కూర అనేది … వంటకం** (“A curry is a dish …”).",
    "To give a name in passing, use **అని పిలిచే** (“called”) before the noun: **ప్రైడ్స్ అని పిలిచే పెద్ద గుంపుల్లో** (“in large groups called prides”)."
   ],
   "ex": [
    [
     "సంస్కృతంలో చలి కాలాన్ని శిశిరం అంటారు.",
     "saṁskr̥taṁlō cali kālānni śiśiraṁ aṇṭāru. — In Sanskrit winter is called shishira."
    ],
    [
     "సెల్ అనేది లాటిన్ పదం సెల్లా నుండి వచ్చింది, సెల్ అనగా చిన్న గది.",
     "sel anēdi lāṭin padaṁ sellā nuṇḍi vaccindi, sel anagā cinna gadi. — Cell comes from the Latin word cella; cell means small room."
    ],
    [
     "అవసరం లేని కళాకృతులు లేదా నిర్లక్ష్యంగా గీసినవాటిని గ్రాఫిటీ అంటారు.",
     "avasaraṁ lēni kaḷākr̥tulu lēdā nirlakṣyaṅgā gīsinavāṭini grāphiṭī aṇṭāru. — Unwanted works of art or careless drawings are called graffiti."
    ],
    [
     "కూర అనేది మూలికలు మరియు మసాలాదినుసుల ఆధారంగా తయారు చేయబడ్డ వంటకం, ఇది మాంసం లేదా కూరగాయలతో కలిపి ఉంటుంది.",
     "kūra anēdi mūlikalu mariyu masālādinusula ādhāraṅgā tayāru cēyabaḍḍa vaṇṭakaṁ, idi māṁsaṁ lēdā kūragāyalatō kalipi uṇṭundi. — A curry is a dish based on herbs and spices, together with either meat or vegetables."
    ],
    [
     "సింహాలు ఎక్కువగా సామాజిక పిల్లులు, ఇవి ప్రైడ్స్ అని పిలిచే పెద్ద గుంపుల్లో నివసిస్తాయి.",
     "siṁhālu ekkuvagā sāmājika pillulu, ivi praiḍs ani pilicē pedda gumpullō nivasistāyi. — Lions are the most social cats, living in large groups called prides."
    ]
   ],
   "drills": [
    [
     "Say in Telugu: In Sanskrit winter (చలి కాలాన్ని) is called shishira.",
     [
      "సంస్కృతంలో చలి కాలాన్ని శిశిరం అంటారు."
     ]
    ],
    [
     "Say in Telugu, with అనగా: Cell means small room.",
     [
      "సెల్ అనగా చిన్న గది."
     ]
    ],
    [
     "Complete with the word that picks out a term: సెల్ ___ లాటిన్ పదం సెల్లా నుండి వచ్చింది.",
     [
      "అనేది"
     ]
    ],
    [
     "Complete with “(they) call”: నిర్లక్ష్యంగా గీసినవాటిని గ్రాఫిటీ ___.",
     [
      "అంటారు",
      "అని అంటారు"
     ]
    ],
    [
     "Ask in Telugu, with అంటే: What is a cell?",
     [
      "సెల్ అంటే ఏమిటి?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "సెల్ అంటే ఏమిటి?",
   "lines": [
    [
     "A",
     "సెల్ అంటే ఏమిటి?",
     "sel aṇṭē ēmiṭi? — What does “cell” mean?"
    ],
    [
     "B",
     "సెల్ అనగా చిన్న గది.",
     "sel anagā cinna gadi. — Cell means small room."
    ],
    [
     "A",
     "ఆ పదం ఎక్కడ నుండి వచ్చింది?",
     "ā padaṁ ekkaḍa nuṇḍi vaccindi? — Where does that word come from?"
    ],
    [
     "B",
     "లాటిన్ పదం సెల్లా నుండి వచ్చింది.",
     "lāṭin padaṁ sellā nuṇḍi vaccindi. — It comes from the Latin word cella."
    ],
    [
     "A",
     "మరి శిశిరం అంటే ఏమిటి?",
     "mari śiśiraṁ aṇṭē ēmiṭi? — And what does shishira mean?"
    ],
    [
     "B",
     "సంస్కృతంలో చలి కాలాన్ని శిశిరం అంటారు.",
     "saṁskr̥taṁlō cali kālānni śiśiraṁ aṇṭāru. — In Sanskrit winter is called shishira."
    ]
   ],
   "qs": [
    {
     "q": "What does “cell” mean?",
     "a": [
      "small room",
      "a small room"
     ]
    },
    {
     "q": "Which language does శిశిరం come from?",
     "a": [
      "Sanskrit"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "మరణించారు, ప్రారంభించారు: formal register in writing and news",
  "goal": "Choose the formal word for a report or notice and the everyday word for conversation, and switch between them.",
  "can": [
   "Match everyday and formal verbs: ఉంటుంది / నివసిస్తుంది, మొదలుపెట్టాను / ప్రారంభించారు",
   "Report in writing with తెలిపారు and పేర్కొంది",
   "Write respectfully of a death with మరణించారు"
  ],
  "words": [
   [
    "మరణించారు",
    "died (formal, respectful)",
    "v",
    "maraṇiñcāru"
   ],
   [
    "చచ్చిపోతాయి",
    "will die (blunt; of animals)",
    "v",
    "caccipōtāyi"
   ],
   [
    "నివసిస్తుంది",
    "lives, resides (formal)",
    "v",
    "nivasistundi"
   ],
   [
    "ప్రారంభించారు",
    "began (formal)",
    "v",
    "prārambhiñcāru"
   ],
   [
    "మొదలుపెట్టాను",
    "I began (everyday)",
    "v",
    "modalupeṭṭānu"
   ],
   [
    "పేర్కొంది",
    "stated (formal; an office or a report)",
    "v",
    "pērkondi"
   ],
   [
    "తెలిపారు",
    "informed, said (formal)",
    "v",
    "telipāru"
   ],
   [
    "ప్రకటనలో",
    "in a statement",
    "phrase",
    "prakaṭanalō"
   ],
   [
    "విధులకు",
    "to (one’s) duties",
    "n",
    "vidhulaku"
   ],
   [
    "ఆశిస్తున్నాను",
    "I hope, I expect (formal)",
    "v",
    "āśistunnānu"
   ],
   [
    "కార్యాలయం",
    "office",
    "n",
    "kāryālayaṁ"
   ],
   [
    "వస్త్రాలను",
    "garments (formal; as object)",
    "n",
    "vastrālanu"
   ],
   [
    "ధరించాడు",
    "he wore (formal)",
    "v",
    "dhariñcāḍu"
   ],
   [
    "శతాబ్దాలపాటు",
    "for centuries",
    "adv",
    "śatābdālapāṭu"
   ],
   [
    "గాయపడిన",
    "injured",
    "adj",
    "gāyapaḍina"
   ],
   [
    "రాయాలి",
    "must write",
    "v",
    "rāyāli"
   ]
  ],
  "grammar": {
   "title": "Formal register: written verbs and their everyday partners",
   "summary": "The same fact, two registers: షిమ్లాలో ఉంటుంది (ṣimlālō uṇṭundi) in talk, తమిళనాడులో నివసిస్తుంది (tamiḷanāḍulō nivasistundi) in careful writing.",
   "body": [
    "Formal Telugu often changes the verb itself. Someone **ఉంటుంది** in a place in everyday words: **నా స్నేహితురాలు రజని షిమ్లాలో ఉంటుంది.** In more careful language the verb is **నివసిస్తుంది**: **సుశీల తమిళనాడులో నివసిస్తుంది.**",
    "Beginning something is **మొదలుపెట్టు** in everyday use, as in **నేను మాట్లాడటం మొదలుపెట్టాను**, and **ప్రారంభించు** in histories and reports: **మూడు శతాబ్దాలపాటు కొనసాగిన వలసకాలాన్ని స్పానియర్లు ప్రారంభించారు.** (“The Spaniards started the colonial period, which lasted three centuries.”) Clothes follow the same split: compare everyday **బట్టలు వేసుకున్న** with formal **వస్త్రాలను ధరించాడు**.",
    "News prose reports speech with **తెలిపారు** (a person) and **పేర్కొంది** (an office), where conversation has forms of **చెప్పు**: **… గవర్నర్ కార్యాలయం పేర్కొంది.** (“the governor’s office said”).",
    "Death needs the most care. A notice says **మంగళవారం ఒసాకాలో ఆయన మరణించారు.** (“He died in Osaka on Tuesday”), with the respectful **-ారు**. The blunt **చచ్చిపోతాయి** appears in our sources for fish; do not use it of a person you respect."
   ],
   "ex": [
    [
     "మంగళవారం ఒసాకాలో ఆయన మరణించారు.",
     "maṅgaḷavāraṁ osākālō āyana maraṇiñcāru. — He died in Osaka on Tuesday. (formal)"
    ],
    [
     "సుశీల తమిళనాడులో నివసిస్తుంది.",
     "suśīla tamiḷanāḍulō nivasistundi. — Susheela lives in Tamil Nadu. (careful, written)"
    ],
    [
     "నా స్నేహితురాలు రజని షిమ్లాలో ఉంటుంది.",
     "nā snēhiturālu rajani ṣimlālō uṇṭundi. — My friend Rajni lives in Shimla. (everyday)"
    ],
    [
     "మూడు శతాబ్దాలపాటు కొనసాగిన వలసకాలాన్ని స్పానియర్లు ప్రారంభించారు.",
     "mūḍu śatābdālapāṭu konasāgina valasakālānni spāniyarlu prārambhiñcāru. — The Spaniards started the colonial period, which lasted three centuries. (formal)"
    ],
    [
     "నేను మాట్లాడటం మొదలుపెట్టాను",
     "nēnu māṭlāḍaṭaṁ modalupeṭṭānu — I began to speak. (everyday)"
    ],
    [
     "గాయపడిన వారిలో పందొమ్మిది మంది పోలీసు అధికారులు గలరని గవర్నర్ కార్యాలయం పేర్కొంది.",
     "gāyapaḍina vārilō pandommidi mandi pōlīsu adhikārulu galarani gavarnar kāryālayaṁ pērkondi. — The governor’s office said nineteen of the injured were police officers. (formal)"
    ]
   ],
   "drills": [
    [
     "Write for a notice, in the formal register: He died in Osaka on Tuesday.",
     [
      "మంగళవారం ఒసాకాలో ఆయన మరణించారు.",
      "ఆయన మంగళవారం ఒసాకాలో మరణించారు."
     ]
    ],
    [
     "Write in careful language: Susheela lives in Tamil Nadu.",
     [
      "సుశీల తమిళనాడులో నివసిస్తుంది."
     ]
    ],
    [
     "Say in everyday words: My friend Rajni lives in Shimla.",
     [
      "నా స్నేహితురాలు రజని షిమ్లాలో ఉంటుంది."
     ]
    ],
    [
     "Complete with the formal “began”: వలసకాలాన్ని స్పానియర్లు ___.",
     [
      "ప్రారంభించారు"
     ]
    ],
    [
     "Complete with the news verb “stated”: … అని గవర్నర్ కార్యాలయం ___.",
     [
      "పేర్కొంది"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ఎలా రాయాలి?",
   "lines": [
    [
     "A",
     "మీ స్నేహితురాలు ఎక్కడ ఉంటుంది?",
     "mī snēhiturālu ekkaḍa uṇṭundi? — Where does your friend live?"
    ],
    [
     "B",
     "షిమ్లాలో ఉంటుంది.",
     "ṣimlālō uṇṭundi. — She lives in Shimla."
    ],
    [
     "A",
     "ఇది ఒక ప్రకటనలో ఎలా రాయాలి?",
     "idi oka prakaṭanalō elā rāyāli? — How should this be written in a statement?"
    ],
    [
     "B",
     "“షిమ్లాలో నివసిస్తుంది” అని రాయాలి.",
     "“ṣimlālō nivasistundi” ani rāyāli. — You should write “resides in Shimla”."
    ],
    [
     "A",
     "మరి “మొదలుపెట్టారు”?",
     "mari “modalupeṭṭāru”? — And “began” (everyday)?"
    ],
    [
     "B",
     "“ప్రారంభించారు” అని రాయాలి.",
     "“prārambhiñcāru” ani rāyāli. — You should write “commenced”."
    ],
    [
     "A",
     "ధన్యవాదాలు.",
     "dhanyavādālu. — Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Where does the friend live?",
     "a": [
      "Shimla",
      "in Shimla"
     ]
    },
    {
     "q": "Which verb replaces మొదలుపెట్టారు in writing?",
     "a": [
      "ప్రారంభించారు",
      "prārambhiñcāru",
      "prarambhincharu"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You write the notice for your institute after a respected visitor died in Osaka on Tuesday. Give the opening sentence.",
    "criteria": [
     "Uses the formal మరణించారు",
     "Refers to him respectfully with ఆయన"
    ],
    "model": [
     "మంగళవారం ఒసాకాలో ఆయన మరణించారు.",
     "maṅgaḷavāraṁ osākālō āyana maraṇiñcāru. — He died in Osaka on Tuesday."
    ],
    "evidence": [
     "మంగళవారం ఒసాకాలో ఆయన మరణించారు.",
     "maṅgaḷavāraṁ osākālō āyana maraṇiñcāru. — He died in Osaka on Tuesday."
    ]
   },
   {
    "prompt": "You have been ill and must send a written statement to the press. Say that you hope to return to all your duties on Monday.",
    "criteria": [
     "Uses the formal verb ఆశిస్తున్నాను",
     "Uses విధులకు for duties, not an everyday word"
    ],
    "model": [
     "సోమవారం నాడు నా అన్ని విధులకు తిరిగి రావాలని నేను ఆశిస్తున్నాను.",
     "sōmavāraṁ nāḍu nā anni vidhulaku tirigi rāvālani nēnu āśistunnānu. — I hope to return to all my duties on Monday."
    ],
    "evidence": [
     "సోమవారం నాడు నా అన్ని విధులకు తిరిగి రావాలని నేను ఆశిస్తున్నాను' అని ఆరియాస్ ఒక ప్రకటనలో తెలిపారు.",
     "sōmavāraṁ nāḍu nā anni vidhulaku tirigi rāvālani nēnu āśistunnānu' ani āriyās oka prakaṭanalō telipāru. — “I hope to return to all my duties on Monday,” Arias said in a statement."
    ]
   },
   {
    "prompt": "You are introducing the artist Susheela. First give the line for the printed programme, saying where she lives (Tamil Nadu), then tell a friend beside you the same thing in everyday words.",
    "criteria": [
     "Uses నివసిస్తుంది for the printed line",
     "Switches to ఉంటుంది for the friend"
    ],
    "model": [
     "సుశీల తమిళనాడులో నివసిస్తుంది. సుశీల తమిళనాడులో ఉంటుంది.",
     "suśīla tamiḷanāḍulō nivasistundi. suśīla tamiḷanāḍulō uṇṭundi. — Susheela resides in Tamil Nadu. Susheela lives in Tamil Nadu."
    ],
    "evidence": [
     "నా స్నేహితురాలు రజని షిమ్లాలో ఉంటుంది.",
     "nā snēhiturālu rajani ṣimlālō uṇṭundi. — My friend Rajni lives in Shimla."
    ]
   }
  ]
 }
]);
