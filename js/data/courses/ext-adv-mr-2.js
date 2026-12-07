import { advBlock } from './_adv.js';

// Marathi B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MR_2 = advBlock('mr', 33, [
 {
  "level": "A1",
  "title": "नाही: saying no",
  "goal": "Say that you are not something, do not do something, and that nobody did, using नाही and नाहीये.",
  "can": [
   "Put नाही after the verb: मी रडत नाही",
   "Use नाहीये after a describing word: मी तयार नाहीये",
   "Say nobody with कोणीही … नाही"
  ],
  "words": [
   [
    "नाहीये",
    "is not, am not",
    "particle",
    "nāhīye"
   ],
   [
    "कोणीही",
    "nobody, anyone",
    "pron",
    "koṇīhī"
   ],
   [
    "तयार",
    "ready",
    "adj",
    "tayār"
   ],
   [
    "थकलो",
    "I got tired",
    "v",
    "thakalo"
   ],
   [
    "रडत",
    "crying",
    "v",
    "raḍat"
   ],
   [
    "आवडत",
    "liking",
    "v",
    "āvaḍat"
   ],
   [
    "माहीत",
    "known",
    "adj",
    "māhīt"
   ],
   [
    "समजली",
    "understood",
    "v",
    "samajlī"
   ],
   [
    "खोटं",
    "lie, untrue",
    "n",
    "khoṭaṃ"
   ],
   [
    "सांगू",
    "to say",
    "v",
    "sāṅgū"
   ],
   [
    "शकत",
    "able",
    "v",
    "shakat"
   ]
  ],
  "grammar": {
   "title": "Saying no: negation",
   "summary": "Marathi puts नाही after the verb: मी रडत नाही means I don't cry.",
   "body": [
    "The negative word is **नाही** and it comes after the verb, at the end of the clause: **मी रडत नाही.** (I don't cry.) and **मला मेरी आवडत नाही.** (I don't like Mary.). The verb itself does not change; नाही is a separate negative particle.",
    "When the sentence is about being something, the negative is **नाहीये**: **मी टॉम नाहीये.** (I'm not Tom.), **मी थकलो नाहीये.** (I'm not tired.) and **मी तयार नाहीये.** (I'm not ready.).",
    "For can't, put नाही after शकत: **मी सांगू शकत नाही.** (I can't say.). For nobody, start with **कोणीही** and end with नाही: **कोणीही आलं नाही.** (Nobody came.).",
    "On its own, **नाही.** is the plain answer no. Use it to answer a yes/no question that ends in का."
   ],
   "ex": [
    [
     "मी टॉम नाहीये.",
     "mī Ṭom nāhīye. — I'm not Tom."
    ],
    [
     "मी थकलो नाहीये.",
     "mī thakalo nāhīye. — I'm not tired."
    ],
    [
     "मी रडत नाही.",
     "mī raḍat nāhī. — I don't cry."
    ],
    [
     "मला मेरी आवडत नाही.",
     "malā Merī āvaḍat nāhī. — I don't like Mary."
    ],
    [
     "कोणीही आलं नाही.",
     "koṇīhī ālaṃ nāhī. — Nobody came."
    ],
    [
     "मी सांगू शकत नाही.",
     "mī sāṅgū shakat nāhī. — I can't say."
    ]
   ],
   "drills": [
    [
     "Say in Marathi: I'm not tired.",
     [
      "मी थकलो नाहीये."
     ]
    ],
    [
     "Say in Marathi: I don't cry.",
     [
      "मी रडत नाही."
     ]
    ],
    [
     "Say in Marathi: I don't like Mary.",
     [
      "मला मेरी आवडत नाही."
     ]
    ],
    [
     "Say in Marathi: Nobody came.",
     [
      "कोणीही आलं नाही."
     ]
    ],
    [
     "Say in Marathi: I can't say.",
     [
      "मी सांगू शकत नाही."
     ]
    ],
    [
     "Say in Marathi: I'm not ready.",
     [
      "मी तयार नाहीये."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "नाही, नाहीये",
   "lines": [
    [
     "A",
     "तू तयार आहेस का?",
     "tū tayār āhes kā? — Are you ready?"
    ],
    [
     "B",
     "मी तयार नाहीये.",
     "mī tayār nāhīye. — I'm not ready."
    ],
    [
     "A",
     "तू थकला आहेस का?",
     "tū thakalā āhes kā? — Are you tired?"
    ],
    [
     "B",
     "मी थकलो नाहीये.",
     "mī thakalo nāhīye. — I'm not tired."
    ],
    [
     "A",
     "तू रडत आहेस का?",
     "tū raḍat āhes kā? — Are you crying?"
    ],
    [
     "B",
     "मी रडत नाही.",
     "mī raḍat nāhī. — I don't cry."
    ],
    [
     "A",
     "तुला मेरी आवडते का?",
     "tulā Merī āvaḍte kā? — Do you like Mary?"
    ],
    [
     "B",
     "मला मेरी आवडत नाही.",
     "malā Merī āvaḍat nāhī. — I don't like Mary."
    ]
   ],
   "qs": [
    {
     "q": "Is B ready?",
     "a": [
      "No",
      "No, B is not ready"
     ]
    },
    {
     "q": "Does B like Mary?",
     "a": [
      "No",
      "No, B doesn't like Mary"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5–6 short sentences about what you are not and what you do not do. Put नाही or नाहीये in every sentence.",
   "sub": "Every sentence is negative; नाही follows the verb; नाहीये follows a describing word; the sentences are short and complete.",
   "use": [
    "तयार",
    "थकलो",
    "नाहीये"
   ],
   "model": [
    "मी तयार नाहीये. मी थकलो नाहीये. मी आजारी नाहीये. मला चहा आवडत नाही. मी खोटं बोलत नाही. मी मांस खात नाही.",
    "mī tayār nāhīye. mī thakalo nāhīye. mī ājārī nāhīye. malā chahā āvaḍat nāhī. mī khoṭaṃ bolat nāhī. mī māṃs khāt nāhī. — The model puts नाही after the verb and नाहीये after the describing word."
   ]
  }
 },
 {
  "level": "A2",
  "title": "तू or तुम्ही: informal and polite you",
  "goal": "Choose between informal तू and polite तुम्ही when you ask someone how they are, where they are, or whether they are alone.",
  "can": [
   "Ask कसा आहेस? to a friend and कसे आहात? politely",
   "Match तू with आहेस and तुम्ही with आहात",
   "Read a short letter that uses both registers"
  ],
  "words": [
   [
    "तू",
    "you (informal)",
    "pron",
    "tū"
   ],
   [
    "तुम्ही",
    "you (polite)",
    "pron",
    "tumhī"
   ],
   [
    "आपण",
    "you (polite); we",
    "pron",
    "āpaṇ"
   ],
   [
    "आहेस",
    "you are (informal)",
    "v",
    "āhes"
   ],
   [
    "आहात",
    "you are (polite)",
    "v",
    "āhāt"
   ],
   [
    "कसे",
    "how (plural)",
    "adv",
    "kase"
   ],
   [
    "एकटा",
    "alone (masculine)",
    "adj",
    "ekṭā"
   ],
   [
    "एकटे",
    "alone (plural)",
    "adj",
    "ekṭe"
   ],
   [
    "घरी",
    "at home",
    "adv",
    "gharī"
   ],
   [
    "बरा",
    "well, fine",
    "adj",
    "barā"
   ]
  ],
  "grammar": {
   "title": "Tu and tumhi: informal and polite you",
   "summary": "Marathi has informal तू and polite तुम्ही: तू एकटा आहेस? to a friend, तुम्ही एकटे आहात? to someone you address politely.",
   "body": [
    "To a friend you say **तू** and the verb ends in -s: **तू एकटा आहेस?** (Are you alone?). To someone you address politely you say **तुम्ही** and the verb is **आहात**: **तुम्ही एकटे आहात?** (Are you alone?). Both questions mean the same in English; only the register changes. Notice that the describing word also changes, एकटा to **एकटे**.",
    "The pronoun can be left out, because the verb shows who you mean. **घरी आहेस का?** is informal and **घरी आहात का?** is polite (Are you home?). In the same way **कसा आहेस?** (How are you?) is informal and **तुम्ही कसे आहात?** (How are you?) is polite.",
    "The word **आपण** is also used with आहात: **आपण एकटे आहात का?** (Are you alone?). Be careful, because आपण also means we, as in **आपण जिंकलो.** (We won.). The verb tells you which: आहात goes with you.",
    "Keep one register through the whole conversation. Use तू with a friend such as **तू कोण आहेस?** (Who are you?), and तुम्ही with someone you do not know well."
   ],
   "ex": [
    [
     "तू एकटा आहेस?",
     "tū ekaṭā āhes? — Are you alone?"
    ],
    [
     "तुम्ही एकटे आहात?",
     "tumhī ekaṭe āhāt? — Are you alone? (polite)"
    ],
    [
     "घरी आहेस का?",
     "gharī āhes kā? — Are you home?"
    ],
    [
     "घरी आहात का?",
     "gharī āhāt kā? — Are you home? (polite)"
    ],
    [
     "कसा आहेस?",
     "kasā āhes? — How are you?"
    ],
    [
     "तुम्ही कसे आहात?",
     "tumhī kase āhāt? — How are you? (polite)"
    ]
   ],
   "drills": [
    [
     "Ask a friend: Are you alone?",
     [
      "तू एकटा आहेस?"
     ]
    ],
    [
     "Ask someone politely: Are you alone?",
     [
      "तुम्ही एकटे आहात?"
     ]
    ],
    [
     "Ask a friend: Are you home?",
     [
      "घरी आहेस का?"
     ]
    ],
    [
     "Ask someone politely: Are you home?",
     [
      "घरी आहात का?"
     ]
    ],
    [
     "Ask a friend: How are you?",
     [
      "कसा आहेस?"
     ]
    ],
    [
     "Ask someone politely: How are you?",
     [
      "तुम्ही कसे आहात?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "तुम्ही कसे आहात?",
   "lines": [
    [
     "A",
     "तुम्ही कसे आहात?",
     "tumhī kase āhāt? — How are you?"
    ],
    [
     "B",
     "मी बरा आहे.",
     "mī barā āhe. — I am fine."
    ],
    [
     "A",
     "तुम्ही एकटे आहात?",
     "tumhī ekaṭe āhāt? — Are you alone?"
    ],
    [
     "B",
     "हो, मी एकटा आहे.",
     "ho, mī ekaṭā āhe. — Yes, I am alone."
    ],
    [
     "A",
     "घरी आहात का?",
     "gharī āhāt kā? — Are you home?"
    ],
    [
     "B",
     "हो, घरी आहे.",
     "ho, gharī āhe. — Yes, I am home."
    ],
    [
     "A",
     "धन्यवाद.",
     "dhanyavād. — Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Does A use तू or तुम्ही?",
     "a": [
      "तुम्ही",
      "The polite form, tumhi"
     ]
    },
    {
     "q": "Is B alone?",
     "a": [
      "Yes",
      "Yes, B is alone"
     ]
    }
   ]
  },
  "text": {
   "title": "एक पत्र",
   "kind": "Letter",
   "paras": [
    [
     "तुम्ही कसे आहात? मी बरा आहे.",
     "tumhī kase āhāt? mī barā āhe. — How are you? I am fine."
    ],
    [
     "तुम्ही घरी आहात का? तुम्ही एकटे आहात?",
     "tumhī gharī āhāt kā? tumhī ekaṭe āhāt? — Are you home? Are you alone?"
    ],
    [
     "टॉम, तू कसा आहेस? तू घरी आहेस का?",
     "Ṭom, tū kasā āhes? tū gharī āhes kā? — Tom, how are you? Are you home?"
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun does the writer use for the reader of the letter?",
     "a": [
      "तुम्ही",
      "The polite form, tumhi"
     ]
    },
    {
     "q": "Which pronoun does the writer use for Tom?",
     "a": [
      "तू",
      "The informal form, tu"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note (6–8 sentences) with two parts: ask an older neighbour how they are and whether they are home, then ask your friend Tom the same. Use तुम्ही and आहात with the neighbour and तू and आहेस with Tom.",
   "sub": "The neighbour part uses तुम्ही and आहात; the part for Tom uses तू and आहेस; every question is complete.",
   "use": [
    "तुम्ही",
    "आहात",
    "आहेस"
   ],
   "model": [
    "नमस्कार, काका! तुम्ही कसे आहात? तुम्ही आज संध्याकाळी घरी आहात का? मला तुम्हाला भेटायचं आहे. टॉम, तू कसा आहेस? तू आज घरी आहेस का? मला तुझ्याशी बोलायचं आहे. मला फोन कर!",
    "namaskār, kākā! tumhī kase āhāt? tumhī āj sandhyākāḷī gharī āhāt kā? malā tumhālā bheṭāychaṃ āhe. Ṭom, tū kasā āhes? tū āj gharī āhes kā? malā tujhyāshī bolāychaṃ āhe. malā phon kar! — The model uses तुम्ही with आहात for the neighbour (काका, 'uncle') and तू with आहेस for Tom."
   ]
  },
  "situations": [
   {
    "prompt": "You meet an older man you do not know at a wedding. Ask him politely how he is.",
    "criteria": [
     "Uses तुम्ही, not तू",
     "Uses आहात, not आहेस"
    ],
    "model": [
     "तुम्ही कसे आहात?",
     "tumhī kase āhāt? — How are you?"
    ],
    "evidence": [
     "तुम्ही कसे आहात?",
     "tumhī kase āhāt? — How are you? (polite)"
    ]
   },
   {
    "prompt": "You phone your friend, whom you address as तू. Ask whether your friend is home.",
    "criteria": [
     "Uses the informal ending आहेस",
     "Does not use आहात"
    ],
    "model": [
     "घरी आहेस का?",
     "gharī āhes kā? — Are you home?"
    ],
    "evidence": [
     "घरी आहेस का?",
     "gharī āhes kā? — Are you home?"
    ]
   },
   {
    "prompt": "A customer you address politely is standing in your shop. Ask whether they are alone.",
    "criteria": [
     "Uses तुम्ही",
     "Uses एकटे and आहात"
    ],
    "model": [
     "तुम्ही एकटे आहात?",
     "tumhī ekaṭe āhāt? — Are you alone?"
    ],
    "evidence": [
     "तुम्ही एकटे आहात?",
     "tumhī ekaṭe āhāt? — Are you alone? (polite)"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "तुला or तुम्हाला: informal and polite you in objects and possessives",
  "goal": "Use the right form of you after the verb, with a possessive and with a postposition in informal and polite speech.",
  "can": [
   "Choose तुला or तुम्हाला: Do you like school?",
   "Choose तुझी or तुमची: I'll help you",
   "Choose तुझ्याशी or तुमच्याशी: I lied to you"
  ],
  "words": [
   [
    "तुला",
    "to you, you (informal)",
    "pron",
    "tulā"
   ],
   [
    "तुम्हाला",
    "to you, you (polite)",
    "pron",
    "tumhālā"
   ],
   [
    "तुझी",
    "your (informal)",
    "pron",
    "tujhī"
   ],
   [
    "तुमची",
    "your (polite)",
    "pron",
    "tumchī"
   ],
   [
    "तुझे",
    "your (informal)",
    "pron",
    "tujhe"
   ],
   [
    "तुमचे",
    "your (polite)",
    "pron",
    "tumche"
   ],
   [
    "तुझ्याशी",
    "with you (informal)",
    "pron",
    "tujhyāshī"
   ],
   [
    "तुमच्याशी",
    "with you (polite)",
    "pron",
    "tumchyāshī"
   ],
   [
    "आठवण",
    "memory, missing",
    "n",
    "āṭhvaṇ"
   ],
   [
    "आवडते",
    "is liked",
    "v",
    "āvaḍte"
   ],
   [
    "कॉफी",
    "coffee",
    "n",
    "kŏphī"
   ],
   [
    "सोडा",
    "soda",
    "n",
    "soḍā"
   ],
   [
    "केस",
    "hair",
    "n",
    "kes"
   ],
   [
    "मदत",
    "help",
    "n",
    "madat"
   ]
  ],
  "grammar": {
   "title": "Tula and tumhala: you after the verb",
   "summary": "Informal तुला and polite तुम्हाला: तुला शाळा आवडते का? to a friend, तुम्हाला शाळा आवडते का? politely.",
   "body": [
    "After the verb, or as the person who likes something, the informal form is **तुला** and the polite one is **तुम्हाला**: **तुला शाळा आवडते का?** and **तुम्हाला शाळा आवडते का?** (Do you like school?). The same pair appears in **तुला कोणी मारलं?** and **तुम्हाला कोणी मारलं?** (Who hit you?).",
    "The possessive follows the same split. The informal one is **तुझी** or **तुझे**, and the polite one is **तुमची** or **तुमचे**: **मी तुझी मदत करतो.** and **मी तुमची मदत करतो.** (I'll help you.), **तुझे केस कोण कापतं?** and **तुमचे केस कोण कापतं?** (Who cuts your hair?). The ending changes with the gender of the noun, as in **मला तुझी आठवण येते.** and **मला तुमची आठवण येते.** (I miss you.).",
    "With a postposition the forms are **तुझ्याशी** and **तुमच्याशी**: **मी तुझ्याशी खोटं बोललो.** and **मी तुमच्याशी खोटं बोललो.** (I lied to you.).",
    "Choose the polite set for someone you address as तुम्ही and keep it through the whole sentence; do not mix तुझी into a polite sentence."
   ],
   "ex": [
    [
     "तुला शाळा आवडते का?",
     "tulā shāḷā āvaḍte kā? — Do you like school?"
    ],
    [
     "तुम्हाला शाळा आवडते का?",
     "tumhālā shāḷā āvaḍte kā? — Do you like school? (polite)"
    ],
    [
     "मी तुझी मदत करतो.",
     "mī tujhī madat karto. — I'll help you."
    ],
    [
     "मी तुमची मदत करतो.",
     "mī tumchī madat karto. — I'll help you. (polite)"
    ],
    [
     "तुझे केस कोण कापतं?",
     "tujhe kes koṇ kāpataṃ? — Who cuts your hair?"
    ],
    [
     "तुमचे केस कोण कापतं?",
     "tumche kes koṇ kāpataṃ? — Who cuts your hair? (polite)"
    ]
   ],
   "drills": [
    [
     "Ask a friend: Do you like school?",
     [
      "तुला शाळा आवडते का?"
     ]
    ],
    [
     "Ask someone politely: Do you like school?",
     [
      "तुम्हाला शाळा आवडते का?"
     ]
    ],
    [
     "Tell a friend: I'll help you.",
     [
      "मी तुझी मदत करतो."
     ]
    ],
    [
     "Tell someone politely: I'll help you.",
     [
      "मी तुमची मदत करतो."
     ]
    ],
    [
     "Tell someone politely: I miss you.",
     [
      "मला तुमची आठवण येते."
     ]
    ],
    [
     "Tell a friend: I lied to you.",
     [
      "मी तुझ्याशी खोटं बोललो."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "कॉफी",
   "lines": [
    [
     "A",
     "तुम्हाला कॉफी आवडते का?",
     "tumhālā kŏphī āvaḍte kā? — Do you like coffee?"
    ],
    [
     "B",
     "हो, मला कॉफी आवडते.",
     "ho, malā kŏphī āvaḍte. — Yes, I like coffee."
    ],
    [
     "A",
     "तुम्हाला सोडा हवा आहे का?",
     "tumhālā soḍā havā āhe kā? — Do you want a soda?"
    ],
    [
     "B",
     "नाही, धन्यवाद.",
     "nāhī, dhanyavād. — No, thank you."
    ],
    [
     "A",
     "मी तुमची मदत करतो.",
     "mī tumchī madat karto. — I'll help you."
    ],
    [
     "B",
     "धन्यवाद.",
     "dhanyavād. — Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Does A use तुला or तुम्हाला?",
     "a": [
      "तुम्हाला",
      "The polite form"
     ]
    },
    {
     "q": "Does B want a soda?",
     "a": [
      "No",
      "No, B says no thank you"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "A hotel guest you address politely sits in the lobby. Ask whether the guest likes coffee.",
    "criteria": [
     "Uses तुम्हाला, not तुला",
     "Asks with आवडते and का"
    ],
    "model": [
     "तुम्हाला कॉफी आवडते का?",
     "tumhālā kŏphī āvaḍte kā? — Do you like coffee?"
    ],
    "evidence": [
     "तुम्हाला कॉफी आवडते का?",
     "tumhālā kŏphī āvaḍte kā? — Do you like coffee? (polite)"
    ]
   },
   {
    "prompt": "Your classmate, a friend you address as तू, is new at school. Ask whether your friend likes school.",
    "criteria": [
     "Uses the informal तुला",
     "Does not use तुम्हाला"
    ],
    "model": [
     "तुला शाळा आवडते का?",
     "tulā shāḷā āvaḍte kā? — Do you like school?"
    ],
    "evidence": [
     "तुला शाळा आवडते का?",
     "tulā shāḷā āvaḍte kā? — Do you like school?"
    ]
   },
   {
    "prompt": "An older customer you address politely is carrying heavy bags. Offer to help.",
    "criteria": [
     "Uses the polite possessive तुमची",
     "Does not use तुझी"
    ],
    "model": [
     "मी तुमची मदत करतो.",
     "mī tumchī madat karto. — I'll help you."
    ],
    "evidence": [
     "मी तुमची मदत करतो.",
     "mī tumchī madat karto. — I'll help you. (polite)"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Informal and polite commands and permission",
  "goal": "Give permission and commands to a friend with तू forms and to someone you address politely with तुम्ही forms.",
  "can": [
   "Say तू जाऊ शकतोस and तुम्ही जाऊ शकता",
   "Give a command: तू ठेव, तुम्ही ठेवा",
   "Keep one register across the verb ending and the command"
  ],
  "words": [
   [
    "जाऊ",
    "to go (may go)",
    "v",
    "jāū"
   ],
   [
    "शकतोस",
    "you can (informal, masculine)",
    "v",
    "shakatos"
   ],
   [
    "शकता",
    "you can (polite)",
    "v",
    "shakatā"
   ],
   [
    "ठेव",
    "keep (informal command)",
    "v",
    "ṭhev"
   ],
   [
    "ठेवा",
    "keep (polite command)",
    "v",
    "ṭhevā"
   ],
   [
    "चालव",
    "drive (informal command)",
    "v",
    "chālav"
   ],
   [
    "चालवा",
    "drive (polite command)",
    "v",
    "chālavā"
   ],
   [
    "निघू",
    "to leave",
    "v",
    "nighū"
   ],
   [
    "येऊ",
    "to come",
    "v",
    "yeū"
   ],
   [
    "शकतेस",
    "you can (informal, feminine)",
    "v",
    "shakates"
   ]
  ],
  "grammar": {
   "title": "Informal and polite commands and permission",
   "summary": "तू जाऊ शकतोस to a friend, तुम्ही जाऊ शकता politely, and तू ठेव against तुम्ही ठेवा.",
   "body": [
    "Permission is built with a verb ending in -ऊ plus शकणे. For a friend the ending is -तोस (man) or -तेस (woman): **तू जाऊ शकतोस.** and **तू येऊ शकतेस का?** (You may go. Can you come?). For someone you address politely the ending is **शकता**: **तुम्ही जाऊ शकता.** (You may go.) and **तुम्ही निघू शकता.** (You can leave.).",
    "Commands show the same split. The informal command is the bare stem: **तू ठेव.** (You keep it.) and **तू चालव.** (You drive.). The polite command ends in -ā: **तुम्ही ठेवा.** and **तुम्ही चालवा.** This matches the earlier pairs ye and yā, bas and basā.",
    "The pronoun can be left out, and the ending alone shows the register: **ठेवा** is polite and **ठेव** is informal. Choose from who you speak to and keep it the same through the whole exchange.",
    "Questions keep the same register: **तू येऊ शकतेस का?** is informal and addressed to a woman, while a polite speaker uses तुम्ही with **शकता**."
   ],
   "ex": [
    [
     "तू जाऊ शकतोस.",
     "tū jāū shakatos. — You may go."
    ],
    [
     "तुम्ही जाऊ शकता.",
     "tumhī jāū shakatā. — You may go. (polite)"
    ],
    [
     "तू ठेव.",
     "tū ṭhev. — You keep it."
    ],
    [
     "तुम्ही ठेवा.",
     "tumhī ṭhevā. — You keep it. (polite)"
    ],
    [
     "तू चालव.",
     "tū chālav. — You drive."
    ],
    [
     "तुम्ही चालवा.",
     "tumhī chālavā. — You drive. (polite)"
    ]
   ],
   "drills": [
    [
     "Tell a friend: You may go.",
     [
      "तू जाऊ शकतोस."
     ]
    ],
    [
     "Tell someone politely: You may go.",
     [
      "तुम्ही जाऊ शकता."
     ]
    ],
    [
     "Tell a friend: You keep it.",
     [
      "तू ठेव."
     ]
    ],
    [
     "Tell someone politely: You keep it.",
     [
      "तुम्ही ठेवा."
     ]
    ],
    [
     "Tell a friend: You drive.",
     [
      "तू चालव."
     ]
    ],
    [
     "Tell someone politely: You drive.",
     [
      "तुम्ही चालवा."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "तुम्ही निघू शकता",
   "lines": [
    [
     "A",
     "तुम्ही निघू शकता.",
     "tumhī nighū shakatā. — You can leave."
    ],
    [
     "B",
     "धन्यवाद.",
     "dhanyavād. — Thank you."
    ],
    [
     "A",
     "तुम्ही चालवा.",
     "tumhī chālavā. — You drive."
    ],
    [
     "B",
     "नाही, तुम्ही चालवा.",
     "nāhī, tumhī chālavā. — No, you drive."
    ],
    [
     "A",
     "तुम्ही ठेवा.",
     "tumhī ṭhevā. — You keep it."
    ],
    [
     "B",
     "धन्यवाद.",
     "dhanyavād. — Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Does A use तू or तुम्ही?",
     "a": [
      "तुम्ही",
      "The polite form"
     ]
    },
    {
     "q": "What does A tell B to keep?",
     "a": [
      "It",
      "Something, A says तुम्ही ठेवा"
     ]
    }
   ]
  },
  "text": {
   "title": "एक भेट",
   "kind": "Story",
   "paras": [
    [
     "तुम्ही जाऊ शकता. तुम्ही निघू शकता.",
     "tumhī jāū shakatā. tumhī nighū shakatā. — You may go. You can leave."
    ],
    [
     "तुम्ही ठेवा. तुम्ही चालवा.",
     "tumhī ṭhevā. tumhī chālavā. — You keep it. You drive."
    ],
    [
     "टॉम, तू जाऊ शकतोस. तू ठेव.",
     "Ṭom, tū jāū shakatos. tū ṭhev. — Tom, you may go. You keep it."
    ]
   ],
   "qs": [
    {
     "q": "Which form does the story use for Tom?",
     "a": [
      "तू",
      "The informal form"
     ]
    },
    {
     "q": "Which command does the story give to the polite listener?",
     "a": [
      "तुम्ही ठेवा",
      "Keep it, तुम्ही ठेवा"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "Your friend Tom, whom you address as तू, has finished his work. Tell him he may go.",
    "criteria": [
     "Uses तू and शकतोस",
     "Does not use शकता"
    ],
    "model": [
     "तू जाऊ शकतोस.",
     "tū jāū shakatos. — You may go."
    ],
    "evidence": [
     "तू जाऊ शकतोस.",
     "tū jāū shakatos. — You may go."
    ]
   },
   {
    "prompt": "A guest you address politely is ready to leave the meeting. Tell the guest that they may go.",
    "criteria": [
     "Uses तुम्ही",
     "Uses शकता, not शकतोस"
    ],
    "model": [
     "तुम्ही जाऊ शकता.",
     "tumhī jāū shakatā. — You may go."
    ],
    "evidence": [
     "तुम्ही जाऊ शकता.",
     "tumhī jāū shakatā. — You may go. (polite)"
    ]
   },
   {
    "prompt": "A client you address politely hands you the keys. Tell the client to keep them.",
    "criteria": [
     "Uses the polite command ठेवा",
     "Does not use the bare stem ठेव"
    ],
    "model": [
     "तुम्ही ठेवा.",
     "tumhī ṭhevā. — You keep it."
    ],
    "evidence": [
     "तुम्ही ठेवा.",
     "tumhī ṭhevā. — You keep it. (polite)"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Formal correspondence: thanks, apology and polite requests",
  "goal": "Write a polite letter with कृपया, आभार, माफी and polite questions in the तुम्ही register.",
  "can": [
   "Ask with कृपया and a तुम्ही command",
   "Thank with तुमचे आभार and apologise with माफी",
   "Ask politely: तुम्ही मला माफ कराल का?"
  ],
  "words": [
   [
    "कृपया",
    "please",
    "particle",
    "kṛpayā"
   ],
   [
    "आभार",
    "thanks",
    "n",
    "ābhār"
   ],
   [
    "माफी",
    "apology",
    "n",
    "māphī"
   ],
   [
    "माफ",
    "forgiven",
    "adj",
    "māph"
   ],
   [
    "कराल",
    "you will do (polite)",
    "v",
    "karāl"
   ],
   [
    "पत्र",
    "letter",
    "n",
    "patra"
   ],
   [
    "मिळाली",
    "received",
    "v",
    "miḷālī"
   ],
   [
    "निवडा",
    "choose (polite command)",
    "v",
    "nivaḍā"
   ],
   [
    "व्यक्तीला",
    "to a person",
    "n",
    "vyaktīlā"
   ],
   [
    "मागितली",
    "asked for (feminine past)",
    "v",
    "māgitlī"
   ],
   [
    "मानायचे",
    "to give (thanks)",
    "v",
    "mānāyche"
   ],
   [
    "मैत्रिणींनो",
    "friends (to women)",
    "n",
    "maitriṇīṇno"
   ]
  ],
  "grammar": {
   "title": "Formal correspondence",
   "summary": "A polite letter combines कृपया with a तुम्ही command and thanks with आभार: कृपया एका व्यक्तीला निवडा.",
   "body": [
    "A polite request opens with **कृपया** and uses the polite command ending in -ā: **कृपया एका व्यक्तीला निवडा.** (Please choose one person.). This is the same -ā ending that you met in ठेवा and चालवा.",
    "Thanks is expressed with **आभार**: **तुमचे खूप आभार, मैत्रिणींनो.** (Many thanks, friends.) and with the verb मानणे: **मला त्यांचे आभार मानायचे आहेत.** (I want to thank her.).",
    "For an apology use **माफी**: **मी टॉमची माफी मागितली.** (I apologized to Tom.). To ask for forgiveness politely use **तुम्ही मला माफ कराल का?** (Would you forgive me?), and to give advice politely use **तुम्ही माफी मागायला पाहिजे.** (You should apologize.).",
    "When you ask about letters, use the polite form too: **तुम्हाला माझी सगळी पत्र मिळाली का?** (Did you get all my letters?). Keep तुम्ही and तुम्हाला from the greeting to the thanks."
   ],
   "ex": [
    [
     "कृपया एका व्यक्तीला निवडा.",
     "kṛpayā ekā vyaktīlā nivaḍā. — Please choose one person."
    ],
    [
     "तुमचे खूप आभार, मैत्रिणींनो.",
     "tumche khūp ābhār, maitriṇīṇno. — Many thanks, friends."
    ],
    [
     "मला त्यांचे आभार मानायचे आहेत.",
     "malā tyānche ābhār mānāyche āhet. — I want to thank her."
    ],
    [
     "मी टॉमची माफी मागितली.",
     "mī Ṭomchī māphī māgitlī. — I apologized to Tom."
    ],
    [
     "तुम्ही मला माफ कराल का?",
     "tumhī malā māph karāl kā? — Would you forgive me?"
    ],
    [
     "तुम्हाला माझी सगळी पत्र मिळाली का?",
     "tumhālā mājhī sagaḷī patra miḷālī kā? — Did you get all my letters?"
    ]
   ],
   "drills": [
    [
     "Politely: Please choose one person.",
     [
      "कृपया एका व्यक्तीला निवडा."
     ]
    ],
    [
     "Say: Many thanks, friends.",
     [
      "तुमचे खूप आभार, मैत्रिणींनो."
     ]
    ],
    [
     "Say: I apologized to Tom.",
     [
      "मी टॉमची माफी मागितली."
     ]
    ],
    [
     "Ask politely: Would you forgive me?",
     [
      "तुम्ही मला माफ कराल का?"
     ]
    ],
    [
     "Ask politely: Did you get all my letters?",
     [
      "तुम्हाला माझी सगळी पत्र मिळाली का?"
     ]
    ],
    [
     "Tell someone politely: You should apologize.",
     [
      "तुम्ही माफी मागायला पाहिजे."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "पत्र",
   "lines": [
    [
     "A",
     "तुम्हाला माझी सगळी पत्र मिळाली का?",
     "tumhālā mājhī sagaḷī patra miḷālī kā? — Did you get all my letters?"
    ],
    [
     "B",
     "हो, मिळाली.",
     "ho, miḷālī. — Yes, I did."
    ],
    [
     "A",
     "तुम्ही मला माफ कराल का?",
     "tumhī malā māph karāl kā? — Would you forgive me?"
    ],
    [
     "B",
     "हो.",
     "ho. — Yes."
    ],
    [
     "A",
     "तुमचे खूप आभार.",
     "tumche khūp ābhār. — Many thanks."
    ],
    [
     "B",
     "धन्यवाद.",
     "dhanyavād. — Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask B to do?",
     "a": [
      "To forgive A",
      "To forgive him or her"
     ]
    },
    {
     "q": "Did B get the letters?",
     "a": [
      "Yes",
      "Yes, B did"
     ]
    }
   ]
  },
  "text": {
   "title": "एक पत्र",
   "kind": "Letter",
   "paras": [
    [
     "हे पत्र कोणासाठी आहे? हे माझ्या मित्राचं पत्र आहे.",
     "he patra koṇāsāṭhī āhe? he mājhyā mitrācaṃ patra āhe. — Who is this letter for? This is my friend's letter."
    ],
    [
     "तुम्हाला माझी सगळी पत्र मिळाली का? तुम्ही मला माफ कराल का?",
     "tumhālā mājhī sagaḷī patra miḷālī kā? tumhī malā māph karāl kā? — Did you get all my letters? Would you forgive me?"
    ],
    [
     "मला त्यांचे आभार मानायचे आहेत. तुमचे खूप आभार.",
     "malā tyānche ābhār mānāyche āhet. tumche khūp ābhār. — I want to thank her. Many thanks."
    ]
   ],
   "qs": [
    {
     "q": "Whose letter is it?",
     "a": [
      "The writer's friend's",
      "A friend's letter"
     ]
    },
    {
     "q": "What does the writer ask for?",
     "a": [
      "Forgiveness",
      "To be forgiven"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short polite letter to someone you address as तुम्ही. Ask whether they received your letters, ask them to forgive you, and thank them. Use कृपया, आभार and माफी. Aim for 80 to 150 words if you can add more.",
   "sub": "The letter uses तुम्ही or तुम्हाला throughout, asks one polite question, and ends with thanks.",
   "use": [
    "आभार",
    "माफी",
    "पत्र"
   ],
   "model": [
    "आदरणीय जोशी सर, नमस्कार. तुम्हाला माझी सगळी पत्रं मिळाली का? गेल्या महिन्यात मी तुम्हाला दोन पत्रं पाठवली होती. मागच्या आठवड्यातल्या बैठकीला मी येऊ शकलो नाही आणि तुम्हाला आधी कळवलंही नाही, याबद्दल मी तुमची मनापासून माफी मागतो. त्या दिवशी माझी आई अचानक आजारी पडली आणि मला तिला दवाखान्यात घेऊन जावं लागलं. आता तिची तब्येत बरी आहे. तरीही तुम्हाला माझी वाट पाहावी लागली, याचं मला वाईट वाटतं. कृपया मला माफ करा. बैठकीत कोणते निर्णय झाले, हे तुम्ही मला थोडक्यात सांगितलं, तर मी माझं काम वेळेवर पूर्ण करू शकेन. तुम्हाला वेळ असेल, तर पुढच्या आठवड्यात मी तुमच्या ऑफिसमध्ये येऊन तुम्हाला भेटेन. तुमच्या सोयीचा दिवस कृपया मला कळवा. तुम्ही मला नेहमीच मदत केली आहे, त्याबद्दल तुमचे खूप आभार. तुमचा, अमित",
    "The letter keeps the polite तुम्ही forms from the first question to the thanks, explains the absence before asking forgiveness (माफी मागतो, कृपया मला माफ करा) and makes its request with a soft condition (… तर मी … शकेन). The people are invented."
   ]
  }
 }
]);
