import { advBlock } from './_adv.js';

// Xhosa B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_XH_2 = advBlock('xh', 32, [
 {
  "level": "A1",
  "title": "Ndifuna and andifuni: saying what you want and do not want",
  "goal": "Say what you want and what you do not want, and answer a question with Hayi, andifuni.",
  "can": [
   "Say Ndifuna ukuhamba (I want to go) and Ndifuna imali (I want money)",
   "Say Andifuni ukuhamba (I don't want to go) and refuse with Hayi, andifuni",
   "Add a reason with Kodwa andifuni (But I don't want to)"
  ],
  "words": [
   [
    "ndifuna",
    "I want",
    "v"
   ],
   [
    "andifuni",
    "I don't want",
    "v"
   ],
   [
    "ukulela",
    "to sleep",
    "v"
   ],
   [
    "ukulila",
    "to cry",
    "v"
   ],
   [
    "ukuxoka",
    "to lie",
    "v"
   ],
   [
    "ikeyiki",
    "cake",
    "n"
   ],
   [
    "eluhlaza",
    "blue",
    "adj"
   ],
   [
    "ndiyaqonda",
    "I understand",
    "v"
   ],
   [
    "ndiyakuthanda",
    "I love you",
    "phrase"
   ],
   [
    "ndisakuthanda",
    "I still love you",
    "phrase"
   ],
   [
    "ukukhangela",
    "to look for",
    "v"
   ]
  ],
  "grammar": {
   "title": "Wanting and not wanting",
   "summary": "Ndifuna ukuhamba means I want to go; Andifuni ukuhamba means I don't want to go.",
   "body": [
    "**Ndifuna** means 'I want'. After it you can put a thing, as in **Ndifuna imali** (I want money), or an uku- verb, as in **Ndifuna ukuhamba** (I want to go).",
    "To say 'I don't want', the verb changes shape: **ndifuna** becomes **andifuni**. Compare **Ndifuna ukuhamba** with **Andifuni ukuhamba** (I don't want to go): the same verb-noun follows in both.",
    "The same frame works with many uku- verbs: **Andifuni ukuxoka** (I don't want to lie), **Andifuni ukulela** (I don't want to sleep), **Andifuni ukulila** (I don't want to cry).",
    "To refuse, answer **Hayi, andifuni.** (No, I don't want to). To push back, begin with **Kodwa andifuni.** (But I don't want to)."
   ],
   "ex": [
    [
     "Ndifuna ukuhamba.",
     "I want to go."
    ],
    [
     "Ndifuna imali",
     "I want money."
    ],
    [
     "Andifuni ukuhamba.",
     "I don't want to go."
    ],
    [
     "Andifuni ukuxoka.",
     "I don't want to lie."
    ],
    [
     "Ndifuna ikeyiki eluhlaza.",
     "I want a blue cake."
    ],
    [
     "Hayi, andifuni.",
     "No, I don't want to."
    ]
   ],
   "drills": [
    [
     "Say in Xhosa: I want to go.",
     [
      "Ndifuna ukuhamba."
     ]
    ],
    [
     "Say in Xhosa: I don't want to lie.",
     [
      "Andifuni ukuxoka."
     ]
    ],
    [
     "Say in Xhosa: I don't want to sleep.",
     [
      "Andifuni ukulela."
     ]
    ],
    [
     "Say in Xhosa: I want money.",
     [
      "Ndifuna imali"
     ]
    ],
    [
     "Say in Xhosa: I don't want to cry.",
     [
      "Andifuni ukulila."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Hayi, andifuni",
   "lines": [
    [
     "A",
     "Ufuna ilifti?",
     "Do you want a lift?"
    ],
    [
     "B",
     "Hayi, andifuni.",
     "No, I don't want to."
    ],
    [
     "A",
     "Kufuneka uhambe.",
     "You must leave."
    ],
    [
     "B",
     "Andifuni ukuhamba.",
     "I don't want to go."
    ],
    [
     "A",
     "Ndingakunceda?",
     "Can I help you?"
    ],
    [
     "B",
     "Ndifuna imali",
     "I want money."
    ],
    [
     "A",
     "Ndiyaqonda ngoku.",
     "I understand now."
    ]
   ],
   "qs": [
    {
     "q": "Does B want a lift?",
     "a": [
      "No"
     ]
    },
    {
     "q": "What does B want in the end?",
     "a": [
      "money"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in Xhosa about what you want and what you do not want. Say at least one thing you want and two things you do not want to do. Use only the patterns from this unit.",
   "sub": "At least one sentence with ndifuna and two with andifuni, each followed by a thing or an uku- verb.",
   "use": [
    "ukulela",
    "ukuxoka",
    "ukulila"
   ],
   "model": [
    "Ndifuna imali. Andifuni ukuhamba. Andifuni ukuhlala. Andifuni ukuxoka. Andifuni ukulela. Andifuni ukulila. Hayi, andifuni.",
    "The model uses ndifuna once and andifuni with three different uku- verbs, then closes with a short refusal."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Formal and informal address: Uxolo, nceda and Mnumzana",
  "goal": "Choose between a direct, informal request and a polite, formal one when asking for something or someone.",
  "can": [
   "Ask informally with Ndingathetha nawe? and state a want directly with Ndifuna imali",
   "Ask formally with Uxolo, Ndicela and nceda, and use a title as in Molo. Ndingathetha noMnumzana Johnson, nceda?",
   "Make a request with Nceda uvale ifestile or Khawuvale ifestile"
  ],
  "words": [
   [
    "uxolo",
    "excuse me; pardon",
    "n"
   ],
   [
    "nceda",
    "please",
    "particle"
   ],
   [
    "ndicela",
    "I ask for; may I have",
    "v"
   ],
   [
    "ndingakunceda",
    "can I help you",
    "v"
   ],
   [
    "enkosi kakhulu",
    "thank you very much",
    "phrase"
   ],
   [
    "kulungile",
    "it is fine; all right",
    "adj"
   ],
   [
    "ilifti",
    "lift",
    "n"
   ],
   [
    "uvale",
    "close",
    "v"
   ],
   [
    "ileta",
    "letter",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal and informal requests",
   "summary": "With a friend you can say Ndingathetha nawe? (May I speak with you?); on the phone to someone you address by title you say Ndingathetha noMnumzana Johnson, nceda? (May I speak to Mr Johnson, please?).",
   "body": [
    "Among friends and in short, direct statements the corpus uses plain forms: **Ndifuna imali** (I want money) and **Ndingathetha nawe?** (May I speak with you?). Here **nawe** means 'with you'.",
    "A more formal request adds frames around the verb. The sentence **Molo. Ndingathetha noMnumzana Johnson, nceda?** (Hello. May I speak to Mr Johnson, please?) names the person with a title, **Mnumzana**, and ends with **nceda** (please).",
    "The same politeness appears in **Ndicela enye ikofu.** (More coffee, please), where **ndicela** introduces the request, and in two ways to say 'please close the window': **Nceda uvale ifestile.** and **Khawuvale ifestile.** Both are polite requests in the corpus.",
    "Openers and thanks also set the tone: **Uxolo, ngubani ixesha?** (Excuse me, what time is it?) begins with **uxolo**, and **Enkosi kakhulu ngeleta yakho.** (Thank you very much for your letter) thanks warmly. These sentences are awaiting native-speaker review for how strongly formal each one is."
   ],
   "ex": [
    [
     "Ndingathetha nawe?",
     "May I speak with you?"
    ],
    [
     "Molo. Ndingathetha noMnumzana Johnson, nceda?",
     "Hello. May I speak to Mr Johnson, please?"
    ],
    [
     "Ndicela enye ikofu.",
     "More coffee, please."
    ],
    [
     "Nceda uvale ifestile.",
     "Please close the window."
    ],
    [
     "Khawuvale ifestile.",
     "Please close the window."
    ],
    [
     "Uxolo, ngubani ixesha?",
     "Excuse me, what time is it?"
    ]
   ],
   "drills": [
    [
     "Say in Xhosa, informally: May I speak with you?",
     [
      "Ndingathetha nawe?"
     ]
    ],
    [
     "Say in Xhosa, politely: More coffee, please.",
     [
      "Ndicela enye ikofu."
     ]
    ],
    [
     "Say in Xhosa, using nceda: Please close the window.",
     [
      "Nceda uvale ifestile."
     ]
    ],
    [
     "Say in Xhosa, using khawu-: Please close the window.",
     [
      "Khawuvale ifestile."
     ]
    ],
    [
     "Say in Xhosa: Excuse me, what time is it?",
     [
      "Uxolo, ngubani ixesha?"
     ]
    ],
    [
     "Say in Xhosa: Thank you very much for your letter.",
     [
      "Enkosi kakhulu ngeleta yakho."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "On the phone",
   "lines": [
    [
     "A",
     "Molo. Ndingathetha noMnumzana Johnson, nceda?",
     "Hello. May I speak to Mr Johnson, please?"
    ],
    [
     "B",
     "Nceda unditsalele ngelinye ixesha.",
     "Please phone later."
    ],
    [
     "A",
     "Kulungile. Enkosi kakhulu.",
     "All right. Thank you very much."
    ],
    [
     "B",
     "Molo. Ndingathetha nawe?",
     "Hello. May I speak with you?"
    ],
    [
     "A",
     "Ndingakunceda?",
     "Can I help you?"
    ],
    [
     "B",
     "Ndifuna imali",
     "I want money."
    ]
   ],
   "qs": [
    {
     "q": "Who does A first ask to speak to?",
     "a": [
      "Mr Johnson",
      "Mnumzana Johnson"
     ]
    },
    {
     "q": "Which of the two requests is the more direct one?",
     "a": [
      "Ndifuna imali",
      "I want money"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You call a company and want to reach a senior man whom you address by his title, Mr Johnson.",
    "criteria": [
     "Names the person with the title Mnumzana",
     "Ends with nceda (please)"
    ],
    "model": [
     "Molo. Ndingathetha noMnumzana Johnson, nceda?",
     "Hello. May I speak to Mr Johnson, please?"
    ],
    "evidence": [
     "Molo. Ndingathetha noMnumzana Johnson, nceda?",
     "Hello. May I speak to Mr Johnson, please?"
    ]
   },
   {
    "prompt": "You want a quick word with a close friend who has just walked into the room.",
    "criteria": [
     "Uses the short plain form with nawe",
     "Does not add a title or nceda"
    ],
    "model": [
     "Ndingathetha nawe?",
     "May I speak with you?"
    ],
    "evidence": [
     "Ndingathetha nawe?",
     "May I speak with you?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Describing data and trends: lihlile, lukhule, linyuke",
  "goal": "Describe change in a number, a size or a price with the right verb and agreement, and give the figure.",
  "can": [
   "Say a number has fallen with Inani ... lihlile and an economy has grown with ... lukhule ngokuphindwe ka-90",
   "Say a figure is expected to rise with kulindeleke ukuba linyuke",
   "Give precise figures with ubuncinci, ixabiso and percentages"
  ],
  "words": [
   [
    "inani",
    "number; amount",
    "n"
   ],
   [
    "ubungakanani",
    "size; scale",
    "n"
   ],
   [
    "ubuncinci",
    "minimum; at least",
    "n"
   ],
   [
    "ixabiso",
    "price",
    "n"
   ],
   [
    "uqoqosho",
    "economy",
    "n"
   ],
   [
    "linyuke",
    "may rise; goes up",
    "v"
   ],
   [
    "lehla",
    "declined",
    "v"
   ],
   [
    "ngokuphindwe",
    "by a factor of; times",
    "adv"
   ],
   [
    "kulindeleke",
    "it is expected",
    "v"
   ],
   [
    "izinga",
    "level; status",
    "n"
   ]
  ],
  "grammar": {
   "title": "Describing data and trends",
   "summary": "Inani labantu abatsha abafunda izibalo lihlile means The number of young people studying maths has decreased.",
   "body": [
    "Change verbs agree with the thing that changes. In **Inani labantu abatsha abafunda izibalo lihlile.** (The number of young people studying maths has decreased) the verb **lihlile** carries li-, agreeing with **inani** (number). In **...uqoqosho lwase China lukhule ngokuphindwe ka-90** the verb **lukhule** carries lu-, agreeing with **uqoqosho**.",
    "To say how much, use **ngokuphindwe ka-** plus the figure: **Ukusukela ngoko, ubungakanani boqoqosho lwase China lukhule ngokuphindwe ka-90.** (Since then, China's economic size has grown by 90 times).",
    "To give a minimum use **ubuncinci** after the figure and mark an expected change with **kulindeleke ukuba**: **Inani lokufa liyi-15 ubuncinci, nani elo kulindeleke ukuba linyuke.** (The death toll is at least 15, a figure which is expected to rise).",
    "Prices and sizes use the same noun plus figure frame: **Ixabiso eliqhelekileyo ... liyi-500 Congolese Francs** and **Ummandla waseTurkey ungaphezu kweekhilomitha eziyi-1600 ... ubude**. Note that **lehla** (declined) is used for a status falling in **Izinga layo lehla...**"
   ],
   "ex": [
    [
     "Inani labantu abatsha abafunda izibalo lihlile.",
     "The number of young people studying maths has decreased."
    ],
    [
     "Ukusukela ngoko, ubungakanani boqoqosho lwase China lukhule ngokuphindwe ka-90.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "Inani lokufa liyi-15 ubuncinci, nani elo kulindeleke ukuba linyuke.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "Ungasebenzisa iboda-boda (iteksi esisisithuthuthu) ukuze uye kwiindawo eziseGoma. Ixabiso eliqhelekileyo (lasekuhlaleni) liyi-500 Congolese Francs xa uhambo lulufutshane.",
     "You can use boda-boda (motorcycle taxi) to get around Goma. The normal (local) price is ~500 Congolese Francs for the short ride."
    ],
    [
     "Ummandla waseTurkey ungaphezu kweekhilomitha eziyi-1600 (1,000 mi) ubude kunye neekhilomitha eziyi-800 (500 mi) ububanzi, kwaye ibonakala ngathi lixande ngokobume bawo.",
     "The territory of Turkey is more than 1,600 kilometres (1,000 mi) long and 800 km (500 mi) wide, with a roughly rectangular shape."
    ]
   ],
   "drills": [
    [
     "Say in Xhosa: The number of young people studying maths has decreased.",
     [
      "Inani labantu abatsha abafunda izibalo lihlile."
     ]
    ],
    [
     "Say in Xhosa: Since then, China's economic size has grown by 90 times.",
     [
      "Ukusukela ngoko, ubungakanani boqoqosho lwase China lukhule ngokuphindwe ka-90."
     ]
    ],
    [
     "Say in Xhosa: The death toll is at least 15, a figure which is expected to rise.",
     [
      "Inani lokufa liyi-15 ubuncinci, nani elo kulindeleke ukuba linyuke."
     ]
    ],
    [
     "Say in Xhosa: The territory of Turkey is more than 1,600 kilometres long and 800 km wide, with a roughly rectangular shape.",
     [
      "Ummandla waseTurkey ungaphezu kweekhilomitha eziyi-1600 (1,000 mi) ubude kunye neekhilomitha eziyi-800 (500 mi) ububanzi, kwaye ibonakala ngathi lixande ngokobume bawo."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Reading the figures",
   "lines": [
    [
     "A",
     "Ingxelo ithi inani labantu abatsha abafunda izibalo lihlile.",
     "The report says the number of young people studying maths has decreased."
    ],
    [
     "B",
     "Ndiyaqonda. Kwaye ubungakanani boqoqosho lwase China?",
     "I understand. And the size of China's economy?"
    ],
    [
     "A",
     "Ukusukela ngoko, lukhule ngokuphindwe ka-90.",
     "Since then, it has grown by 90 times."
    ],
    [
     "B",
     "Ngokuphindwe ka-90?",
     "By 90 times?"
    ],
    [
     "A",
     "Ewe, lukhule kakhulu.",
     "Yes, it has grown a lot."
    ],
    [
     "B",
     "Enkosi kakhulu.",
     "Thank you very much."
    ]
   ],
   "qs": [
    {
     "q": "What has decreased according to the report?",
     "a": [
      "the number of young people studying maths"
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
   "title": "Numbers in the news",
   "kind": "Article",
   "paras": [
    [
     "Inani labantu abatsha abafunda izibalo lihlile. Inani lokufa liyi-15 ubuncinci, nani elo kulindeleke ukuba linyuke.",
     "The number of young people studying maths has decreased. The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "Ukusukela ngoko, ubungakanani boqoqosho lwase China lukhule ngokuphindwe ka-90.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "Ixabiso eliqhelekileyo (lasekuhlaleni) liyi-500 Congolese Francs xa uhambo lulufutshane.",
     "The normal (local) price is ~500 Congolese Francs for the short ride."
    ]
   ],
   "qs": [
    {
     "q": "What is expected to rise?",
     "a": [
      "the death toll"
     ]
    },
    {
     "q": "What is the normal local price for the short ride?",
     "a": [
      "500 Congolese Francs"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short report in Xhosa (120–150 words) that describes a change in numbers: say that a number has decreased, that something has grown by a given factor and that a figure is expected to rise. Use the agreement patterns from this unit and give at least one exact figure.",
   "sub": "One sentence with lihlile, one with lukhule ngokuphindwe ka-, one with ubuncinci and kulindeleke ukuba linyuke, each with the correct agreement.",
   "use": [
    "inani",
    "ubuncinci",
    "kulindeleke"
   ],
   "model": [
    "Le yingxelo emfutshane malunga nabafundi besikolo sethu. Inani labantu abatsha abafunda izibalo lihlile. Ngo-2020, abafundi abayi-200 babefunda izibalo, kodwa ngoku bayi-150 kuphela. Oku kuthetha ukuba inani labo lihlile ngeepesenti ezingama-25. Ootitshala bathi abafundi abaninzi bacinga ukuba ukufunda izibalo kunzima kakhulu. Kodwa kukho nento entle. Ukusukela ngo-2020, uluhlu lwabafundi abafunda ngeekhompyutha lukhule ngokuphindwe ka-3. Inani labo liyi-60 ubuncinci, nani elo kulindeleke ukuba linyuke kunyaka ozayo. Abafundi bathi bathanda ezi zifundo kuba bafuna ukufumana umsebenzi olungileyo. Utitshala wezibalo ufuna ukuba abafundi abaninzi bafunde izibalo kwakhona. Ngenxa yoko, uza kuba neklasi entsha ngoLwesithathu ngokuhlwa. Abafundi abadala baza kunceda abancinci, kwaye akukho mntu uza kuhlawula. Abazali nabo banokunceda abantwana babo ekhaya. Kulindeleke ukuba inani labantu abafunda izibalo linyuke kwakhona. Ekupheleni konyaka siza kubhala enye ingxelo.",
    "The verb agrees with its subject each time: inani … lihlile, uluhlu … lukhule, inani … linyuke. The school and all its figures are invented for the exercise."
   ]
  }
 }
]);
