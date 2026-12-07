import { advBlock } from './_adv.js';

// Telugu B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TE_2 = advBlock('te', 31, [
 {
  "level": "A1",
  "title": "Saying no: కాదు, లేదు, లేరు",
  "goal": "Say that something is not so, that something or someone is absent, and that you do not do something.",
  "can": [
   "Say a thing or person is not something with కాదు (ఆమె వైద్యురాలు కాదు)",
   "Say there is none or someone is absent with లేదు and లేరు",
   "Say you do not do something with the -ను ending (మాట్లాడను) or has not happened with -లేదు (అయిపోలేదు)"
  ],
  "words": [
   [
    "లేరు",
    "(people) are not there, do not have",
    "particle",
    "lēru"
   ],
   [
    "వైద్యురాలు",
    "woman doctor",
    "n",
    "vaidyurālu"
   ],
   [
    "పిల్లలు",
    "children",
    "n",
    "pillalu"
   ],
   [
    "వాక్యం",
    "sentence",
    "n",
    "vākyaṁ"
   ],
   [
    "జపనీస్",
    "Japanese (language)",
    "n",
    "japanīs"
   ],
   [
    "ఏమీ",
    "anything, nothing",
    "pron",
    "ēmī"
   ],
   [
    "అవసరం",
    "need, necessity",
    "n",
    "avasaraṁ"
   ],
   [
    "ఎప్పుడూ",
    "ever, always (never with a negative)",
    "adv",
    "eppuḍū"
   ],
   [
    "తప్పు",
    "mistake, fault",
    "n",
    "tappu"
   ],
   [
    "దగ్గర",
    "near, at",
    "postp",
    "daggara"
   ],
   [
    "ఇప్పుడు",
    "now",
    "adv",
    "ippuḍu"
   ],
   [
    "ఇంకా",
    "still, yet",
    "adv",
    "iṅkā"
   ]
  ],
  "grammar": {
   "title": "Negation: కాదు, లేదు, లేరు and -ను",
   "summary": "Telugu negates with different words: ఆమె వైద్యురాలు కాదు (āme vaidyurālu kādu) means “She is not a doctor”.",
   "body": [
    "To say a person or thing **is not** something, put **కాదు** after the noun, as in **ఆమె వైద్యురాలు కాదు** (“She’s not a doctor”) and **ఇది ఒక వాక్యం కాదు** (“This is not a sentence”). Nothing else changes: the word order stays subject, noun, negative.",
    "To say something or someone is **not there** or you **do not have** it, use **లేదు** (things, and one person) or **లేరు** (people, as a group or with respect): **ఆవిడకి పిల్లలు లేరు** (“She has no children”) and **తను ఇప్పుడు ఇంటి దగ్గర లేదు** (“She’s not at home now”).",
    "Telugu also negates the verb itself by suffixing, which the WALS survey records as a negative affix attached to the verb. In the present-future the ending is **-ను** after the stem: **నేను జపనీస్ మాట్లాడను** (“I don’t speak Japanese”). For something that has not happened, the verb is followed by **-లేదు**: **ఈ రోజు ఇంకా అయిపోలేదు** (“The day is not over yet”) and **నేనెప్పుడూ జపాన్ వెళ్ళలేదు** (“I’ve never been to Japan”).",
    "Note how a negative question word joins in: **నాకు ఏమీ అవసరంలేదు** (“I don’t need anything”) uses **ఏమీ** with a negative ending, so “nothing” and “not” appear together."
   ],
   "ex": [
    [
     "ఆమె వైద్యురాలు కాదు",
     "āme vaidyurālu kādu — She’s not a doctor."
    ],
    [
     "ఆవిడకి పిల్లలు లేరు",
     "āviḍaki pillalu lēru — She has no children."
    ],
    [
     "తను ఇప్పుడు ఇంటి దగ్గర లేదు",
     "tanu ippuḍu iṇṭi daggara lēdu — She’s not at home now."
    ],
    [
     "ఇది ఒక వాక్యం కాదు.",
     "idi oka vākyaṁ kādu. — This is not a sentence."
    ],
    [
     "నేను జపనీస్ మాట్లాడను",
     "nēnu japanīs māṭlāḍanu — I don’t speak Japanese."
    ],
    [
     "ఈ రోజు ఇంకా అయిపోలేదు",
     "ī rōju iṅkā ayipōlēdu — The day is not over yet."
    ]
   ],
   "drills": [
    [
     "Say in Telugu: She is not a doctor.",
     [
      "ఆమె వైద్యురాలు కాదు"
     ]
    ],
    [
     "Say in Telugu: She has no children.",
     [
      "ఆవిడకి పిల్లలు లేరు"
     ]
    ],
    [
     "Say in Telugu: She is not at home now.",
     [
      "తను ఇప్పుడు ఇంటి దగ్గర లేదు"
     ]
    ],
    [
     "Say in Telugu: I don’t speak Japanese.",
     [
      "నేను జపనీస్ మాట్లాడను"
     ]
    ],
    [
     "Say in Telugu: The day is not over yet.",
     [
      "ఈ రోజు ఇంకా అయిపోలేదు"
     ]
    ],
    [
     "Say in Telugu: I don’t need anything.",
     [
      "నాకు ఏమీ అవసరంలేదు."
     ]
    ]
   ],
   "mistake": [
    "ఆమె వైద్యురాలు లేదు",
    "ఆమె వైద్యురాలు కాదు",
    "Use కాదు to say a person is not something; లేదు and లేరు say that something or someone is absent or not owned."
   ]
  },
  "dialogue": {
   "title": "Where is Lata?",
   "lines": [
    [
     "A",
     "లత వచ్చిందా?",
     "lata vacciṁdā? — Has Lata come?"
    ],
    [
     "B",
     "లేదు, లత ఇంకా రాలేదు.",
     "lēdu, lata iṅkā rālēdu. — No, Lata has not come yet."
    ],
    [
     "A",
     "లత ఎక్కడ ఉంది?",
     "lata ekkaḍa uṁdi? — Where is Lata?"
    ],
    [
     "B",
     "తను ఇప్పుడు ఇంటి దగ్గర లేదు.",
     "tanu ippuḍu iṇṭi daggara lēdu. — She’s not at home now."
    ],
    [
     "A",
     "ఆవిడకి పిల్లలు ఉన్నారా?",
     "āviḍaki pillalu unnārā? — Does she have children?"
    ],
    [
     "B",
     "లేరు, ఆవిడకి పిల్లలు లేరు.",
     "lēru, āviḍaki pillalu lēru. — No, she has no children."
    ]
   ],
   "qs": [
    {
     "q": "Has Lata come?",
     "a": [
      "No, not yet",
      "She has not come yet"
     ]
    },
    {
     "q": "Does Lata have children?",
     "a": [
      "No",
      "She has no children"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write three or four short sentences saying what is not so in your own life: a language you do not speak, something you do not need, and something that is not finished yet. Use the negative words from this unit.",
   "sub": "A good answer uses -ను or -లేదు on verbs, and కాదు, లేదు or లేరు where the pattern fits.",
   "use": [
    "ఏమీ",
    "అవసరం",
    "ఇంకా"
   ],
   "model": [
    "నేను జపనీస్ మాట్లాడను. నాకు ఏమీ అవసరంలేదు. ఈ రోజు ఇంకా అయిపోలేదు. ఆవిడకి పిల్లలు లేరు.",
    "The model says what it does not speak, need or finish, reusing the attested negative patterns."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Plans and the future: రేపు, మళ్ళీ, వస్తాడు",
  "goal": "Talk about what other people will do and when, using the future forms for he, they and you.",
  "can": [
   "Say what he or they will do with -తాడు and -తారు (వస్తాడు, పాడతారు)",
   "Ask when someone will come with ఎప్పుడు … వస్తావు / వస్తారు",
   "Say you will not do something again with మళ్ళీ … -ను"
  ],
  "words": [
   [
    "మళ్ళీ",
    "again",
    "adv",
    "maḷḷī"
   ],
   [
    "పాట",
    "song",
    "n",
    "pāṭa"
   ],
   [
    "తెలుసు",
    "know, be sure",
    "v",
    "telusu"
   ],
   [
    "మామయ్య",
    "maternal uncle",
    "n",
    "māmayya"
   ],
   [
    "వస్తాడు",
    "he will come",
    "v",
    "vastāḍu"
   ],
   [
    "వస్తారు",
    "they (or he, politely) will come",
    "v",
    "vastāru"
   ],
   [
    "వస్తావు",
    "you will come",
    "v",
    "vastāvu"
   ],
   [
    "పాడతారు",
    "they will sing",
    "v",
    "pāḍatāru"
   ],
   [
    "కొనను",
    "I will not buy",
    "v",
    "konanu"
   ],
   [
    "అక్కడికి",
    "to there",
    "adv",
    "akkaḍiki"
   ],
   [
    "కష్టపడనక్కరలేదు",
    "need not work hard",
    "v",
    "kaṣṭapaḍanakkaralēdu"
   ]
  ],
  "grammar": {
   "title": "Plans and the future: the he and they forms",
   "summary": "Add -తాడు for he and -తారు for they: నాకు తెలుసు అతను వస్తాడు (nāku telusu atanu vastāḍu) means “I’m sure he will come”.",
   "body": [
    "Beginners learn the I form, as in **చేస్తాను**. For other people the same present-future tense changes its ending: **-తాడు** for a man (**అతను వస్తాడు**, “he will come”) and **-తారు** for several people or a respected person (**వాళ్ళు ఒక పాట పాడతారు**, “they will sing a song”).",
    "The same tense has a form for “you” (one person, familiar): **మళ్ళీ ఎప్పుడు వస్తావు?** (“When will you next visit?”). With a respected person the polite ending is used: **మామయ్య విజయవాడ నుంచి ఎప్పుడు వస్తారు?** (“When will uncle come from Vijayawada?”).",
    "Time words stand near the front: **రేపు** (tomorrow), **మళ్ళీ** (again) and the question word **ఎప్పుడు** (when). To say you will **not** do something again, add **-ను** to the stem after **మళ్ళీ**: **దానిని మళ్ళీ కొనను** (“I won’t buy that again”).",
    "For a need that does not arise, **-నక్కరలేదు** is attested: **మనం అంత కష్టపడనక్కరలేదు** (“We won’t have to work very hard”)."
   ],
   "ex": [
    [
     "నాకు తెలుసు అతను వస్తాడు",
     "nāku telusu atanu vastāḍu — I’m sure he will come."
    ],
    [
     "వాళ్ళు ఒక పాట పాడతారు",
     "vāḷḷu oka pāṭa pāḍatāru — They will sing a song."
    ],
    [
     "మళ్ళీ ఎప్పుడు వస్తావు?",
     "maḷḷī eppuḍu vastāvu? — When will you next visit?"
    ],
    [
     "మామయ్య విజయవాడ నుంచి ఎప్పుడు వస్తారు?",
     "māmayya vijayavāḍa nuṅci eppuḍu vastāru? — When will uncle come from Vijayawada?"
    ],
    [
     "దానిని మళ్ళీ కొనను.",
     "dānini maḷḷī konanu. — I won’t buy that again."
    ],
    [
     "మనం అంత కష్టపడనక్కరలేదు.",
     "manaṁ anta kaṣṭapaḍanakkaralēdu. — We won’t have to work very hard."
    ]
   ],
   "drills": [
    [
     "Say in Telugu: I’m sure he will come.",
     [
      "నాకు తెలుసు అతను వస్తాడు"
     ]
    ],
    [
     "Say in Telugu: They will sing a song.",
     [
      "వాళ్ళు ఒక పాట పాడతారు"
     ]
    ],
    [
     "Say in Telugu (to a friend): When will you next visit?",
     [
      "మళ్ళీ ఎప్పుడు వస్తావు?"
     ]
    ],
    [
     "Say in Telugu: When will uncle come from Vijayawada?",
     [
      "మామయ్య విజయవాడ నుంచి ఎప్పుడు వస్తారు?"
     ]
    ],
    [
     "Say in Telugu: I won’t buy that again.",
     [
      "దానిని మళ్ళీ కొనను."
     ]
    ],
    [
     "Say in Telugu: We won’t have to work very hard.",
     [
      "మనం అంత కష్టపడనక్కరలేదు."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Visitors tomorrow",
   "lines": [
    [
     "A",
     "మామయ్య విజయవాడ నుంచి ఎప్పుడు వస్తారు?",
     "māmayya vijayavāḍa nuṅci eppuḍu vastāru? — When will uncle come from Vijayawada?"
    ],
    [
     "B",
     "రేపు వస్తారు.",
     "rēpu vastāru. — He will come tomorrow."
    ],
    [
     "A",
     "నాకు తెలుసు అతను వస్తాడు.",
     "nāku telusu atanu vastāḍu. — I’m sure he will come."
    ],
    [
     "B",
     "వాళ్ళు ఒక పాట పాడతారు.",
     "vāḷḷu oka pāṭa pāḍatāru. — They will sing a song."
    ],
    [
     "A",
     "మళ్ళీ ఎప్పుడు వస్తావు?",
     "maḷḷī eppuḍu vastāvu? — When will you next visit?"
    ],
    [
     "B",
     "మళ్ళీ రేపు వస్తాను.",
     "maḷḷī rēpu vastānu. — I will come again tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "When will uncle come?",
     "a": [
      "Tomorrow"
     ]
    },
    {
     "q": "What will they sing?",
     "a": [
      "A song"
     ]
    }
   ]
  },
  "text": {
   "title": "A note about tomorrow",
   "kind": "Letter",
   "paras": [
    [
     "నాకు తెలుసు అతను వస్తాడు. మామయ్య విజయవాడ నుంచి రేపు వస్తారు.",
     "nāku telusu atanu vastāḍu. māmayya vijayavāḍa nuṅci rēpu vastāru. — I’m sure he will come. Uncle will come from Vijayawada tomorrow."
    ],
    [
     "వాళ్ళు ఒక పాట పాడతారు. మనం అంత కష్టపడనక్కరలేదు.",
     "vāḷḷu oka pāṭa pāḍatāru. manaṁ anta kaṣṭapaḍanakkaralēdu. — They will sing a song. We won’t have to work very hard."
    ],
    [
     "దానిని మళ్ళీ కొనను. మళ్ళీ ఎప్పుడు వస్తావు?",
     "dānini maḷḷī konanu. maḷḷī eppuḍu vastāvu? — I won’t buy that again. When will you next visit?"
    ]
   ],
   "qs": [
    {
     "q": "Who will come from Vijayawada tomorrow?",
     "a": [
      "Uncle"
     ]
    },
    {
     "q": "Will they have to work very hard?",
     "a": [
      "No",
      "They won’t have to work very hard"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write three or four sentences about tomorrow: who will come, what they will do, and what you will not do again. Use the he and they forms from this unit.",
   "sub": "A good answer uses -తాడు or -తారు for other people and మళ్ళీ with -ను for what you will not repeat.",
   "use": [
    "మామయ్య",
    "మళ్ళీ"
   ],
   "model": [
    "నాకు తెలుసు అతను వస్తాడు. రేపు మామయ్య విజయవాడ నుంచి వస్తారు. వాళ్ళు ఒక పాట పాడతారు. దానిని మళ్ళీ కొనను.",
    "The model names who comes tomorrow, what they will do and one thing the writer will not do again."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Formal and informal address: నువ్వు and మీరు",
  "goal": "Choose between the familiar and the polite forms when asking how someone is, their name and what they want.",
  "can": [
   "Address a friend or child with నువ్వు, నీ, నీకు and the verb ending -ావు",
   "Address an elder or a stranger with మీరు, మీ, మీకు and the ending -ారు",
   "Ask a name politely with తమ పేరు ఏమండి?"
  ],
  "words": [
   [
    "నువ్వు",
    "you (familiar, one person)",
    "pron",
    "nuvvu"
   ],
   [
    "నీ",
    "your (familiar)",
    "det",
    "nī"
   ],
   [
    "నీకు",
    "to you (familiar)",
    "pron",
    "nīku"
   ],
   [
    "మీకు",
    "to you (polite or plural)",
    "pron",
    "mīku"
   ],
   [
    "తమ",
    "your (very polite)",
    "det",
    "tama"
   ],
   [
    "ఏమండి",
    "what, sir or madam",
    "pron",
    "ēmaṇḍi"
   ],
   [
    "వున్నావు",
    "you are (familiar)",
    "v",
    "vunnāvu"
   ],
   [
    "వున్నారు",
    "you are (polite)",
    "v",
    "vunnāru"
   ],
   [
    "మామిడిపండ్లు",
    "mangoes",
    "n",
    "māmiḍipaṇḍlu"
   ],
   [
    "అబ్బాయి",
    "boy, son",
    "n",
    "abbāyi"
   ]
  ],
  "grammar": {
   "title": "Formal and informal address: నువ్వు and మీరు",
   "summary": "Telugu has a familiar and a polite you: నువ్వు ఎలా వున్నావు? (nuvvu elā vunnāvu?) to a friend, మీరు ఎలా వున్నారు? (mīru elā vunnāru?) to someone you respect.",
   "body": [
    "Both questions mean “How are you?”, and the survey sentences give both: **నువ్వు ఎలా వున్నావు?** and **మీరు ఎలా వున్నారు?** The pronoun and the verb ending change together: **నువ్వు … -ావు** for the familiar singular, **మీరు … -ారు** for the polite form. **మీరు** is also the plural “you”, as in **మీరిద్దరూ సంగీతకారులా?** (“Are you two musicians?”).",
    "The possessive and the “to you” form follow the same split. Familiar: **నీ పేరు ఏమి?** (“What’s your name?”) and **నీకు నచ్చితే ముందే వెళ్లిపోవచ్చు** (“You can leave early if you like”). Polite: **మీకు ఎన్ని మామిడిపండ్లు కావాలి?** (“How many mangoes do you want?”).",
    "For a stranger or an elder there is a still more respectful way to ask a name: **తమ పేరు ఏమండి?**, with **తమ** for “your” and **-అండి** added to the question word. The A2 unit on polite commands showed the same -ండి politeness on verbs.",
    "As a rule of thumb, use the familiar forms with friends, family and children and the polite forms with strangers, elders and in shops and offices. Do not mix the two in one sentence: the pronoun and the verb ending must agree."
   ],
   "ex": [
    [
     "నువ్వు ఎలా వున్నావు?",
     "nuvvu elā vunnāvu? — How are you? (familiar)"
    ],
    [
     "మీరు ఎలా వున్నారు?",
     "mīru elā vunnāru? — How are you? (polite)"
    ],
    [
     "నీ పేరు ఏమి?",
     "nī pēru ēmi? — What’s your name? (familiar)"
    ],
    [
     "తమ పేరు ఏమండి?",
     "tama pēru ēmaṇḍi? — What’s your name? (very polite)"
    ],
    [
     "మీకు ఎన్ని మామిడిపండ్లు కావాలి?",
     "mīku enni māmiḍipaṇḍlu kāvāli? — How many mangoes do you want? (polite)"
    ],
    [
     "నీకు నచ్చితే ముందే వెళ్లిపోవచ్చు",
     "nīku naccitē mundē veḷḷipōvaccu — You can leave early if you like. (familiar)"
    ]
   ],
   "drills": [
    [
     "Say in Telugu to a friend: How are you?",
     [
      "నువ్వు ఎలా వున్నావు?"
     ]
    ],
    [
     "Say in Telugu to an elder: How are you?",
     [
      "మీరు ఎలా వున్నారు?"
     ]
    ],
    [
     "Say in Telugu to a child: What’s your name?",
     [
      "నీ పేరు ఏమి?"
     ]
    ],
    [
     "Say in Telugu to a stranger, very politely: What’s your name?",
     [
      "తమ పేరు ఏమండి?"
     ]
    ],
    [
     "Say in Telugu to a customer: How many mangoes do you want?",
     [
      "మీకు ఎన్ని మామిడిపండ్లు కావాలి?"
     ]
    ],
    [
     "Say in Telugu to a friend: You can leave early if you like.",
     [
      "నీకు నచ్చితే ముందే వెళ్లిపోవచ్చు"
     ]
    ]
   ],
   "mistake": [
    "మీరు ఎలా వున్నావు?",
    "మీరు ఎలా వున్నారు?",
    "మీరు goes with the polite ending -ారు; the familiar ending -ావు belongs to నువ్వు."
   ]
  },
  "dialogue": {
   "title": "At the market",
   "lines": [
    [
     "A",
     "తమ పేరు ఏమండి?",
     "tama pēru ēmaṇḍi? — What’s your name?"
    ],
    [
     "B",
     "నా పేరు రాముడు. మీరు ఎలా వున్నారు?",
     "nā pēru rāmuḍu. mīru elā vunnāru? — My name is Ramudu. How are you?"
    ],
    [
     "A",
     "మీకు ఎన్ని మామిడిపండ్లు కావాలి?",
     "mīku enni māmiḍipaṇḍlu kāvāli? — How many mangoes do you want?"
    ],
    [
     "B",
     "రెండు మామిడిపండ్లు కావాలి.",
     "reṇḍu māmiḍipaṇḍlu kāvāli. — I want two mangoes."
    ],
    [
     "A",
     "నీ పేరు ఏమి?",
     "nī pēru ēmi? — What’s your name? (to the boy)"
    ],
    [
     "B",
     "అతను మా అబ్బాయి.",
     "atanu mā abbāyi. — He’s my son."
    ]
   ],
   "qs": [
    {
     "q": "How does the seller ask Ramudu’s name?",
     "a": [
      "Very politely, with తమ పేరు ఏమండి",
      "Politely"
     ]
    },
    {
     "q": "How many mangoes does Ramudu want?",
     "a": [
      "Two"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write two short greetings (80–100 words in all): first to an elder or stranger and then to a friend or child. Ask how they are and their name, with the right form of you each time.",
   "sub": "A good answer keeps మీరు with -ారు and నువ్వు with -ావు, and uses తమ పేరు ఏమండి? for the polite name question.",
   "use": [
    "నువ్వు",
    "వున్నారు",
    "నీకు"
   ],
   "model": [
    "(పెద్ద వారితో) నమస్కారం. మీరు ఎలా వున్నారు? నేను బాగానే ఉన్నాను. నా పేరు మేరీ. తమ పేరు ఏమండి? మీరు ఎక్కడ నుండి వచ్చారు? మీరు ఇక్కడకు ఎప్పుడు వచ్చారు? దయచేసి ఇక్కడ కూర్చోండి. మీకు కాఫీ కావాలా, టీ కావాలా? మీకు ఏదైనా సహాయం కావాలంటే నాకు చెప్పండి. మిమ్మల్ని కలవడం చాలా సంతోషంగా ఉంది.\n\n(చిన్న పిల్లవాడితో) హాయ్! నువ్వు ఎలా వున్నావు? నీ పేరు ఏమి? నీ వయసు ఎంత? నువ్వు ఏ పాఠశాలకు వెళ్తున్నావు? నీకు ఆకలి వేస్తోందా? ఈ పండు తిను. నువ్వు ఒంటరిగా వచ్చావా? మీ అమ్మ ఎక్కడ ఉంది? నీకు ఆటలు ఇష్టమా? మా అబ్బాయి బయట ఆడుతున్నాడు. నువ్వు కూడా వెళ్ళు. నీకు నచ్చితే సాయంత్రం వరకు ఇక్కడే ఉండవచ్చు. నువ్వు ఐదు గంటలకు ఇంటికి వెళ్ళు. రేపు మళ్ళీ రా!",
    "The model asks an elder politely (మీరు, తమ) and a child familiarly (నువ్వు, నీ), keeping each pronoun with its own verb ending."
   ]
  },
  "situations": [
   {
    "prompt": "You greet an elderly stranger politely and ask how they are.",
    "criteria": [
     "Uses మీరు, not నువ్వు",
     "Ends the verb in -ారు"
    ],
    "model": [
     "మీరు ఎలా వున్నారు?",
     "mīru elā vunnāru? — How are you?"
    ],
    "evidence": [
     "నువ్వు ఎలా వున్నావు?",
     "nuvvu elā vunnāvu? — How are you?"
    ]
   },
   {
    "prompt": "You ask a friend’s child her name, informally.",
    "criteria": [
     "Uses నీ, not మీ",
     "Does not use ఏమండి"
    ],
    "model": [
     "నీ పేరు ఏమి?",
     "nī pēru ēmi? — What’s your name?"
    ],
    "evidence": [
     "తమ పేరు ఏమండి?",
     "tama pēru ēmaṇḍi? — What’s your name?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Describing figures and trends: పెరిగింది, కనీసం, అంచనా",
  "goal": "Report growth, minimum figures, forecasts and majorities in the way news Telugu does.",
  "can": [
   "Report growth with పెరిగింది and a multiplier in రెట్లు",
   "State a forecast with … అంచనా and a minimum with కనీసం",
   "Describe a majority with ఎక్కువగా"
  ],
  "words": [
   [
    "పెరిగింది",
    "has grown, rose",
    "v",
    "perigindi"
   ],
   [
    "రెట్లు",
    "times, fold",
    "n",
    "reṭlu"
   ],
   [
    "పరిమాణం",
    "size, scale",
    "n",
    "parimāṇaṁ"
   ],
   [
    "ఆర్థిక",
    "economic",
    "adj",
    "ārthika"
   ],
   [
    "దశాబ్దాలలో",
    "in decades",
    "n",
    "daśābdālalō"
   ],
   [
    "కనీసం",
    "at least",
    "adv",
    "kanīsaṁ"
   ],
   [
    "అంచనా",
    "estimate, forecast",
    "n",
    "añcanā"
   ],
   [
    "చేరుకుంటుందని",
    "that it will reach",
    "v",
    "cērukuṇṭundani"
   ],
   [
    "ఎక్కువగా",
    "mostly, more",
    "adv",
    "ekkuvagā"
   ],
   [
    "ఇప్పటివరకు",
    "so far",
    "adv",
    "ippaṭivaraku"
   ],
   [
    "మృతుల",
    "of the dead",
    "n",
    "mṛtula"
   ],
   [
    "సంఖ్య",
    "number, count",
    "n",
    "saṅkhya"
   ],
   [
    "మరణించినట్లు",
    "that (they) died",
    "v",
    "maraṇiṁcinaṭlu"
   ],
   [
    "నిర్ధారించబడింది",
    "has been confirmed",
    "v",
    "nirdhāriṁcabaḍiṁdi"
   ]
  ],
  "grammar": {
   "title": "Describing figures and trends in news Telugu",
   "summary": "News Telugu reports numbers with set patterns: అప్పటి నుండి, చైనా ఆర్థిక పరిమాణం 90 రెట్లు పెరిగింది (“Since then China’s economic size has grown 90 times”).",
   "body": [
    "To report growth, the verb **పెరిగింది** (“has grown”) closes the sentence, and a multiplier is built with a number and **రెట్లు**: **అప్పటి నుండి, చైనా ఆర్థిక పరిమాణం 90 రెట్లు పెరిగింది**. The time frame opens the sentence with **అప్పటి నుండి** (“since then”).",
    "A forecast is introduced by closing the clause with **-ని** and adding **అంచనా**: **మృతుల సంఖ్య కనీసం 15కు చేరుకుంటుందని అంచనా** (“The death toll is at least 15, a figure which is expected to rise”). **కనీసం** marks a floor, “at least”, and **-కు** after the figure shows the point reached.",
    "Possibility over a time span uses **ఉండవచ్చు** after a comparison: **మరో 2 దశాబ్దాలలో చైనా యొక్క GDP యునైటెడ్ స్టేట్స్ కంటే ఎక్కువగా ఉండవచ్చు** (“China’s GDP could be larger than the United States within two decades”). Here **కంటే** is “than” and **ఎక్కువగా** “more”.",
    "Confirmed counts so far use **ఇప్పటివరకు** and a report ending: **చాలా మంది బందీలు రక్షించబడ్డారు ఇంకా ఇప్పటివరకు కనీసం 6 మంది మరణించినట్లు నిర్ధారించబడింది**. In reports, **ఎక్కువగా** can also mean “mostly”: **హాస్టల్ అతిథులు ఎక్కువగా యునైటెడ్ అరబ్ ఎమిరేట్స్‌కు సంబంధించిన పౌరులు**."
   ],
   "ex": [
    [
     "అప్పటి నుండి, చైనా ఆర్థిక పరిమాణం 90 రెట్లు పెరిగింది.",
     "appaṭi nuṇḍi, caina ārthika parimāṇaṁ 90 reṭlu perigindi. — Since then, China’s economic size has grown by 90 times."
    ],
    [
     "మృతుల సంఖ్య కనీసం 15కు చేరుకుంటుందని అంచనా.",
     "mṛtula saṅkhya kanīsaṁ 15ku cērukuṇṭundani aṅcanā. — The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "మరో 2 దశాబ్దాలలో చైనా యొక్క GDP యునైటెడ్ స్టేట్స్ కంటే ఎక్కువగా ఉండవచ్చు.",
     "marō 2 daśābdālalō caina yokka GDP yunaiṭeḍ sṭēṭs kaṇṭē ekkuvagā uṇḍavaccu. — China’s GDP could be larger than the United States within two decades."
    ],
    [
     "చాలా మంది బందీలు రక్షించబడ్డారు ఇంకా ఇప్పటివరకు కనీసం 6 మంది మరణించినట్లు నిర్ధారించబడింది.",
     "cālā maṇdi baṇdīlu rakṣiṅcabaḍḍāru iṅkā ippaṭivaraku kanīsaṁ 6 maṇdi maraṇiṁcinaṭlu nirdhāriṁcabaḍiṁdi. — Several hostages have been rescued and at least six have been confirmed dead so far."
    ]
   ],
   "drills": [
    [
     "Say in Telugu: Since then, China’s economic size has grown by 90 times.",
     [
      "అప్పటి నుండి, చైనా ఆర్థిక పరిమాణం 90 రెట్లు పెరిగింది."
     ]
    ],
    [
     "Say in Telugu: The death toll is at least 15, a figure which is expected to rise.",
     [
      "మృతుల సంఖ్య కనీసం 15కు చేరుకుంటుందని అంచనా."
     ]
    ],
    [
     "Say in Telugu: China’s GDP could be larger than the United States within two decades.",
     [
      "మరో 2 దశాబ్దాలలో చైనా యొక్క GDP యునైటెడ్ స్టేట్స్ కంటే ఎక్కువగా ఉండవచ్చు."
     ]
    ],
    [
     "Say in Telugu: Several hostages have been rescued and at least six have been confirmed dead so far.",
     [
      "చాలా మంది బందీలు రక్షించబడ్డారు ఇంకా ఇప్పటివరకు కనీసం 6 మంది మరణించినట్లు నిర్ధారించబడింది."
     ]
    ]
   ],
   "mistake": [
    "చైనా ఆర్థిక పరిమాణం 90 రెట్లు పెరిగింది అంచనా",
    "మృతుల సంఖ్య కనీసం 15కు చేరుకుంటుందని అంచనా.",
    "అంచనా closes a forecast clause that ends in -ని; a finished past growth is stated with పెరిగింది alone."
   ]
  },
  "dialogue": {
   "title": "A news bulletin",
   "lines": [
    [
     "A",
     "మృతుల సంఖ్య కనీసం 15కు చేరుకుంటుందని అంచనా.",
     "mṛtula saṅkhya kanīsaṁ 15ku cērukuṇṭundani aṅcanā. — The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "B",
     "చాలా మంది బందీలు రక్షించబడ్డారు ఇంకా ఇప్పటివరకు కనీసం 6 మంది మరణించినట్లు నిర్ధారించబడింది.",
     "cālā maṇdi baṇdīlu rakṣiṅcabaḍḍāru iṅkā ippaṭivaraku kanīsaṁ 6 maṇdi maraṇiṁcinaṭlu nirdhāriṁcabaḍiṁdi. — Several hostages have been rescued and at least six have been confirmed dead so far."
    ],
    [
     "A",
     "హాస్టల్ అతిథులు ఎక్కువగా యునైటెడ్ అరబ్ ఎమిరేట్స్‌కు సంబంధించిన పౌరులు.",
     "hāsṭal atithulu ekkuvagā yunaiṭeḍ arab emirēṭsku saṁbaṁdhiṁcina paurulu. — The hostel’s guests were mostly citizens of the United Arab Emirates."
    ],
    [
     "B",
     "అప్పటి నుండి, చైనా ఆర్థిక పరిమాణం 90 రెట్లు పెరిగింది.",
     "appaṭi nuṇḍi, caina ārthika parimāṇaṁ 90 reṭlu perigindi. — Since then, China’s economic size has grown by 90 times."
    ],
    [
     "A",
     "మరో 2 దశాబ్దాలలో చైనా యొక్క GDP యునైటెడ్ స్టేట్స్ కంటే ఎక్కువగా ఉండవచ్చు.",
     "marō 2 daśābdālalō caina yokka GDP yunaiṭeḍ sṭēṭs kaṇṭē ekkuvagā uṇḍavaccu. — China’s GDP could be larger than the United States within two decades."
    ]
   ],
   "qs": [
    {
     "q": "What is the forecast for the death toll?",
     "a": [
      "At least 15",
      "It will reach at least 15"
     ]
    },
    {
     "q": "By how much has China’s economic size grown?",
     "a": [
      "90 times"
     ]
    }
   ]
  },
  "text": {
   "title": "Figures in the news",
   "kind": "Article",
   "paras": [
    [
     "అప్పటి నుండి, చైనా ఆర్థిక పరిమాణం 90 రెట్లు పెరిగింది. మరో 2 దశాబ్దాలలో చైనా యొక్క GDP యునైటెడ్ స్టేట్స్ కంటే ఎక్కువగా ఉండవచ్చు.",
     "appaṭi nuṇḍi, caina ārthika parimāṇaṁ 90 reṭlu perigindi. marō 2 daśābdālalō caina yokka GDP yunaiṭeḍ sṭēṭs kaṇṭē ekkuvagā uṇḍavaccu. — Since then, China’s economic size has grown by 90 times. China’s GDP could be larger than the United States within two decades."
    ],
    [
     "మృతుల సంఖ్య కనీసం 15కు చేరుకుంటుందని అంచనా. చాలా మంది బందీలు రక్షించబడ్డారు ఇంకా ఇప్పటివరకు కనీసం 6 మంది మరణించినట్లు నిర్ధారించబడింది.",
     "mṛtula saṅkhya kanīsaṁ 15ku cērukuṇṭundani aṅcanā. cālā maṇdi baṇdīlu rakṣiṅcabaḍḍāru iṅkā ippaṭivaraku kanīsaṁ 6 maṇdi maraṇiṁcinaṭlu nirdhāriṁcabaḍiṁdi. — The death toll is at least 15, a figure which is expected to rise. Several hostages have been rescued and at least six have been confirmed dead so far."
    ],
    [
     "హాస్టల్ అతిథులు ఎక్కువగా యునైటెడ్ అరబ్ ఎమిరేట్స్‌కు సంబంధించిన పౌరులు.",
     "hāsṭal atithulu ekkuvagā yunaiṭeḍ arab emirēṭsku saṁbaṁdhiṁcina paurulu. — The hostel’s guests were mostly citizens of the United Arab Emirates."
    ]
   ],
   "qs": [
    {
     "q": "What could be larger than the United States within two decades?",
     "a": [
      "China’s GDP"
     ]
    },
    {
     "q": "Who were most of the hostel’s guests?",
     "a": [
      "Citizens of the United Arab Emirates"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news-style summary (120–150 words) reporting a past growth, a forecast and a minimum figure. Keep the figures in the patterns taught in this unit.",
   "sub": "A good answer uses పెరిగింది with a multiplier, కనీసం for a floor and ends a forecast clause with … అంచనా.",
   "use": [
    "పెరిగింది",
    "కనీసం",
    "అంచనా"
   ],
   "model": [
    "గత పది సంవత్సరాలలో మా నగరం చాలా వేగంగా పెరిగింది. పది సంవత్సరాల క్రితం ఇక్కడ సుమారు రెండు లక్షల మంది ప్రజలు నివసించేవారు. అప్పటి నుండి, నగర జనాభా 3 రెట్లు పెరిగింది. ఇప్పుడు ఇక్కడ సుమారు ఆరు లక్షల మంది ఉన్నారు. కొత్త పరిశ్రమలు ఇందుకు ప్రధాన కారణమని అధికారులు చెప్పారు.\n\nజనాభాతో పాటు నీటి అవసరం కూడా పెరిగింది. నగరానికి ప్రతి రోజు కనీసం 80 మిలియన్ లీటర్ల నీరు అవసరం. కానీ ప్రస్తుతం 60 మిలియన్ లీటర్లు మాత్రమే అందుబాటులో ఉంది. ఇదే సమయంలో ఇళ్ల ధరలు 2 రెట్లు పెరిగాయి. దీని వలన చాలా కుటుంబాలు నగరం బయట నివసిస్తున్నాయి.\n\nమరో 2 దశాబ్దాలలో జనాభా కనీసం పది లక్షలకు చేరుకుంటుందని అంచనా. అప్పుడు నీటి అవసరం ఇప్పటి కంటే చాలా ఎక్కువగా ఉండవచ్చు. అందువల్ల నగరానికి కనీసం రెండు కొత్త నీటి ట్యాంకులు అవసరమని నిపుణులు చెబుతున్నారు. వచ్చే సంవత్సరం మొదటి ట్యాంకు నిర్మాణం ప్రారంభమవుతుంది. ఈ పని పూర్తి కావడానికి కనీసం మూడు సంవత్సరాలు పడుతుందని అంచనా. ఖర్చు కూడా క్రమంగా పెరుగుతుందని అధికారులు హెచ్చరించారు.",
    "The model reports past growth with a multiplier (3 రెట్లు పెరిగింది), gives minimum figures with కనీసం and ends its forecasts with … అంచనా. The city and all its figures are invented for the exercise."
   ]
  }
 }
]);
