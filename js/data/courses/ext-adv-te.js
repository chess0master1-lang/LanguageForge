import { advBlock } from './_adv.js';

// Telugu B1–C2 depth block: 6 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TE = advBlock('te', 25, [
 {
  "level": "B1",
  "title": "అని: reporting what people say and ask",
  "goal": "Report what someone said, asked, believed or stated, in conversation and in the news.",
  "can": [
   "Report a statement by closing the clause with అని / -ని and a verb of saying (అంటున్నాడు, చెప్పారు)",
   "Report a question with … అని అడిగింది",
   "Recognise the news pattern -నట్లు తెలిపింది"
  ],
  "words": [
   [
    "అని",
    "that (quotative: closes a reported clause)",
    "particle",
    "ani"
   ],
   [
    "అంటున్నాడు",
    "he is saying, he says",
    "v",
    "aṇṭunnāḍu"
   ],
   [
    "చెప్పారు",
    "(they) said, told",
    "v",
    "ceppāru"
   ],
   [
    "అడిగింది",
    "she asked",
    "v",
    "aḍigindi"
   ],
   [
    "తెలిపింది",
    "(it, she) stated, said (formal)",
    "v",
    "telipindi"
   ],
   [
    "నమ్ముతారు",
    "(they) believe",
    "v",
    "nammutāru"
   ],
   [
    "జనాలు",
    "people",
    "n",
    "janālu"
   ],
   [
    "పోలీసులు",
    "the police",
    "n",
    "pōlīsulu"
   ],
   [
    "దర్యాప్తు",
    "investigation",
    "n",
    "daryāptu"
   ],
   [
    "భూకంపం",
    "earthquake",
    "n",
    "bhūkampaṁ"
   ],
   [
    "హెచ్చరిక",
    "warning",
    "n",
    "heccarika"
   ],
   [
    "నష్టం",
    "damage, loss",
    "n",
    "naṣṭaṁ"
   ],
   [
    "సునామీ",
    "tsunami",
    "n",
    "sunāmī"
   ]
  ],
  "grammar": {
   "title": "Reporting what someone said or asked",
   "summary": "Telugu closes a reported clause with అని ('that'): దేవుడున్నాడని జనాలు నమ్ముతారు — People believe that god exists.",
   "body": [
    "Telugu does not rearrange a sentence to report it. The reported words come first, as they were said or thought, and are closed by the quotative **అని** (roughly 'saying that'); the verb of saying comes last, because Telugu is verb-final (SOV). A reported question keeps its own question ending inside the clause: in **నువ్వు ఇంతకు ముందెప్పుడైనా ఇక్కడకు వచ్చావా అని తను అడిగింది** 'She asked, \"Have you ever been here before?\"' the clause ends in **వచ్చావా** 'did you come?', then **అని**, then **అడిగింది** 'she asked'.",
    "In running speech **అని** usually fuses with the last word of the clause: that word loses its final vowel and only **-ని** is left. **వేస్తోంది** + అని becomes **వేస్తోందని** in **టామ్ నీకు ఆకలి వేస్తోందని అంటున్నాడు** 'Tom says that you're hungry'; **ఉన్నాడు** + అని becomes **ఉన్నాడని** in **దేవుడున్నాడని జనాలు నమ్ముతారు** 'People believe that god exists'.",
    "The reported clause keeps the tense of the original words, whatever the tense of the final verb. In **మృతదేహం సుమారు ఒక రోజు పాటు అక్కడ ఉందని పోలీసులు చెప్పారు** 'Police said that the body appeared to have been there for about a day', the clause keeps **ఉంది** 'is (there)' although **చెప్పారు** 'said' is past. The final verb tells you what kind of report it is: **అంటున్నాడు** 'is saying', **చెప్పారు** 'said', **అడిగింది** 'asked', **నమ్ముతారు** 'believe', and in the news **తెలిపింది** 'stated'.",
    "News Telugu often reports with **-నట్లు** after a participle instead of **అని**: **US నావికాదళం కూడా ఈ సంఘటనపై దర్యాప్తు చేస్తున్నట్లు తెలిపింది** 'The US Navy also said they were investigating the incident'. The same ending means 'the way, as' in **వాడు నేను చెప్పినట్లు చేశాడు** 'He did it the way I told him to'."
   ],
   "ex": [
    [
     "టామ్ నీకు ఆకలి వేస్తోందని అంటున్నాడు.",
     "ṭām nīku ākali vēstōndani aṇṭunnāḍu. — Tom says that you're hungry."
    ],
    [
     "దేవుడున్నాడని జనాలు నమ్ముతారు.",
     "dēvuḍunnāḍani janālu nammutāru. — People believe that god exists."
    ],
    [
     "మృతదేహం సుమారు ఒక రోజు పాటు అక్కడ ఉందని పోలీసులు చెప్పారు.",
     "mr̥tadēhaṁ sumāru oka rōju pāṭu akkaḍa undani pōlīsulu ceppāru. — Police said that the body appeared to have been there for about a day."
    ],
    [
     "US నావికాదళం కూడా ఈ సంఘటనపై దర్యాప్తు చేస్తున్నట్లు తెలిపింది.",
     "US nāvikādaḷaṁ kūḍā ī saṅghaṭanapai daryāptu cēstunnaṭlu telipindi. — The US Navy also said they were investigating the incident."
    ],
    [
     "వాళ్ళు నా గురించి మాట్లాడుతున్నారనుకుంట.",
     "vāḷḷu nā gurinci māṭlāḍutunnāranukuṇṭa. — I think they were talking about me."
    ],
    [
     "వాడు నేను చెప్పినట్లు చేశాడు.",
     "vāḍu nēnu ceppinaṭlu cēśāḍu. — He did it the way I told him to."
    ]
   ],
   "drills": [
    [
     "Say in Telugu: People believe that god exists.",
     [
      "దేవుడున్నాడని జనాలు నమ్ముతారు."
     ]
    ],
    [
     "Say in Telugu: Tom says that you're hungry.",
     [
      "టామ్ నీకు ఆకలి వేస్తోందని అంటున్నాడు."
     ]
    ],
    [
     "Say in Telugu: I think they were talking about me.",
     [
      "వాళ్ళు నా గురించి మాట్లాడుతున్నారనుకుంట."
     ]
    ],
    [
     "Say in Telugu: He did it the way I told him to.",
     [
      "వాడు నేను చెప్పినట్లు చేశాడు."
     ]
    ],
    [
     "Report in Telugu: Police said that the body had been there for about a day.",
     [
      "మృతదేహం సుమారు ఒక రోజు పాటు అక్కడ ఉందని పోలీసులు చెప్పారు."
     ]
    ],
    [
     "Report in Telugu, with అని and అడిగింది: She asked, \"Have you ever been here before?\"",
     [
      "నువ్వు ఇంతకు ముందెప్పుడైనా ఇక్కడకు వచ్చావా అని తను అడిగింది."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Who said what?",
   "lines": [
    [
     "A",
     "టామ్ ఏం చెప్పాడు?",
     "ṭām ēṁ ceppāḍu? — What did Tom say?"
    ],
    [
     "B",
     "టామ్ నీకు ఆకలి వేస్తోందని అంటున్నాడు.",
     "ṭām nīku ākali vēstōndani aṇṭunnāḍu. — Tom says that you're hungry."
    ],
    [
     "A",
     "వాళ్ళు నా గురించి మాట్లాడుతున్నారనుకుంట.",
     "vāḷḷu nā gurinci māṭlāḍutunnāranukuṇṭa. — I think they were talking about me."
    ],
    [
     "B",
     "అవును. మేరీ కూడా ఏదో అడిగింది.",
     "avunu. mērī kūḍā ēdō aḍigindi. — Yes. Mary asked something too."
    ],
    [
     "A",
     "తను ఏం అడిగింది?",
     "tanu ēṁ aḍigindi? — What did she ask?"
    ],
    [
     "B",
     "నువ్వు ఇంతకు ముందెప్పుడైనా ఇక్కడకు వచ్చావా అని తను అడిగింది.",
     "nuvvu intaku mundeppuḍainā ikkaḍaku vaccāvā ani tanu aḍigindi. — She asked, \"Have you ever been here before?\""
    ]
   ],
   "qs": [
    {
     "q": "What does Tom say about A?",
     "a": [
      "That A is hungry",
      "that he is hungry"
     ]
    },
    {
     "q": "What did Mary ask?",
     "a": [
      "Whether A had ever been here before",
      "if he had been here before"
     ]
    }
   ]
  },
  "text": {
   "title": "Earthquake strikes the Mariana Islands",
   "kind": "Article",
   "paras": [
    [
     "స్థానిక సమయం ఉదయం 07:19 గంటలకు Marianaలో భూకంపం వచ్చింది (09:19 p.m. GMT శుక్రవారం).",
     "sthānika samayaṁ udayaṁ 07:19 gaṇṭalaku Mariana-lō bhūkampaṁ vaccindi (09:19 p.m. GMT śukravāraṁ). — The earthquake struck Mariana at 07:19 a.m. local time (09:19 p.m. GMT Friday)."
    ],
    [
     "దేశంలో ఎలాంటి నష్టం వాటిల్లలేదని నార్తర్న్ మెరియానా స్ ఎమర్జెన్సీ మేనేజ్ మెంట్ కార్యాలయం తెలిపింది.",
     "dēśaṁlō elāṇṭi naṣṭaṁ vāṭillalēdani nārtarn meriyānā s emarjensī mēnēj meṇṭ kāryālayaṁ telipindi. — The Northern Marianas emergency management office said that there were no damages reported in the nation."
    ],
    [
     "అలాగే పసిఫిక్ సునామీ హెచ్చరిక కేంద్రం సునామీ సూచనలేమీ లేవని తెలిపింది.",
     "alāgē pasiphik sunāmī heccarika kēndraṁ sunāmī sūcanalēmī lēvani telipindi. — Also the Pacific Tsunami Warning Center said that there was no tsunami indication."
    ]
   ],
   "qs": [
    {
     "q": "Did the emergency management office report damage in the country?",
     "a": [
      "No",
      "no damage was reported"
     ]
    },
    {
     "q": "What did the Pacific Tsunami Warning Center say?",
     "a": [
      "That there was no sign of a tsunami",
      "no tsunami indication"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message (80–150 words) to a friend reporting what different people said, asked and thought at a family gathering.",
   "sub": "A good answer names who spoke, closes each reported clause with అని or -ని, keeps the original tense inside the clause, and uses at least one reported question with అడిగింది.",
   "use": [
    "అంటున్నాడు",
    "అని",
    "అడిగింది"
   ],
   "model": [
    "హాయ్ రవి, ఎలా ఉన్నావు? నిన్న మా ఇంట్లో అందరూ కలిశారు. నువ్వు ఎందుకు రాలేదు అని అమ్మ అడిగింది. నువ్వు పనిలో ఉన్నావు అని నేను అన్నాను. నువ్వు చాలా ఎక్కువ పని చేస్తున్నావు అని తమ్ముడు అంటున్నాడు. నువ్వు మళ్ళీ ఎప్పుడు వస్తావు అని మేరీ అడిగింది. నువ్వు వచ్చే నెల వస్తావనుకుంట. భోజనం చాలా బాగుందని అందరూ చెప్పారు. కానీ కూర కొంచెం కారంగా ఉందని టామ్ అన్నాడు. అప్పుడు నీళ్లు కావాలా అని అమ్మ అడిగింది. అందరూ నవ్వారు. తర్వాత టామ్ తనకు కొత్త ఉద్యోగం వచ్చిందని చెప్పాడు. అది మంచి ఉద్యోగం అని నాన్న అనుకుంటున్నారు. కానీ ఆఫీసు చాలా దూరంగా ఉందని మేరీ చెప్పింది. ఆ ఆఫీసు ఎక్కడ ఉంది అని అమ్మమ్మ మూడు సార్లు అడిగింది! చివరగా, నీకు ఒక ఉత్తరం రాయమని అమ్మ నాకు చెప్పింది. నేను ఆమె చెప్పినట్లు చేశాను. నువ్వు కూడా త్వరగా జవాబు రాయి.",
    "Reports statements with -ని and అని, questions with అని + అడిగింది, a thought with -అనుకుంట, a request with -మని, and 'the way she told me' with -నట్లు."
   ]
  }
 },
 {
  "level": "B1",
  "title": "-ప్పుడు, -గానే, తర్వాత: when, as soon as, after",
  "goal": "Link events in time with when, as soon as, while, after and until.",
  "can": [
   "Say when something happens with the past participle + -ప్పుడు (అయినప్పుడు)",
   "Say 'as soon as' with -గానే (రాగానే) and 'while, just as' with -తుండగా",
   "Order events with … తర్వాత / తరువాత and … వరకు"
  ],
  "words": [
   [
    "అయినప్పుడు",
    "when (one) becomes",
    "phrase",
    "ayinappuḍu"
   ],
   [
    "ఉతికినప్పుడు",
    "when (they are) washed",
    "phrase",
    "utikinappuḍu"
   ],
   [
    "మానేసినప్పుడు",
    "when (one) quits",
    "phrase",
    "mānēsinappuḍu"
   ],
   [
    "రాగానే",
    "as soon as (he) came",
    "phrase",
    "rāgānē"
   ],
   [
    "తర్వాత",
    "after; later",
    "prep",
    "tarvāta"
   ],
   [
    "తరువాత",
    "after (fuller spelling)",
    "prep",
    "taruvāta"
   ],
   [
    "వరకు",
    "until, up to",
    "prep",
    "varaku"
   ],
   [
    "పేలుడు",
    "explosion",
    "n",
    "pēluḍu"
   ],
   [
    "అధికారి",
    "official, officer",
    "n",
    "adhikāri"
   ],
   [
    "బరువు",
    "weight",
    "n",
    "baruvu"
   ],
   [
    "పెరుగుతారు",
    "(they) grow, gain",
    "v",
    "perugutāru"
   ],
   [
    "సాక్స్",
    "socks",
    "n",
    "sāks"
   ],
   [
    "శాంతి",
    "peace",
    "n",
    "śānti"
   ],
   [
    "తొలగించారు",
    "(they) removed, dismissed",
    "v",
    "tolagiñcāru"
   ]
  ],
  "grammar": {
   "title": "Time clauses: when, as soon as, while, after",
   "summary": "Add -ప్పుడు to the past participle for 'when': నువ్వు నాన్న అయినప్పుడు నీకు అర్ధం అవుతుంది — When you're a father, you'll understand.",
   "body": [
    "To say **when** something happens, take the past relative participle you met in **నేను చదివిన పుస్తకం** (the -ఇన form) and add **-ప్పుడు** 'when': **అయిన** + -ప్పుడు → **అయినప్పుడు**. The time clause comes first and the main clause last: **నువ్వు నాన్న అయినప్పుడు నీకు అర్ధం అవుతుంది** 'When you're a father, you'll understand'.",
    "The -ప్పుడు clause has no tense of its own; the final verb decides. With a future verb it points ahead (**అర్ధం అవుతుంది** 'you will understand'); with a habitual verb it states a general truth: **ఈ సాక్స్ ఉతికినప్పుడు సాగవు** 'These socks don't stretch when you wash them', **పొగత్రాగడం మానేసినప్పుడు కొందరు బరువు పెరుగుతారు** 'Some people gain weight when they quit smoking'; and in **ఆ విధంగా, పెన్సిల్ బయటకు వచ్చినప్పుడు చాలా మందికి మంచి స్నేహితుడు** 'the pencil was a good friend to many people when it came out' it refers to the past.",
    "**-గానే** means 'as soon as' and is added to the verb: **రా** 'come' → **రాగానే**. Headlines use it without a final verb: **అధికారి రాగానే అపార్ట్ మెంట్ లో పేలుడు** 'As soon as the official arrived, an explosion in the apartment'. For 'while, just as', the verb takes **-తుండగా**: **తను సాధించబోతుండగా వదిలిపెట్టేసింది** 'She let up just when she was almost there'.",
    "**తర్వాత** (also spelt **తరువాత**) 'after' is a postposition. It follows a noun — **2009 హంగేరియన్ గ్రాండ్ ప్రిక్స్ తరువాత** 'after the 2009 Hungarian Grand Prix' — or a past relative participle for 'after doing': **Danelawను తిరిగి చేజిక్కించుకున్న తర్వాత** 'after the reconquest of the Danelaw'. On its own it means 'later': **అతన్ని తర్వాత కేంబ్రిడ్జిలోని అడెన్ బ్రూక్స్ హాస్పిటల్ కు తరలించారు**. **వరకు** 'until' closes a period: **అతను 1945 లో వారితో పాటు చేరి, 1958 వరకు ఉన్నారు** 'He joined them in 1945 and stayed until 1958'."
   ],
   "ex": [
    [
     "నువ్వు నాన్న అయినప్పుడు నీకు అర్ధం అవుతుంది",
     "nuvvu nānna ayinappuḍu nīku ardhaṁ avutundi — When you're a father, you'll understand."
    ],
    [
     "పొగత్రాగడం మానేసినప్పుడు కొందరు బరువు పెరుగుతారు",
     "pogatrāgaḍaṁ mānēsinappuḍu kondaru baruvu perugutāru — Some people gain weight when they quit smoking."
    ],
    [
     "ఈ సాక్స్ ఉతికినప్పుడు సాగవు",
     "ī sāks utikinappuḍu sāgavu — These socks don't stretch when you wash them."
    ],
    [
     "అధికారి రాగానే అపార్ట్ మెంట్ లో పేలుడు.",
     "adhikāri rāgānē apārṭ meṇṭ lō pēluḍu. — When the official arrived, the apartment exploded."
    ],
    [
     "2009 హంగేరియన్ గ్రాండ్ ప్రిక్స్ తరువాత పిక్వెట్ జూనియర్ ను తొలగించారు.",
     "2009 haṅgēriyan grāṇḍ priks taruvāta pikveṭ jūniyar nu tolagiñcāru. — Piquet Jr. was sacked after the 2009 Hungarian Grand Prix."
    ],
    [
     "Danelawను తిరిగి చేజిక్కించుకున్న తర్వాత ఇంగ్లాండ్‌లో శాంతి నెలకొంది.",
     "Danelaw-nu tirigi cējikkiñcukunna tarvāta iṅglāṇḍ-lō śānti nelakondi. — England had experienced a long period of peace after the reconquest of the Danelaw."
    ]
   ],
   "drills": [
    [
     "Say in Telugu: When you're a father, you'll understand.",
     [
      "నువ్వు నాన్న అయినప్పుడు నీకు అర్ధం అవుతుంది"
     ]
    ],
    [
     "Say in Telugu: Some people gain weight when they quit smoking.",
     [
      "పొగత్రాగడం మానేసినప్పుడు కొందరు బరువు పెరుగుతారు"
     ]
    ],
    [
     "Say in Telugu: These socks don't stretch when you wash them.",
     [
      "ఈ సాక్స్ ఉతికినప్పుడు సాగవు"
     ]
    ],
    [
     "Say in Telugu: He joined them in 1945 and stayed until 1958.",
     [
      "అతను 1945 లో వారితో పాటు చేరి, 1958 వరకు ఉన్నారు."
     ]
    ],
    [
     "Say in Telugu: She let up just when she was almost there.",
     [
      "తను సాధించబోతుండగా వదిలిపెట్టేసింది."
     ]
    ],
    [
     "Answer in Telugu with -ప్పుడు: When did you quit smoking? — When I became a father.",
     [
      "నేను నాన్న అయినప్పుడు."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A new routine",
   "lines": [
    [
     "A",
     "పొగ తాగడం ఎప్పుడు ఆపేశావ్?",
     "poga tāgaḍaṁ eppuḍu āpēśāv? — When did you quit smoking?"
    ],
    [
     "B",
     "నేను నాన్న అయినప్పుడు.",
     "nēnu nānna ayinappuḍu. — When I became a father."
    ],
    [
     "A",
     "పొగత్రాగడం మానేసినప్పుడు కొందరు బరువు పెరుగుతారు.",
     "pogatrāgaḍaṁ mānēsinappuḍu kondaru baruvu perugutāru. — Some people gain weight when they quit smoking."
    ],
    [
     "B",
     "నిజమా?",
     "nijamā? — Really?"
    ],
    [
     "A",
     "నువ్వు ఇంటికి వచ్చినప్పుడు ఏం చేస్తావు?",
     "nuvvu iṇṭiki vaccinappuḍu ēṁ cēstāvu? — What do you do when you come home?"
    ],
    [
     "B",
     "ఇంటికి రాగానే నేను భోజనం చేస్తాను.",
     "iṇṭiki rāgānē nēnu bhōjanaṁ cēstānu. — As soon as I get home, I have a meal."
    ],
    [
     "A",
     "భోజనం తర్వాత?",
     "bhōjanaṁ tarvāta? — And after the meal?"
    ],
    [
     "B",
     "భోజనం తర్వాత నేను చదువుతాను.",
     "bhōjanaṁ tarvāta nēnu caduvutānu. — After the meal I study."
    ]
   ],
   "qs": [
    {
     "q": "When did B quit smoking?",
     "a": [
      "When he became a father",
      "when B became a father"
     ]
    },
    {
     "q": "What does B do as soon as he gets home?",
     "a": [
      "He has a meal",
      "eats"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "వల్ల, కారణంగా, కనుక: giving reasons",
  "goal": "Explain why something happens with 'because of', 'since … so' and 'therefore'.",
  "can": [
   "Give a cause with a noun + కారణంగా or + వల్ల",
   "Turn an action into a cause with -డం / -టం + వల్ల or కారణంగా",
   "Link two clauses with … కనుక, ఎందుకంటే … and అందువల్ల"
  ],
  "words": [
   [
    "కారణంగా",
    "because of, due to",
    "prep",
    "kāraṇaṅgā"
   ],
   [
    "వల్ల",
    "because of, owing to",
    "prep",
    "valla"
   ],
   [
    "కనుక",
    "since, as (closes a reason clause)",
    "conj",
    "kanuka"
   ],
   [
    "అందువల్ల",
    "therefore, so",
    "conj",
    "anduvalla"
   ],
   [
    "కలప",
    "wood, timber",
    "n",
    "kalapa"
   ],
   [
    "అడవులు",
    "forests",
    "n",
    "aḍavulu"
   ],
   [
    "ఖరీదైనది",
    "expensive (one)",
    "adj",
    "kharīdainadi"
   ],
   [
    "సూది",
    "needle",
    "n",
    "sūdi"
   ],
   [
    "తేలుతుంది",
    "(it) floats",
    "v",
    "tēlutundi"
   ],
   [
    "చేపలు",
    "fish (plural)",
    "n",
    "cēpalu"
   ],
   [
    "మరణిస్తాయి",
    "(they) die",
    "v",
    "maraṇistāyi"
   ],
   [
    "శాస్త్రవేత్తలు",
    "scientists",
    "n",
    "śāstravēttalu"
   ],
   [
    "ఈకలు",
    "feathers",
    "n",
    "īkalu"
   ]
  ],
  "grammar": {
   "title": "Reasons and causes",
   "summary": "A noun + కారణంగా names a cause: సర్ఫేస్ టెన్షన్ కారణంగా స్టీల్ సూది నీటి పైన తేలుతుంది — The steel needle floats on top of the water because of surface tension.",
   "body": [
    "A noun followed by **కారణంగా** or **వల్ల** names a cause ('because of, due to'). Like every Telugu postposition, it comes after its noun: **సర్ఫేస్ టెన్షన్ కారణంగా స్టీల్ సూది నీటి పైన తేలుతుంది** 'The steel needle floats on top of the water because of surface tension'; **అదే వాతావరణం వల్ల** 'because of the same weather'.",
    "To give an action as the cause, make the verb a noun with **-డం / -టం** and add the same words: **ఎగరగలగటం వల్ల** 'because (they) can fly' in **చాలామంది ఈకలు కలిగి, ఎగరగలగటం వల్ల డైనోసార్లు గా వాటి గురించి ఆలోచించరు**; **ఉండటం కారణంగా** 'because of being' in **ఘర్షణలు ఎక్కువగా ఉండటం కారణంగా పేలుడు భారీగా జరిగిందని శాస్త్రవేత్తలు అంటున్నారు**.",
    "**కనుక** closes a whole reason clause, and the result follows it: **Canaanలో ఎటువంటి పెద్ద అడవులు లేవు కనుక, అక్కడ కలప చాలా ఖరీదైనది** 'There were no large forests in the land of Canaan, so wood was extremely expensive'. The reason comes first and the result second — the reverse of English 'because'.",
    "To add the reason after the statement, begin the second clause with **ఎందుకంటే** 'because': **ఇది తెలివైనదిగా అనిపిస్తుంది, ఎందుకంటే భూమి కదులుతున్నట్లుగా అనిపించదు, కదా?** To draw a conclusion from what was just said, begin with **అందువల్ల** 'therefore, so': **… సర్ ఛార్జీ ఉంది, అందువల్ల ఈ ఆప్షన్ అవసరమైన దానికంటే మరింత ఖరీదైనది** '… there is a surcharge, so this option might be more expensive than necessary'."
   ],
   "ex": [
    [
     "సర్ఫేస్ టెన్షన్ కారణంగా స్టీల్ సూది నీటి పైన తేలుతుంది.",
     "sarphēs ṭenṣan kāraṇaṅgā sṭīl sūdi nīṭi paina tēlutundi. — The steel needle floats on top of the water because of surface tension."
    ],
    [
     "నీటిలో విషతుల్యం అధిక గాఢత కారణంగా చేపలు తరచుగా మరణిస్తాయి.",
     "nīṭilō viṣatulyaṁ adhika gāḍhata kāraṇaṅgā cēpalu taracugā maraṇistāyi. — Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "Canaanలో ఎటువంటి పెద్ద అడవులు లేవు కనుక, అక్కడ కలప చాలా ఖరీదైనది.",
     "Canaan-lō eṭuvaṇṭi pedda aḍavulu lēvu kanuka, akkaḍa kalapa cālā kharīdainadi. — There were no large forests in the land of Canaan, so wood was extremely expensive."
    ],
    [
     "చాలామంది ఈకలు కలిగి, ఎగరగలగటం వల్ల డైనోసార్లు గా వాటి గురించి ఆలోచించరు.",
     "cālāmandi īkalu kaligi, egaragalagaṭaṁ valla ḍainōsārlu gā vāṭi gurinci ālōciñcaru. — Many people don't think about them as dinosaurs because they have feathers and can fly."
    ],
    [
     "ఇది తెలివైనదిగా అనిపిస్తుంది, ఎందుకంటే భూమి కదులుతున్నట్లుగా అనిపించదు, కదా?",
     "idi telivainadigā anipistundi, endukaṇṭē bhūmi kadulutunnaṭlugā anipiñcadu, kadā? — This seems sensible, because the Earth doesn't feel as if it's moving, does it?"
    ],
    [
     "2 కంటే ఎక్కువ మంది ప్యాసింజర్ లు ఉండటం కొరకు సర్ ఛార్జీ ఉంది, అందువల్ల ఈ ఆప్షన్ అవసరమైన దానికంటే మరింత ఖరీదైనది.",
     "2 kaṇṭē ekkuva mandi pyāsiñjar lu uṇḍaṭaṁ koraku sar chārjī undi, anduvalla ī āpṣan avasaramaina dānikaṇṭē marinta kharīdainadi. — There is a surcharge for having more than 2 passengers, so this option might be more expensive than necessary."
    ]
   ],
   "drills": [
    [
     "Say in Telugu: The steel needle floats on top of the water because of surface tension.",
     [
      "సర్ఫేస్ టెన్షన్ కారణంగా స్టీల్ సూది నీటి పైన తేలుతుంది."
     ]
    ],
    [
     "Say in Telugu: Fish often die because of the high concentrations of the toxin in the waters.",
     [
      "నీటిలో విషతుల్యం అధిక గాఢత కారణంగా చేపలు తరచుగా మరణిస్తాయి."
     ]
    ],
    [
     "Say in Telugu, reason first with కనుక: There were no large forests in Canaan, so wood was extremely expensive.",
     [
      "Canaanలో ఎటువంటి పెద్ద అడవులు లేవు కనుక, అక్కడ కలప చాలా ఖరీదైనది."
     ]
    ],
    [
     "Say in Telugu, adding the reason with ఎందుకంటే: This seems sensible, because the Earth doesn't feel as if it's moving, does it?",
     [
      "ఇది తెలివైనదిగా అనిపిస్తుంది, ఎందుకంటే భూమి కదులుతున్నట్లుగా అనిపించదు, కదా?"
     ]
    ],
    [
     "Ask in Telugu: Why was wood expensive in Canaan?",
     [
      "Canaanలో కలప ఎందుకు ఖరీదైనది?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A science quiz",
   "lines": [
    [
     "A",
     "స్టీల్ సూది నీటి పైన ఎందుకు తేలుతుంది?",
     "sṭīl sūdi nīṭi paina enduku tēlutundi? — Why does a steel needle float on water?"
    ],
    [
     "B",
     "సర్ఫేస్ టెన్షన్ కారణంగా స్టీల్ సూది నీటి పైన తేలుతుంది.",
     "sarphēs ṭenṣan kāraṇaṅgā sṭīl sūdi nīṭi paina tēlutundi. — The steel needle floats on top of the water because of surface tension."
    ],
    [
     "A",
     "శభాష్! చేపలు ఎందుకు మరణిస్తాయి?",
     "śabhāṣ! cēpalu enduku maraṇistāyi? — Well done! Why do fish die?"
    ],
    [
     "B",
     "నీటిలో విషతుల్యం అధిక గాఢత కారణంగా చేపలు తరచుగా మరణిస్తాయి.",
     "nīṭilō viṣatulyaṁ adhika gāḍhata kāraṇaṅgā cēpalu taracugā maraṇistāyi. — Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "A",
     "Canaanలో కలప ఎందుకు ఖరీదైనది?",
     "Canaan-lō kalapa enduku kharīdainadi? — Why was wood expensive in Canaan?"
    ],
    [
     "B",
     "Canaanలో ఎటువంటి పెద్ద అడవులు లేవు కనుక, అక్కడ కలప చాలా ఖరీదైనది.",
     "Canaan-lō eṭuvaṇṭi pedda aḍavulu lēvu kanuka, akkaḍa kalapa cālā kharīdainadi. — There were no large forests in the land of Canaan, so wood was extremely expensive."
    ],
    [
     "A",
     "శభాష్!",
     "śabhāṣ! — Well done!"
    ]
   ],
   "qs": [
    {
     "q": "According to B, why does the needle float?",
     "a": [
      "Because of surface tension",
      "surface tension"
     ]
    },
    {
     "q": "Why was wood expensive in Canaan?",
     "a": [
      "There were no large forests",
      "no large forests"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "-వచ్చా? అనుమతి లేదు: permission and ability",
  "goal": "Ask for and give permission, say you are not allowed, and say what you can and cannot do.",
  "can": [
   "Ask permission with -వచ్చా? (చేసుకోవచ్చా?) and give it with -వచ్చు",
   "Say you are not allowed with … నాకు అనుమతి లేదు",
   "Say 'can't' with -లేను / -లేవు and 'can' with -గల- (చెప్పగలవా?)"
  ],
  "words": [
   [
    "అనుమతి",
    "permission",
    "n",
    "anumati"
   ],
   [
    "చేసుకోవచ్చా",
    "may (I) make / do (for myself)?",
    "v",
    "cēsukōvaccā"
   ],
   [
    "వెళ్లిపోవచ్చు",
    "(you) may leave",
    "v",
    "veḷḷipōvaccu"
   ],
   [
    "వెళ్ళొచ్చు",
    "(you) may go (shorter spoken form)",
    "v",
    "veḷḷoccu"
   ],
   [
    "నచ్చితే",
    "if (you) like",
    "phrase",
    "naccitē"
   ],
   [
    "ముందే",
    "early, beforehand",
    "adv",
    "mundē"
   ],
   [
    "ఈత",
    "swimming",
    "n",
    "īta"
   ],
   [
    "జిరాఫీలు",
    "giraffes",
    "n",
    "jirāphīlu"
   ],
   [
    "పాడలేవు",
    "(they) cannot sing",
    "v",
    "pāḍalēvu"
   ],
   [
    "వుంచలేను",
    "I cannot keep",
    "v",
    "vuñcalēnu"
   ],
   [
    "చెప్పగలవా",
    "can you tell?",
    "v",
    "ceppagalavā"
   ],
   [
    "పరువు",
    "reputation, honour",
    "n",
    "paruvu"
   ]
  ],
  "grammar": {
   "title": "Permission and ability: may, may I, can't",
   "summary": "Add -వచ్చు for 'may' and -ఆ to ask: నేను ఒక ఫోన్ చేసుకోవచ్చా ? — Can I make a phone call?",
   "body": [
    "To say someone **may** do something, Telugu adds **-వచ్చు** to the verb: **వెళ్లిపో** 'leave' → **వెళ్లిపోవచ్చు** 'may leave'. The ending does not change for the person: **నీకు నచ్చితే ముందే వెళ్లిపోవచ్చు** 'You can leave early if you like' (you), **ఈ దంపతులు తమ బిడ్డ కోసం దత్తత తీసుకునే ప్రక్రియను ఎంచుకోవచ్చు** 'These couples may choose to make an adoption plan for their baby' (they). A shorter spoken form **-ఒచ్చు** also occurs: **నువ్వు ఈత కొట్టడానికో లేక చేపలు పట్టడానికో వెళ్ళొచ్చు** 'You may go swimming or fishing'.",
    "To **ask** permission, add the yes/no question ending **-ఆ** to the verb (Telugu marks yes/no questions on the verb itself): **చేసుకోవచ్చు** → **చేసుకోవచ్చా?** in **నేను ఒక ఫోన్ చేసుకోవచ్చా ?** 'Can I make a phone call?'. The answer can simply repeat the verb: **సరే, చేసుకోవచ్చు** 'Sure, you may'.",
    "To say something is **not allowed**, use the noun **అనుమతి** 'permission' with **లేదు** 'there is no', the person in the dative (**నాకు** 'to me') and the action in **-డానికి**: **అది ఇక్కడ చెయ్యడానికి నాకు అనుమతి లేదు** 'I'm not allowed to do that here' (literally 'to me there is no permission to do that here').",
    "**Inability** uses the negative suffix after the verb, **-లేను** (I), **-లేవు** (they, things): **వుంచలేను** 'I can't keep' in **నిన్ను ఇక్కడ ఇంకా ఎక్కువ సమయం వుంచలేను** 'I can't keep you here any longer'; **పాడలేవు** in **జిరాఫీలు ఎందుకు పాడలేవు ?** 'Why can't giraffes sing?'. Positive ability uses **-గల-**: **చెప్పగలవా?** 'can you tell?' in **దేని గురించి ఆలోచిస్తున్నావో చెప్పగలవా?**, and **తెచ్చుకోగలను** 'I can bring back' in **నా పరువును ఎలా తిరిగి తెచ్చుకోగలను?** 'How can I restore my reputation?'."
   ],
   "ex": [
    [
     "నేను ఒక ఫోన్ చేసుకోవచ్చా ?",
     "nēnu oka phōn cēsukōvaccā? — Can I make a phone call?"
    ],
    [
     "నీకు నచ్చితే ముందే వెళ్లిపోవచ్చు",
     "nīku naccitē mundē veḷḷipōvaccu — You can leave early if you like."
    ],
    [
     "నువ్వు ఈత కొట్టడానికో లేక చేపలు పట్టడానికో వెళ్ళొచ్చు",
     "nuvvu īta koṭṭaḍānikō lēka cēpalu paṭṭaḍānikō veḷḷoccu — You may go swimming or fishing."
    ],
    [
     "అది ఇక్కడ చెయ్యడానికి నాకు అనుమతి లేదు",
     "adi ikkaḍa ceyyaḍāniki nāku anumati lēdu — I'm not allowed to do that here."
    ],
    [
     "జిరాఫీలు ఎందుకు పాడలేవు ?",
     "jirāphīlu enduku pāḍalēvu? — Why can't giraffes sing?"
    ],
    [
     "నా పరువును ఎలా తిరిగి తెచ్చుకోగలను?",
     "nā paruvunu elā tirigi teccukōgalanu? — How can I restore my reputation?"
    ]
   ],
   "drills": [
    [
     "Ask in Telugu: Can I make a phone call?",
     [
      "నేను ఒక ఫోన్ చేసుకోవచ్చా ?"
     ]
    ],
    [
     "Say in Telugu: You can leave early if you like.",
     [
      "నీకు నచ్చితే ముందే వెళ్లిపోవచ్చు"
     ]
    ],
    [
     "Say in Telugu: I'm not allowed to do that here.",
     [
      "అది ఇక్కడ చెయ్యడానికి నాకు అనుమతి లేదు"
     ]
    ],
    [
     "Ask in Telugu: Why can't giraffes sing?",
     [
      "జిరాఫీలు ఎందుకు పాడలేవు ?"
     ]
    ],
    [
     "Say in Telugu: I can't keep you here any longer.",
     [
      "నిన్ను ఇక్కడ ఇంకా ఎక్కువ సమయం వుంచలేను"
     ]
    ],
    [
     "Ask in Telugu: How can I restore my reputation?",
     [
      "నా పరువును ఎలా తిరిగి తెచ్చుకోగలను?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Can I go?",
   "lines": [
    [
     "A",
     "నేను ఒక ఫోన్ చేసుకోవచ్చా ?",
     "nēnu oka phōn cēsukōvaccā? — Can I make a phone call?"
    ],
    [
     "B",
     "సరే, చేసుకోవచ్చు.",
     "sarē, cēsukōvaccu. — Sure, you may."
    ],
    [
     "A",
     "టామ్ రాలేదు.",
     "ṭām rālēdu. — Tom didn't come."
    ],
    [
     "B",
     "ఎందుకు?",
     "enduku? — Why?"
    ],
    [
     "A",
     "ఈత కొట్టడానికి తనకు అనుమతి లేదు.",
     "īta koṭṭaḍāniki tanaku anumati lēdu. — He isn't allowed to go swimming."
    ],
    [
     "B",
     "నువ్వు ఈత కొట్టడానికో లేక చేపలు పట్టడానికో వెళ్ళొచ్చు.",
     "nuvvu īta koṭṭaḍānikō lēka cēpalu paṭṭaḍānikō veḷḷoccu. — You may go swimming or fishing."
    ]
   ],
   "qs": [
    {
     "q": "Why didn't Tom come?",
     "a": [
      "He isn't allowed to go swimming",
      "he is not allowed to swim"
     ]
    },
    {
     "q": "What does B allow A to do?",
     "a": [
      "Go swimming or fishing",
      "make a phone call"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "-మని, అనుకున్నాను: reported thoughts, wishes and advice",
  "goal": "Report what someone thought, guessed, wanted, requested or advised.",
  "can": [
   "Report a thought with … -ని అనుకున్నాను and a guess with -ఏమోనని",
   "Report a wish or plan with -ఆలని (వినాలని అనుకుంటున్నాం)",
   "Report advice or a request with -మని (చెయ్యమని, తాగమని)"
  ],
  "words": [
   [
    "అనుకున్నాను",
    "I thought",
    "v",
    "anukunnānu"
   ],
   [
    "అనుకున్నాడు",
    "he thought",
    "v",
    "anukunnāḍu"
   ],
   [
    "అనుకుంటున్నాం",
    "we think; we intend",
    "v",
    "anukuṇṭunnāṁ"
   ],
   [
    "ఒంటరిగా",
    "alone",
    "adv",
    "oṇṭarigā"
   ],
   [
    "సలహా",
    "advice",
    "n",
    "salahā"
   ],
   [
    "చెయ్యమని",
    "(telling someone) to do",
    "phrase",
    "ceyyamani"
   ],
   [
    "వినాలని",
    "(wishing) to hear",
    "phrase",
    "vinālani"
   ],
   [
    "భయపెట్టాలని",
    "(wishing) to frighten",
    "phrase",
    "bhayapeṭṭālani"
   ],
   [
    "కోరుతోంది",
    "(it) requests, requires",
    "v",
    "kōrutōndi"
   ],
   [
    "భావిస్తోంది",
    "(it) hopes, considers",
    "v",
    "bhāvistōndi"
   ],
   [
    "ప్రోత్సహిస్తోంది",
    "(it) encourages",
    "v",
    "prōtsahistōndi"
   ],
   [
    "ఆలోచిస్తున్నావో",
    "(what) you are thinking",
    "phrase",
    "ālōcistunnāvō"
   ]
  ],
  "grammar": {
   "title": "Reported thoughts, requests and advice",
   "summary": "A doubtful thought takes -ఏమోనని: టామ్‌కు ఆకలి వేస్తోందేమోనని అనుకున్నాను — I thought Tom might be hungry.",
   "body": [
    "Thoughts are reported like speech: the thought is closed by **అని** (fused as **-ని**) and a form of **అనుకొను** 'think' comes last: **మేరీ ఒంటరిగా లేదని టామ్ అనుకున్నాడు** 'Tom thought Mary wasn't alone' (**లేదు** + అని → **లేదని**). Tense, negation and possibility stay inside the thought: in **టామ్ తనకు తాను చేయటానికి అనుమతించకపోవచ్చని అనుకున్నాడు** 'Tom thought he might not be permitted to do that by himself', the 'might not' (**అనుమతించకపోవచ్చు**) belongs to the thought, not to **అనుకున్నాడు**.",
    "A guess or doubt ('I thought … might') adds **ఏమో** before అని: **వేస్తోంది** + ఏమో + అని → **వేస్తోందేమోనని**, as in **టామ్‌కు ఆకలి వేస్తోందేమోనని అనుకున్నాను** 'I thought Tom might be hungry'. Compare the plain report **టామ్ నీకు ఆకలి వేస్తోందని అంటున్నాడు** 'Tom says that you're hungry'.",
    "Wishes and plans use the obligative **-ఆలి** you know from **వెళ్ళాలి**, fused with అని as **-ఆలని**: **మేము వినాలని అనుకుంటున్నాం** 'We want to hear it'; with **లేదు** the wish is denied: **నాకు టామ్‌ను భయపెట్టాలని లేదు** 'I don't want to scare Tom'. Formal reports use the same form with **భావించు** 'hope, consider' or **కోరు** 'request': **… ఒక నిధిని ఏర్పాటు చేయాలని యుఎన్ భావిస్తోంది** 'The U.N. hopes to finalize a fund …'; **… ఆహ్వాన లేఖ పొందాలని ఈక్వెడార్ కోరుతోంది** 'Ecuador requires that … receive an invitation letter'.",
    "Advice and requests report a command with **-మని** on the verb: **చెయ్యమని** in **నువ్వు అది చెయ్యమని నా సలహా** 'I suggest you do that' (literally 'my advice: you do that'); **తాగమని** after **ప్రోత్సహిస్తోంది** 'is encouraging' in **థియేటర్ కూడా ప్రేక్షకులను తాగమని ప్రోత్సహిస్తోంది**; and **స్వీకరించమని** before **కోరకూడదు** 'should not be asked' in **… బాధ్యతలను స్వీకరించమని కోరకూడదు**."
   ],
   "ex": [
    [
     "టామ్‌కు ఆకలి వేస్తోందేమోనని అనుకున్నాను.",
     "ṭām-ku ākali vēstōndēmōnani anukunnānu. — I thought Tom might be hungry."
    ],
    [
     "మేరీ ఒంటరిగా లేదని టామ్ అనుకున్నాడు.",
     "mērī oṇṭarigā lēdani ṭām anukunnāḍu. — Tom thought Mary wasn't alone."
    ],
    [
     "టామ్ తనకు తాను చేయటానికి అనుమతించకపోవచ్చని అనుకున్నాడు.",
     "ṭām tanaku tānu cēyaṭāniki anumatiñcakapōvaccani anukunnāḍu. — Tom thought he might not be permitted to do that by himself."
    ],
    [
     "మేము వినాలని అనుకుంటున్నాం",
     "mēmu vinālani anukuṇṭunnāṁ — We want to hear it."
    ],
    [
     "నాకు టామ్‌ను భయపెట్టాలని లేదు.",
     "nāku ṭām-nu bhayapeṭṭālani lēdu. — I don't want to scare Tom."
    ],
    [
     "నువ్వు అది చెయ్యమని నా సలహా",
     "nuvvu adi ceyyamani nā salahā — I suggest you do that."
    ]
   ],
   "drills": [
    [
     "Say in Telugu: I thought Tom might be hungry.",
     [
      "టామ్‌కు ఆకలి వేస్తోందేమోనని అనుకున్నాను."
     ]
    ],
    [
     "Say in Telugu: Tom thought Mary wasn't alone.",
     [
      "మేరీ ఒంటరిగా లేదని టామ్ అనుకున్నాడు."
     ]
    ],
    [
     "Say in Telugu: We want to hear it.",
     [
      "మేము వినాలని అనుకుంటున్నాం"
     ]
    ],
    [
     "Say in Telugu: I don't want to scare Tom.",
     [
      "నాకు టామ్‌ను భయపెట్టాలని లేదు."
     ]
    ],
    [
     "Say in Telugu: I suggest you do that.",
     [
      "నువ్వు అది చెయ్యమని నా సలహా"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What are you thinking about?",
   "lines": [
    [
     "A",
     "దేని గురించి ఆలోచిస్తున్నావో చెప్పగలవా?",
     "dēni gurinci ālōcistunnāvō ceppagalavā? — Can you tell me what you're thinking about?"
    ],
    [
     "B",
     "టామ్‌కు ఆకలి వేస్తోందేమోనని అనుకున్నాను.",
     "ṭām-ku ākali vēstōndēmōnani anukunnānu. — I thought Tom might be hungry."
    ],
    [
     "A",
     "టామ్ నీకు ఆకలి వేస్తోందని అంటున్నాడు!",
     "ṭām nīku ākali vēstōndani aṇṭunnāḍu! — Tom says that you're hungry!"
    ],
    [
     "B",
     "నిజమా?",
     "nijamā? — Really?"
    ],
    [
     "A",
     "అవును. నువ్వు భోజనం చెయ్యమని నా సలహా.",
     "avunu. nuvvu bhōjanaṁ ceyyamani nā salahā. — Yes. I suggest you have a meal."
    ],
    [
     "B",
     "సరే, ధన్యవాదాలు.",
     "sarē, dhanyavādālu. — All right, thanks."
    ]
   ],
   "qs": [
    {
     "q": "What was B thinking about?",
     "a": [
      "Whether Tom was hungry",
      "that Tom might be hungry"
     ]
    },
    {
     "q": "What does A advise B to do?",
     "a": [
      "Have a meal",
      "eat"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph (80–150 words) about a small misunderstanding: what you thought, what someone else thought or said, what you do or don't want now, and what you would advise.",
   "sub": "A good answer reports a thought with -ని అనుకున్నాను, a guess with -ఏమోనని, a wish with -ఆలని and a piece of advice with -మని, keeping each thought's own tense inside the clause.",
   "use": [
    "అనుకున్నాను",
    "అనుకున్నాడు",
    "సలహా"
   ],
   "model": [
    "గత ఆదివారం ఒక చిన్న పొరపాటు జరిగింది. మేము ఆరు గంటలకు కలవాలని అనుకున్నాము. నేను సినిమా హాల్ దగ్గర అరగంట ఎదురు చూశాను, కానీ టామ్ రాలేదు. అతను నన్ను మరచిపోయాడేమోనని అనుకున్నాను. నాకు చాలా కోపం వచ్చింది. కానీ టామ్ ఆ సమయంలో మా ఇంటి దగ్గర ఉన్నాడు. మేము ఇంటి దగ్గర కలుస్తామని అతను అనుకున్నాడు. నేను ఇంట్లో నిద్రపోతున్నానేమోనని కూడా అనుకున్నాడు. ఆ రాత్రి అతను నాకు ఫోన్ చేశాడు. తప్పు తనదేనని చెప్పాడు. నిజానికి, తప్పు నాది కూడా. నేను స్థలం పేరు స్పష్టంగా చెప్పలేదు. ఇప్పుడు నాకు టామ్‌తో గొడవ పడాలని లేదు. వచ్చే ఆదివారం అతనితో కలిసి ఆ సినిమా చూడాలని ఉంది. మీరు ఎవరినైనా కలవాలంటే, సమయం మరియు స్థలం ముందే రాసి పంపమని నా సలహా. కోపం వస్తే, ముందు ఒక ప్రశ్న అడగమని కూడా నా సలహా.",
    "Moves from two guesses (-ఏమోనని) and a mistaken thought (-ని అనుకున్నాడు) to a report (-ని చెప్పాడు), a denied wish (-ఆలని లేదు), a wish (-ఆలని ఉంది) and advice (-మని)."
   ]
  }
 },
 {
  "level": "B2",
  "title": "ఉండవచ్చు, -నట్టు ఉంది: deduction and speculation",
  "goal": "Speculate about what may be true, what may have happened and what seems to be the case.",
  "can": [
   "Say 'may be, could be' with ఉండవచ్చు and కావచ్చు",
   "Say 'may have, could have' with the participle + ఉండవచ్చు (ఉపయోగించి ఉండవచ్చు)",
   "Draw a conclusion from evidence with -నట్టు / -నట్లు + ఉండు (ఉన్నట్లున్నావ్)"
  ],
  "words": [
   [
    "ఉండవచ్చు",
    "may be, could be",
    "v",
    "uṇḍavaccu"
   ],
   [
    "కావచ్చు",
    "may be, might become",
    "v",
    "kāvaccu"
   ],
   [
    "కారణం",
    "reason, cause",
    "n",
    "kāraṇaṁ"
   ],
   [
    "సంతోషంగా",
    "happy, happily",
    "adv",
    "santōṣaṅgā"
   ],
   [
    "ఆసక్తికరంగా",
    "interesting",
    "adv",
    "āsaktikaraṅgā"
   ],
   [
    "గుండీ",
    "button",
    "n",
    "guṇḍī"
   ],
   [
    "బలమైన",
    "strong",
    "adj",
    "balamaina"
   ],
   [
    "ముక్కు",
    "beak; nose",
    "n",
    "mukku"
   ],
   [
    "నిపుణుడు",
    "expert",
    "n",
    "nipuṇuḍu"
   ],
   [
    "వ్యాధి",
    "disease",
    "n",
    "vyādhi"
   ],
   [
    "పరుపు",
    "quilt, mattress",
    "n",
    "parupu"
   ],
   [
    "విలాసవంతమైన",
    "luxurious",
    "adj",
    "vilāsavantamaina"
   ],
   [
    "పురాతన",
    "antique, ancient",
    "adj",
    "purātana"
   ],
   [
    "భవనం",
    "building",
    "n",
    "bhavanaṁ"
   ]
  ],
  "grammar": {
   "title": "Deduction and speculation: may be, may have, seems",
   "summary": "A participle + ఉండవచ్చు says 'may have': ఒక ట్రైసెరాటాప్స్ దాని బలమైన ముక్కును ఆకును కత్తిరించడానికి ఉపయోగించి ఉండవచ్చు — A Triceratops could have used its strong beak to strip off the leaves.",
   "body": [
    "**-వచ్చు**, which you used for permission, also expresses possibility. On **ఉండు** 'be' and **అవు** 'become' it gives **ఉండవచ్చు** and **కావచ్చు** 'may be, could be': **మరో 2 దశాబ్దాలలో చైనా యొక్క GDP యునైటెడ్ స్టేట్స్ కంటే ఎక్కువగా ఉండవచ్చు** 'China's GDP could be larger than the United States within two decades'; **ఈ స్థానంలో అమరికతో, ఈ స్వేచ్ఛ అంతం కావచ్చు** 'With this arrangement in place, this freedom might end'. Context decides between 'may (allowed)' and 'may (possibly)'.",
    "For a guess about the **past** ('may have, could have'), put the main verb in the conjunctive participle (the **-ఇ** form of **తిని, వెళ్ళి**) and add **ఉండవచ్చు**: **ఉపయోగించి ఉండవచ్చు** 'could have used' in **ఒక ట్రైసెరాటాప్స్ దాని బలమైన ముక్కును ఆకును కత్తిరించడానికి ఉపయోగించి ఉండవచ్చు**; with a passive verb, **జోడించబడి ఉండవచ్చు** 'may have been added' in **అందువల్ల, కేవలం లేబుల్ వలే నోటేషన్ జోడించబడి ఉండవచ్చు** 'So, it is likely that the notation was added simply as a label'.",
    "A firmer conclusion uses **ఉంటుంది** in place of ఉండవచ్చు: **సంభవించి ఉంటుంది** 'was likely caused' in **ఈ వ్యాధిపై ఐరాస నిపుణుడైన డానియెల్లె లాంటాగ్నే మాట్లాడుతూ ఈ విస్ఫోటనం శాంతికాముకుల వల్ల సంభవించి ఉంటుందని పేర్కొన్నారు** 'Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers'. Here the expert's deduction is itself reported with **-ని**.",
    "To conclude from what you can see or hear, use a participle + **-నట్టు / -నట్లు** 'as if' + **ఉండు**: **ఉన్నట్లున్నావ్** 'you seem to be' in **నువ్వు చాలా సంతోషంగా ఉన్నట్లున్నావ్** 'You seem very happy'; **ఉన్నట్లు ఉంది** 'it seems' in **అది చాలా ఆసక్తికరంగా ఉన్నట్లు ఉంది** 'That sounds really interesting'. With a past participle it says 'must have': **నేను లావెక్కినట్టువున్నాను** 'I must have gained some weight', followed by the evidence **జిన్స్ గుండీను వేసుకోలేకపోతున్నాను** 'I can't fasten my jeans' button'."
   ],
   "ex": [
    [
     "నేను లావెక్కినట్టువున్నాను, జిన్స్ గుండీను వేసుకోలేకపోతున్నాను.",
     "nēnu lāvekkinaṭṭuvunnānu, jins guṇḍīnu vēsukōlēkapōtunnānu. — I must have gained some weight. My jeans' button is really tight."
    ],
    [
     "నువ్వు చాలా సంతోషంగా ఉన్నట్లున్నావ్",
     "nuvvu cālā santōṣaṅgā unnaṭlunnāv — You seem very happy."
    ],
    [
     "అది చాలా ఆసక్తికరంగా ఉన్నట్లు ఉంది",
     "adi cālā āsaktikaraṅgā unnaṭlu undi — That sounds really interesting."
    ],
    [
     "మరో 2 దశాబ్దాలలో చైనా యొక్క GDP యునైటెడ్ స్టేట్స్ కంటే ఎక్కువగా ఉండవచ్చు.",
     "marō 2 daśābdālalō cainā yokka GDP yunaiṭeḍ sṭēṭs kaṇṭē ekkuvagā uṇḍavaccu. — China's GDP could be larger than the United States within two decades."
    ],
    [
     "ఒక ట్రైసెరాటాప్స్ దాని బలమైన ముక్కును ఆకును కత్తిరించడానికి ఉపయోగించి ఉండవచ్చు.",
     "oka ṭraiserāṭāps dāni balamaina mukkunu ākunu kattiriñcaḍāniki upayōgiñci uṇḍavaccu. — A Triceratops could have used its strong beak to strip off the leaves."
    ],
    [
     "ఈ వ్యాధిపై ఐరాస నిపుణుడైన డానియెల్లె లాంటాగ్నే మాట్లాడుతూ ఈ విస్ఫోటనం శాంతికాముకుల వల్ల సంభవించి ఉంటుందని పేర్కొన్నారు.",
     "ī vyādhipai airāsa nipuṇuḍaina ḍāniyelle lāṇṭāgnē māṭlāḍutū ī visphōṭanaṁ śāntikāmukula valla sambhaviñci uṇṭundani pērkonnāru. — Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers."
    ]
   ],
   "drills": [
    [
     "Say in Telugu: You seem very happy.",
     [
      "నువ్వు చాలా సంతోషంగా ఉన్నట్లున్నావ్"
     ]
    ],
    [
     "Say in Telugu: That sounds really interesting.",
     [
      "అది చాలా ఆసక్తికరంగా ఉన్నట్లు ఉంది"
     ]
    ],
    [
     "Say in Telugu: China's GDP could be larger than the United States within two decades.",
     [
      "మరో 2 దశాబ్దాలలో చైనా యొక్క GDP యునైటెడ్ స్టేట్స్ కంటే ఎక్కువగా ఉండవచ్చు."
     ]
    ],
    [
     "Say in Telugu: A Triceratops could have used its strong beak to strip off the leaves.",
     [
      "ఒక ట్రైసెరాటాప్స్ దాని బలమైన ముక్కును ఆకును కత్తిరించడానికి ఉపయోగించి ఉండవచ్చు."
     ]
    ],
    [
     "Say in Telugu: So, it is likely that the notation was added simply as a label.",
     [
      "అందువల్ల, కేవలం లేబుల్ వలే నోటేషన్ జోడించబడి ఉండవచ్చు."
     ]
    ],
    [
     "Say in Telugu: I must have gained some weight; I can't fasten my jeans' button.",
     [
      "నేను లావెక్కినట్టువున్నాను, జిన్స్ గుండీను వేసుకోలేకపోతున్నాను."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "It may be the reason",
   "lines": [
    [
     "A",
     "ఏమైంది?",
     "ēmaindi? — What happened?"
    ],
    [
     "B",
     "నేను లావెక్కినట్టువున్నాను, జిన్స్ గుండీను వేసుకోలేకపోతున్నాను.",
     "nēnu lāvekkinaṭṭuvunnānu, jins guṇḍīnu vēsukōlēkapōtunnānu. — I must have gained some weight; I can't fasten my jeans' button."
    ],
    [
     "A",
     "పొగ తాగడం ఎప్పుడు ఆపేశావ్?",
     "poga tāgaḍaṁ eppuḍu āpēśāv? — When did you quit smoking?"
    ],
    [
     "B",
     "గత నెలలో.",
     "gata nelalō. — Last month."
    ],
    [
     "A",
     "పొగత్రాగడం మానేసినప్పుడు కొందరు బరువు పెరుగుతారు. అది కారణం కావచ్చు.",
     "pogatrāgaḍaṁ mānēsinappuḍu kondaru baruvu perugutāru. adi kāraṇaṁ kāvaccu. — Some people gain weight when they quit smoking. That may be the reason."
    ],
    [
     "B",
     "అవును, అది నిజం కావచ్చు.",
     "avunu, adi nijaṁ kāvaccu. — Yes, that may be true."
    ]
   ],
   "qs": [
    {
     "q": "What does B conclude from the jeans button?",
     "a": [
      "That he has gained weight",
      "he must have gained weight"
     ]
    },
    {
     "q": "What reason does A suggest?",
     "a": [
      "Quitting smoking",
      "B quit smoking last month"
     ]
    }
   ]
  },
  "text": {
   "title": "Bed and breakfasts",
   "kind": "Article",
   "paras": [
    [
     "నేడు అభివృద్ధి చెందిన దేశాల్లో, డీలక్స్ బెడ్ మరియు అల్పాహారాలను అందించడం ఒక విధమైన కళారూపంగా పెంచబడింది. అత్యధికంగా, B&Bలు ముఖ్యంగా 2 విషయాల మీద పోటీ పడుతున్నాయి: బెడ్డింగ్ మరియు బ్రేక్‌ఫాస్ట్.",
     "nēḍu abhivr̥ddhi cendina dēśāllō, ḍīlaks beḍ mariyu alpāhārālanu andiñcaḍaṁ oka vidhamaina kaḷārūpaṅgā peñcabaḍindi. atyadhikaṅgā, B&B-lu mukhyaṅgā 2 viṣayāla mīda pōṭī paḍutunnāyi: beḍḍiṅg mariyu brēkphāsṭ. — In developed countries today, providing deluxe bed and breakfasts has been raised to a sort of art-form. At the top end, B&Bs obviously compete mainly on two main things: bedding and breakfast."
    ],
    [
     "దీని ప్రకారం, అటువంటి అత్యుత్తమ సౌకర్యాలలో అత్యంత విలాసవంతమైన బెడ్డింగ్, బహుశా చేతితో తయారు చేసిన పరుపు లేదా పురాతన బెడ్ ని తీసుకోవడం మంచిది.",
     "dīni prakāraṁ, aṭuvaṇṭi atyuttama saukaryālalō atyanta vilāsavantamaina beḍḍiṅg, bahuśā cētitō tayāru cēsina parupu lēdā purātana beḍ ni tīsukōvaḍaṁ mañcidi. — Accordingly, at the finest such establishments one is apt to find the most luxurious bedding, maybe a handmade quilt or an antique bed."
    ],
    [
     "బ్రేక్‌ఫాస్ట్‌లో ఆ ప్రాంతం యొక్క సీజనల్ ఆహ్లాదాలు లేదా హోస్ట్ యొక్క స్పెషాలిటీ డిష్ ఉండవచ్చు. ఈ అమరిక పురాతన ఫర్నిషింగ్లు, మానిక్యూర్డ్ గ్రౌండ్స్ మరియు స్విమ్మింగ్ పూల్ తో ఒక చారిత్రాత్మక పాత భవనం కావచ్చు.",
     "brēkphāsṭ-lō ā prāntaṁ yokka sījanal āhlādālu lēdā hōsṭ yokka speṣāliṭī ḍiṣ uṇḍavaccu. ī amarika purātana pharniṣiṅglu, mānikyūrḍ grauṇḍs mariyu svimmiṅg pūl tō oka cāritrātmaka pāta bhavanaṁ kāvaccu. — Breakfast may include seasonal delights of the region or the host's speciality dish. The setting might be an historic old building with antique furnishings, manicured grounds and a swimming pool."
    ]
   ],
   "qs": [
    {
     "q": "What two things do top B&Bs mainly compete on?",
     "a": [
      "Bedding and breakfast",
      "bedding and breakfast"
     ]
    },
    {
     "q": "What may the breakfast include?",
     "a": [
      "Seasonal delights of the region or the host's speciality dish",
      "local seasonal food or the host's speciality"
     ]
    }
   ]
  }
 }
]);
