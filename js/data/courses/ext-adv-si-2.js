import { advBlock } from './_adv.js';

// Sinhala B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SI_2 = advBlock('si', 32, [
 {
  "level": "A1",
  "title": "Yes, no and negation: ඔව්, නෑ, නැත",
  "goal": "Answer yes and no, and say that you do not need something or that nobody is there.",
  "can": [
   "Answer with ඔව්, හරි and නෑ",
   "Say you do not need something with ඕනේ නෑ or අවශ්‍ය නෑ",
   "Recognise the written negative නැත in නැත ending a report sentence"
  ],
  "words": [
   [
    "නෑ",
    "no; not (spoken)",
    "particle",
    "nǣ"
   ],
   [
    "නැත",
    "is not, there is not (written)",
    "particle",
    "næta"
   ],
   [
    "නියමයි",
    "cool, great",
    "adj",
    "niyamayi"
   ],
   [
    "සමාවෙන්න",
    "sorry, excuse me",
    "phrase",
    "samāvenna"
   ],
   [
    "ඕන",
    "need, want",
    "v",
    "ōna"
   ],
   [
    "අවශ්‍ය",
    "necessary, needed",
    "adj",
    "avaśya"
   ],
   [
    "උණුවතුර",
    "hot water",
    "n",
    "uṇuvatura"
   ],
   [
    "නාන්න",
    "to bathe",
    "v",
    "nānna"
   ],
   [
    "කෙනෙක්",
    "a person, someone",
    "n",
    "kenek"
   ],
   [
    "කිසි",
    "any, no (with a negative)",
    "det",
    "kisi"
   ],
   [
    "හිතන්න",
    "to think",
    "v",
    "hitanna"
   ],
   [
    "පසුම්බියද",
    "wallet (with the question ending -ද)",
    "n",
    "pasumbiyada"
   ]
  ],
  "grammar": {
   "title": "Yes, no and negation: නෑ, නැත and ඕනේ නෑ",
   "summary": "Put **නෑ** after the word it negates: **මට උණුවතුර නාන්න ඕනේ නෑ** (I don't need a hot bath).",
   "body": [
    "The short answers are **ඔව්** and **හරි** for yes, and **නෑ** for no; the corpus has them on their own: **නෑ.** (No.) and **ඔව්.** (Yes.).",
    "In a sentence, **නෑ** comes at the end, after the word it negates. **මට උණුවතුර නාන්න ඕනේ නෑ** (I don't need a hot bath) negates **ඕනේ**. The same idea is said with the joined form **ඕන්නෑ** and with **අවශ්‍ය නෑ**. Compare the positive **ටොම්ට හිතන්න ඕන** (Tom needs to think).",
    "Written reports use **නැත** in the same place: **බද්ධ නිවස තුළ කිසි කෙනෙක් සිටියේ නැත** (No one was inside the apartment). Here **කිසි කෙනෙක්** (nobody) goes with the negative at the end. In the examples, **නෑ** is the spoken-style ending and **නැත** the written one.",
    "To refuse or apologise politely, use **සමාවෙන්න** (Sorry). In the dialogue, a question ending in **-ද** (**මේ ඔබේ පසුම්බියද?**) gets the answer **නෑ**."
   ],
   "ex": [
    [
     "මට උණුවතුර නාන්න ඕනේ නෑ.",
     "maṭa uṇuvatura nānna ōnē nǣ — I don't need a hot bath."
    ],
    [
     "මට උණුවතුර නාන්න ඕන්නෑ.",
     "maṭa uṇuvatura nānna ōnnǣ — I don't need a hot bath."
    ],
    [
     "මට උණුවතුර නාන්න අවශ්‍ය නෑ.",
     "maṭa uṇuvatura nānna avaśya nǣ — I don't need a hot bath."
    ],
    [
     "බද්ධ නිවස තුළ කිසි කෙනෙක් සිටියේ නැත.",
     "baddha nivasa tuḷa kisi kenek siṭiyē næta — No one was inside the apartment."
    ],
    [
     "ටොම්ට හිතන්න ඕන.",
     "ṭomṭa hitanna ōna — Tom needs to think."
    ],
    [
     "මේ ඔබේ පසුම්බියද?",
     "mē obē pasumbiyada — Is this your wallet?"
    ]
   ],
   "drills": [
    [
     "Say in Sinhala: No. (short answer)",
     [
      "නෑ."
     ]
    ],
    [
     "Say in Sinhala: Yes. (short answer)",
     [
      "ඔව්.",
      "හරි."
     ]
    ],
    [
     "Say in Sinhala: I don't need a hot bath. (use ඕනේ නෑ)",
     [
      "මට උණුවතුර නාන්න ඕනේ නෑ."
     ]
    ],
    [
     "Say in Sinhala: I don't need a hot bath. (use අවශ්‍ය නෑ)",
     [
      "මට උණුවතුර නාන්න අවශ්‍ය නෑ."
     ]
    ],
    [
     "Say in Sinhala, in written style: No one was inside the apartment.",
     [
      "බද්ධ නිවස තුළ කිසි කෙනෙක් සිටියේ නැත."
     ]
    ],
    [
     "Say in Sinhala: Tom needs to think.",
     [
      "ටොම්ට හිතන්න ඕන."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Is this your wallet?",
   "lines": [
    [
     "A",
     "ආයුබෝවන්!",
     "āyubōvan — Welcome!"
    ],
    [
     "B",
     "ආයිබෝවන්.",
     "āyibōvan — Welcome."
    ],
    [
     "A",
     "කොහොමද?",
     "kohomada — How are you?"
    ],
    [
     "B",
     "මට මහන්සියි.",
     "maṭa mahansiyi — I am tired."
    ],
    [
     "A",
     "මේ ඔබේ පසුම්බියද?",
     "mē obē pasumbiyada — Is this your wallet?"
    ],
    [
     "B",
     "නෑ.",
     "nǣ — No."
    ],
    [
     "A",
     "සමාවෙන්න.",
     "samāvenna — Sorry."
    ],
    [
     "B",
     "හරි.",
     "hari — Yes."
    ]
   ],
   "qs": [
    {
     "q": "How does B feel?",
     "a": [
      "tired"
     ]
    },
    {
     "q": "What does B answer about the wallet?",
     "a": [
      "No",
      "නෑ"
     ]
    },
    {
     "q": "What does A say after B says no?",
     "a": [
      "Sorry",
      "සමාවෙන්න"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in Sinhala that answer no and yes and say what you do not need, using only the patterns shown in this unit: නෑ at the end for the spoken style, නැත for a written report sentence, and ඕන for what is needed.",
   "sub": "A good answer has a spoken negative with නෑ, a written negative with නැත, and one positive sentence with ඕන.",
   "use": [
    "නෑ",
    "නැත"
   ],
   "model": [
    "මට උණුවතුර නාන්න ඕනේ නෑ. බද්ධ නිවස තුළ කිසි කෙනෙක් සිටියේ නැත. ටොම්ට හිතන්න ඕන. නෑ. හරි.",
    "The model chains attested sentences: a spoken negative with නෑ, a written negative with නැත, a positive with ඕන, then a short no and yes."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Formal and informal “you”: ඔබ and ඔයා",
  "goal": "Say the same thing in the polite written register (ඔබ … කරමි) and in the informal spoken register (ඔයා … කරනවා).",
  "can": [
   "Choose ඔබ, ඔබට, ඔබේ for polite or written address and ඔයා, ඔයාට, ඔයාගේ for everyday address",
   "Pair the register with the verb ending: කරමි (written) against කරනවා / ආදරෙයි (spoken)",
   "Recognise the same sentence in both registers"
  ],
  "words": [
   [
    "ඔබ",
    "you (polite, written)",
    "pron",
    "oba"
   ],
   [
    "ඔබට",
    "to you (polite)",
    "pron",
    "obaṭa"
   ],
   [
    "ඔබේ",
    "your (polite)",
    "pron",
    "obē"
   ],
   [
    "ඔයා",
    "you (everyday, spoken)",
    "pron",
    "oyā"
   ],
   [
    "ඔයාට",
    "to you (everyday)",
    "pron",
    "oyāṭa"
   ],
   [
    "ඔයාගේ",
    "your (everyday)",
    "pron",
    "oyāgē"
   ],
   [
    "මං",
    "I (spoken form of මම)",
    "pron",
    "maṁ"
   ],
   [
    "ආදරය",
    "love",
    "n",
    "ādaraya"
   ],
   [
    "ආදරෙයි",
    "loves, I love (spoken)",
    "v",
    "ādareyi"
   ],
   [
    "පෙම්",
    "love, affection (written)",
    "n",
    "pem"
   ],
   [
    "කරමි",
    "I do (written ending -මි)",
    "v",
    "karami"
   ],
   [
    "උදවු",
    "help",
    "n",
    "udavu"
   ],
   [
    "ඔහුට",
    "to him",
    "pron",
    "ohuṭa"
   ]
  ],
  "grammar": {
   "title": "Formal and informal address: ඔබ and ඔයා",
   "summary": "Two registers: written **මම ඔබට ආදරය කරමි** and spoken **මං ඔයාට ආදරෙයි** both mean \"I love you\".",
   "body": [
    "Sinhala marks politeness in its pronouns (WALS lists multiple politeness distinctions). The two \"you\" forms in the examples are **ඔබ** (with **ඔබට** \"to you\" and **ඔබේ** \"your\"), the polite and written one, and **ඔයා** (with **ඔයාට** and **ඔයාගේ**), the everyday spoken one. Compare **මම ඔබට ආදරය කරමි** with **මං ඔයාට ආදරෙයි**: both mean \"I love you\".",
    "The verb changes with the register. The written sentence ends in **-මි** (**කරමි**, \"I do\"); the spoken one uses **-නවා** or a short ending: **මම ඔහුට උදවු කරමි** and **මං ඔහුට උදවු කරනවා** both mean \"I help him\". The written pair uses **ආදරය කරමි** (or **පෙම් කරමි**), the spoken one the single verb **ආදරෙයි**.",
    "The pronoun **මම** (I) is also shortened to **මං** in the spoken-style examples, but **මම** is used in speech too (**මම බත් කනවා**, I am eating rice).",
    "The possessive follows the same split: **මේ ඔබේ පසුම්බියද?** (Is this your wallet?) is polite, while the course's greeting uses the everyday **ඔයාගේ නම මොකක්ද?** (What's your name?). Keep one register throughout a sentence: do not mix **ඔබ** with a **-නවා** verb or **ඔයා** with **-මි**."
   ],
   "ex": [
    [
     "මම ඔබට ආදරය කරමි.",
     "mama obaṭa ādaraya karami — I love you."
    ],
    [
     "මං ඔයාට ආදරෙයි.",
     "maṁ oyāṭa ādareyi — I love you."
    ],
    [
     "මම ඔහුට උදවු කරමි.",
     "mama ohuṭa udavu karami — I help him."
    ],
    [
     "මං ඔහුට උදවු කරනවා.",
     "maṁ ohuṭa udavu karanavā — I help him."
    ],
    [
     "මේ ඔබේ පසුම්බියද?",
     "mē obē pasumbiyada — Is this your wallet?"
    ],
    [
     "ආයුබෝවන්! ඔයාගේ නම මොකක්ද?",
     "āyubōvan oyāgē nama mokakda — Hello! What's your name?"
    ]
   ],
   "drills": [
    [
     "Say in Sinhala, in the polite written register: I love you.",
     [
      "මම ඔබට ආදරය කරමි.",
      "මම ඔබට පෙම් කරමි."
     ]
    ],
    [
     "Say in Sinhala, in the everyday spoken register: I love you.",
     [
      "මං ඔයාට ආදරෙයි."
     ]
    ],
    [
     "Say in Sinhala, in the written register: I help him.",
     [
      "මම ඔහුට උදවු කරමි."
     ]
    ],
    [
     "Say in Sinhala, in the spoken register: I help him.",
     [
      "මං ඔහුට උදවු කරනවා."
     ]
    ],
    [
     "Say in Sinhala, politely: Is this your wallet?",
     [
      "මේ ඔබේ පසුම්බියද?"
     ]
    ],
    [
     "Say in Sinhala, in everyday style: What's your name?",
     [
      "ඔයාගේ නම මොකක්ද?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Saying it two ways",
   "lines": [
    [
     "A",
     "ආයුබෝවන්!",
     "āyubōvan — Welcome!"
    ],
    [
     "B",
     "ආයිබෝවන්.",
     "āyibōvan — Welcome."
    ],
    [
     "A",
     "මං ඔයාට ආදරෙයි.",
     "maṁ oyāṭa ādareyi — I love you."
    ],
    [
     "B",
     "මම ඔබට ආදරය කරමි.",
     "mama obaṭa ādaraya karami — I love you."
    ],
    [
     "A",
     "මං ඔහුට උදවු කරනවා.",
     "maṁ ohuṭa udavu karanavā — I help him."
    ],
    [
     "B",
     "මම ඔහුට උදවු කරමි.",
     "mama ohuṭa udavu karami — I help him."
    ]
   ],
   "qs": [
    {
     "q": "Which line is the polite written version of A's first sentence?",
     "a": [
      "මම ඔබට ආදරය කරමි",
      "B's"
     ]
    },
    {
     "q": "How does A say \"I help him\" in the everyday register?",
     "a": [
      "මං ඔහුට උදවු කරනවා"
     ]
    },
    {
     "q": "Which verb ending marks the written version?",
     "a": [
      "-මි",
      "කරමි"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a formal letter and say that you help him, using the written register.",
    "criteria": [
     "Uses the written verb ending -මි",
     "Uses මම, not මං",
     "Says you help him"
    ],
    "model": [
     "මම ඔහුට උදවු කරමි.",
     "I help him."
    ],
    "evidence": [
     "මම ඔහුට උදවු කරමි.",
     "I help him."
    ]
   },
   {
    "prompt": "You are chatting with a friend and tell a mutual friend in spoken style that you help him.",
    "criteria": [
     "Uses the spoken verb ending -නවා",
     "Uses the short spoken pronoun මං",
     "Says you help him"
    ],
    "model": [
     "මං ඔහුට උදවු කරනවා.",
     "I help him."
    ],
    "evidence": [
     "මං ඔහුට උදවු කරනවා.",
     "I help him."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Linking sentences: ප්‍රතිඵලයක් ලෙස, කෙසේ වෙතත්, එහෙත්",
  "goal": "Link sentences into an argument with connectors for result, contrast, addition and emphasis.",
  "can": [
   "Mark a result with ප්‍රතිඵලයක් ලෙස and a contrast with කෙසේ වෙතත් or එහෙත්",
   "Add a further point with එමෙන්ම",
   "Stress a point with ඇත්තෙන්ම"
  ],
  "words": [
   [
    "ප්‍රතිඵලයක් ලෙස",
    "as a result",
    "phrase",
    "pratiphalayak lesa"
   ],
   [
    "කෙසේ වෙතත්",
    "however",
    "phrase",
    "kesē vetat"
   ],
   [
    "එහෙත්",
    "but, yet",
    "conj",
    "ehet"
   ],
   [
    "එමෙන්ම",
    "likewise, also",
    "conj",
    "emenma"
   ],
   [
    "ඇත්තෙන්ම",
    "indeed, of course",
    "adv",
    "ættenma"
   ],
   [
    "එනම්",
    "namely, that is",
    "conj",
    "enam"
   ],
   [
    "ක්‍රියාවලිය",
    "process",
    "n",
    "kriyāvaliya"
   ],
   [
    "සංවිධානය",
    "organization",
    "n",
    "saṁwidhānaya"
   ],
   [
    "සුදුසුකම්",
    "qualifications",
    "n",
    "sudusukam"
   ],
   [
    "උපකල්පනය",
    "assumption",
    "n",
    "upakalpanaya"
   ]
  ],
  "grammar": {
   "title": "Linking sentences: result, contrast, addition and emphasis",
   "summary": "Open a sentence with **ප්‍රතිඵලයක් ලෙස** (as a result) or **කෙසේ වෙතත්** (however) and follow it with a comma.",
   "body": [
    "**ප්‍රතිඵලයක් ලෙස** means \"as a result\" and opens the sentence that states what followed, as in **ප්‍රතිඵලයක් ලෙස, බාධාවක් ජයගැනීමට සංවිධානය එක්ව වැඩ කිරීමේ ක්‍රියාවලිය …** (As a result, the process of an organization working together to overcome an obstacle …).",
    "**කෙසේ වෙතත්** means \"however\" and turns against the previous sentence: **කෙසේ වෙතත්, ඒවායින් ෂටලයට කිසිදු හානියක් සිදු කර ඇතැයි උපකල්පනය නොකෙරේ** (However, they are not thought to have caused any damage to the shuttle). **එහෙත්** also contrasts; it opens a sentence in the example beginning **එහෙත්, වැඩිදුර සුදුසුකම් නොමැතිව …** (But, if used without further qualifiers …) and joins two clauses after a comma in **සමහරු මා සමඟ එකඟ නොවෙනු ඇති, එහෙත් එය මට වැඩක් නැහැ** (Some may not agree but I don't care).",
    "**එමෙන්ම** adds a further point: **එමෙන්ම විප්ලවයෙන් පසුව ද …** (Also after the Revolution …). **ඇත්තෙන්ම** stresses a point as true: **ඇත්තෙන්ම, කලක් තිස්සේ පිලිපීන ජනයා …** (Of course, the superprofits derived from the protracted exploitation of the Filipino people …).",
    "In all six examples the connector comes first (or after a comma that ends the first clause, for **එහෙත්**) and a comma follows, so that the reader can see how each sentence relates to the one before."
   ],
   "ex": [
    [
     "ප්‍රතිඵලයක් ලෙස, බාධාවක් ජයගැනීමට සංවිධානය එක්ව වැඩ කිරීමේ ක්‍රියාවලිය, පරිභෝගිකයාගේ අවශ්‍යතාව සඳහා සේවය කරන නව නවෝත්පාදන ක්‍රියාවලියක් වෙත ගමන් කළ හැකිය.",
     "pratiphalayak lesa bādhāvak jayagænīmaṭa saṁvidhānaya ekva væḍa kirīmē kriyāvaliya paribhōgikayāgē avaśyatāva saňdahā sēvaya karana nava navōtpādana kriyāvaliyak veta gaman kaḷa hækiya — As a result, the process of an organization working together to overcome an obstacle can lead to a new innovative process to serve the customer's need."
    ],
    [
     "කෙසේ වෙතත්, ඒවායින් ෂටලයට කිසිදු හානියක් සිදු කර ඇතැයි උපකල්පනය නොකෙරේ.",
     "kesē vetat ēvāyin ṣaṭalayaṭa kisidu hāniyak sidu kara ætæyi upakalpanaya nokerē — However, they are not thought to have caused any damage to the shuttle."
    ],
    [
     "\"සමහරු මා සමඟ එකඟ නොවෙනු ඇති, එහෙත් එය මට වැඩක් නැහැ.",
     "samaharu mā samaňga ekaňga novenu æti ehet eya maṭa væḍak næhæ — Some may not agree but I don't care."
    ],
    [
     "එහෙත්, වැඩිදුර සුදුසුකම් නොමැතිව භාවිතා කරන්නේ නම්, මෙම පදය මුලින් අදහස් කරන්නේ ජාවාහි ප්‍රධාන දූපතේ මධ්‍යම හා නැගෙනහිර ප්‍රදේශවලින් පැමිණි ආහාර සඳහා වේ.",
     "ehet væḍidura sudusukam nomætiva bhāvitā karannē nam mema padaya mulin adahas karannē jāvāhi pradhāna dūpatē madhyama hā nægenahira pradēśavalin pæmiṇi āhāra saňdahā vē — But, if used without further qualifiers, the term tends to mean the food originally from the central and eastern parts of the main island Java."
    ],
    [
     "එමෙන්ම විප්ලවයෙන් පසුව ද, වඩාත්ම අපේක්ෂාභරිත සහ සාර්ථකත්වයට කැමති පුද්ගලයන්ට සාර්ථක වීමට ඉඩ දෙමින් සියලුම පිරිමි අයදුම්කරුවන්ට රැකියා විවෘත කෙරිණි.",
     "emenma viplavayen pasuva da vaḍātma apēkṣābharita saha sārthakatvayaṭa kæmati pudgalayanṭa sārthaka vīmaṭa iḍa demin siyaluma pirimi ayadumkaruvanṭa rækiyā vivr̥ta keriṇi — Also after the Revolution occupations were open to all male applicants allowing the most ambitious and successful to succeed."
    ],
    [
     "ඇත්තෙන්ම, කලක් තිස්සේ පිලිපීන ජනයා  සූරාකෑමෙන් ජනිත වූ අධික ආදායම් ඇමෙරිකානු අධිරාජ්‍යවාදයේ මූලික ප්‍රතිලාභයන්ට ඇතුළත් වේ.",
     "ættenma kalak tissē pilipīna janayā sūrākǣmen janita vū adhika ādāyam æmerikānu adhirājyavādayē mūlika pratilābhayanṭa ætuḷat vē — Of course, the superprofits derived from the protracted exploitation of the Filipino people would constitute the basic gains of U.S. imperialism."
    ]
   ],
   "drills": [
    [
     "Say in Sinhala: \"As a result\" (opening the sentence that states a result).",
     [
      "ප්‍රතිඵලයක් ලෙස"
     ]
    ],
    [
     "Say in Sinhala: \"However\" (opening a sentence that turns against the one before).",
     [
      "කෙසේ වෙතත්"
     ]
    ],
    [
     "Say in Sinhala: \"But, yet\" (joining two clauses).",
     [
      "එහෙත්"
     ]
    ],
    [
     "Say in Sinhala: \"Likewise, also\" (adding a further point).",
     [
      "එමෙන්ම"
     ]
    ],
    [
     "Say in Sinhala: \"Indeed, of course\" (stressing a point).",
     [
      "ඇත්තෙන්ම"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Two colleagues read a report aloud",
   "lines": [
    [
     "A",
     "ප්‍රතිඵලයක් ලෙස, බාධාවක් ජයගැනීමට සංවිධානය එක්ව වැඩ කිරීමේ ක්‍රියාවලිය, පරිභෝගිකයාගේ අවශ්‍යතාව සඳහා සේවය කරන නව නවෝත්පාදන ක්‍රියාවලියක් වෙත ගමන් කළ හැකිය.",
     "pratiphalayak lesa bādhāvak jayagænīmaṭa saṁvidhānaya ekva væḍa kirīmē kriyāvaliya paribhōgikayāgē avaśyatāva saňdahā sēvaya karana nava navōtpādana kriyāvaliyak veta gaman kaḷa hækiya — As a result, the process of an organization working together to overcome an obstacle can lead to a new innovative process to serve the customer's need."
    ],
    [
     "B",
     "කෙසේ වෙතත්, ඒවායින් ෂටලයට කිසිදු හානියක් සිදු කර ඇතැයි උපකල්පනය නොකෙරේ.",
     "kesē vetat ēvāyin ṣaṭalayaṭa kisidu hāniyak sidu kara ætæyi upakalpanaya nokerē — However, they are not thought to have caused any damage to the shuttle."
    ],
    [
     "A",
     "එහෙත්, වැඩිදුර සුදුසුකම් නොමැතිව භාවිතා කරන්නේ නම්, මෙම පදය මුලින් අදහස් කරන්නේ ජාවාහි ප්‍රධාන දූපතේ මධ්‍යම හා නැගෙනහිර ප්‍රදේශවලින් පැමිණි ආහාර සඳහා වේ.",
     "ehet væḍidura sudusukam nomætiva bhāvitā karannē nam mema padaya mulin adahas karannē jāvāhi pradhāna dūpatē madhyama hā nægenahira pradēśavalin pæmiṇi āhāra saňdahā vē — But, if used without further qualifiers, the term tends to mean the food originally from the central and eastern parts of the main island Java."
    ],
    [
     "B",
     "එමෙන්ම විප්ලවයෙන් පසුව ද, වඩාත්ම අපේක්ෂාභරිත සහ සාර්ථකත්වයට කැමති පුද්ගලයන්ට සාර්ථක වීමට ඉඩ දෙමින් සියලුම පිරිමි අයදුම්කරුවන්ට රැකියා විවෘත කෙරිණි.",
     "emenma viplavayen pasuva da vaḍātma apēkṣābharita saha sārthakatvayaṭa kæmati pudgalayanṭa sārthaka vīmaṭa iḍa demin siyaluma pirimi ayadumkaruvanṭa rækiyā vivr̥ta keriṇi — Also after the Revolution occupations were open to all male applicants allowing the most ambitious and successful to succeed."
    ],
    [
     "A",
     "ඇත්තෙන්ම, කලක් තිස්සේ පිලිපීන ජනයා  සූරාකෑමෙන් ජනිත වූ අධික ආදායම් ඇමෙරිකානු අධිරාජ්‍යවාදයේ මූලික ප්‍රතිලාභයන්ට ඇතුළත් වේ.",
     "ættenma kalak tissē pilipīna janayā sūrākǣmen janita vū adhika ādāyam æmerikānu adhirājyavādayē mūlika pratilābhayanṭa ætuḷat vē — Of course, the superprofits derived from the protracted exploitation of the Filipino people would constitute the basic gains of U.S. imperialism."
    ],
    [
     "B",
     "\"සමහරු මා සමඟ එකඟ නොවෙනු ඇති, එහෙත් එය මට වැඩක් නැහැ.",
     "samaharu mā samaňga ekaňga novenu æti ehet eya maṭa væḍak næhæ — Some may not agree but I don't care."
    ]
   ],
   "qs": [
    {
     "q": "Which connector opens the first line?",
     "a": [
      "ප්‍රතිඵලයක් ලෙස",
      "as a result"
     ]
    },
    {
     "q": "Which connector opens the second line?",
     "a": [
      "කෙසේ වෙතත්",
      "however"
     ]
    },
    {
     "q": "Which connector opens the fifth line?",
     "a": [
      "ඇත්තෙන්ම",
      "indeed"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short report paragraph in Sinhala of four sentences in which each one is linked to the last by a different connector from this unit: ප්‍රතිඵලයක් ලෙස for a result, කෙසේ වෙතත් for a contrast, එමෙන්ම for an addition and ඇත්තෙන්ම for emphasis. Keep to the forms shown in the examples.",
   "sub": "A good answer puts each connector first in its own sentence, followed by a comma, in a logical order.",
   "use": [
    "ප්‍රතිඵලයක් ලෙස",
    "කෙසේ වෙතත්"
   ],
   "model": [
    "ප්‍රතිඵලයක් ලෙස, බාධාවක් ජයගැනීමට සංවිධානය එක්ව වැඩ කිරීමේ ක්‍රියාවලිය, පරිභෝගිකයාගේ අවශ්‍යතාව සඳහා සේවය කරන නව නවෝත්පාදන ක්‍රියාවලියක් වෙත ගමන් කළ හැකිය. කෙසේ වෙතත්, ඒවායින් ෂටලයට කිසිදු හානියක් සිදු කර ඇතැයි උපකල්පනය නොකෙරේ. එමෙන්ම විප්ලවයෙන් පසුව ද, වඩාත්ම අපේක්ෂාභරිත සහ සාර්ථකත්වයට කැමති පුද්ගලයන්ට සාර්ථක වීමට ඉඩ දෙමින් සියලුම පිරිමි අයදුම්කරුවන්ට රැකියා විවෘත කෙරිණි. ඇත්තෙන්ම, කලක් තිස්සේ පිලිපීන ජනයා  සූරාකෑමෙන් ජනිත වූ අධික ආදායම් ඇමෙරිකානු අධිරාජ්‍යවාදයේ මූලික ප්‍රතිලාභයන්ට ඇතුළත් වේ.",
    "The model joins four attested sentences, each opened by its own connector (as a result, however, also, indeed)."
   ]
  }
 }
]);
