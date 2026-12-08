import { advBlock } from './_adv.js';

// Luganda B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_LG_2 = advBlock('lg', 32, [
 {
  "level": "A2",
  "title": "Polite and informal requests: questions against commands",
  "goal": "Ask politely with a question such as Mbeeko kye nkubuza? and recognise blunt commands such as Mpuliriza ko!",
  "can": [
   "Say Mbeeko kye nkubuza? before asking something",
   "Ask Osobola okusirika? and Osobola okufumba?",
   "Recognise the commands Mpuliriza ko! and Genda masso"
  ],
  "words": [
   [
    "okusirika",
    "to be quiet",
    "v"
   ],
   [
    "mbeeko",
    "is there, may I",
    "phrase"
   ],
   [
    "nkubuza",
    "I ask you",
    "v"
   ],
   [
    "mpuliriza ko",
    "listen to me",
    "phrase"
   ],
   [
    "genda",
    "go",
    "v"
   ],
   [
    "masso",
    "ahead",
    "adv"
   ],
   [
    "kandabe",
    "let me see",
    "phrase"
   ],
   [
    "nzikiriza",
    "I agree",
    "v"
   ],
   [
    "buli kimu",
    "everything",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Polite questions and bare commands",
   "summary": "A request can be a question, as in Osobola okusirika? (Can you be quiet?), or a bare command, as in Mpuliriza ko! (Listen to me!).",
   "body": [
    "A request put as a question asks what the other person is able to do: **Osobola okusirika?** (Can you be quiet?) and **Osobola okufumba?** (Can you cook?) both use **Osobola** plus a verb that begins with **oku-**.",
    "A speaker can also ask permission before speaking: **Mbeeko kye nkubuza?** (Can I ask you something?) The question comes first and the real question follows, which makes the exchange gentler than an order.",
    "A bare command has no softening word: **Mpuliriza ko!** (Listen to me!) and **Genda masso.** (Go ahead!) These are short and direct, so in the course they appear between people who know each other well. Thanks are given with **Webale buli kimu.** (Thanks for everything.)",
    "Learner note: this unit describes the contrast from the course sentences only. Which form suits a stranger, an elder or a friend in everyday Luganda is awaiting native-speaker review."
   ],
   "ex": [
    [
     "Osobola okusirika?",
     "Can you be quiet?"
    ],
    [
     "Osobola okufumba?",
     "Can you cook?"
    ],
    [
     "Mbeeko kye nkubuza?",
     "Can I ask you something?"
    ],
    [
     "Mpuliriza ko!",
     "Listen to me!"
    ],
    [
     "Genda masso.",
     "Go ahead!"
    ],
    [
     "Webale buli kimu.",
     "Thanks for everything."
    ]
   ],
   "drills": [
    [
     "Say in Luganda: Can I ask you something?",
     [
      "Mbeeko kye nkubuza?"
     ]
    ],
    [
     "Say in Luganda: Can you be quiet?",
     [
      "Osobola okusirika?"
     ]
    ],
    [
     "Say in Luganda, as a blunt command: Listen to me!",
     [
      "Mpuliriza ko!"
     ]
    ],
    [
     "Say in Luganda: Go ahead!",
     [
      "Genda masso."
     ]
    ],
    [
     "Say in Luganda: Thanks for everything.",
     [
      "Webale buli kimu."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Mbeeko kye nkubuza?",
   "lines": [
    [
     "A",
     "Mbeeko kye nkubuza?",
     "Can I ask you something?"
    ],
    [
     "B",
     "Genda masso.",
     "Go ahead!"
    ],
    [
     "A",
     "Osobola okufumba?",
     "Can you cook?"
    ],
    [
     "B",
     "Kandabe.",
     "Let me see."
    ],
    [
     "A",
     "Webale buli kimu.",
     "Thanks for everything."
    ],
    [
     "B",
     "Yee, tugende!",
     "Yes, let's go!"
    ]
   ],
   "qs": [
    {
     "q": "What does A ask permission to do?",
     "a": [
      "Ask something",
      "ask B something"
     ]
    },
    {
     "q": "What does A ask B about?",
     "a": [
      "Whether B can cook",
      "cooking"
     ]
    },
    {
     "q": "How does B answer the second question?",
     "a": [
      "Let me see",
      "Kandabe"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short exchange of requests with a friend. Ask permission to ask something, say go ahead, ask whether your friend can cook, and thank your friend. Use one polite question and one bare command, and keep the sentences short. Write 6 to 8 sentences, and build your answer only from forms you have met in this unit.",
   "sub": "A good answer uses Mbeeko kye nkubuza? and Osobola ...? as polite questions, a bare command for contrast, and a closing thanks.",
   "use": [
    "mbeeko",
    "genda"
   ],
   "model": [
    "Mbeeko kye nkubuuza? Genda mu maaso. Osobola okufumba? Yee, nsobola okufumba. Osobola okufumba leero? Ka ndabe. Yee, nzikiriza. Webale buli kimu.",
    "The two friends take turns: a polite opening, one bare command (Genda mu maaso), two questions with Osobola, and thanks. The model uses the standard spellings nkubuuza, mu maaso and ka ndabe; the collected sentences in the unit write nkubuza, masso and kandabe."
   ]
  },
  "situations": [
   {
    "prompt": "You want to ask someone a question and would like to check first that it is all right, rather than just asking.",
    "criteria": [
     "Asks permission with a question first",
     "Does not use a bare command"
    ],
    "model": [
     "Mbeeko kye nkubuza?",
     "Can I ask you something?"
    ],
    "evidence": [
     "Mbeeko kye nkubuza?",
     "Can I ask you something?"
    ]
   },
   {
    "prompt": "You want to ask someone whether they are able to cook, as a gentle request rather than an order.",
    "criteria": [
     "Phrases the request as a question about ability",
     "Uses the ability word with an oku- verb"
    ],
    "model": [
     "Osobola okufumba?",
     "Can you cook?"
    ],
    "evidence": [
     "Osobola okufumba?",
     "Can you cook?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Formal advice against informal commands: oteekeddwa and bare imperatives",
  "goal": "Give formal advice with oteekeddwa and tell it from short informal commands such as Linda akatono!",
  "can": [
   "Say Mu buli mbeera yonna, oteekeddwa okubukinga … ng'okozesa essimu",
   "Say Otekedwa okulonda enyonyi … nobwegendereza",
   "Recognise the informal commands Linda akatono! and Tobeera na nsonyi!"
  ],
  "words": [
   [
    "oteekeddwa",
    "you must",
    "v"
   ],
   [
    "otekedwa",
    "you should (variant spelling)",
    "v"
   ],
   [
    "okubukinga",
    "to book",
    "v"
   ],
   [
    "essimu",
    "phone",
    "n"
   ],
   [
    "okwekkeneenya",
    "to survey, to examine",
    "v"
   ],
   [
    "ekifo",
    "place, scene",
    "n"
   ],
   [
    "okulonda",
    "to choose",
    "v"
   ],
   [
    "enyonyi",
    "airline, bird",
    "n"
   ],
   [
    "nobwegendereza",
    "carefully",
    "adv"
   ],
   [
    "linda",
    "wait",
    "v"
   ],
   [
    "akatono",
    "a little, a minute",
    "adj"
   ],
   [
    "nsonyi",
    "shyness",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal advice with oteekeddwa, informal commands without it",
   "summary": "Formal advice uses oteekeddwa, as in Mu buli mbeera yonna, oteekeddwa okubukinga … (In all cases, you must book …).",
   "body": [
    "Advice to a reader is stated with **oteekeddwa** (you must) plus an **oku-** verb: **Mu buli mbeera yonna, oteekeddwa okubukinga buteerevu n'abennyonyi ng'okozesa essimu.** (In all cases, you must book by phone directly with the airline.) Another example: **Okukebera omulwadde, oteekeddwa okwekkeneenya ekifo okusobola okukakasa nti wekumye bulungi.** (To check the victim, you must first survey the scene to ensure your safety.)",
    "A softer form of the same advice appears with **otekedwa** (you should): **Otekedwa okulonda enyonyi ekutambuza mu kibiina kyazo nobwegendereza.** (You should choose your Frequent Flyer airline in an alliance carefully.) The course texts spell the verb both **oteekeddwa** and **otekedwa**.",
    "Informal speech between people who know each other uses short commands with no helping verb: **Linda akatono!** (Wait a minute!) and, with the negative to-, **Tobeera na nsonyi!** (Don't be shy!) They state the action and nothing else.",
    "Learner note: the sentences show the contrast in tone only. Exact rules for when each form is expected, and the difference between oteekeddwa and otekedwa, are awaiting native-speaker review."
   ],
   "ex": [
    [
     "Mu buli mbeera yonna, oteekeddwa okubukinga buteerevu n'abennyonyi ng'okozesa essimu.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "Okukebera omulwadde, oteekeddwa okwekkeneenya ekifo okusobola okukakasa nti wekumye bulungi.",
     "To check the victim, you must first survey the scene to ensure your safety."
    ],
    [
     "Otekedwa okulonda enyonyi ekutambuza mu kibiina kyazo nobwegendereza.",
     "You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    [
     "Linda akatono!",
     "Wait a minute!"
    ],
    [
     "Tobeera na nsonyi!",
     "Don't be shy!"
    ]
   ],
   "drills": [
    [
     "Say in Luganda, as formal advice: In all cases, you must book by phone directly with the airline.",
     [
      "Mu buli mbeera yonna, oteekeddwa okubukinga buteerevu n'abennyonyi ng'okozesa essimu."
     ]
    ],
    [
     "Say in Luganda, as formal advice: To check the victim, you must first survey the scene to ensure your safety.",
     [
      "Okukebera omulwadde, oteekeddwa okwekkeneenya ekifo okusobola okukakasa nti wekumye bulungi."
     ]
    ],
    [
     "Say in Luganda, as formal advice: You should choose your Frequent Flyer airline in an alliance carefully.",
     [
      "Otekedwa okulonda enyonyi ekutambuza mu kibiina kyazo nobwegendereza."
     ]
    ],
    [
     "Say in Luganda, as an informal command: Wait a minute!",
     [
      "Linda akatono!"
     ]
    ],
    [
     "Say in Luganda, as an informal command: Don't be shy!",
     [
      "Tobeera na nsonyi!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Okubukinga enyonyi",
   "lines": [
    [
     "A",
     "Mu buli mbeera yonna, oteekeddwa okubukinga buteerevu n'abennyonyi ng'okozesa essimu.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "B",
     "Linda akatono!",
     "Wait a minute!"
    ],
    [
     "A",
     "Otekedwa okulonda enyonyi ekutambuza mu kibiina kyazo nobwegendereza.",
     "You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    [
     "B",
     "Kandabe.",
     "Let me see."
    ],
    [
     "A",
     "Tobeera na nsonyi!",
     "Don't be shy!"
    ],
    [
     "B",
     "Webale buli kimu.",
     "Thanks for everything."
    ]
   ],
   "qs": [
    {
     "q": "How must the booking be made?",
     "a": [
      "By phone directly with the airline",
      "by phone"
     ]
    },
    {
     "q": "What does B ask A to do?",
     "a": [
      "Wait a minute",
      "wait"
     ]
    },
    {
     "q": "Which line is an informal command?",
     "a": [
      "Linda akatono and Tobeera na nsonyi",
      "Don't be shy"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write short advice for a traveller in two registers. First give two formal pieces of advice with oteekeddwa and otekedwa, one about booking by phone and one about choosing an airline carefully. Then add one informal command to a friend, such as Linda akatono! or Tobeera na nsonyi!. Aim for about 80 to 100 words in English if you were writing it freely; here, build your answer only from forms you have met in this unit.",
   "sub": "A good answer keeps the formal advice separate from the informal command and uses oteekeddwa or otekedwa with an oku- verb.",
   "use": [
    "oteekeddwa",
    "otekedwa",
    "linda"
   ],
   "model": [
    "Ssebo oba nnyabo, bw'oba oyagala okutambula n'ennyonyi, waliwo ebintu bibiri by'olina okumanya. Ekisooka, mu buli mbeera yonna, oteekeddwa okubukinga ekifo kyo butereevu ne kkampuni y'ennyonyi ng'okozesa essimu. Mu ssimu eyo oteekeddwa okubuuza ssente mmeka, era n'okubuuza ennyonyi egenda ku ssaawa mmeka. Ekyokubiri, otekedwa okulonda kkampuni y'ennyonyi n'obwegendereza. Kkampuni ezimu zisaba ssente ntono, naye ennyonyi zaazo ziyinza okukeerewa. N'olwekyo oteekeddwa okusoma ebiwandiiko bya kkampuni eyo byonna nga tonnaba kusasula. Nkwagaliza olugendo olulungi. Mukwano gwange, linda akatono! Tosasula kati. Kuba essimu, era buuza ebibuuzo byo byonna. Tobeera na nsonyi!",
    "The model gives the formal advice first, addressed to ssebo oba nnyabo, and then short informal commands to a friend. Oteekeddwa is the standard spelling; otekedwa is the same word as one of the collected sentences writes it."
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a notice for travellers telling them that in every case they must book by phone directly with the airline.",
    "criteria": [
     "Uses the formal word for you must",
     "Follows it with an oku- verb"
    ],
    "model": [
     "Mu buli mbeera yonna, oteekeddwa okubukinga buteerevu n'abennyonyi ng'okozesa essimu.",
     "In all cases, you must book by phone directly with the airline."
    ],
    "evidence": [
     "Mu buli mbeera yonna, oteekeddwa okubukinga buteerevu n'abennyonyi ng'okozesa essimu.",
     "In all cases, you must book by phone directly with the airline."
    ]
   },
   {
    "prompt": "A close friend is hesitating to speak up. Encourage them with a short direct command.",
    "criteria": [
     "Uses a short command with no helping verb",
     "Uses the negative form to tell them not to be shy"
    ],
    "model": [
     "Tobeera na nsonyi!",
     "Don't be shy!"
    ],
    "evidence": [
     "Tobeera na nsonyi!",
     "Don't be shy!"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal register: titles and formal prose against friendly talk",
  "goal": "Recognise formal prose with titles such as omusawo, Mukyala and Sir, and tell it from friendly wishes.",
  "can": [
   "Say Mukyala wa Kirchner yalangilira … in formal prose",
   "Say omusawo Moll bwalowooza to attribute a view to a named doctor",
   "Recognise the friendly Gwe asinga and Nkwagaliza ekisinga"
  ],
  "words": [
   [
    "mukyala",
    "Mrs, lady",
    "n"
   ],
   [
    "ebitiibwa",
    "titles, honours",
    "n"
   ],
   [
    "mu butongole",
    "formally",
    "phrase"
   ],
   [
    "ekiwuka",
    "bug, germ",
    "n"
   ],
   [
    "ddwaliro",
    "hospital",
    "n"
   ],
   [
    "bbanka",
    "bank",
    "n"
   ],
   [
    "yalangilira",
    "announced",
    "v"
   ],
   [
    "pulezidenti",
    "president",
    "n"
   ],
   [
    "gwe",
    "you",
    "pron"
   ],
   [
    "asinga",
    "is the best",
    "v"
   ],
   [
    "nkwagaliza",
    "I wish you",
    "v"
   ]
  ],
  "grammar": {
   "title": "Titles and formal prose",
   "summary": "Formal prose names a person with a title, as in omusawo Moll bwalowooza (Dr. Moll thinks).",
   "body": [
    "In the course sentences a named expert or officer carries a title before the name. A doctor is **omusawo**: **Abalwadde abamu balabika bafunye ekiwuka mu ddwaliro, omusawo Moll bwalowooza, ate nga ekitono babiri baali bakola mu ddwaliro.** (Some patients might have contracted the bug in the hospital, Dr. Moll thinks, and at least two were hospital health workers.)",
    "A woman is named with **Mukyala** (Mrs): **Mukyala wa Kirchner yalangilira ebigendelerwa bye eby'okwesimbawo Ku bwa pulezidenti Ku swiyeeta ya Argentine, ekifo kyekimu kyeyakozesa okutandika kampeyini ze eza seneti nga memba w'abakungu b'esazza lya Buenos Aires.** (Mrs. Kirchner announced her intention to run for president at the Argentine Theatre, the same location she used to start her 2005 campaign for the Senate as member of the Buenos Aires province delegation.) An English title also appears: **Ekibinja kya Virgin ekya Sir Richard Branson kyatekayo okusaba kwa kyo eri bbanka nebakugaana oluvannyuma olwa bbanka okufuulibwa ey’ensi.** (Sir Richard Branson's Virgin Group had a bid for the bank rejected prior to the bank's nationalisation.)",
    "The course also describes the working style of Japan as formal: **Enkola y'emirimu y'Abajapaani ey'obuwangwa egoberera ebitiibwa n'ebikolwa mu butongole okusinga abava Ebugwanjuba gye bamanyidde.** (Japanese work culture is more hierarchical and formal that what Westerners may be used to.) The words **ebitiibwa** (titles) and **mu butongole** (formally) carry the idea.",
    "Friendly talk is short and addresses the listener as **gwe** (you): **Gwe asinga.** (You are the best.) and **Nkwagaliza ekisinga.** (I wish you the best!) Learner note: the register labels describe the course sentences and are awaiting native-speaker review."
   ],
   "ex": [
    [
     "Abalwadde abamu balabika bafunye ekiwuka mu ddwaliro, omusawo Moll bwalowooza, ate nga ekitono babiri baali bakola mu ddwaliro.",
     "Some patients might have contracted the bug in the hospital, Dr. Moll thinks, and at least two were hospital health workers."
    ],
    [
     "Ekibinja kya Virgin ekya Sir Richard Branson kyatekayo okusaba kwa kyo eri bbanka nebakugaana oluvannyuma olwa bbanka okufuulibwa ey’ensi.",
     "Sir Richard Branson's Virgin Group had a bid for the bank rejected prior to the bank's nationalisation."
    ],
    [
     "Enkola y'emirimu y'Abajapaani ey'obuwangwa egoberera ebitiibwa n'ebikolwa mu butongole okusinga abava Ebugwanjuba gye bamanyidde.",
     "Japanese work culture is more hierarchical and formal that what Westerners may be used to."
    ],
    [
     "Gwe asinga.",
     "You are the best."
    ],
    [
     "Nkwagaliza ekisinga.",
     "I wish you the best!"
    ]
   ],
   "drills": [
    [
     "Say in Luganda: Some patients might have contracted the bug in the hospital, Dr. Moll thinks, and at least two were hospital health workers.",
     [
      "Abalwadde abamu balabika bafunye ekiwuka mu ddwaliro, omusawo Moll bwalowooza, ate nga ekitono babiri baali bakola mu ddwaliro."
     ]
    ],
    [
     "Say in Luganda: Sir Richard Branson's Virgin Group had a bid for the bank rejected prior to the bank's nationalisation.",
     [
      "Ekibinja kya Virgin ekya Sir Richard Branson kyatekayo okusaba kwa kyo eri bbanka nebakugaana oluvannyuma olwa bbanka okufuulibwa ey’ensi."
     ]
    ],
    [
     "Say in Luganda: Japanese work culture is more hierarchical and formal that what Westerners may be used to.",
     [
      "Enkola y'emirimu y'Abajapaani ey'obuwangwa egoberera ebitiibwa n'ebikolwa mu butongole okusinga abava Ebugwanjuba gye bamanyidde."
     ]
    ],
    [
     "Say in Luganda, as friendly talk: You are the best.",
     [
      "Gwe asinga."
     ]
    ],
    [
     "Say in Luganda, as friendly talk: I wish you the best!",
     [
      "Nkwagaliza ekisinga."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ebitiibwa n'emboozi",
   "lines": [
    [
     "A",
     "Abalwadde abamu balabika bafunye ekiwuka mu ddwaliro, omusawo Moll bwalowooza, ate nga ekitono babiri baali bakola mu ddwaliro.",
     "Some patients might have contracted the bug in the hospital, Dr. Moll thinks, and at least two were hospital health workers."
    ],
    [
     "B",
     "Webale buli kimu.",
     "Thanks for everything."
    ],
    [
     "A",
     "Enkola y'emirimu y'Abajapaani ey'obuwangwa egoberera ebitiibwa n'ebikolwa mu butongole okusinga abava Ebugwanjuba gye bamanyidde.",
     "Japanese work culture is more hierarchical and formal that what Westerners may be used to."
    ],
    [
     "B",
     "Kandabe.",
     "Let me see."
    ],
    [
     "A",
     "Gwe asinga.",
     "You are the best."
    ],
    [
     "B",
     "Nkwagaliza ekisinga.",
     "I wish you the best!"
    ]
   ],
   "qs": [
    {
     "q": "Who thinks the patients may have caught the bug in the hospital?",
     "a": [
      "Dr. Moll",
      "the doctor"
     ]
    },
    {
     "q": "How is Japanese work culture described?",
     "a": [
      "More hierarchical and formal",
      "hierarchical and formal"
     ]
    },
    {
     "q": "Which lines are friendly and informal?",
     "a": [
      "You are the best and I wish you the best",
      "the last two lines"
     ]
    }
   ]
  },
  "text": {
   "title": "Ebitiibwa mu mulimu",
   "kind": "Article",
   "paras": [
    [
     "Enkola y'emirimu y'Abajapaani ey'obuwangwa egoberera ebitiibwa n'ebikolwa mu butongole okusinga abava Ebugwanjuba gye bamanyidde. Abalwadde abamu balabika bafunye ekiwuka mu ddwaliro, omusawo Moll bwalowooza, ate nga ekitono babiri baali bakola mu ddwaliro.",
     "Japanese work culture is more hierarchical and formal that what Westerners may be used to. Some patients might have contracted the bug in the hospital, Dr. Moll thinks, and at least two were hospital health workers."
    ],
    [
     "Ekibinja kya Virgin ekya Sir Richard Branson kyatekayo okusaba kwa kyo eri bbanka nebakugaana oluvannyuma olwa bbanka okufuulibwa ey’ensi.",
     "Sir Richard Branson's Virgin Group had a bid for the bank rejected prior to the bank's nationalisation."
    ],
    [
     "Gwe asinga. Nkwagaliza ekisinga.",
     "You are the best. I wish you the best!"
    ]
   ],
   "qs": [
    {
     "q": "What was rejected by the bank?",
     "a": [
      "Sir Richard Branson's Virgin Group's bid",
      "a bid by Virgin Group"
     ]
    },
    {
     "q": "Which paragraph uses friendly language?",
     "a": [
      "The last paragraph",
      "the third"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short text in two registers. In the formal part, name a doctor with omusawo and report what he or she thinks, and add one sentence about a work culture using mu butongole. Then add one friendly line to a colleague using gwe. Aim for about 100 to 120 words in English if you were writing it freely; here, build your answer only from forms you have met in this unit.",
   "sub": "A good answer names the doctor with a title, keeps the formal sentences impersonal, and puts the friendly line apart at the end.",
   "use": [
    "mu butongole",
    "gwe"
   ],
   "model": [
    "Omusawo Moll alowooza nti abalwadde abamu bayinza okuba nga baafuna obulwadde mu ddwaliro. Waakiri babiri ku bo baali bakola mu ddwaliro. Kikulu nnyo abasawo okwegendereza. Enkola y'emirimu y'Abajapaani egoberera ebitiibwa, era ya mu butongole okusinga abava Ebugwanjuba gye bamanyidde. Abakozi batera okwambala essuuti, era bayitagana amannya gaabwe ag'ekika oba ag'emirimu gyabwe. Batera okusaba olukusa okuva ku bakulu baabwe nga tebannaba kusalawo. Okukolera awamu kukulu okusinga okutendereza omuntu omu. Abakozi basuubirwa okugoberera ebiragiro bya bakulu baabwe awatali kubuuza. Mukwano gwange, ggwe asinga! Nsiimye nnyo obuyambi bwo ku mulimu. Leero emirimu gibadde mingi, naye kati buli kimu kiri bulungi. Enkya tujja kunywa caayi, era tujja kwogera ku bintu ebirala. Funa akawungeezi akalungi. Nkwagaliza ekisinga.",
    "The model keeps the formal, impersonal sentences first, with a titled speaker, and ends with friendly lines to a colleague. Ggwe is the standard spelling of gwe (you)."
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a report quoting a doctor named Moll about patients who may have caught a bug in the hospital.",
    "criteria": [
     "Puts the title for doctor before the name",
     "Reports what the doctor thinks"
    ],
    "model": [
     "Abalwadde abamu balabika bafunye ekiwuka mu ddwaliro, omusawo Moll bwalowooza, ate nga ekitono babiri baali bakola mu ddwaliro.",
     "Some patients might have contracted the bug in the hospital, Dr. Moll thinks, and at least two were hospital health workers."
    ],
    "evidence": [
     "Abalwadde abamu balabika bafunye ekiwuka mu ddwaliro, omusawo Moll bwalowooza, ate nga ekitono babiri baali bakola mu ddwaliro.",
     "Some patients might have contracted the bug in the hospital, Dr. Moll thinks, and at least two were hospital health workers."
    ]
   },
   {
    "prompt": "You are saying warmly to a friend that you wish them the best, in short friendly talk.",
    "criteria": [
     "Keeps the sentence short",
     "Wishes them the best"
    ],
    "model": [
     "Nkwagaliza ekisinga.",
     "I wish you the best!"
    ],
    "evidence": [
     "Nkwagaliza ekisinga.",
     "I wish you the best!"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Warnings and advice in prose: kebera, weegendereze and mubiwe akabanga",
  "goal": "Give a warning or piece of advice with an imperative such as kebera or weegendereze, and a plural imperative such as mubiwe.",
  "can": [
   "Say Kebera nti baasi gy'olowoozako … egenda mu Hebron",
   "Say weegendereze mu bisirikko",
   "Say mubiwe akabanga to a group"
  ],
  "words": [
   [
    "kebera",
    "check",
    "v"
   ],
   [
    "weegendereze",
    "take care",
    "v"
   ],
   [
    "suubira",
    "expect",
    "v"
   ],
   [
    "tolina",
    "you should not",
    "v"
   ],
   [
    "mubiwe",
    "give them (to several people)",
    "v"
   ],
   [
    "akabanga",
    "distance",
    "n"
   ],
   [
    "ebisago",
    "injuries",
    "n"
   ],
   [
    "abagenyi",
    "visitors",
    "n"
   ],
   [
    "ebisolo",
    "animals",
    "n"
   ],
   [
    "mutawaana",
    "trouble",
    "n"
   ],
   [
    "wetaaga",
    "you need",
    "v"
   ],
   [
    "engato",
    "footwear, shoes",
    "n"
   ],
   [
    "soole",
    "sole",
    "n"
   ]
  ],
  "grammar": {
   "title": "Imperatives in warnings and advice",
   "summary": "A warning can open with an imperative, as in Kebera nti baasi gy'olowoozako okukwaata egenda mu Hebron (Check that the bus you are thinking of taking goes into Hebron).",
   "body": [
    "An imperative gives direct advice to one reader. **Kebera nti** (check that) opens a checking instruction: **Kebera nti baasi gy'olowoozako okukwaata egenda mu Hebron si mu bifo bya Bayudaya ebiri okumpi ne Kiryat Arba.** (Check that the bus you are thinking of taking goes into Hebron and not just to the nearby Jewish settlement of Kiryat Arba.)",
    "A caution uses **weegendereze** (take care) and **suubira** (expect): **Ebyo nga by'ogeddwa, suubira okugweebwaako omukka, era weegendereze mu bisirikko, naddala ewabisi, kubanga wayinza okuba awoobulabe mu bwangu** (That said, expect to be out of breath, and take care in the steeper portions, especially when wet, as it can become dangerous quickly). A prohibition uses **tolina**: **Yadde nga ensolo nyingi zamanyiilwa okulaba abantu mukuumiro lino, ebyomunsiko bisigala byamunsiiko era tolina biriisa oba okubisumbuwa.** (Though many of the animals in the park are used to seeing humans, the wildlife is nonetheless wild and should not be fed or disturbed.)",
    "A warning to several readers uses the plural imperative **mubiwe**: **Buli mwaka, ebikumi n'ebikumi by'abagenyi bifuna ebisago kubanga tebamanyi kwesuula akabanga. Ebisolo bino binene ate bya munsiko, ate bya mutawaana, kati mubiwe akabanga.** (Each year, dozens of visitors are injured because they didn't keep a proper distance. These animals are large, wild, and potentially dangerous, so give them their space.) A need is stated with **wetaaga**: **Ekisookerwaako wetaaga engato elina soole egwaanidde.** (At a minimum, you need footwear with suitable soles.)",
    "Learner note: these forms are described from travel-advice sentences in the course and are awaiting native-speaker review."
   ],
   "ex": [
    [
     "Kebera nti baasi gy'olowoozako okukwaata egenda mu Hebron si mu bifo bya Bayudaya ebiri okumpi ne Kiryat Arba.",
     "Check that the bus you are thinking of taking goes into Hebron and not just to the nearby Jewish settlement of Kiryat Arba."
    ],
    [
     "Ebyo nga by'ogeddwa, suubira okugweebwaako omukka, era weegendereze mu bisirikko, naddala ewabisi, kubanga wayinza okuba awoobulabe mu bwangu",
     "That said, expect to be out of breath, and take care in the steeper portions, especially when wet, as it can become dangerous quickly."
    ],
    [
     "Yadde nga ensolo nyingi zamanyiilwa okulaba abantu mukuumiro lino, ebyomunsiko bisigala byamunsiiko era tolina biriisa oba okubisumbuwa.",
     "Though many of the animals in the park are used to seeing humans, the wildlife is nonetheless wild and should not be fed or disturbed."
    ],
    [
     "Buli mwaka, ebikumi n'ebikumi by'abagenyi bifuna ebisago kubanga tebamanyi kwesuula akabanga. Ebisolo bino binene ate bya munsiko, ate bya mutawaana, kati mubiwe akabanga.",
     "Each year, dozens of visitors are injured because they didn't keep a proper distance. These animals are large, wild, and potentially dangerous, so give them their space."
    ],
    [
     "Ekisookerwaako wetaaga engato elina soole egwaanidde.",
     "At a minimum, you need footwear with suitable soles."
    ]
   ],
   "drills": [
    [
     "Say in Luganda: Check that the bus you are thinking of taking goes into Hebron and not just to the nearby Jewish settlement of Kiryat Arba.",
     [
      "Kebera nti baasi gy'olowoozako okukwaata egenda mu Hebron si mu bifo bya Bayudaya ebiri okumpi ne Kiryat Arba."
     ]
    ],
    [
     "Say in Luganda: That said, expect to be out of breath, and take care in the steeper portions, especially when wet, as it can become dangerous quickly.",
     [
      "Ebyo nga by'ogeddwa, suubira okugweebwaako omukka, era weegendereze mu bisirikko, naddala ewabisi, kubanga wayinza okuba awoobulabe mu bwangu"
     ]
    ],
    [
     "Say in Luganda: Though many of the animals in the park are used to seeing humans, the wildlife is nonetheless wild and should not be fed or disturbed.",
     [
      "Yadde nga ensolo nyingi zamanyiilwa okulaba abantu mukuumiro lino, ebyomunsiko bisigala byamunsiiko era tolina biriisa oba okubisumbuwa."
     ]
    ],
    [
     "Say in Luganda: At a minimum, you need footwear with suitable soles.",
     [
      "Ekisookerwaako wetaaga engato elina soole egwaanidde."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Okulabula abagenyi",
   "lines": [
    [
     "A",
     "Kebera nti baasi gy'olowoozako okukwaata egenda mu Hebron si mu bifo bya Bayudaya ebiri okumpi ne Kiryat Arba.",
     "Check that the bus you are thinking of taking goes into Hebron and not just to the nearby Jewish settlement of Kiryat Arba."
    ],
    [
     "B",
     "Webale buli kimu.",
     "Thanks for everything."
    ],
    [
     "A",
     "Ekisookerwaako wetaaga engato elina soole egwaanidde.",
     "At a minimum, you need footwear with suitable soles."
    ],
    [
     "B",
     "Kandabe.",
     "Let me see."
    ],
    [
     "A",
     "Yadde nga ensolo nyingi zamanyiilwa okulaba abantu mukuumiro lino, ebyomunsiko bisigala byamunsiiko era tolina biriisa oba okubisumbuwa.",
     "Though many of the animals in the park are used to seeing humans, the wildlife is nonetheless wild and should not be fed or disturbed."
    ],
    [
     "B",
     "Nzikiriza.",
     "I agree."
    ]
   ],
   "qs": [
    {
     "q": "What must the traveller check about the bus?",
     "a": [
      "That it goes into Hebron",
      "that it goes to Hebron"
     ]
    },
    {
     "q": "What does A say you need at a minimum?",
     "a": [
      "Footwear with suitable soles",
      "good shoes"
     ]
    },
    {
     "q": "What should visitors not do to the animals?",
     "a": [
      "Feed or disturb them",
      "feed them"
     ]
    }
   ]
  },
  "text": {
   "title": "Okukuuma abagenyi",
   "kind": "Article",
   "paras": [
    [
     "Ekisookerwaako wetaaga engato elina soole egwaanidde. Ebyo nga by'ogeddwa, suubira okugweebwaako omukka, era weegendereze mu bisirikko, naddala ewabisi, kubanga wayinza okuba awoobulabe mu bwangu",
     "At a minimum, you need footwear with suitable soles. That said, expect to be out of breath, and take care in the steeper portions, especially when wet, as it can become dangerous quickly."
    ],
    [
     "Buli mwaka, ebikumi n'ebikumi by'abagenyi bifuna ebisago kubanga tebamanyi kwesuula akabanga. Ebisolo bino binene ate bya munsiko, ate bya mutawaana, kati mubiwe akabanga.",
     "Each year, dozens of visitors are injured because they didn't keep a proper distance. These animals are large, wild, and potentially dangerous, so give them their space."
    ],
    [
     "Yadde nga ensolo nyingi zamanyiilwa okulaba abantu mukuumiro lino, ebyomunsiko bisigala byamunsiiko era tolina biriisa oba okubisumbuwa. Kebera nti baasi gy'olowoozako okukwaata egenda mu Hebron si mu bifo bya Bayudaya ebiri okumpi ne Kiryat Arba.",
     "Though many of the animals in the park are used to seeing humans, the wildlife is nonetheless wild and should not be fed or disturbed. Check that the bus you are thinking of taking goes into Hebron and not just to the nearby Jewish settlement of Kiryat Arba."
    ]
   ],
   "qs": [
    {
     "q": "Why are visitors injured each year?",
     "a": [
      "Because they do not keep a proper distance",
      "they did not keep their distance"
     ]
    },
    {
     "q": "What does the text tell you to give the animals?",
     "a": [
      "Their space",
      "distance"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short formal warning for visitors to a wildlife park or a mountain path, in four or five sentences. Use at least one imperative to one reader (kebera or weegendereze), one prohibition with tolina, and one plural imperative with mubiwe. Mention what the reader needs with wetaaga. Aim for about 120 to 150 words in English if you were writing it freely; here, build your answer only from forms you have met in this unit.",
   "sub": "A good answer gives the need first, then the imperatives and the prohibition, and ends with the plural instruction to a group.",
   "use": [
    "wetaaga",
    "weegendereze",
    "mubiwe"
   ],
   "model": [
    "Omugenyi omwagalwa, okusooka wetaaga engatto ennungi ezirina soole engumu, amazzi agamala, emmere, ne ssimu okuyita obuyambi singa wabaawo obuzibu. Nga tonnaba kugenda, kebera embeera y'obudde n'ekkubo, kubanga mu budde bw'enkuba amayinja gayinza okuseerera, era omuntu ayinza okugwa n'afuna ebisago eby'amaanyi. Bw'oba otambula mu nsiko, weegendereze nnyo, naddala awali omuddo omungi, kubanga emisota giyinza okuba okumpi ennyo naawe nga tosobola kugiraba. Ensolo nnyingi mu kkuumiro lino zimanyidde okulaba abantu, naye zisigala nsolo za mu nsiko, era tolina kuziwa mmere, kuzikwatako wadde okuzisumbuwa, ne bwe ziba okumpi n'ekkubo. Buli mwaka abagenyi bangi bafuna obuzibu kubanga baagala okusemberera ennyo ebisolo, n'olwekyo mmwe abatambulira mu kibinja, mubeere wamu, mutambule mpola mu kkubo lyokka, era ebisolo mubiwe akabanga akamala, kubanga binene, bya mu nsiko era bya bulabe.",
    "The model opens with a need, adds two cautions with their reasons and a prohibition, and ends with a plural instruction to a group. Wetaaga is spelt as in the unit; the standard spelling is weetaaga."
   ]
  }
 }
]);
