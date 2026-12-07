import { advBlock } from './_adv.js';

// Malayalam B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ML = advBlock('ml', 25, [
 {
  "level": "A2",
  "title": "എന്റേതാണ്, എന്റേതല്ല: whose is it?",
  "goal": "Say whose something is and describe people and things with -ആണ് and -അല്ല.",
  "can": [
   "Say whose something is: ആ കാർ എന്റേതാണ് (That car is mine)",
   "Deny ownership or a quality with -അല്ല: ഈ നിഘണ്ടു എന്റേതല്ല",
   "Describe a thing with an adjective + ആണ്: ഈ കസേര വളരെ ചെറുതാണ്"
  ],
  "words": [
   [
    "എന്റേതാണ്",
    "is mine",
    "phrase",
    "enṟētāṇ"
   ],
   [
    "എന്റേതല്ല",
    "is not mine",
    "phrase",
    "enṟētalla"
   ],
   [
    "അവന്റേതാണ്",
    "is his",
    "phrase",
    "avanṟētāṇ"
   ],
   [
    "അവളുടെതാണ്",
    "is hers",
    "phrase",
    "avaḷuṭetāṇ"
   ],
   [
    "ടോമിന്റെതാണ്",
    "is Tom's",
    "phrase",
    "ṭōminṟetāṇ"
   ],
   [
    "നിങ്ങളുടെതാണ്",
    "is yours",
    "phrase",
    "niṅṅaḷuṭetāṇ"
   ],
   [
    "ഞങ്ങളുടെതാണ്",
    "is ours",
    "phrase",
    "ñaṅṅaḷuṭetāṇ"
   ],
   [
    "നിഘണ്ടു",
    "dictionary",
    "n",
    "nighaṇṭu"
   ],
   [
    "പേനകൾ",
    "pens",
    "n",
    "pēnakaḷ"
   ],
   [
    "ചെറുതാണ്",
    "is small",
    "adj",
    "ceṟutāṇ"
   ],
   [
    "വലുതല്ല",
    "is not big",
    "adj",
    "valutalla"
   ],
   [
    "ഭാഗ്യവാനാണ്",
    "is lucky (of a man)",
    "adj",
    "bhāgyavānāṇ"
   ],
   [
    "ഇരുട്ടാണ്",
    "it is dark",
    "phrase",
    "iruṭṭāṇ"
   ]
  ],
  "grammar": {
   "title": "Possessive “mine, his, Tom's” and describing with ആണ് / അല്ല",
   "summary": "A possessive word becomes “mine, his” when it ends in -ത് and is joined to ആണ്: ആ കാർ എന്റേതാണ് (ā kār enṟētāṇ — That car is mine).",
   "body": [
    "You already know the possessives **എന്റെ** (my), **അവന്റെ** (his), **അവളുടെ** (her) and **നിങ്ങളുടെ** (your), which stand before a noun, as in എന്റെ കാര്‍ എവിടെയാണ്? (Where is my car?). To say “mine” or “his” with no noun after it, the attested sentences use a form ending in **-ത്** “the one of” joined to **ആണ്**: ആ കാർ **എന്റേതാണ്** (That car is mine), ഈ പേനകൾ **അവന്റേതാണ്** (These pens are his).",
    "The same pattern works with a name and with plural owners: അത് **ടോമിന്റെതാണ്** (That's Tom's), ഇത് **ഞങ്ങളുടെതാണ്** (This is ours), ഇത് **നിങ്ങളുടെതാണ്** (It's yours), അത് **അവളുടെതാണ്** (That's hers).",
    "To deny, replace ആണ് with **അല്ല** and join it to the word: ഈ നിഘണ്ടു **എന്റേതല്ല** (This dictionary isn't mine). Describing words behave the same way: ആ മുറി അത്ര **വലുതല്ല** (That room is not very large), ഇത് തണുത്തതല്ല (This is not cool).",
    "To describe, put the describing word before **ആണ്**: ഈ കസേര വളരെ **ചെറുതാണ്** (This chair is too small), ടോം വളരെ **ഭാഗ്യവാനാണ്** (Tom is quite lucky). The pointing words **ഈ** (this) and **ആ** (that) come before the noun, as in ഈ പേനകൾ and ആ മുറി. A subject is not always needed: പുറത്ത് **ഇരുട്ടാണ്** simply means “It is dark outside”."
   ],
   "ex": [
    [
     "ആ കാർ എന്റേതാണ്.",
     "ā kār enṟētāṇ. — That car is mine."
    ],
    [
     "ഈ പേനകൾ അവന്റേതാണ്.",
     "ī pēnakaḷ avanṟētāṇ. — These pens are his."
    ],
    [
     "അത് ടോമിന്റെതാണ്.",
     "at ṭōminṟetāṇ. — That's Tom's."
    ],
    [
     "ഈ നിഘണ്ടു എന്റേതല്ല.",
     "ī nighaṇṭu enṟētalla. — This dictionary isn't mine."
    ],
    [
     "ആ മുറി അത്ര വലുതല്ല.",
     "ā muṟi atra valutalla. — That room is not very large."
    ],
    [
     "ഈ കസേര വളരെ ചെറുതാണ്.",
     "ī kasēra vaḷare ceṟutāṇ. — This chair is too small."
    ]
   ],
   "drills": [
    [
     "Say in Malayalam: That car is mine.",
     [
      "ആ കാർ എന്റേതാണ്"
     ]
    ],
    [
     "Say in Malayalam: This dictionary isn't mine.",
     [
      "ഈ നിഘണ്ടു എന്റേതല്ല"
     ]
    ],
    [
     "Say in Malayalam: These pens are his.",
     [
      "ഈ പേനകൾ അവന്റേതാണ്"
     ]
    ],
    [
     "Say in Malayalam: This is ours.",
     [
      "ഇത് ഞങ്ങളുടെതാണ്"
     ]
    ],
    [
     "Say in Malayalam: It is dark outside.",
     [
      "പുറത്ത് ഇരുട്ടാണ്"
     ]
    ],
    [
     "Say in Malayalam: That's hers.",
     [
      "അത് അവളുടെതാണ്"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Whose is this?",
   "lines": [
    [
     "A",
     "ഇതു നിന്റെ പേനയാണോ?",
     "itu ninṟe pēnayāṇō? — Is this your pen?"
    ],
    [
     "B",
     "അല്ല, ഈ പേനകൾ അവന്റേതാണ്.",
     "alla, ī pēnakaḷ avanṟētāṇ. — No, these pens are his."
    ],
    [
     "A",
     "അതൊരു നിഘണ്ടുവാണ്. ഇത് നിങ്ങളുടെതാണ്.",
     "atoru nighaṇṭuvāṇ. it niṅṅaḷuṭetāṇ. — It's a dictionary. It's yours."
    ],
    [
     "B",
     "ഈ നിഘണ്ടു എന്റേതല്ല. അത് ടോമിന്റെതാണ്.",
     "ī nighaṇṭu enṟētalla. at ṭōminṟetāṇ. — This dictionary isn't mine. That's Tom's."
    ],
    [
     "A",
     "ഈ കസേര വളരെ ചെറുതാണ്.",
     "ī kasēra vaḷare ceṟutāṇ. — This chair is too small."
    ],
    [
     "B",
     "ആ മുറി അത്ര വലുതല്ല.",
     "ā muṟi atra valutalla. — That room is not very large."
    ],
    [
     "A",
     "പുറത്ത് ഇരുട്ടാണ്.",
     "puṟatt iruṭṭāṇ. — It is dark outside."
    ],
    [
     "B",
     "ആ കാർ എന്റേതാണ്. ഞങ്ങളുടെ കൂടെ വരൂ.",
     "ā kār enṟētāṇ. ñaṅṅaḷuṭe kūṭe varū. — That car is mine. Come along with us."
    ]
   ],
   "qs": [
    {
     "q": "Whose are the pens?",
     "a": [
      "His",
      "They are his"
     ]
    },
    {
     "q": "Who does the dictionary belong to?",
     "a": [
      "Tom",
      "It is Tom's"
     ]
    },
    {
     "q": "What is wrong with the chair?",
     "a": [
      "It is too small",
      "too small"
     ]
    }
   ]
  },
  "text": {
   "title": "Emily's family and things",
   "kind": "Story",
   "paras": [
    [
     "എന്റെ പേര് എമിലി. എന്റെ അമ്മ പാവമാ. എന്റെ അച്ഛൻ ഒരു ബാങ്ക് ക്ലാർക്കാണ്.",
     "enṟe pēr emili. enṟe amma pāvamā. enṟe acchan oru bāṅk klārkkāṇ. — My name is Emily. My mother is a kind soul. My father is a bank clerk."
    ],
    [
     "ഇതെന്റെ നായയാണ്. ആ കാർ എന്റേതാണ്, പക്ഷേ ആ മുറി അത്ര വലുതല്ല.",
     "itenṟe nāyayāṇ. ā kār enṟētāṇ, pakṣē ā muṟi atra valutalla. — This dog is mine. That car is mine, but that room is not very large."
    ],
    [
     "ഇന്ന് തിങ്കളാഴ്ചയാണ്. പുറത്ത് ഇരുട്ടാണ്. നാളെ മഴ പെയ്യുമോ?",
     "inn tiṅkaḷāḻcayāṇ. puṟatt iruṭṭāṇ. nāḷe maḻa peyyumō? — Today is Monday. It is dark outside. Will it rain tomorrow?"
    ]
   ],
   "qs": [
    {
     "q": "What does Emily's father do?",
     "a": [
      "He is a bank clerk",
      "bank clerk"
     ]
    },
    {
     "q": "What does Emily say about the room?",
     "a": [
      "It is not very large",
      "not very big"
     ]
    },
    {
     "q": "What day is it?",
     "a": [
      "Monday"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe a few things around you: say which ones are yours, which belong to other people, and which are not yours, and describe one of them.",
   "sub": "A good answer uses എന്റേതാണ് and എന്റേതല്ല, names at least one other owner (അവന്റേതാണ്, ടോമിന്റെതാണ്) and describes one thing with an adjective + ആണ് or അല്ല.",
   "use": [
    "എന്റേതാണ്",
    "എന്റേതല്ല",
    "ടോമിന്റെതാണ്"
   ],
   "model": [
    "ആ കാർ എന്റേതാണ്. ഈ നിഘണ്ടു എന്റേതല്ല. അത് ടോമിന്റെതാണ്. ഈ പേനകൾ അവന്റേതാണ്. ഈ കസേര വളരെ ചെറുതാണ്.",
    "The model contrasts mine / not mine, names two other owners and adds a description."
   ]
  }
 },
 {
  "level": "B1",
  "title": "… എന്ന് പറഞ്ഞു: reporting speech and thoughts",
  "goal": "Report what someone said, asked or thinks with the quotative എന്ന്.",
  "can": [
   "Report a statement or thought with … എന്ന് പറഞ്ഞു / വിചാരിക്കുന്നു / കരുതുന്നു",
   "Report a question with -ഓ എന്ന് ചോദിച്ചു",
   "Recognise news-style reports with -ആണെന്ന്, -ഇല്ലെന്ന് and -തായി പറഞ്ഞു"
  ],
  "words": [
   [
    "എന്ന്",
    "that (quotative marker)",
    "particle",
    "enn"
   ],
   [
    "വിചാരിക്കുന്നു",
    "think",
    "v",
    "vicārikkunnu"
   ],
   [
    "കരുതുന്നു",
    "think, consider",
    "v",
    "karutunnu"
   ],
   [
    "വിശ്വസിക്കുന്നു",
    "believe",
    "v",
    "viśvasikkunnu"
   ],
   [
    "ചോദിച്ചു",
    "asked",
    "v",
    "cōdiccu"
   ],
   [
    "മേരിയോട്",
    "to Mary",
    "n",
    "mēriyōṭ"
   ],
   [
    "എന്നോട്",
    "to me",
    "phrase",
    "ennōṭ"
   ],
   [
    "ജീവിതകഥ",
    "life story",
    "n",
    "jīvitakatha"
   ],
   [
    "അറിയിച്ചു",
    "announced, informed",
    "v",
    "aṟiyiccu"
   ],
   [
    "ശാസ്ത്രജ്ഞർ",
    "scientists",
    "n",
    "śāstrajñar"
   ],
   [
    "നിയമങ്ങള്‍",
    "rules",
    "n",
    "niyamaṅṅaḷ"
   ],
   [
    "പറയുന്നു",
    "say",
    "v",
    "paṟayunnu"
   ],
   [
    "വേണമോ",
    "whether (one) wants",
    "v",
    "vēṇamō"
   ],
   [
    "തമ്മില്‍",
    "with each other",
    "adv",
    "tammil"
   ]
  ],
  "grammar": {
   "title": "Reporting speech, questions and thoughts with എന്ന്",
   "summary": "Put the reported clause first, then എന്ന്, then the verb of saying or thinking: നിങ്ങൾ വീട്ടിലേക്കു പോകണം എന്ന് ഞാൻ കരുതുന്നു (niṅṅaḷ vīṭṭilēkku pōkaṇaṁ enn ñān karutunnu — I think you should go home).",
   "body": [
    "Malayalam reports speech and thought with the quotative **എന്ന്**. The reported clause comes first, keeps its own verb, and the verb of saying or thinking comes last, as the language's subject–object–verb order predicts: നിങ്ങള്‍ക്ക് നിയമങ്ങള്‍ അറിയാം **എന്ന്** ഞാന്‍ **വിചാരിക്കുന്നു** (I think you know the rules). Swap the last verb to change the meaning: **വിശ്വസിക്കുന്നു** (believe), **കരുതുന്നു** (think, consider).",
    "എന്ന് often fuses with the word before it. After ആണ് it gives **-ആണെന്ന്**: സ്ഫോടനം വളരെ **വലുതാണെന്ന്** ശാസ്ത്രജ്ഞർ പറയുന്നു (Scientists say the explosion was massive). After ഇല്ല it gives **-ഇല്ലെന്ന്**: സുനാമി സൂചനകളൊന്നുമില്ലെന്ന് … കേന്ദ്രം **അറിയിച്ചു** (the centre announced there was no tsunami indication).",
    "To report a question, keep the question ending **-ഓ** on the reported verb and add എന്ന് + **ചോദിച്ചു**. The person asked takes **-ഓട്**: എന്തെങ്കിലും കുടിക്കാൻ **വേണമോ** എന്ന് ടോം **മേരിയോട്** ചോദിച്ചു (Tom asked Mary if she wanted something to drink). The same -ഓട് marks the hearer of പറഞ്ഞു: ടോം അവന്‍റെ ജീവിതകഥ **എന്നോട്** പറഞ്ഞു.",
    "News reports also use **-തായി** + പറഞ്ഞു to report a fact: മൃതശരീരം ഒരു ദിവസമായി അവിടെതന്നെ **ഉണ്ടായിരുന്നതായി** പോലീസ് പറഞ്ഞു (Police said the body had been there for about a day). A direct quotation simply stands before the speaker and പറഞ്ഞു: “ഞങ്ങൾ എല്ലാവരും ശരിക്കും ഞെട്ടിപ്പോയി,” അമ്മ പറഞ്ഞു."
   ],
   "ex": [
    [
     "നിങ്ങള്‍ക്ക് നിയമങ്ങള്‍ അറിയാം എന്ന് ഞാന്‍ വിചാരിക്കുന്നു.",
     "niṅṅaḷkk niyamaṅṅaḷ aṟiyāṁ enn ñān vicārikkunnu. — I think you know the rules."
    ],
    [
     "നിങ്ങൾ വീട്ടിലേക്കു പോകണം എന്ന് ഞാൻ കരുതുന്നു.",
     "niṅṅaḷ vīṭṭilēkku pōkaṇaṁ enn ñān karutunnu. — I think you should go home."
    ],
    [
     "എന്തെങ്കിലും കുടിക്കാൻ വേണമോ എന്ന് ടോം മേരിയോട് ചോദിച്ചു.",
     "enteṅkiluṁ kuṭikkān vēṇamō enn ṭōṁ mēriyōṭ cōdiccu. — Tom asked Mary if she wanted something to drink."
    ],
    [
     "കൂട്ടിയിടിയാലുള്ള സ്ഫോടനം വളരെ വലുതാണെന്ന് ശാസ്ത്രജ്ഞർ പറയുന്നു.",
     "kūṭṭiyiṭiyāluḷḷa sphōṭanaṁ vaḷare valutāṇenn śāstrajñar paṟayunnu. — Scientists say the explosion caused by the collision was massive."
    ],
    [
     "കാണപ്പെട്ട മൃതശരീരം ഒരു ദിവസമായി അവിടെതന്നെ ഉണ്ടായിരുന്നതായി പോലീസ് പറഞ്ഞു.",
     "kāṇappeṭṭa mr̥taśarīraṁ oru divasamāyi aviṭetanne uṇṭāyirunnatāyi pōlīs paṟaññu. — Police said that the body appeared to have been there for about a day."
    ],
    [
     "“ഞങ്ങൾ എല്ലാവരും ശരിക്കും ഞെട്ടിപ്പോയി,” അമ്മ പറഞ്ഞു.",
     "“ñaṅṅaḷ ellāvaruṁ śarikkuṁ ñeṭṭippōyi,” amma paṟaññu. — “We were all simply in shock,” the mother said."
    ]
   ],
   "drills": [
    [
     "Say in Malayalam: I think you know the rules.",
     [
      "നിങ്ങള്‍ക്ക് നിയമങ്ങള്‍ അറിയാം എന്ന് ഞാന്‍ വിചാരിക്കുന്നു"
     ]
    ],
    [
     "Say in Malayalam, using കരുതുന്നു: I think you should go home.",
     [
      "നിങ്ങൾ വീട്ടിലേക്കു പോകണം എന്ന് ഞാൻ കരുതുന്നു"
     ]
    ],
    [
     "Say in Malayalam: I believe you know Tom.",
     [
      "നിങ്ങള്‍ക്ക് ടോമിനെ അറിയാം എന്ന് ഞാന്‍ വിശ്വസിക്കുന്നു"
     ]
    ],
    [
     "Say in Malayalam: I think we should talk.",
     [
      "നമ്മള്‍ തമ്മില്‍ സംസാരിക്കണം എന്ന് ഞാന്‍ വിചാരിക്കുന്നു"
     ]
    ],
    [
     "Say in Malayalam: Tom told me his life story.",
     [
      "ടോം അവന്‍റെ ജീവിതകഥ എന്നോട് പറഞ്ഞു"
     ]
    ],
    [
     "Report the question in Malayalam: Tom asked Mary if she wanted something to drink.",
     [
      "എന്തെങ്കിലും കുടിക്കാൻ വേണമോ എന്ന് ടോം മേരിയോട് ചോദിച്ചു"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What Tom said",
   "lines": [
    [
     "A",
     "ടോം അവന്‍റെ ജീവിതകഥ എന്നോട് പറഞ്ഞു.",
     "ṭōṁ avanṟe jīvitakatha ennōṭ paṟaññu. — Tom told me his life story."
    ],
    [
     "B",
     "ശരിക്കും?",
     "śarikkuṁ? — Really?"
    ],
    [
     "A",
     "നമ്മള്‍ തമ്മില്‍ സംസാരിക്കണം എന്ന് ഞാന്‍ വിചാരിക്കുന്നു.",
     "nammaḷ tammil saṁsārikkaṇaṁ enn ñān vicārikkunnu. — I think we should talk."
    ],
    [
     "B",
     "നിങ്ങള്‍ക്ക് ടോമിനെ അറിയാം എന്ന് ഞാന്‍ വിശ്വസിക്കുന്നു.",
     "niṅṅaḷkk ṭōmine aṟiyāṁ enn ñān viśvasikkunnu. — I believe you know Tom."
    ],
    [
     "A",
     "അവൻ സത്യം പറഞ്ഞു. എനിക്ക് ഉറപ്പാണ്.",
     "avan satyaṁ paṟaññu. enikk uṟappāṇ. — He told the truth. I am sure."
    ],
    [
     "B",
     "നിങ്ങൾ വീട്ടിലേക്കു പോകണം എന്ന് ഞാൻ കരുതുന്നു.",
     "niṅṅaḷ vīṭṭilēkku pōkaṇaṁ enn ñān karutunnu. — I think you should go home."
    ],
    [
     "A",
     "നാളെ വീണ്ടും വരൂ.",
     "nāḷe vīṇṭuṁ varū. — Come again tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom tell speaker A?",
     "a": [
      "His life story",
      "the story of his life"
     ]
    },
    {
     "q": "What is A sure about?",
     "a": [
      "That Tom told the truth",
      "Tom told the truth"
     ]
    },
    {
     "q": "What does B think A should do?",
     "a": [
      "Go home"
     ]
    }
   ]
  },
  "text": {
   "title": "News in brief",
   "kind": "Article",
   "paras": [
    [
     "കൂട്ടിയിടിയാലുള്ള സ്ഫോടനം വളരെ വലുതാണെന്ന് ശാസ്ത്രജ്ഞർ പറയുന്നു. സുനാമി സൂചനകളൊന്നുമില്ലെന്ന് പസഫിക് സുനാമി മുന്നറിയിപ്പ് കേന്ദ്രം അറിയിച്ചു.",
     "kūṭṭiyiṭiyāluḷḷa sphōṭanaṁ vaḷare valutāṇenn śāstrajñar paṟayunnu. sunāmi sūcanakaḷonnumillenn pasaphik sunāmi munnaṟiyipp kēndraṁ aṟiyiccu. — Scientists say the explosion caused by the collision was massive. The Pacific Tsunami Warning Center announced that there was no tsunami indication."
    ],
    [
     "ഫയർ റെസ്ക്യൂ സേനാംഗങ്ങൾ രാത്രി 11:35 ഓടെ തീ കെടുത്തി. “ഞങ്ങൾ എല്ലാവരും ശരിക്കും ഞെട്ടിപ്പോയി,” അമ്മ പറഞ്ഞു.",
     "phayar ṟeskyū sēnāṁgaṅṅaḷ rātri 11:35 ōṭe tī keṭutti. “ñaṅṅaḷ ellāvaruṁ śarikkuṁ ñeṭṭippōyi,” amma paṟaññu. — Fire rescue crews put out the fire by 11:35 pm. “We were all simply in shock,” the mother said."
    ],
    [
     "കാണപ്പെട്ട മൃതശരീരം ഒരു ദിവസമായി അവിടെതന്നെ ഉണ്ടായിരുന്നതായി പോലീസ് പറഞ്ഞു. പ്രഖ്യാപനത്തെ യുഎസ് പ്രസിഡന്റ് ജോർജ്ജ് ഡബ്ല്യു ബുഷ് സ്വാഗതം ചെയ്തു.",
     "kāṇappeṭṭa mr̥taśarīraṁ oru divasamāyi aviṭetanne uṇṭāyirunnatāyi pōlīs paṟaññu. prakhyāpanatte yu'es prasiḍanṟ jōrjj ḍablyu buṣ svāgataṁ ceytu. — Police said that the body appeared to have been there for about a day. U.S. President George W. Bush welcomed the announcement."
    ]
   ],
   "qs": [
    {
     "q": "What do scientists say about the explosion?",
     "a": [
      "It was massive",
      "very big"
     ]
    },
    {
     "q": "What did the tsunami warning centre announce?",
     "a": [
      "There was no sign of a tsunami",
      "no tsunami indication"
     ]
    },
    {
     "q": "By what time was the fire put out?",
     "a": [
      "11:35 pm",
      "by 11:35"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "പോയിട്ടുണ്ട്, പോയതേയുള്ളൂ: experiences and recent results",
  "goal": "Talk about experiences, things not done yet, things just done and how long it has been since something happened.",
  "can": [
   "Say what you have and have not done with -ഇട്ടുണ്ട് / -ഇട്ടില്ല and ഇതുവരെ",
   "Say you have just done something with -അതേയുള്ളൂ",
   "Say how long it has been with -ഇട്ട് … ആയി"
  ],
  "words": [
   [
    "പോയിട്ടുണ്ട്",
    "have been (to)",
    "v",
    "pōyiṭṭuṇṭ"
   ],
   [
    "ചെയ്തിട്ടില്ല",
    "has not done",
    "v",
    "ceytiṭṭilla"
   ],
   [
    "ഇതുവരെ",
    "yet, so far",
    "adv",
    "ituvare"
   ],
   [
    "എത്തിയതേയുള്ളൂ",
    "have just arrived",
    "v",
    "ettiyatēyuḷḷū"
   ],
   [
    "പോയതേയുള്ളൂ",
    "have just gone",
    "v",
    "pōyatēyuḷḷū"
   ],
   [
    "മരിച്ചിട്ട്",
    "since (someone) died",
    "v",
    "maricciṭṭ"
   ],
   [
    "സന്ദര്‍ശിച്ചിട്ട്",
    "since visiting",
    "v",
    "sandarśicciṭṭ"
   ],
   [
    "കുറെ",
    "quite a lot, a long (time)",
    "adv",
    "kuṟe"
   ],
   [
    "നാളായി",
    "it has been days",
    "phrase",
    "nāḷāyi"
   ],
   [
    "അമ്മൂമ്മയെ",
    "grandmother (object)",
    "n",
    "ammūmmaye"
   ],
   [
    "പോസ്റ്റോഫീസില്‍",
    "at the post office",
    "n",
    "pōsṟṟōphīsil"
   ],
   [
    "താമസിച്ചിരുന്നു",
    "had lived, used to live",
    "v",
    "tāmasiccirunnu"
   ],
   [
    "കണ്ടിട്ടുണ്ടാവുമോ",
    "might (they) have seen?",
    "v",
    "kaṇṭiṭṭuṇṭāvumō"
   ],
   [
    "തീർത്തോ",
    "have (you) finished?",
    "v",
    "tīrttō"
   ]
  ],
  "grammar": {
   "title": "Experience and recent results: -ഇട്ടുണ്ട്, -അതേയുള്ളൂ, -ഇട്ട് … ആയി",
   "summary": "Join -ഇട്ട് and ഉണ്ട് to the verb to talk about experience: ഞാന്‍ റോമില്‍ പോയിട്ടുണ്ട് (ñān ṟōmil pōyiṭṭuṇṭ — I have been to Rome).",
   "body": [
    "For experience (“have ever done”), Malayalam adds **-ഇട്ട്** to the past form and then **ഉണ്ട്** “there is”: പോയി → **പോയിട്ടുണ്ട്**, as in ഞാന്‍ റോമില്‍ പോയിട്ടുണ്ട് (I have been to Rome). The negative replaces ഉണ്ട് with ഇല്ല, giving **-ഇട്ടില്ല**; negation is a suffix on the verb. With **ഇതുവരെ** “yet” it means “not yet”: ടോം ഇതുവരെ അത് **ചെയ്തിട്ടില്ല** (Tom has not yet done that).",
    "For something just done, the attested form is the past adjective form + **-ഏ** + **ഉള്ളൂ** “only”: **എത്തിയതേയുള്ളൂ** (have just got back), **പോയതേയുള്ളൂ** (have just been). It usually comes with ഇപ്പോൾ “now”: ഞാന്‍ ഇപ്പോള്‍ പോസ്റ്റോഫീസില്‍ പോയതേയുള്ളൂ (I've just been to the post office).",
    "To say how long it has been since something happened, use **-ഇട്ട്** + a length of time + **ആയി** “has become”: അവൾ **മരിച്ചിട്ട്** പത്ത് വർഷങ്ങൾ ആയി (She has been dead for ten years). ആയി often joins the time word: ഞാന്‍ എന്റെ അമ്മൂമ്മയെ **സന്ദര്‍ശിച്ചിട്ട്** കുറെ **നാളായി** (It's been a long time since I visited my grandmother).",
    "Questions add **-ഓ**: നീ അത് **തീർത്തോ**? (Have you finished it?), അവർ നമ്മളെ **കണ്ടിട്ടുണ്ടാവുമോ**? (Have they seen us?). For a completed stretch of life in the past, the attested sentence uses **-ഇരുന്നു**: ഞങ്ങള്‍ ആറ് വര്ഷം ഒസകയില്‍ **താമസിച്ചിരുന്നു** (We lived in Osaka for six years)."
   ],
   "ex": [
    [
     "ഞാന്‍ റോമില്‍ പോയിട്ടുണ്ട്.",
     "ñān ṟōmil pōyiṭṭuṇṭ. — I have been to Rome."
    ],
    [
     "ടോം ഇതുവരെ അത് ചെയ്തിട്ടില്ല.",
     "ṭōṁ ituvare at ceytiṭṭilla. — Tom has not yet done that."
    ],
    [
     "ഞാന്‍ ഇപ്പോള്‍ പോസ്റ്റോഫീസില്‍ പോയതേയുള്ളൂ.",
     "ñān ippōḷ pōsṟṟōphīsil pōyatēyuḷḷū. — I've just been to the post office."
    ],
    [
     "ഞാൻ ഇപ്പോൾ തിരിച്ച് എത്തിയതേയുള്ളൂ.",
     "ñān ippōḷ tiricc ettiyatēyuḷḷū. — I just got back."
    ],
    [
     "അവൾ മരിച്ചിട്ട് പത്ത് വർഷങ്ങൾ ആയി.",
     "avaḷ maricciṭṭ patt varṣaṅṅaḷ āyi. — She has been dead for ten years."
    ],
    [
     "ഞാന്‍ എന്റെ അമ്മൂമ്മയെ സന്ദര്‍ശിച്ചിട്ട് കുറെ നാളായി.",
     "ñān enṟe ammūmmaye sandarśicciṭṭ kuṟe nāḷāyi. — It's been a long time since I visited my grandmother."
    ]
   ],
   "drills": [
    [
     "Say in Malayalam: I have been to Rome.",
     [
      "ഞാന്‍ റോമില്‍ പോയിട്ടുണ്ട്"
     ]
    ],
    [
     "Say in Malayalam: Tom has not yet done that.",
     [
      "ടോം ഇതുവരെ അത് ചെയ്തിട്ടില്ല"
     ]
    ],
    [
     "Say in Malayalam: I just got back.",
     [
      "ഞാൻ ഇപ്പോൾ തിരിച്ച് എത്തിയതേയുള്ളൂ"
     ]
    ],
    [
     "Say in Malayalam: She has been dead for ten years.",
     [
      "അവൾ മരിച്ചിട്ട് പത്ത് വർഷങ്ങൾ ആയി"
     ]
    ],
    [
     "Ask a friend (നീ) in Malayalam: Have you finished it?",
     [
      "നീ അത് തീർത്തോ"
     ]
    ],
    [
     "Say in Malayalam: It's been a long time since I visited my grandmother.",
     [
      "ഞാന്‍ എന്റെ അമ്മൂമ്മയെ സന്ദര്‍ശിച്ചിട്ട് കുറെ നാളായി"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Back again",
   "lines": [
    [
     "A",
     "നീ എവിടെയായിരുന്നു?",
     "nī eviṭeyāyirunnu? — Where were you?"
    ],
    [
     "B",
     "ഞാൻ ഇപ്പോൾ തിരിച്ച് എത്തിയതേയുള്ളൂ.",
     "ñān ippōḷ tiricc ettiyatēyuḷḷū. — I just got back."
    ],
    [
     "A",
     "നീ അത് തീർത്തോ?",
     "nī at tīrttō? — Have you finished it?"
    ],
    [
     "B",
     "ടോം ഇതുവരെ അത് ചെയ്തിട്ടില്ല.",
     "ṭōṁ ituvare at ceytiṭṭilla. — Tom hasn't done that yet."
    ],
    [
     "A",
     "ഞാന്‍ ഇപ്പോള്‍ പോസ്റ്റോഫീസില്‍ പോയതേയുള്ളൂ.",
     "ñān ippōḷ pōsṟṟōphīsil pōyatēyuḷḷū. — I've just been to the post office."
    ],
    [
     "B",
     "ഞാന്‍ എന്റെ അമ്മൂമ്മയെ സന്ദര്‍ശിച്ചിട്ട് കുറെ നാളായി.",
     "ñān enṟe ammūmmaye sandarśicciṭṭ kuṟe nāḷāyi. — It's been a long time since I visited my grandmother."
    ],
    [
     "A",
     "ഞങ്ങളുടെ കൂടെ വരൂ.",
     "ñaṅṅaḷuṭe kūṭe varū. — Come along with us."
    ]
   ],
   "qs": [
    {
     "q": "Who has not done the task yet?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Where has A just been?",
     "a": [
      "The post office",
      "to the post office"
     ]
    },
    {
     "q": "Whom has B not visited for a long time?",
     "a": [
      "B's grandmother",
      "grandmother"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note (80–100 words) about your experiences: a place you have been, somewhere you lived, something you have just done and someone you have not seen for a long time.",
   "sub": "A good answer uses -ഇട്ടുണ്ട് for experience, -അതേയുള്ളൂ for something just done and -ഇട്ട് … ആയി for how long it has been.",
   "use": [
    "പോയിട്ടുണ്ട്",
    "സന്ദര്‍ശിച്ചിട്ട്",
    "പോയതേയുള്ളൂ"
   ],
   "model": [
    "ഞാൻ ഒരിക്കൽ റോമിൽ പോയിട്ടുണ്ട്. അവിടെ ഞാൻ പല പഴയ കെട്ടിടങ്ങളും കണ്ടു. പക്ഷേ ഞാൻ ഇതുവരെ പാരീസിൽ പോയിട്ടില്ല. ഞാൻ ചെറുപ്പത്തിൽ ജപ്പാനിൽ ആയിരുന്നു. ഞങ്ങൾ ആറ് വർഷം ഒസാക്കയിൽ താമസിച്ചിരുന്നു. അച്ഛൻ അവിടെ ഒരു കമ്പനിയിൽ ജോലി ചെയ്തിരുന്നു. അവിടെ എനിക്ക് നല്ല കൂട്ടുകാർ ഉണ്ടായിരുന്നു. ഞാൻ കുറച്ച് ജാപ്പനീസ് പഠിച്ചിട്ടുണ്ട്, പക്ഷേ ഇപ്പോൾ പലതും മറന്നു. ഇപ്പോൾ ഞാൻ കേരളത്തിൽ താമസിക്കുന്നു. ഇന്ന് ഞാൻ എന്റെ അമ്മൂമ്മയ്ക്ക് ഒരു കത്ത് എഴുതി. ഞാൻ ഇപ്പോൾ പോസ്റ്റോഫീസിൽ പോയതേയുള്ളൂ. ഞാൻ എന്റെ അമ്മൂമ്മയെ സന്ദര്‍ശിച്ചിട്ട് കുറെ നാളായി. അമ്മൂമ്മ വളരെ ദൂരെ ഒരു ചെറിയ ഗ്രാമത്തിൽ ആണ് താമസിക്കുന്നത്. ഞങ്ങൾ തമ്മിൽ കണ്ടിട്ട് രണ്ട് വർഷമായി. അടുത്ത മാസം എനിക്ക് അവധി ഉണ്ട്. അപ്പോൾ ഞാൻ ആ ഗ്രാമത്തിൽ പോകും. ഞാൻ ട്രെയിൻ ടിക്കറ്റ് വാങ്ങിയിട്ടുണ്ട്. അമ്മൂമ്മയെ കാണാൻ എനിക്ക് വളരെ ആഗ്രഹമുണ്ട്.",
    "The model moves from experience to a past period, a just-finished action and the time since a visit."
   ]
  }
 },
 {
  "level": "B1",
  "title": "ചെന്നപ്പോൾ, എത്തിച്ചേര്‍ന്നയുടന്‍: when, as soon as, after",
  "goal": "Narrate past events in order with clauses for when, whenever, as soon as, before and after.",
  "can": [
   "Say when something happened with -അപ്പോൾ and -ഉമ്പോൾ",
   "Say as soon as with -ഉടൻ",
   "Order events with … കഴിഞ്ഞ്, ശേഷം and മുമ്പ്"
  ],
  "words": [
   [
    "ചെന്നപ്പോൾ",
    "when (someone) went",
    "v",
    "cennappōḷ"
   ],
   [
    "അവിടെയായിരുന്നപ്പോള്‍",
    "when (someone) was there",
    "phrase",
    "aviṭeyāyirunnappōḷ"
   ],
   [
    "വിളിക്കുമ്പോഴും",
    "whenever (someone) calls",
    "v",
    "viḷikkumpōḻuṁ"
   ],
   [
    "എത്തിച്ചേര്‍ന്നയുടന്‍",
    "as soon as (someone) reached",
    "v",
    "etticcērnnayuṭan"
   ],
   [
    "കണ്ടതായി",
    "having seen",
    "v",
    "kaṇṭatāyi"
   ],
   [
    "ഓര്‍ക്കുന്നു",
    "remember",
    "v",
    "ōrkkunnu"
   ],
   [
    "അടച്ചിരുന്നു",
    "had been closed",
    "v",
    "aṭaccirunnu"
   ],
   [
    "പുറത്തായിരിക്കും",
    "will be out",
    "v",
    "puṟattāyirikkuṁ"
   ],
   [
    "തിരിച്ചെത്തി",
    "came back",
    "v",
    "tiriccetti"
   ],
   [
    "കഴിഞ്ഞ്",
    "after (a length of time)",
    "postp",
    "kaḻiññ"
   ],
   [
    "മണിക്കൂർ",
    "hour(s)",
    "n",
    "maṇikkūr"
   ],
   [
    "തുടങ്ങി",
    "began",
    "v",
    "tuṭaṅṅi"
   ],
   [
    "മുമ്പ്",
    "before",
    "adv",
    "mump"
   ]
  ],
  "grammar": {
   "title": "Time clauses: when, whenever, as soon as, before and after",
   "summary": "Add -അപ്പോൾ to the past adjective form for “when”: ഞാൻ അവിടെ ചെന്നപ്പോൾ കട അടച്ചിരുന്നു (ñān aviṭe cennappōḷ kaṭa aṭaccirunnu — The shop was closed when I went there).",
   "body": [
    "A time clause comes before the main clause, in keeping with Malayalam's verb-final order. For a single past moment, add **-അപ്പോൾ** “at that time” to the past adjective form: ചെന്ന → **ചെന്നപ്പോൾ** (when I went), ആയിരുന്ന → **അവിടെയായിരുന്നപ്പോള്‍** (when I was there): ഞാന്‍ അവിടെയായിരുന്നപ്പോള്‍ ഇംഗ്ലീഷ് പഠിച്ചു (I studied English when I was there).",
    "For present or repeated time, the verb takes **-ഉമ്പോൾ**, as in ലൈറ്റ് ബൾബ് മാറ്റുമ്പോൾ (when replacing the light bulb). Adding **-ഉം** and the question word എപ്പോൾ gives “whenever”: ഞാനെപ്പോൾ **വിളിക്കുമ്പോഴും**, അവൻ **പുറത്തായിരിക്കും** (Whenever I call, he is out).",
    "“As soon as” is **-ഉടൻ** after the past adjective form: അവന്‍ വീട്ടില്‍ **എത്തിച്ചേര്‍ന്നയുടന്‍** മഴ പെയ്യാന്‍ **തുടങ്ങി** (It started to rain as soon as he got home).",
    "To place events in order, a length of time + **കഴിഞ്ഞ്** means “after”: അവൻ മൂന്ന് **മണിക്കൂർ** കഴിഞ്ഞ് വീട്ടിൽ **തിരിച്ചെത്തി** (He came home three hours later). A noun + -ന് **ശേഷം** also means “after”, as in ഏപ്രിലിലെ മഴയ്ക്ക് ശേഷം (after the April rains). **മുമ്പ്** means “before”: ഞാന്‍ അവനെ മുമ്പ് **കണ്ടതായി ഓര്‍ക്കുന്നു** (I remember seeing him before)."
   ],
   "ex": [
    [
     "ഞാൻ അവിടെ ചെന്നപ്പോൾ കട അടച്ചിരുന്നു.",
     "ñān aviṭe cennappōḷ kaṭa aṭaccirunnu. — The shop was closed when I went there."
    ],
    [
     "ഞാന്‍ അവിടെയായിരുന്നപ്പോള്‍ ഇംഗ്ലീഷ് പഠിച്ചു.",
     "ñān aviṭeyāyirunnappōḷ iṁglīṣ paṭhiccu. — I studied English when I was there."
    ],
    [
     "ഞാനെപ്പോൾ വിളിക്കുമ്പോഴും, അവൻ പുറത്തായിരിക്കും.",
     "ñāneppōḷ viḷikkumpōḻuṁ, avan puṟattāyirikkuṁ. — Whenever I call, he is out."
    ],
    [
     "അവന്‍ വീട്ടില്‍ എത്തിച്ചേര്‍ന്നയുടന്‍ മഴ പെയ്യാന്‍ തുടങ്ങി.",
     "avan vīṭṭil etticcērnnayuṭan maḻa peyyān tuṭaṅṅi. — It started to rain as soon as he got home."
    ],
    [
     "അവൻ മൂന്ന് മണിക്കൂർ കഴിഞ്ഞ് വീട്ടിൽ തിരിച്ചെത്തി.",
     "avan mūnn maṇikkūr kaḻiññ vīṭṭil tiriccetti. — He came home three hours later."
    ],
    [
     "ഞാന്‍ അവനെ മുമ്പ് കണ്ടതായി ഓര്‍ക്കുന്നു.",
     "ñān avane mump kaṇṭatāyi ōrkkunnu. — I remember seeing him before."
    ]
   ],
   "drills": [
    [
     "Say in Malayalam: The shop was closed when I went there.",
     [
      "ഞാൻ അവിടെ ചെന്നപ്പോൾ കട അടച്ചിരുന്നു"
     ]
    ],
    [
     "Say in Malayalam: I studied English when I was there.",
     [
      "ഞാന്‍ അവിടെയായിരുന്നപ്പോള്‍ ഇംഗ്ലീഷ് പഠിച്ചു"
     ]
    ],
    [
     "Say in Malayalam: Whenever I call, he is out.",
     [
      "ഞാനെപ്പോൾ വിളിക്കുമ്പോഴും, അവൻ പുറത്തായിരിക്കും"
     ]
    ],
    [
     "Say in Malayalam: It started to rain as soon as he got home.",
     [
      "അവന്‍ വീട്ടില്‍ എത്തിച്ചേര്‍ന്നയുടന്‍ മഴ പെയ്യാന്‍ തുടങ്ങി"
     ]
    ],
    [
     "Say in Malayalam: He came home three hours later.",
     [
      "അവൻ മൂന്ന് മണിക്കൂർ കഴിഞ്ഞ് വീട്ടിൽ തിരിച്ചെത്തി"
     ]
    ],
    [
     "Say in Malayalam: I remember seeing him before.",
     [
      "ഞാന്‍ അവനെ മുമ്പ് കണ്ടതായി ഓര്‍ക്കുന്നു"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A late evening",
   "lines": [
    [
     "A",
     "ഞാനെപ്പോൾ വിളിക്കുമ്പോഴും, അവൻ പുറത്തായിരിക്കും.",
     "ñāneppōḷ viḷikkumpōḻuṁ, avan puṟattāyirikkuṁ. — Whenever I call, he is out."
    ],
    [
     "B",
     "അവൻ മൂന്ന് മണിക്കൂർ കഴിഞ്ഞ് വീട്ടിൽ തിരിച്ചെത്തി.",
     "avan mūnn maṇikkūr kaḻiññ vīṭṭil tiriccetti. — He came home three hours later."
    ],
    [
     "A",
     "അവന്‍ വീട്ടില്‍ എത്തിച്ചേര്‍ന്നയുടന്‍ മഴ പെയ്യാന്‍ തുടങ്ങി.",
     "avan vīṭṭil etticcērnnayuṭan maḻa peyyān tuṭaṅṅi. — As soon as he got home, it started to rain."
    ],
    [
     "B",
     "ഞാൻ അവിടെ ചെന്നപ്പോൾ കട അടച്ചിരുന്നു.",
     "ñān aviṭe cennappōḷ kaṭa aṭaccirunnu. — When I went there, the shop was closed."
    ],
    [
     "A",
     "വളരെ തണുപ്പായതിനാൽ ഞാൻ പുറത്തു പോയില്ല.",
     "vaḷare taṇuppāyatināl ñān puṟattu pōyilla. — I didn't go out because it was very cold."
    ],
    [
     "B",
     "അവസാനം, അവൻ വന്നു.",
     "avasānaṁ, avan vannu. — At last, he came."
    ]
   ],
   "qs": [
    {
     "q": "When did he come home?",
     "a": [
      "Three hours later",
      "after three hours"
     ]
    },
    {
     "q": "What happened as soon as he got home?",
     "a": [
      "It started to rain",
      "It rained"
     ]
    },
    {
     "q": "Why didn't A go out?",
     "a": [
      "It was very cold",
      "because of the cold"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "ഇരിക്കാം, പാടില്ല, വരണമായിരുന്നു: permission, rules and regrets",
  "goal": "Give permission, state what one should not do, say what someone should have done and what you had to do.",
  "can": [
   "Give permission with a dative + -ആം: നിനക്ക് ഇവിടെ ഇരിക്കാം",
   "State a rule with -ആൻ പാടില്ല and say “should have” with -ണമായിരുന്നു",
   "Say “have to” and “had to” with -ഏണ്ടതുണ്ട് and -ഏണ്ടി വന്നു"
  ],
  "words": [
   [
    "ഇരിക്കാം",
    "may sit",
    "v",
    "irikkāṁ"
   ],
   [
    "പാടില്ല",
    "must not, is not allowed",
    "v",
    "pāṭilla"
   ],
   [
    "മറ്റുള്ളവരെ",
    "others (object)",
    "pron",
    "maṟṟuḷḷavare"
   ],
   [
    "മോശമായി",
    "badly, ill",
    "adv",
    "mōśamāyi"
   ],
   [
    "വരണമായിരുന്നു",
    "should have come",
    "v",
    "varaṇamāyirunnu"
   ],
   [
    "കേൾക്കണമായിരുന്നു",
    "should have listened",
    "v",
    "kēḷkkaṇamāyirunnu"
   ],
   [
    "നേരത്തെ",
    "earlier, early",
    "adv",
    "nēratte"
   ],
   [
    "കാണേണ്ടതുണ്ട്",
    "have to meet",
    "v",
    "kāṇēṇṭatuṇṭ"
   ],
   [
    "അടയ്ക്കേണ്ടി",
    "having to shut",
    "v",
    "aṭaykkēṇṭi"
   ],
   [
    "കൊതുകുകൾ",
    "mosquitoes",
    "n",
    "kotukukaḷ"
   ],
   [
    "നിര്‍ദ്ദേശിച്ചു",
    "advised, suggested",
    "v",
    "nirddēśiccu"
   ],
   [
    "പുകവലി",
    "smoking",
    "n",
    "pukavali"
   ],
   [
    "കടങ്ങള്‍",
    "debts",
    "n",
    "kaṭaṅṅaḷ"
   ],
   [
    "വീട്ടണം",
    "must pay back",
    "v",
    "vīṭṭaṇaṁ"
   ]
  ],
  "grammar": {
   "title": "Permission, prohibition, “should have” and “had to”",
   "summary": "Add -ണമായിരുന്നു to the verb for “should have”: നീ നേരത്തെ വരണമായിരുന്നു (nī nēratte varaṇamāyirunnu — You should have come earlier).",
   "body": [
    "To give permission, put the person in the “to” form (**നിനക്ക്**, എനിക്ക്) and add **-ആം** to the verb: നിനക്ക് ഇവിടെ **ഇരിക്കാം** (You may sit here). You met -ആം for “let's”; with a person in the “to” form, the attested meaning is “may”.",
    "For a general rule that something must not be done, use the “to” form of the verb (**-ആൻ**) + **പാടില്ല**: ആരും **മറ്റുള്ളവരെ** കുറിച്ച് **മോശമായി** സംസാരിക്കാൻ **പാടില്ല** (One should not speak ill of others).",
    "You already know **-ണം** “must” (നീ നിന്‍റെ **കടങ്ങള്‍** **വീട്ടണം**, You should pay back your debts). Adding **ആയിരുന്നു** “was” turns it into a regret or reproach about the past: **-ണമായിരുന്നു** “should have”: നീ **നേരത്തെ** **വരണമായിരുന്നു** (You should have come earlier), നീ ഞാൻ പറഞ്ഞത് **കേൾക്കണമായിരുന്നു** (You should have listened to me).",
    "For a need, **-ഏണ്ടതുണ്ട്** means “it is necessary to”: എനിക്ക് ടോമിനെ **കാണേണ്ടതുണ്ട്** (I have to meet Tom). For something you were forced to do, use **-ഏണ്ടി വന്നു** with the person in the “to” form: **കൊതുകുകൾ** കാരണം ഞങ്ങൾക്ക് ജനാല **അടയ്ക്കേണ്ടി** വന്നു (We had to shut the window because of the mosquitoes). Advice from someone else is reported with -ആൻ + **നിര്‍ദ്ദേശിച്ചു**: **പുകവലി** നിര്‍ത്താന്‍ ഡോക്ടര്‍ അവനെ നിര്‍ദ്ദേശിച്ചു."
   ],
   "ex": [
    [
     "നിനക്ക് ഇവിടെ ഇരിക്കാം.",
     "ninakk iviṭe irikkāṁ. — You may sit here."
    ],
    [
     "ആരും മറ്റുള്ളവരെ കുറിച്ച് മോശമായി സംസാരിക്കാൻ പാടില്ല.",
     "āruṁ maṟṟuḷḷavare kuṟicc mōśamāyi saṁsārikkān pāṭilla. — One should not speak ill of others."
    ],
    [
     "നീ നേരത്തെ വരണമായിരുന്നു.",
     "nī nēratte varaṇamāyirunnu. — You should have come earlier."
    ],
    [
     "നീ ഞാൻ പറഞ്ഞത് കേൾക്കണമായിരുന്നു.",
     "nī ñān paṟaññat kēḷkkaṇamāyirunnu. — You should have listened to me."
    ],
    [
     "കൊതുകുകൾ കാരണം ഞങ്ങൾക്ക് ജനാല അടയ്ക്കേണ്ടി വന്നു.",
     "kotukukaḷ kāraṇaṁ ñaṅṅaḷkk janāla aṭaykkēṇṭi vannu. — We had to shut the window because of the mosquitoes."
    ],
    [
     "പുകവലി നിര്‍ത്താന്‍ ഡോക്ടര്‍ അവനെ നിര്‍ദ്ദേശിച്ചു.",
     "pukavali nirttān ḍōkṭar avane nirddēśiccu. — The doctor advised him to give up smoking."
    ]
   ],
   "drills": [
    [
     "Tell a friend (നീ) in Malayalam: You may sit here.",
     [
      "നിനക്ക് ഇവിടെ ഇരിക്കാം"
     ]
    ],
    [
     "Say in Malayalam: You should have come earlier.",
     [
      "നീ നേരത്തെ വരണമായിരുന്നു"
     ]
    ],
    [
     "Say in Malayalam: You should have listened to me.",
     [
      "നീ ഞാൻ പറഞ്ഞത് കേൾക്കണമായിരുന്നു"
     ]
    ],
    [
     "Say in Malayalam: I have to meet Tom.",
     [
      "എനിക്ക് ടോമിനെ കാണേണ്ടതുണ്ട്"
     ]
    ],
    [
     "Say in Malayalam: We had to shut the window because of the mosquitoes.",
     [
      "കൊതുകുകൾ കാരണം ഞങ്ങൾക്ക് ജനാല അടയ്ക്കേണ്ടി വന്നു"
     ]
    ],
    [
     "Say in Malayalam: One should not speak ill of others.",
     [
      "ആരും മറ്റുള്ളവരെ കുറിച്ച് മോശമായി സംസാരിക്കാൻ പാടില്ല"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Arriving late",
   "lines": [
    [
     "A",
     "നീ നേരത്തെ വരണമായിരുന്നു.",
     "nī nēratte varaṇamāyirunnu. — You should have come earlier."
    ],
    [
     "B",
     "ഞാന്‍ മറന്നു.",
     "ñān maṟannu. — I forgot."
    ],
    [
     "A",
     "നീ ഞാൻ പറഞ്ഞത് കേൾക്കണമായിരുന്നു. നിനക്ക് ഇവിടെ ഇരിക്കാം.",
     "nī ñān paṟaññat kēḷkkaṇamāyirunnu. ninakk iviṭe irikkāṁ. — You should have listened to me. You may sit here."
    ],
    [
     "B",
     "കൊതുകുകൾ കാരണം ഞങ്ങൾക്ക് ജനാല അടയ്ക്കേണ്ടി വന്നു.",
     "kotukukaḷ kāraṇaṁ ñaṅṅaḷkk janāla aṭaykkēṇṭi vannu. — We had to shut the window because of the mosquitoes."
    ],
    [
     "A",
     "എനിക്ക് ടോമിനെ കാണേണ്ടതുണ്ട്.",
     "enikk ṭōmine kāṇēṇṭatuṇṭ. — I have to meet Tom."
    ],
    [
     "B",
     "എന്നെ വിളിക്കാൻ മറക്കരുത്.",
     "enne viḷikkān maṟakkarut. — Don't forget to call me."
    ]
   ],
   "qs": [
    {
     "q": "What does A say B should have done?",
     "a": [
      "Come earlier",
      "listened to A"
     ]
    },
    {
     "q": "Why did B have to shut the window?",
     "a": [
      "Because of the mosquitoes",
      "mosquitoes"
     ]
    },
    {
     "q": "Whom does A have to meet?",
     "a": [
      "Tom"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "പോയി കാണും, വഴിയില്ല: deduction and speculation",
  "goal": "Say what must have happened, what may happen and what cannot be the case, and follow experts' reasoning in reports.",
  "can": [
   "Say “must have” with past + കാണും and formal -ഇരിക്കണം",
   "Say “might” and “may be” with -ഏക്കും, -ഏക്കാം and ആയിരിക്കാം",
   "Rule something out with -ആൻ വഴിയില്ല and state likelihood with സാധ്യത ഉണ്ട്"
  ],
  "words": [
   [
    "വന്നേക്കും",
    "might come",
    "v",
    "vannēkkuṁ"
   ],
   [
    "പെയ്തേക്കും",
    "might rain",
    "v",
    "peytēkkuṁ"
   ],
   [
    "ശരിയായിരിക്കാം",
    "may be right",
    "phrase",
    "śariyāyirikkāṁ"
   ],
   [
    "കാണും",
    "must (have), probably",
    "v",
    "kāṇuṁ"
   ],
   [
    "വഴിയില്ല",
    "there is no way (that)",
    "phrase",
    "vaḻiyilla"
   ],
   [
    "സാധ്യത",
    "likelihood",
    "n",
    "sādhyata"
   ],
   [
    "അപകടം",
    "accident",
    "n",
    "apakaṭaṁ"
   ],
   [
    "ഉപയോഗിച്ചിരിക്കാം",
    "may have used",
    "v",
    "upayōgiccirikkāṁ"
   ],
   [
    "അനുമാനിക്കുന്നു",
    "infer, speculate",
    "v",
    "anumānikkunnu"
   ],
   [
    "സൂചിപ്പിക്കുന്നു",
    "indicates",
    "v",
    "sūcippikkunnu"
   ],
   [
    "വിദഗ്ദ്ധനായ",
    "expert (as attribute)",
    "adj",
    "vidagddhanāya"
   ],
   [
    "അവസാനിച്ചേക്കാം",
    "might end",
    "v",
    "avasāniccēkkāṁ"
   ]
  ],
  "grammar": {
   "title": "Deduction: must have, might, can't be",
   "summary": "A past form + കാണും says what must have happened: അവൻ പോയി കാണും (avan pōyi kāṇuṁ — He must have left).",
   "body": [
    "Malayalam shows how sure you are with verb endings. For “might”, add **-ഏക്കും** to the past stem: പെയ്തു → **പെയ്തേക്കും** in ഇന്ന് രാത്രി മഴ പെയ്തേക്കും (It may rain tonight), വന്നു → **വന്നേക്കും** in അവൾ നാളെ വന്നേക്കും (She might come tomorrow). Formal writing uses **-ഏക്കാം**: ഈ സ്വാതന്ത്ര്യം **അവസാനിച്ചേക്കാം** (this freedom might end).",
    "For “may be”, use **ആയിരിക്കാം**: ഇത് **ശരിയായിരിക്കാം** (This may be correct). On a past form, **-ഇരിക്കാം** means “may have”: ഒരു ട്രിസെറാടോപ്സ് … കൊക്ക് **ഉപയോഗിച്ചിരിക്കാം** (A Triceratops could have used its beak).",
    "For a confident deduction about the past, conversation uses the past form + **കാണും**: അവൻ പോയി **കാണും** (He must have left). Formal reports use **-ആയിരിക്കണം** “must have been”: കാരണം സമാധാന സേനാംഗങ്ങളായിരിക്കണമെന്ന് പറഞ്ഞു (said the cause must have been the peacekeepers).",
    "To rule something out, use the “to” form + **വഴിയില്ല** “there is no way”: ഡേവിഡ് വീട്ടിൽ കാണാൻ **വഴിയില്ല** (David can't be at home). To state likelihood as a fact, use -ആന്‍ **സാധ്യത** ഉണ്ട്: അതുപോലൊരു **അപകടം** വീണ്ടും ഉണ്ടാകാന്‍ സാധ്യത ഉണ്ട്. Reports present evidence with **സൂചിപ്പിക്കുന്നു** (indicates) and conclusions with **അനുമാനിക്കുന്നു** (infer)."
   ],
   "ex": [
    [
     "അവൻ പോയി കാണും.",
     "avan pōyi kāṇuṁ. — He must have left."
    ],
    [
     "ഡേവിഡ് വീട്ടിൽ കാണാൻ വഴിയില്ല.",
     "ḍēviḍ vīṭṭil kāṇān vaḻiyilla. — David can't be at home."
    ],
    [
     "അവൾ നാളെ വന്നേക്കും.",
     "avaḷ nāḷe vannēkkuṁ. — She might come tomorrow."
    ],
    [
     "ഇത് ശരിയായിരിക്കാം.",
     "it śariyāyirikkāṁ. — This may be correct."
    ],
    [
     "അതുപോലൊരു അപകടം വീണ്ടും ഉണ്ടാകാന്‍ സാധ്യത ഉണ്ട്.",
     "atupōloru apakaṭaṁ vīṇṭuṁ uṇṭākān sādhyata uṇṭ. — Such an accident is likely to happen again."
    ],
    [
     "ഈ സംവിധാനം നിലവിൽ വരുന്നതോടെ ഈ സ്വാതന്ത്ര്യം അവസാനിച്ചേക്കാം.",
     "ī saṁvidhānaṁ nilavil varunnatōṭe ī svātantryaṁ avasāniccēkkāṁ. — With this arrangement in place, this freedom might end."
    ]
   ],
   "drills": [
    [
     "Say in Malayalam: He must have left.",
     [
      "അവൻ പോയി കാണും"
     ]
    ],
    [
     "Say in Malayalam: David can't be at home.",
     [
      "ഡേവിഡ് വീട്ടിൽ കാണാൻ വഴിയില്ല"
     ]
    ],
    [
     "Say in Malayalam: She might come tomorrow.",
     [
      "അവൾ നാളെ വന്നേക്കും"
     ]
    ],
    [
     "Say in Malayalam: It may rain tonight.",
     [
      "ഇന്ന് രാത്രി മഴ പെയ്തേക്കും"
     ]
    ],
    [
     "Say in Malayalam: This may be correct.",
     [
      "ഇത് ശരിയായിരിക്കാം"
     ]
    ],
    [
     "Say in Malayalam: Such an accident is likely to happen again.",
     [
      "അതുപോലൊരു അപകടം വീണ്ടും ഉണ്ടാകാന്‍ സാധ്യത ഉണ്ട്"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Where is everyone?",
   "lines": [
    [
     "A",
     "നാളെ മഴ പെയ്യുമോ?",
     "nāḷe maḻa peyyumō? — Will it rain tomorrow?"
    ],
    [
     "B",
     "ഇന്ന് രാത്രി മഴ പെയ്തേക്കും.",
     "inn rātri maḻa peytēkkuṁ. — It may rain tonight."
    ],
    [
     "A",
     "ജാക്ക് ഇവിടെയില്ല.",
     "jākk iviṭeyilla. — Jack isn't here."
    ],
    [
     "B",
     "അവൻ പോയി കാണും.",
     "avan pōyi kāṇuṁ. — He must have left."
    ],
    [
     "A",
     "ഡേവിഡ് വീട്ടിൽ കാണാൻ വഴിയില്ല.",
     "ḍēviḍ vīṭṭil kāṇān vaḻiyilla. — David can't be at home."
    ],
    [
     "B",
     "ഇത് ശരിയായിരിക്കാം.",
     "it śariyāyirikkāṁ. — This may be correct."
    ],
    [
     "A",
     "അവൾ നാളെ വന്നേക്കും.",
     "avaḷ nāḷe vannēkkuṁ. — She might come tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "What does B conclude about Jack?",
     "a": [
      "He must have left",
      "that he has left"
     ]
    },
    {
     "q": "What does B expect tonight?",
     "a": [
      "Rain",
      "It may rain"
     ]
    },
    {
     "q": "What does A say about David?",
     "a": [
      "He can't be at home",
      "not at home"
     ]
    }
   ]
  },
  "text": {
   "title": "How experts reason from evidence",
   "kind": "Article",
   "paras": [
    [
     "ഈ രോഗത്തിന്റെ യുഎൻ വിദഗ്ദ്ധനായ ഡാനിയെല്ലെ ലൻടാഗ്‌നെ, പകർച്ചവ്യാധി വ്യാപിക്കാൻ കാരണം സമാധാന സേനാംഗങ്ങളായിരിക്കണമെന്ന് പറഞ്ഞു. ഡോക്ടർ മോൾ കരുതുന്നത് ചില രോഗികൾക്ക് ആശുപത്രിയിൽ വെച്ചാവാം വൈറസ് ബാധിച്ചതെന്നാണ്, കൂടാതെ കുറഞ്ഞത് രണ്ട് പേരെങ്കിലും ആശുപത്രിയിലെ ആരോഗ്യപ്രവർത്തകരായിരുന്നു.",
     "ī rōgattinṟe yu'en vidagddhanāya ḍāniyelle lanṭāgne, pakarccavyādhi vyāpikkān kāraṇaṁ samādhāna sēnāṁgaṅṅaḷāyirikkaṇamenn paṟaññu. ḍōkṭar mōḷ karutunnat cila rōgikaḷkk āśupatriyil veccāvāṁ vairas bādhiccatennāṇ, kūṭāte kuṟaññat raṇṭ pēreṅkiluṁ āśupatriyile ārōgyapravarttakarāyirunnu. — Danielle Lantagne, a UN expert on the disease, said the outbreak must have been caused by the peacekeepers. Dr Moll thinks some patients may have caught the virus in the hospital, and at least two were hospital health workers."
    ],
    [
     "സൈറ്റിൽ യുറേനിയം ഇന്ധനം സൂക്ഷിച്ചിരുന്ന കണ്ടെയ്‌നറുകൾ വിണ്ടുകീറി ചോരുന്നതായി ഇത് സൂചിപ്പിക്കുന്നുവെന്ന് അധികൃതർ അനുമാനിക്കുന്നു. രാത്രിയിലെയും പകലിലെയും താപനിലയിലെ വ്യതിയാനങ്ങൾ അവയെ ഗുഹകളായി കാണിക്കുന്നുവെന്ന് ഇൻഫ്രാ റെഡ് ഇമേജുകൾ സൂചിപ്പിക്കുന്നു.",
     "saiṟṟil yuṟēniyaṁ indhanaṁ sūkṣiccirunna kaṇṭeynaṟukaḷ viṇṭukīṟi cōrunnatāyi it sūcippikkunnuvenn adhikr̥tar anumānikkunnu. rātriyileyuṁ pakalileyuṁ tāpanilayile vyatiyānaṅṅaḷ avaye guhakaḷāyi kāṇikkunnuvenn inphrā ṟeḍ imējukaḷ sūcippikkunnu. — Authorities infer that this indicates the containers holding uranium fuel at the site have cracked and are leaking. Infrared images indicate that the night and day temperature variations show them to be caves."
    ],
    [
     "മരത്തിന്റെ തണ്ട് കഴിക്കുന്നതിനുമുൻപ് ഒരു ട്രിസെറാടോപ്സ് അതിലെ ഇലകൾ അടർത്തിക്കളയാൻ അതിന്റെ ബലമുള്ള കൊക്ക് ഉപയോഗിച്ചിരിക്കാം. ഒരു ട്രൈസെറാടോപ്പിന്റെ പല്ലിന് ഇലകൾ മാത്രമല്ല വളരെ ഉറച്ച ശാഖകളും വേരുകളും പോലും തകർക്കാൻ കഴിയുമായിരുന്നു.",
     "marattinṟe taṇṭ kaḻikkunnatinumunp oru ṭriseṟāṭōps atile ilakaḷ aṭarttikkaḷayān atinṟe balamuḷḷa kokk upayōgiccirikkāṁ. oru ṭraiseṟāṭōppinṟe pallin ilakaḷ mātramalla vaḷare uṟacca śākhakaḷuṁ vērukaḷuṁ pōluṁ takarkkān kaḻiyumāyirunnu. — A Triceratops could have used its strong beak to strip off the leaves before eating a tree's trunk. A triceratops' teeth would have been able to crush not only leaves but even very tough branches and roots."
    ]
   ],
   "qs": [
    {
     "q": "According to the UN expert, what must have caused the outbreak?",
     "a": [
      "The peacekeepers",
      "peacekeepers"
     ]
    },
    {
     "q": "What do the authorities infer about the containers?",
     "a": [
      "They have cracked and are leaking",
      "leaking"
     ]
    },
    {
     "q": "What may a Triceratops have used its beak for?",
     "a": [
      "To strip off leaves",
      "stripping the leaves"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "പക്ഷിയായിരുന്നെങ്കിൽ: unreal and hypothetical conditions",
  "goal": "Talk about situations that did not happen and what would or could have followed, and express wishes with “if only”.",
  "can": [
   "Build an unreal condition with -ഇരുന്നെങ്കിൽ and its negative -ഇല്ലായിരുന്നെങ്കിൽ",
   "Say what would have happened with -ഏനെ and what could have happened with -ആമായിരുന്നു / കഴിയുമായിരുന്നു",
   "Express a wish with a bare -ഇരുന്നെങ്കിൽ clause"
  ],
  "words": [
   [
    "പക്ഷിയായിരുന്നെങ്കിൽ",
    "if (I) had been a bird",
    "phrase",
    "pakṣiyāyirunneṅkil"
   ],
   [
    "പറന്നു",
    "flying, flew",
    "v",
    "paṟannu"
   ],
   [
    "വരാമായിരുന്നു",
    "could have come",
    "v",
    "varāmāyirunnu"
   ],
   [
    "നിന്റെ അടുത്തേക്ക്",
    "to you (to your side)",
    "phrase",
    "ninṟe aṭuttēkk"
   ],
   [
    "പെയ്തില്ലായിരുന്നെങ്കില്‍",
    "if (it) had not rained",
    "v",
    "peytillāyirunneṅkil"
   ],
   [
    "വന്നേനെ",
    "would have come",
    "v",
    "vannēne"
   ],
   [
    "സ്നേഹിക്കുന്ന",
    "loving (adjective form)",
    "v",
    "snēhikkunna"
   ],
   [
    "സ്നേഹിച്ചിരുന്നെങ്കില്‍",
    "if only (you) had loved",
    "v",
    "snēhiccirunneṅkil"
   ],
   [
    "സഖ്യകക്ഷികൾ",
    "the Allies",
    "n",
    "sakhyakakṣikaḷ"
   ],
   [
    "പരാജയപ്പെട്ടിരുന്നു",
    "had failed",
    "v",
    "parājayappeṭṭirunnu"
   ],
   [
    "കീഴടക്കാൻ",
    "to conquer",
    "v",
    "kīḻaṭakkān"
   ],
   [
    "കഴിയുമായിരുന്നു",
    "would have been able",
    "v",
    "kaḻiyumāyirunnu"
   ],
   [
    "തകർക്കാൻ",
    "to crush",
    "v",
    "takarkkān"
   ]
  ],
  "grammar": {
   "title": "Unreal conditions: if it had …, it would have …",
   "summary": "Past + ഇരുന്നെങ്കിൽ sets up a condition that did not happen: മഴ പെയ്തില്ലായിരുന്നെങ്കില്‍ ഞാന്‍ വന്നേനെ (maḻa peytillāyirunneṅkil ñān vannēne — If it hadn't rained, I would have come).",
   "body": [
    "You already use -ആൽ and -എങ്കിൽ for real conditions. For a condition that did not happen, the attested sentences put **ഇരുന്നു** “was” before -എങ്കിൽ, giving **-ഇരുന്നെങ്കിൽ**: ഞാൻ ഒരു **പക്ഷിയായിരുന്നെങ്കിൽ** (If I had been a bird). In formal writing the two parts can stand apart: സഖ്യകക്ഷികൾ **പരാജയപ്പെട്ടിരുന്നു എങ്കിൽ** (Had the Allies failed).",
    "For a negative unreal condition, the negative ഇല്ല comes first and the rest is added to it: **പെയ്തില്ലായിരുന്നെങ്കില്‍** “if it had not rained”, as in മഴ പെയ്തില്ലായിരുന്നെങ്കില്‍ ഞാന്‍ വന്നേനെ.",
    "The result clause has its own endings. **-ഏനെ** means “would have”: **വന്നേനെ** (would have come). **-ആമായിരുന്നു** means “could have”: എനിക്ക് നിന്റെ അടുത്തേക്ക് **പറന്നു** **വരാമായിരുന്നു** (I could have flown to you). With കഴിയുക and a “to” subject, **കഴിയുമായിരുന്നു** means “would have been able”: ജർമ്മനിക്ക് ബ്രിട്ടനെയും **കീഴടക്കാൻ** കഴിയുമായിരുന്നു. The same form describes an ability in the past: ഒരു ട്രൈസെറാടോപ്പിന്റെ പല്ലിന് … **തകർക്കാൻ** കഴിയുമായിരുന്നു.",
    "Used alone, without a result clause, an unreal condition expresses a wish, “if only”: ഞാന്‍ **സ്നേഹിക്കുന്ന** പോലെ നീയും എന്നെ **സ്നേഹിച്ചിരുന്നെങ്കില്‍** (If only you loved me the way I love you)."
   ],
   "ex": [
    [
     "ഞാൻ ഒരു പക്ഷിയായിരുന്നെങ്കിൽ, എനിക്ക് നിന്റെ അടുത്തേക്ക് പറന്നു വരാമായിരുന്നു.",
     "ñān oru pakṣiyāyirunneṅkil, enikk ninṟe aṭuttēkk paṟannu varāmāyirunnu. — If I had been a bird, I could have flown to you."
    ],
    [
     "മഴ പെയ്തില്ലായിരുന്നെങ്കില്‍ ഞാന്‍ വന്നേനെ.",
     "maḻa peytillāyirunneṅkil ñān vannēne. — If it hadn't rained, I would have come."
    ],
    [
     "ഞാന്‍ സ്നേഹിക്കുന്ന പോലെ നീയും എന്നെ സ്നേഹിച്ചിരുന്നെങ്കില്‍",
     "ñān snēhikkunna pōle nīyuṁ enne snēhiccirunneṅkil — If only you loved me the way I love you."
    ],
    [
     "സഖ്യകക്ഷികൾ പരാജയപ്പെട്ടിരുന്നു എങ്കിൽ, യൂറോപ്പിന്റെ ബാക്കി ഭാഗങ്ങൾ കയ്യിലുണ്ടായിരുന്നത് കാരണം ജർമ്മനിക്ക്  ബ്രിട്ടനെയും കീഴടക്കാൻ കഴിയുമായിരുന്നു.",
     "sakhyakakṣikaḷ parājayappeṭṭirunnu eṅkil, yūṟōppinṟe bākki bhāgaṅṅaḷ kayyiluṇṭāyirunnat kāraṇaṁ jarmmanikk briṭṭaneyuṁ kīḻaṭakkān kaḻiyumāyirunnu. — Had the Allies failed, Germany would probably have been able to conquer Britain, as it held the rest of Europe."
    ],
    [
     "ഒരു ട്രൈസെറാടോപ്പിന്റെ പല്ലിന് ഇലകൾ മാത്രമല്ല വളരെ ഉറച്ച ശാഖകളും വേരുകളും പോലും തകർക്കാൻ കഴിയുമായിരുന്നു.",
     "oru ṭraiseṟāṭōppinṟe pallin ilakaḷ mātramalla vaḷare uṟacca śākhakaḷuṁ vērukaḷuṁ pōluṁ takarkkān kaḻiyumāyirunnu. — A triceratops' teeth would have been able to crush not only leaves but even very tough branches and roots."
    ]
   ],
   "drills": [
    [
     "Say in Malayalam: If I had been a bird, I could have flown to you.",
     [
      "ഞാൻ ഒരു പക്ഷിയായിരുന്നെങ്കിൽ, എനിക്ക് നിന്റെ അടുത്തേക്ക് പറന്നു വരാമായിരുന്നു"
     ]
    ],
    [
     "Say in Malayalam: If it hadn't rained, I would have come.",
     [
      "മഴ പെയ്തില്ലായിരുന്നെങ്കില്‍ ഞാന്‍ വന്നേനെ"
     ]
    ],
    [
     "Say in Malayalam: If only you loved me the way I love you.",
     [
      "ഞാന്‍ സ്നേഹിക്കുന്ന പോലെ നീയും എന്നെ സ്നേഹിച്ചിരുന്നെങ്കില്‍"
     ]
    ],
    [
     "Say in Malayalam: A triceratops' teeth would have been able to crush not only leaves but even very tough branches and roots.",
     [
      "ഒരു ട്രൈസെറാടോപ്പിന്റെ പല്ലിന് ഇലകൾ മാത്രമല്ല വളരെ ഉറച്ച ശാഖകളും വേരുകളും പോലും തകർക്കാൻ കഴിയുമായിരുന്നു"
     ]
    ],
    [
     "Say in Malayalam: Had the Allies failed, Germany would have been able to conquer Britain too, as it held the rest of Europe.",
     [
      "സഖ്യകക്ഷികൾ പരാജയപ്പെട്ടിരുന്നു എങ്കിൽ, യൂറോപ്പിന്റെ ബാക്കി ഭാഗങ്ങൾ കയ്യിലുണ്ടായിരുന്നത് കാരണം ജർമ്മനിക്ക് ബ്രിട്ടനെയും കീഴടക്കാൻ കഴിയുമായിരുന്നു"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "If only",
   "lines": [
    [
     "A",
     "നീ എവിടെയായിരുന്നു?",
     "nī eviṭeyāyirunnu? — Where were you?"
    ],
    [
     "B",
     "മഴ പെയ്തില്ലായിരുന്നെങ്കില്‍ ഞാന്‍ വന്നേനെ.",
     "maḻa peytillāyirunneṅkil ñān vannēne. — If it hadn't rained, I would have come."
    ],
    [
     "A",
     "നീ നേരത്തെ വരണമായിരുന്നു.",
     "nī nēratte varaṇamāyirunnu. — You should have come earlier."
    ],
    [
     "B",
     "ഞാൻ ഒരു പക്ഷിയായിരുന്നെങ്കിൽ, എനിക്ക് നിന്റെ അടുത്തേക്ക് പറന്നു വരാമായിരുന്നു.",
     "ñān oru pakṣiyāyirunneṅkil, enikk ninṟe aṭuttēkk paṟannu varāmāyirunnu. — If I had been a bird, I could have flown to you."
    ],
    [
     "A",
     "അസംബന്ധം!",
     "asaṁbandhaṁ! — Nonsense!"
    ],
    [
     "B",
     "ഞാന്‍ സ്നേഹിക്കുന്ന പോലെ നീയും എന്നെ സ്നേഹിച്ചിരുന്നെങ്കില്‍",
     "ñān snēhikkunna pōle nīyuṁ enne snēhiccirunneṅkil — If only you loved me the way I love you."
    ],
    [
     "A",
     "അവിശ്വസനീയം.",
     "aviśvasanīyaṁ. — Unbelievable!"
    ]
   ],
   "qs": [
    {
     "q": "Why didn't B come?",
     "a": [
      "Because it rained",
      "the rain"
     ]
    },
    {
     "q": "What could B have done as a bird?",
     "a": [
      "Flown to A",
      "flown to you"
     ]
    },
    {
     "q": "How does A react to the bird remark?",
     "a": [
      "Nonsense",
      "A calls it nonsense"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph (100–130 words) about how things could have turned out differently: one personal situation and one event from history or nature, saying what would or could have happened.",
   "sub": "A good answer uses at least two -ഇരുന്നെങ്കിൽ conditions (one negative), a result with -ഏനെ or -ആമായിരുന്നു, and കഴിയുമായിരുന്നു for a past possibility.",
   "use": [
    "വന്നേനെ",
    "പക്ഷിയായിരുന്നെങ്കിൽ",
    "കഴിയുമായിരുന്നു"
   ],
   "model": [
    "ഇന്നലെ എന്റെ കൂട്ടുകാരി മീരയുടെ പിറന്നാൾ ആയിരുന്നു. എനിക്ക് അവിടെ എത്താൻ കഴിഞ്ഞില്ല. മഴ പെയ്തില്ലായിരുന്നെങ്കില്‍ ഞാൻ വന്നേനെ എന്ന് ഞാൻ അവളോട് പറഞ്ഞു. വഴിയിൽ മുഴുവൻ വെള്ളം ഉണ്ടായിരുന്നു. എനിക്ക് ഒരു വലിയ കാർ ഉണ്ടായിരുന്നെങ്കിൽ, സമയത്ത് അവിടെ എത്താമായിരുന്നു. ഞാൻ ഒരു പക്ഷിയായിരുന്നെങ്കിൽ, എനിക്ക് നിന്റെ അടുത്തേക്ക് പറന്നു വരാമായിരുന്നു എന്നും ഞാൻ പറഞ്ഞു. അത് കേട്ട് അവൾ ചിരിച്ചു.\n\nചരിത്രത്തിൽ നിന്ന് ഒരു ഉദാഹരണം കൂടി പറയാം. രണ്ടാം ലോകമഹായുദ്ധത്തിൽ ജർമ്മനി യൂറോപ്പിന്റെ പല ഭാഗങ്ങളും കീഴടക്കി. അറ്റ്ലാന്റിക് യുദ്ധത്തിൽ സഖ്യകക്ഷികൾ പരാജയപ്പെട്ടിരുന്നു എങ്കിൽ, ജർമ്മനിക്ക് ബ്രിട്ടനെയും കീഴടക്കാൻ കഴിയുമായിരുന്നു എന്ന് ചിലർ പറയുന്നു. അങ്ങനെ സംഭവിച്ചിരുന്നെങ്കിൽ, യുദ്ധം കൂടുതൽ കാലം തുടർന്നേനെ. ഒരുപക്ഷേ ഇന്നത്തെ യൂറോപ്പ് വളരെ വ്യത്യസ്തമായിരുന്നേനെ. പക്ഷേ അത് ആർക്കും ഉറപ്പിച്ച് പറയാൻ കഴിയില്ല. കഴിഞ്ഞ കാര്യങ്ങൾ മാറ്റാനും കഴിയില്ല. എന്നാൽ അടുത്ത വർഷം മഴ പെയ്താലും ഞാൻ മീരയുടെ വീട്ടിൽ എത്തും, കാരണം ഞാൻ ഒരു ദിവസം മുമ്പ് തന്നെ പോകും.",
    "The model moves from a personal regret to a playful wish and then to a historical hypothesis, using -ഏനെ, -ആമായിരുന്നു and കഴിയുമായിരുന്നു for the results."
   ]
  }
 }
]);
